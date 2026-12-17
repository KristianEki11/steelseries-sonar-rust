//! Native Rust Microphone Redirector + In-Process `Sonar.APO.dll` Mic APO Processor.
//!
//! Captures audio from the user's selected physical microphone via WASAPI shared-mode
//! event-driven capture, processes 10 ms (480-frame) blocks through `Sonar.APO.dll`'s
//! `CLSID_SonarMicApo` (`{4B7758C2-9361-4F88-83E9-44D8F05184EF}` -> ClearCast AI,
//! Noise Gate, Compressor, Mic EQ), and renders directly into the `Sonar - Microphone`
//! (`chatCapture`) VAD render endpoint (plus optional Streamer copy output and Mic Test buffer).

use std::ffi::c_void;
use std::path::Path;
use std::sync::atomic::{AtomicBool, AtomicU32, Ordering};
use std::sync::{Arc, Mutex};
use std::thread::{self, JoinHandle};
use std::time::{Duration, Instant};

use windows::core::{GUID, HRESULT, HSTRING, PCSTR, PCWSTR};
use windows::Win32::Foundation::{CloseHandle, FreeLibrary, HMODULE, S_OK, WAIT_OBJECT_0};
use windows::Win32::Media::Audio::{
    eCapture, eRender, IAudioCaptureClient, IAudioClient, IAudioRenderClient, IMMDevice,
    IMMDeviceEnumerator, MMDeviceEnumerator, AUDCLNT_SHAREMODE_SHARED,
    AUDCLNT_STREAMFLAGS_AUTOCONVERTPCM, AUDCLNT_STREAMFLAGS_EVENTCALLBACK,
    AUDCLNT_STREAMFLAGS_SRC_DEFAULT_QUALITY, DEVICE_STATE_ACTIVE, WAVEFORMATEX,
};
use windows::Win32::System::Com::{
    CoCreateInstance, CoInitializeEx, CoTaskMemFree, CoUninitialize, CLSCTX_ALL,
    COINIT_MULTITHREADED, STGM_READ,
};
use windows::Win32::System::LibraryLoader::{
    GetProcAddress, LoadLibraryExW, LOAD_LIBRARY_SEARCH_DEFAULT_DIRS,
    LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR,
};
use windows::Win32::System::Threading::{
    CreateEventW, GetCurrentThread, SetThreadPriority, WaitForSingleObject,
    THREAD_PRIORITY_HIGHEST,
};
use windows::Win32::UI::Shell::PropertiesSystem::{IPropertyStore, PROPERTYKEY};

const SAMPLE_RATE: u32 = 48_000;
const BLOCK_FRAMES: u32 = 480; // 10 ms @ 48 kHz
const MAX_RECORD_SAMPLES: usize = 48_000 * 30; // 30 seconds stereo max

const FX_MODE_MIC_ENDPOINT_CLSID: GUID =
    GUID::from_u128(0x4b7758c2_9361_4f88_83e9_44d8f05184ef);
const APO_INTERFACE_MFX_MIC: GUID = GUID::from_u128(0x658a4079_b277_4d14_97e1_0356044d8110);
const IID_ICLASS_FACTORY: GUID = GUID::from_u128(0x00000001_0000_0000_c000_000000000046);
const IID_IAUDIO_PROCESSING_OBJECT: GUID =
    GUID::from_u128(0xfd7f2b29_24d0_4b5c_b177_592c39f9ca10);
const IID_IAUDIO_PROCESSING_OBJECT_CONFIG: GUID =
    GUID::from_u128(0x0e5ed805_aba6_49c3_8f9a_2b8c889c4fa8);
const IID_IAUDIO_PROCESSING_OBJECT_RT: GUID =
    GUID::from_u128(0x9e1d6a6d_ddbc_4e95_a4c7_ad64ba37846c);
const IID_IAUDIO_MEDIA_TYPE: GUID = GUID::from_u128(0x4e997f73_b71f_4798_873b_ed7dfcf15b4d);
const IID_IMMDEVICE_COLLECTION: GUID = GUID::from_u128(0x0bd7a1be_7a1a_44db_8397_cc5392387b5e);
const IID_IUNKNOWN: GUID = GUID::from_u128(0x00000000_0000_0000_c000_000000000046);

const AUDIO_SIGNALPROCESSINGMODE_DEFAULT: GUID =
    GUID::from_u128(0xc18e2f7e_933d_4965_b7d1_1eef228d2af3);
const KSDATAFORMAT_SUBTYPE_IEEE_FLOAT: GUID =
    GUID::from_u128(0x00000003_0000_0010_8000_00aa00389b71);

const APO_CONN_DESC_SIG: u32 = 0x4143_4453; // 'ADCS'
const APO_CONN_PROP_SIG: u32 = 0x4143_5053; // 'ACPS'
const BUFFER_VALID: u32 = 1;

const PKEY_SS_VAD_ROLE: PROPERTYKEY = PROPERTYKEY {
    fmtid: GUID::from_u128(0xf141e7cc_921b_466d_802f_879d6d4aec17),
    pid: 0,
};

// --- Exact Windows SDK APO ABI Structures ---

#[repr(C)]
#[derive(Clone, Copy)]
pub struct ApoInitBaseStruct {
    pub cb_size: u32,
    pub clsid: GUID,
}

#[repr(C)]
#[derive(Clone, Copy)]
pub struct ApoInitSystemEffects2 {
    pub apo_init: ApoInitBaseStruct,
    pub p_apo_endpoint_properties: *mut c_void,
    pub p_apo_system_effects_properties: *mut c_void,
    pub p_reserved: *mut c_void,
    pub p_device_collection: *mut c_void,
    pub n_software_io_device_in_collection: u32,
    pub n_software_io_connector_index: u32,
    pub audio_processing_mode: GUID,
    pub initialize_for_discovery_only: i32,
}

const _: () = assert!(std::mem::size_of::<ApoInitSystemEffects2>() == 0x58);

#[repr(C)]
struct ApoConnectionDescriptor {
    buf_type: u32,
    p_buffer: usize,
    max_frame_count: u32,
    p_format: *mut c_void,
    signature: u32,
}

#[repr(C)]
struct ApoConnectionProperty {
    p_buffer: usize,
    valid_frame_count: u32,
    buffer_flags: u32,
    signature: u32,
}

#[repr(C)]
struct UncompressedAudioFormat {
    guid_format_type: GUID,
    samples_per_frame: u32,
    bytes_per_sample_container: u32,
    valid_bits_per_sample: u32,
    frames_per_second: f32,
    channel_mask: u32,
}

#[repr(C, packed)]
#[derive(Clone, Copy)]
struct WaveFormatExtensiblePacked {
    w_format_tag: u16,
    n_channels: u16,
    n_samples_per_sec: u32,
    n_avg_bytes_per_sec: u32,
    n_block_align: u16,
    w_bits_per_sample: u16,
    cb_size: u16,
    w_valid_bits_per_sample: u16,
    dw_channel_mask: u32,
    sub_format: GUID,
}

// --- COM Vtable Definitions ---

#[repr(C)]
struct IClassFactoryVtbl {
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    create_instance: unsafe extern "system" fn(
        *mut c_void,
        *mut c_void,
        *const GUID,
        *mut *mut c_void,
    ) -> HRESULT,
    lock_server: unsafe extern "system" fn(*mut c_void, i32) -> HRESULT,
}

#[repr(C)]
struct IAudioProcessingObjectVtbl {
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    reset: unsafe extern "system" fn(*mut c_void) -> HRESULT,
    get_latency: unsafe extern "system" fn(*mut c_void, *mut i64) -> HRESULT,
    get_registration_properties: unsafe extern "system" fn(*mut c_void, *mut *mut c_void) -> HRESULT,
    initialize: unsafe extern "system" fn(*mut c_void, u32, *const u8) -> HRESULT,
    is_input_format_supported: unsafe extern "system" fn(
        *mut c_void,
        *mut c_void,
        *mut c_void,
        *mut *mut c_void,
    ) -> HRESULT,
    is_output_format_supported: unsafe extern "system" fn(
        *mut c_void,
        *mut c_void,
        *mut c_void,
        *mut *mut c_void,
    ) -> HRESULT,
    get_input_channel_count: unsafe extern "system" fn(*mut c_void, *mut u32) -> HRESULT,
}

#[repr(C)]
struct IAudioProcessingObjectConfigurationVtbl {
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    lock_for_process: unsafe extern "system" fn(
        *mut c_void,
        u32,
        *const *const ApoConnectionDescriptor,
        u32,
        *const *const ApoConnectionDescriptor,
    ) -> HRESULT,
    unlock_for_process: unsafe extern "system" fn(*mut c_void) -> HRESULT,
}

#[repr(C)]
struct IAudioProcessingObjectRTVtbl {
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    apo_process: unsafe extern "system" fn(
        *mut c_void,
        u32,
        *const *const ApoConnectionProperty,
        u32,
        *mut *mut ApoConnectionProperty,
    ),
    calc_input_frames: unsafe extern "system" fn(*mut c_void, u32) -> u32,
    calc_output_frames: unsafe extern "system" fn(*mut c_void, u32) -> u32,
}

// --- Custom Rust COM `IMMDeviceCollection` (single element) ---

#[repr(C)]
struct IMMDeviceCollectionCustomVtbl {
    query_interface: unsafe extern "system" fn(
        *mut SingleDeviceCollection,
        *const GUID,
        *mut *mut c_void,
    ) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut SingleDeviceCollection) -> u32,
    release: unsafe extern "system" fn(*mut SingleDeviceCollection) -> u32,
    get_count: unsafe extern "system" fn(*mut SingleDeviceCollection, *mut u32) -> HRESULT,
    item: unsafe extern "system" fn(
        *mut SingleDeviceCollection,
        u32,
        *mut *mut c_void,
    ) -> HRESULT,
}

#[repr(C)]
struct SingleDeviceCollection {
    vtbl: *const IMMDeviceCollectionCustomVtbl,
    ref_count: AtomicU32,
    device: IMMDevice,
}

static SINGLE_DEVICE_COLLECTION_VTBL: IMMDeviceCollectionCustomVtbl = IMMDeviceCollectionCustomVtbl {
    query_interface: sdc_query_interface,
    add_ref: sdc_add_ref,
    release: sdc_release,
    get_count: sdc_get_count,
    item: sdc_item,
};

unsafe extern "system" fn sdc_query_interface(
    this: *mut SingleDeviceCollection,
    riid: *const GUID,
    ppv: *mut *mut c_void,
) -> HRESULT {
    if ppv.is_null() || riid.is_null() {
        return HRESULT(-2147467261); // E_POINTER
    }
    let id = *riid;
    if id == IID_IUNKNOWN || id == IID_IMMDEVICE_COLLECTION {
        *ppv = this.cast();
        sdc_add_ref(this);
        S_OK
    } else {
        *ppv = std::ptr::null_mut();
        HRESULT(-2147467262) // E_NOINTERFACE
    }
}

unsafe extern "system" fn sdc_add_ref(this: *mut SingleDeviceCollection) -> u32 {
    (*this).ref_count.fetch_add(1, Ordering::Relaxed) + 1
}

unsafe extern "system" fn sdc_release(this: *mut SingleDeviceCollection) -> u32 {
    let prev = (*this).ref_count.fetch_sub(1, Ordering::Release);
    if prev == 1 {
        std::sync::atomic::fence(Ordering::Acquire);
        drop(Box::from_raw(this));
        0
    } else {
        prev - 1
    }
}

unsafe extern "system" fn sdc_get_count(
    _this: *mut SingleDeviceCollection,
    pc_devices: *mut u32,
) -> HRESULT {
    if pc_devices.is_null() {
        return HRESULT(-2147467261);
    }
    *pc_devices = 1;
    S_OK
}

unsafe extern "system" fn sdc_item(
    this: *mut SingleDeviceCollection,
    n_device: u32,
    pp_device: *mut *mut c_void,
) -> HRESULT {
    if pp_device.is_null() {
        return HRESULT(-2147467261);
    }
    if n_device != 0 {
        *pp_device = std::ptr::null_mut();
        return HRESULT(-2147024809); // E_INVALIDARG
    }
    use windows::core::Interface;
    let raw = (*this).device.as_raw();
    (*this).device.clone().into_raw(); // bumps refcount by 1 for caller
    *pp_device = raw;
    S_OK
}

// --- Custom Rust COM `IAudioMediaType` ---

#[repr(C)]
struct IAudioMediaTypeCustomVtbl {
    query_interface:
        unsafe extern "system" fn(*mut MemoryAudioMediaType, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut MemoryAudioMediaType) -> u32,
    release: unsafe extern "system" fn(*mut MemoryAudioMediaType) -> u32,
    is_compressed_format:
        unsafe extern "system" fn(*mut MemoryAudioMediaType, *mut i32) -> HRESULT,
    is_equal: unsafe extern "system" fn(
        *mut MemoryAudioMediaType,
        *mut c_void,
        *mut u32,
    ) -> HRESULT,
    get_audio_format: unsafe extern "system" fn(*mut MemoryAudioMediaType) -> *const WAVEFORMATEX,
    get_uncompressed_audio_format: unsafe extern "system" fn(
        *mut MemoryAudioMediaType,
        *mut UncompressedAudioFormat,
    ) -> HRESULT,
}

#[repr(C)]
struct MemoryAudioMediaType {
    vtbl: *const IAudioMediaTypeCustomVtbl,
    ref_count: AtomicU32,
    wfx: WaveFormatExtensiblePacked,
    uncompressed: UncompressedAudioFormat,
}

static MEMORY_AUDIO_MEDIA_TYPE_VTBL: IAudioMediaTypeCustomVtbl = IAudioMediaTypeCustomVtbl {
    query_interface: amt_query_interface,
    add_ref: amt_add_ref,
    release: amt_release,
    is_compressed_format: amt_is_compressed_format,
    is_equal: amt_is_equal,
    get_audio_format: amt_get_audio_format,
    get_uncompressed_audio_format: amt_get_uncompressed_audio_format,
};

impl MemoryAudioMediaType {
    fn new_f32(channels: u16, sample_rate: u32) -> *mut Self {
        let mask = match channels {
            1 => 0x4, // SPEAKER_FRONT_CENTER (or 0x1)
            2 => 0x3, // SPEAKER_FRONT_LEFT | SPEAKER_FRONT_RIGHT
            _ => (1u32 << channels.min(18)) - 1,
        };
        let block_align = channels * 4;
        let wfx = WaveFormatExtensiblePacked {
            w_format_tag: 0xFFFE,
            n_channels: channels,
            n_samples_per_sec: sample_rate,
            n_avg_bytes_per_sec: sample_rate * block_align as u32,
            n_block_align: block_align,
            w_bits_per_sample: 32,
            cb_size: 22,
            w_valid_bits_per_sample: 32,
            dw_channel_mask: mask,
            sub_format: KSDATAFORMAT_SUBTYPE_IEEE_FLOAT,
        };
        let uncompressed = UncompressedAudioFormat {
            guid_format_type: KSDATAFORMAT_SUBTYPE_IEEE_FLOAT,
            samples_per_frame: channels as u32,
            bytes_per_sample_container: 4,
            valid_bits_per_sample: 32,
            frames_per_second: sample_rate as f32,
            channel_mask: mask,
        };
        Box::into_raw(Box::new(Self {
            vtbl: &MEMORY_AUDIO_MEDIA_TYPE_VTBL,
            ref_count: AtomicU32::new(1),
            wfx,
            uncompressed,
        }))
    }
}

unsafe extern "system" fn amt_query_interface(
    this: *mut MemoryAudioMediaType,
    riid: *const GUID,
    ppv: *mut *mut c_void,
) -> HRESULT {
    if ppv.is_null() || riid.is_null() {
        return HRESULT(-2147467261);
    }
    let id = *riid;
    if id == IID_IUNKNOWN || id == IID_IAUDIO_MEDIA_TYPE {
        *ppv = this.cast();
        amt_add_ref(this);
        S_OK
    } else {
        *ppv = std::ptr::null_mut();
        HRESULT(-2147467262)
    }
}

unsafe extern "system" fn amt_add_ref(this: *mut MemoryAudioMediaType) -> u32 {
    (*this).ref_count.fetch_add(1, Ordering::Relaxed) + 1
}

unsafe extern "system" fn amt_release(this: *mut MemoryAudioMediaType) -> u32 {
    let prev = (*this).ref_count.fetch_sub(1, Ordering::Release);
    if prev == 1 {
        std::sync::atomic::fence(Ordering::Acquire);
        drop(Box::from_raw(this));
        0
    } else {
        prev - 1
    }
}

unsafe extern "system" fn amt_is_compressed_format(
    _this: *mut MemoryAudioMediaType,
    pf_compressed: *mut i32,
) -> HRESULT {
    if !pf_compressed.is_null() {
        *pf_compressed = 0;
    }
    S_OK
}

unsafe extern "system" fn amt_is_equal(
    _this: *mut MemoryAudioMediaType,
    _other: *mut c_void,
    pdw_flags: *mut u32,
) -> HRESULT {
    if !pdw_flags.is_null() {
        *pdw_flags = 0;
    }
    S_OK
}

unsafe extern "system" fn amt_get_audio_format(this: *mut MemoryAudioMediaType) -> *const WAVEFORMATEX {
    std::ptr::addr_of!((*this).wfx).cast::<WAVEFORMATEX>()
}

unsafe extern "system" fn amt_get_uncompressed_audio_format(
    this: *mut MemoryAudioMediaType,
    out: *mut UncompressedAudioFormat,
) -> HRESULT {
    if out.is_null() {
        return HRESULT(-2147467261);
    }
    std::ptr::copy_nonoverlapping(&(*this).uncompressed, out, 1);
    S_OK
}

// --- In-Process `Sonar.APO.dll` Mic APO Wrapper ---

struct RawComPtr(*mut c_void);

impl RawComPtr {
    unsafe fn release_raw(ptr: *mut c_void) {
        if !ptr.is_null() {
            let vtbl = *(ptr as *const *const *const c_void);
            let rel: unsafe extern "system" fn(*mut c_void) -> u32 =
                std::mem::transmute(*vtbl.add(2));
            rel(ptr);
        }
    }
}

impl Drop for RawComPtr {
    fn drop(&mut self) {
        unsafe { Self::release_raw(self.0) };
        self.0 = std::ptr::null_mut();
    }
}

type DllGetClassObjectFn =
    unsafe extern "system" fn(*const GUID, *const GUID, *mut *mut c_void) -> HRESULT;

struct DllHolder(HMODULE);

impl Drop for DllHolder {
    fn drop(&mut self) {
        if !self.0.is_invalid() && !self.0.0.is_null() {
            unsafe {
                let _ = FreeLibrary(self.0);
            }
        }
    }
}

struct MicApoProcessor {
    _dll: DllHolder,
    _apo: RawComPtr,
    cfg: RawComPtr,
    rt: RawComPtr,
    _in_fmt: *mut MemoryAudioMediaType,
    _out_fmt: *mut MemoryAudioMediaType,
    in_buf: Vec<f32>,
    out_buf: Vec<f32>,
    channels: usize,
    locked: bool,
}

impl MicApoProcessor {
    fn try_new(
        apo_dll: &Path,
        vad_capture_dev: &IMMDevice,
        input_dev: &IMMDevice,
        channels: u16,
    ) -> Result<Self, String> {
        use windows::core::Interface;

        let path_w = HSTRING::from(apo_dll.as_os_str());
        let hmod = unsafe {
            LoadLibraryExW(
                PCWSTR(path_w.as_ptr()),
                None,
                LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR | LOAD_LIBRARY_SEARCH_DEFAULT_DIRS,
            )
        }
        .map_err(|e| format!("LoadLibraryExW(Sonar.APO.dll) failed: {e}"))?;
        let dll = DllHolder(hmod);

        let proc = unsafe { GetProcAddress(hmod, PCSTR(b"DllGetClassObject\0".as_ptr())) }
            .ok_or_else(|| "DllGetClassObject missing in Sonar.APO.dll".to_string())?;
        let get_class_obj: DllGetClassObjectFn = unsafe { std::mem::transmute(proc) };

        let mut fac_raw: *mut c_void = std::ptr::null_mut();
        let hr_fac = unsafe {
            get_class_obj(
                &FX_MODE_MIC_ENDPOINT_CLSID,
                &IID_ICLASS_FACTORY,
                &mut fac_raw,
            )
        };
        if hr_fac.is_err() || fac_raw.is_null() {
            return Err(format!(
                "Sonar.APO.dll DllGetClassObject(Mic) failed: 0x{:08X}",
                hr_fac.0 as u32
            ));
        }
        let fac = RawComPtr(fac_raw);

        let mut mfx_raw: *mut c_void = std::ptr::null_mut();
        let hr_inst = unsafe {
            let vtbl = &*(*(fac.0 as *const *const IClassFactoryVtbl));
            (vtbl.create_instance)(fac.0, std::ptr::null_mut(), &APO_INTERFACE_MFX_MIC, &mut mfx_raw)
        };
        if hr_inst.is_err() || mfx_raw.is_null() {
            return Err(format!(
                "Sonar.APO.dll CreateInstance(Mic) failed: 0x{:08X}",
                hr_inst.0 as u32
            ));
        }
        let apo = RawComPtr(mfx_raw);

        let mut base_apo_raw: *mut c_void = std::ptr::null_mut();
        let hr_q0 = unsafe {
            let vtbl = &*(*(apo.0 as *const *const IAudioProcessingObjectVtbl));
            (vtbl.query_interface)(apo.0, &IID_IAUDIO_PROCESSING_OBJECT, &mut base_apo_raw)
        };
        if hr_q0.is_err() || base_apo_raw.is_null() {
            return Err(format!(
                "QueryInterface(IAudioProcessingObject) failed: 0x{:08X}",
                hr_q0.0 as u32
            ));
        }
        let base_apo = RawComPtr(base_apo_raw);

        let vad_props: IPropertyStore = unsafe { vad_capture_dev.OpenPropertyStore(STGM_READ) }
            .map_err(|e| format!("OpenPropertyStore(vad) failed: {e}"))?;
        let ep_props: Option<IPropertyStore> =
            unsafe { input_dev.OpenPropertyStore(STGM_READ) }.ok();

        let collection_raw = Box::into_raw(Box::new(SingleDeviceCollection {
            vtbl: &SINGLE_DEVICE_COLLECTION_VTBL,
            ref_count: AtomicU32::new(1),
            device: vad_capture_dev.clone(),
        }));
        let collection_guard = RawComPtr(collection_raw.cast());

        let init = ApoInitSystemEffects2 {
            apo_init: ApoInitBaseStruct {
                cb_size: std::mem::size_of::<ApoInitSystemEffects2>() as u32,
                clsid: IID_IAUDIO_PROCESSING_OBJECT,
            },
            p_apo_endpoint_properties: ep_props
                .as_ref()
                .map_or(std::ptr::null_mut(), |p| p.as_raw()),
            p_apo_system_effects_properties: vad_props.as_raw(),
            p_reserved: std::ptr::null_mut(),
            p_device_collection: collection_guard.0,
            n_software_io_device_in_collection: 0,
            n_software_io_connector_index: 0,
            audio_processing_mode: AUDIO_SIGNALPROCESSINGMODE_DEFAULT,
            initialize_for_discovery_only: 0,
        };

        let hr_init = unsafe {
            let vtbl = &*(*(base_apo.0 as *const *const IAudioProcessingObjectVtbl));
            (vtbl.initialize)(
                base_apo.0,
                std::mem::size_of::<ApoInitSystemEffects2>() as u32,
                (&init as *const ApoInitSystemEffects2).cast::<u8>(),
            )
        };
        if hr_init.is_err() {
            return Err(format!(
                "Mic APO Initialize failed: 0x{:08X}",
                hr_init.0 as u32
            ));
        }

        let mut cfg_raw: *mut c_void = std::ptr::null_mut();
        let hr_cfg = unsafe {
            let vtbl = &*(*(base_apo.0 as *const *const IAudioProcessingObjectVtbl));
            (vtbl.query_interface)(base_apo.0, &IID_IAUDIO_PROCESSING_OBJECT_CONFIG, &mut cfg_raw)
        };
        if hr_cfg.is_err() || cfg_raw.is_null() {
            return Err(format!(
                "QueryInterface(IAudioProcessingObjectConfiguration) failed: 0x{:08X}",
                hr_cfg.0 as u32
            ));
        }
        let cfg = RawComPtr(cfg_raw);

        let mut rt_raw: *mut c_void = std::ptr::null_mut();
        let hr_rt = unsafe {
            let vtbl = &*(*(base_apo.0 as *const *const IAudioProcessingObjectVtbl));
            (vtbl.query_interface)(base_apo.0, &IID_IAUDIO_PROCESSING_OBJECT_RT, &mut rt_raw)
        };
        if hr_rt.is_err() || rt_raw.is_null() {
            return Err(format!(
                "QueryInterface(IAudioProcessingObjectRT) failed: 0x{:08X}",
                hr_rt.0 as u32
            ));
        }
        let rt = RawComPtr(rt_raw);

        let in_fmt = MemoryAudioMediaType::new_f32(channels, SAMPLE_RATE);
        let out_fmt = MemoryAudioMediaType::new_f32(channels, SAMPLE_RATE);

        let sample_count = BLOCK_FRAMES as usize * channels as usize;
        let mut in_buf = vec![0.0f32; sample_count];
        let mut out_buf = vec![0.0f32; sample_count];

        let in_desc = ApoConnectionDescriptor {
            buf_type: 0,
            p_buffer: in_buf.as_mut_ptr() as usize,
            max_frame_count: BLOCK_FRAMES,
            p_format: in_fmt.cast(),
            signature: APO_CONN_DESC_SIG,
        };
        let out_desc = ApoConnectionDescriptor {
            buf_type: 0,
            p_buffer: out_buf.as_mut_ptr() as usize,
            max_frame_count: BLOCK_FRAMES,
            p_format: out_fmt.cast(),
            signature: APO_CONN_DESC_SIG,
        };
        let in_ptr: *const ApoConnectionDescriptor = &in_desc;
        let out_ptr: *const ApoConnectionDescriptor = &out_desc;

        let hr_lock = unsafe {
            let vtbl = &*(*(cfg.0 as *const *const IAudioProcessingObjectConfigurationVtbl));
            (vtbl.lock_for_process)(cfg.0, 1, &in_ptr, 1, &out_ptr)
        };
        if hr_lock.is_err() {
            unsafe {
                amt_release(in_fmt);
                amt_release(out_fmt);
            }
            return Err(format!(
                "Mic APO LockForProcess failed: 0x{:08X}",
                hr_lock.0 as u32
            ));
        }

        Ok(Self {
            _dll: dll,
            _apo: base_apo,
            cfg,
            rt,
            _in_fmt: in_fmt,
            _out_fmt: out_fmt,
            in_buf,
            out_buf,
            channels: channels as usize,
            locked: true,
        })
    }

    fn process_frames(&mut self, input: &[f32], output: &mut [f32], frames: u32) {
        let samples = frames as usize * self.channels;
        if samples == 0 || samples > self.in_buf.len() {
            return;
        }
        self.in_buf[..samples].copy_from_slice(&input[..samples]);

        let in_prop = ApoConnectionProperty {
            p_buffer: self.in_buf.as_ptr() as usize,
            valid_frame_count: frames,
            buffer_flags: BUFFER_VALID,
            signature: APO_CONN_PROP_SIG,
        };
        let mut out_prop = ApoConnectionProperty {
            p_buffer: self.out_buf.as_mut_ptr() as usize,
            valid_frame_count: frames,
            buffer_flags: BUFFER_VALID,
            signature: APO_CONN_PROP_SIG,
        };
        let in_ptr: *const ApoConnectionProperty = &in_prop;
        let mut out_ptr: *mut ApoConnectionProperty = &mut out_prop;

        unsafe {
            let vtbl = &*(*(self.rt.0 as *const *const IAudioProcessingObjectRTVtbl));
            (vtbl.apo_process)(self.rt.0, 1, &in_ptr, 1, &mut out_ptr);
        }
        output[..samples].copy_from_slice(&self.out_buf[..samples]);
    }
}

impl Drop for MicApoProcessor {
    fn drop(&mut self) {
        if self.locked {
            unsafe {
                let vtbl = &*(*(self.cfg.0 as *const *const IAudioProcessingObjectConfigurationVtbl));
                let _ = (vtbl.unlock_for_process)(self.cfg.0);
            }
            self.locked = false;
        }
        unsafe {
            if !self._in_fmt.is_null() {
                amt_release(self._in_fmt);
            }
            if !self._out_fmt.is_null() {
                amt_release(self._out_fmt);
            }
        }
    }
}

// --- Shared Pipe Config & Handle ---

#[derive(Debug, Clone, Default, PartialEq)]
struct MicPipeConfig {
    input_device_id: String,
    output_device_id: String,
    copy_device_id: String,
}

struct SharedMicState {
    config: Mutex<MicPipeConfig>,
    config_version: AtomicU32,
    output_gain_bits: AtomicU32,
    output_muted: AtomicBool,
    copy_gain_bits: AtomicU32,
    copy_muted: AtomicBool,
    recording: AtomicBool,
    recorded_pcm: Mutex<Vec<f32>>,
    stop_flag: AtomicBool,
}

pub struct MicPipeHandle {
    shared: Arc<SharedMicState>,
    worker: Option<JoinHandle<()>>,
}

impl MicPipeHandle {
    pub fn start() -> Self {
        let shared = Arc::new(SharedMicState {
            config: Mutex::new(MicPipeConfig::default()),
            config_version: AtomicU32::new(0),
            output_gain_bits: AtomicU32::new(1.0f32.to_bits()),
            output_muted: AtomicBool::new(false),
            copy_gain_bits: AtomicU32::new(1.0f32.to_bits()),
            copy_muted: AtomicBool::new(false),
            recording: AtomicBool::new(false),
            recorded_pcm: Mutex::new(Vec::new()),
            stop_flag: AtomicBool::new(false),
        });
        let s_clone = Arc::clone(&shared);
        let worker = thread::Builder::new()
            .name("sonar-mic-pipe".into())
            .spawn(move || mic_pipe_loop(s_clone))
            .ok();
        Self { shared, worker }
    }

    pub fn configure(
        &self,
        input_device_id: &str,
        output_device_id: &str,
        copy_device_id: Option<&str>,
    ) {
        let next = MicPipeConfig {
            input_device_id: input_device_id.to_string(),
            output_device_id: output_device_id.to_string(),
            copy_device_id: copy_device_id.unwrap_or("").to_string(),
        };
        if let Ok(mut guard) = self.shared.config.lock() {
            if *guard != next {
                *guard = next;
                self.shared.config_version.fetch_add(1, Ordering::SeqCst);
            }
        }
    }

    pub fn set_output_gain(&self, gain: f32) {
        self.shared
            .output_gain_bits
            .store(gain.clamp(0.0, 1.0).to_bits(), Ordering::Relaxed);
    }

    pub fn set_output_mute(&self, muted: bool) {
        self.shared.output_muted.store(muted, Ordering::Relaxed);
    }

    pub fn set_copy_gain(&self, gain: f32) {
        self.shared
            .copy_gain_bits
            .store(gain.clamp(0.0, 1.0).to_bits(), Ordering::Relaxed);
    }

    pub fn set_copy_mute(&self, muted: bool) {
        self.shared.copy_muted.store(muted, Ordering::Relaxed);
    }

    pub fn start_record(&self) {
        if let Ok(mut buf) = self.shared.recorded_pcm.lock() {
            buf.clear();
        }
        self.shared.recording.store(true, Ordering::SeqCst);
    }

    pub fn stop_record(&self) {
        self.shared.recording.store(false, Ordering::SeqCst);
    }

    pub fn recorded_stereo_48k(&self) -> Vec<f32> {
        self.shared
            .recorded_pcm
            .lock()
            .map(|b| b.clone())
            .unwrap_or_default()
    }

    pub fn stop(&mut self) {
        self.shared.stop_flag.store(true, Ordering::SeqCst);
        self.shared.config_version.fetch_add(1, Ordering::SeqCst);
        if let Some(h) = self.worker.take() {
            let _ = h.join();
        }
    }
}

impl Drop for MicPipeHandle {
    fn drop(&mut self) {
        self.stop();
    }
}

// --- WASAPI Audio Pump ---

struct ComMtaGuard(bool);

impl ComMtaGuard {
    fn enter() -> Self {
        let hr = unsafe { CoInitializeEx(None, COINIT_MULTITHREADED) };
        Self(hr.is_ok())
    }
}

impl Drop for ComMtaGuard {
    fn drop(&mut self) {
        if self.0 {
            unsafe { CoUninitialize() };
        }
    }
}

fn mic_pipe_loop(shared: Arc<SharedMicState>) {
    let _com = ComMtaGuard::enter();
    unsafe {
        let _ = SetThreadPriority(GetCurrentThread(), THREAD_PRIORITY_HIGHEST);
    }

    while !shared.stop_flag.load(Ordering::Relaxed) {
        let ver = shared.config_version.load(Ordering::SeqCst);
        let cfg = shared
            .config
            .lock()
            .map(|g| g.clone())
            .unwrap_or_default();

        if cfg.input_device_id.is_empty() {
            thread::sleep(Duration::from_millis(120));
            continue;
        }

        if let Err(_err) = run_active_pipe(&shared, &cfg, ver) {
            // Device disconnected or busy: wait briefly before retrying.
            for _ in 0..10 {
                if shared.stop_flag.load(Ordering::Relaxed)
                    || shared.config_version.load(Ordering::SeqCst) != ver
                {
                    break;
                }
                thread::sleep(Duration::from_millis(100));
            }
        }
    }
}

fn find_device_by_id(enumerator: &IMMDeviceEnumerator, id: &str) -> Result<IMMDevice, String> {
    let wide = HSTRING::from(id);
    unsafe { enumerator.GetDevice(PCWSTR(wide.as_ptr())) }
        .map_err(|e| format!("GetDevice({id}) failed: {e}"))
}

fn find_vad_role3_in_flow(
    enumerator: &IMMDeviceEnumerator,
    flow: windows::Win32::Media::Audio::EDataFlow,
) -> Option<IMMDevice> {
    let col = unsafe { enumerator.EnumAudioEndpoints(flow, DEVICE_STATE_ACTIVE) }.ok()?;
    let count = unsafe { col.GetCount() }.unwrap_or(0);
    for idx in 0..count {
        let Ok(dev) = (unsafe { col.Item(idx) }) else {
            continue;
        };
        if let Ok(store) = unsafe { dev.OpenPropertyStore(STGM_READ) } {
            if let Ok(prop) = unsafe { store.GetValue(&PKEY_SS_VAD_ROLE) } {
                if u32::try_from(&prop).ok() == Some(3) || prop.to_string().trim() == "3" {
                    return Some(dev);
                }
            }
        }
    }
    None
}

fn find_mic_capture_vad_device(enumerator: &IMMDeviceEnumerator) -> Option<IMMDevice> {
    find_vad_role3_in_flow(enumerator, eCapture)
}

fn find_mic_render_vad_device(enumerator: &IMMDeviceEnumerator) -> Option<IMMDevice> {
    find_vad_role3_in_flow(enumerator, eRender)
}

fn init_shared_client_48k_f32(
    dev: &IMMDevice,
    channels: u16,
    event_driven: bool,
) -> Result<(IAudioClient, u32), String> {
    let client: IAudioClient = unsafe { dev.Activate(CLSCTX_ALL, None) }
        .map_err(|e| format!("Activate IAudioClient failed: {e}"))?;

    let block_align = channels * 4;
    let wfx = WaveFormatExtensiblePacked {
        w_format_tag: 0xFFFE,
        n_channels: channels,
        n_samples_per_sec: SAMPLE_RATE,
        n_avg_bytes_per_sec: SAMPLE_RATE * block_align as u32,
        n_block_align: block_align,
        w_bits_per_sample: 32,
        cb_size: 22,
        w_valid_bits_per_sample: 32,
        dw_channel_mask: if channels == 1 { 0x4 } else { 0x3 },
        sub_format: KSDATAFORMAT_SUBTYPE_IEEE_FLOAT,
    };

    let mut flags = AUDCLNT_STREAMFLAGS_AUTOCONVERTPCM | AUDCLNT_STREAMFLAGS_SRC_DEFAULT_QUALITY;
    if event_driven {
        flags |= AUDCLNT_STREAMFLAGS_EVENTCALLBACK;
    }
    let hns_duration = 400_000i64; // 40 ms buffer
    unsafe {
        client
            .Initialize(
                AUDCLNT_SHAREMODE_SHARED,
                flags,
                hns_duration,
                0,
                std::ptr::addr_of!(wfx).cast::<WAVEFORMATEX>(),
                None,
            )
            .map_err(|e| format!("IAudioClient::Initialize failed: {e}"))?;
    }
    let buf_frames = unsafe { client.GetBufferSize() }.unwrap_or(1920);
    Ok((client, buf_frames))
}

fn read_mix_channels(dev: &IMMDevice) -> u16 {
    let Ok(client) = (unsafe { dev.Activate::<IAudioClient>(CLSCTX_ALL, None) }) else {
        return 2;
    };
    let Ok(pwfx) = (unsafe { client.GetMixFormat() }) else {
        return 2;
    };
    if pwfx.is_null() {
        return 2;
    }
    let ch = unsafe {
        let n = std::ptr::addr_of!((*pwfx).nChannels).read_unaligned();
        CoTaskMemFree(Some(pwfx.cast()));
        n
    };
    ch.clamp(1, 2)
}

fn run_active_pipe(
    shared: &Arc<SharedMicState>,
    cfg: &MicPipeConfig,
    cfg_ver: u32,
) -> Result<(), String> {
    let enumerator: IMMDeviceEnumerator =
        unsafe { CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL) }
            .map_err(|e| format!("MMDeviceEnumerator failed: {e}"))?;

    let in_dev = find_device_by_id(&enumerator, &cfg.input_device_id)?;
    let out_dev = if cfg.output_device_id.is_empty() {
        find_mic_render_vad_device(&enumerator)
            .ok_or_else(|| "Mic VAD render endpoint is currently idle/hidden".to_string())?
    } else {
        find_device_by_id(&enumerator, &cfg.output_device_id)?
    };
    let copy_dev = if !cfg.copy_device_id.is_empty() {
        find_device_by_id(&enumerator, &cfg.copy_device_id).ok()
    } else {
        None
    };

    let channels = read_mix_channels(&out_dev);
    let (cap_client, _) = init_shared_client_48k_f32(&in_dev, channels, true)?;
    let cap_service: IAudioCaptureClient = unsafe { cap_client.GetService() }
        .map_err(|e| format!("GetService(IAudioCaptureClient) failed: {e}"))?;

    let ev_handle = unsafe { CreateEventW(None, false, false, None) }
        .map_err(|e| format!("CreateEventW failed: {e}"))?;
    if let Err(e) = unsafe { cap_client.SetEventHandle(ev_handle) } {
        unsafe {
            let _ = CloseHandle(ev_handle);
        }
        return Err(format!("SetEventHandle failed: {e}"));
    }

    let (ren_client, ren_buf_frames) = init_shared_client_48k_f32(&out_dev, channels, false)?;
    let ren_service: IAudioRenderClient = unsafe { ren_client.GetService() }
        .map_err(|e| format!("GetService(IAudioRenderClient) failed: {e}"))?;

    let copy_pair = copy_dev.and_then(|d| {
        let (c, bf) = init_shared_client_48k_f32(&d, channels, false).ok()?;
        let r: IAudioRenderClient = unsafe { c.GetService() }.ok()?;
        Some((c, r, bf))
    });

    let mut apo = if let (Some(dll), Some(vad_cap)) = (
        super::paths::find_apo_dll(),
        find_mic_capture_vad_device(&enumerator),
    ) {
        MicApoProcessor::try_new(&dll, &vad_cap, &in_dev, channels).ok()
    } else {
        None
    };

    unsafe {
        let _ = cap_client.Start();
        let _ = ren_client.Start();
        if let Some((ref cc, _, _)) = copy_pair {
            let _ = cc.Start();
        }
    }

    let ch = channels as usize;
    let block_samples = BLOCK_FRAMES as usize * ch;
    let mut ring: Vec<f32> = Vec::with_capacity(block_samples * 4);
    let mut processed = vec![0.0f32; block_samples];
    let mut last_idle = Instant::now();

    while !shared.stop_flag.load(Ordering::Relaxed)
        && shared.config_version.load(Ordering::Relaxed) == cfg_ver
    {
        let wait = unsafe { WaitForSingleObject(ev_handle, 50) };
        if wait != WAIT_OBJECT_0 && last_idle.elapsed() > Duration::from_millis(250) {
            last_idle = Instant::now();
        }

        loop {
            let pkt_len = unsafe { cap_service.GetNextPacketSize() }.unwrap_or(0);
            if pkt_len == 0 {
                break;
            }
            let mut data_ptr: *mut u8 = std::ptr::null_mut();
            let mut num_frames = 0u32;
            let mut flags = 0u32;
            let hr = unsafe {
                cap_service.GetBuffer(&mut data_ptr, &mut num_frames, &mut flags, None, None)
            };
            if hr.is_err() {
                break;
            }
            let sample_cnt = num_frames as usize * ch;
            if (flags & 0x2) != 0 || data_ptr.is_null() {
                ring.extend(std::iter::repeat_n(0.0f32, sample_cnt));
            } else {
                let slice =
                    unsafe { std::slice::from_raw_parts(data_ptr.cast::<f32>(), sample_cnt) };
                ring.extend_from_slice(slice);
            }
            let _ = unsafe { cap_service.ReleaseBuffer(num_frames) };
        }

        while ring.len() >= block_samples {
            if let Some(ref mut proc) = apo {
                proc.process_frames(&ring[..block_samples], &mut processed, BLOCK_FRAMES);
            } else {
                processed.copy_from_slice(&ring[..block_samples]);
            }
            ring.drain(..block_samples);

            let out_muted = shared.output_muted.load(Ordering::Relaxed);
            let out_gain = if out_muted {
                0.0
            } else {
                f32::from_bits(shared.output_gain_bits.load(Ordering::Relaxed))
            };

            if shared.recording.load(Ordering::Relaxed) {
                if let Ok(mut rec) = shared.recorded_pcm.lock() {
                    if rec.len() < MAX_RECORD_SAMPLES {
                        if ch == 1 {
                            for &s in &processed {
                                rec.push(s);
                                rec.push(s);
                            }
                        } else {
                            rec.extend_from_slice(&processed);
                        }
                    }
                }
            }

            write_render_frames(
                &ren_client,
                &ren_service,
                ren_buf_frames,
                &processed,
                BLOCK_FRAMES,
                ch,
                out_gain,
            );

            if let Some((ref cc, ref cr, cbf)) = copy_pair {
                let copy_muted = shared.copy_muted.load(Ordering::Relaxed);
                let copy_gain = if copy_muted {
                    0.0
                } else {
                    f32::from_bits(shared.copy_gain_bits.load(Ordering::Relaxed))
                };
                write_render_frames(cc, cr, cbf, &processed, BLOCK_FRAMES, ch, copy_gain);
            }
        }
    }

    unsafe {
        let _ = cap_client.Stop();
        let _ = ren_client.Stop();
        if let Some((ref cc, _, _)) = copy_pair {
            let _ = cc.Stop();
        }
        let _ = CloseHandle(ev_handle);
    }
    Ok(())
}

fn write_render_frames(
    client: &IAudioClient,
    render: &IAudioRenderClient,
    buf_frames: u32,
    samples: &[f32],
    frames: u32,
    ch: usize,
    gain: f32,
) {
    let padding = unsafe { client.GetCurrentPadding() }.unwrap_or(0);
    let avail = buf_frames.saturating_sub(padding);
    if avail < frames {
        return;
    }
    let Ok(dst) = (unsafe { render.GetBuffer(frames) }) else {
        return;
    };
    let count = frames as usize * ch;
    let out_slice = unsafe { std::slice::from_raw_parts_mut(dst.cast::<f32>(), count) };
    if gain == 0.0 {
        out_slice.fill(0.0);
    } else if (gain - 1.0).abs() < 1e-6 {
        out_slice.copy_from_slice(&samples[..count]);
    } else {
        for (d, &s) in out_slice.iter_mut().zip(samples[..count].iter()) {
            *d = s * gain;
        }
    }
    let _ = unsafe { render.ReleaseBuffer(frames, 0) };
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn apo_init_struct_size_is_0x58() {
        assert_eq!(std::mem::size_of::<ApoInitBaseStruct>(), 20);
        assert_eq!(std::mem::size_of::<ApoInitSystemEffects2>(), 0x58);
        assert_eq!(std::mem::size_of::<ApoConnectionProperty>(), 24);
        assert_eq!(std::mem::size_of::<ApoConnectionDescriptor>(), 40);
    }
}
