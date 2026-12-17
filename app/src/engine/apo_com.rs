//! Direct Rust COM client for `Sonar.APOAPI.dll` (`IBasicControl`, `IStore`, `ISetting`).
//!
//! Replaces the external .NET audio repository layer by instantiating
//! `BasicControlClass` (`{DEA05346-7BE3-4DB0-AE9F-14423648EA7B}`) directly
//! via `DllGetClassObject` (or `CoCreateInstance` fallback) for all 5 Sonar repositories.

use crate::model::{Filter, FilterType, PresetData, Role};
use std::collections::HashMap;
use std::ffi::c_void;
use std::path::Path;
use windows::core::{BSTR, GUID, HRESULT, HSTRING, Interface, PCWSTR};
use windows::Win32::Foundation::{FreeLibrary, HMODULE, S_OK};
use windows::Win32::System::Com::{
    CoCreateInstance, CoInitializeEx, CoUninitialize, CLSCTX_INPROC_SERVER, COINIT_MULTITHREADED,
};
use windows::Win32::System::LibraryLoader::{
    GetProcAddress, LoadLibraryExW, LOAD_LIBRARY_SEARCH_DEFAULT_DIRS,
    LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR,
};

const CLSID_BASIC_CONTROL: GUID = GUID::from_u128(0xdea05346_7be3_4db0_ae9f_14423648ea7b);
const IID_ICLASS_FACTORY: GUID = GUID::from_u128(0x00000001_0000_0000_c000_000000000046);
const IID_IBASIC_CONTROL: GUID = GUID::from_u128(0x40076c40_0e9c_4d14_9cf6_34839a766b8a);

/// Exact `SonarAPOSettingsControl.ESetting` enum values verified from `Interop.SonarAPOSettingsControl.dll`.
#[allow(dead_code)]
pub mod esetting {
    pub const RENDER_BATCH_WRITE_STATE: i32 = 0;
    pub const CAPTURE_BATCH_WRITE_STATE: i32 = 1;
    pub const RENDER_STATE: i32 = 4;
    pub const CAPTURE_STATE: i32 = 5;

    pub const COMPRESSOR_STATE: i32 = 6;
    pub const COMPRESSOR_LEVEL: i32 = 7;
    pub const COMPRESSOR1_THRESHOLD_DB: i32 = 17;
    pub const COMPRESSOR2_THRESHOLD_DB: i32 = 23;

    pub const BASS_BOOST_STATE: i32 = 44;
    pub const BASS_BOOST_GAIN_DB: i32 = 45;

    pub const NOISE_GATE_STATE: i32 = 56;
    pub const NOISE_GATE_AUTO_THRESHOLD: i32 = 57;
    pub const NOISE_GATE_OFFSET_DB: i32 = 58;
    pub const NOISE_GATE_THRESHOLD_DB: i32 = 59;

    pub const CAPTURE_AMBIENT_NR_STATE: i32 = 63;
    pub const CAPTURE_AMBIENT_NR_RATE: i32 = 64;

    pub const CAPTURE_COMPRESSOR_STATE: i32 = 72;
    pub const CAPTURE_COMPRESSOR_LEVEL: i32 = 73;

    pub const VIRTUAL_SURROUND_STATE: i32 = 79;
    pub const REVERB_GAIN_DB: i32 = 81;

    pub const TREBLE_BOOST_STATE: i32 = 99;
    pub const TREBLE_BOOST_GAIN_DB: i32 = 100;

    pub const PARAMETRIC_EQ_STATE: i32 = 108;
    // Render filters 1..10 occupy 109..=158 (5 settings each: State, FreqHz, Q, GainDb, Type).

    pub const IMPACT_NR_STATE: i32 = 161;
    pub const IMPACT_NR_AGGRESSIVENESS: i32 = 162;

    pub const STREAM_REDIR_STATE: i32 = 163;
    pub const STREAM_REDIR_DEV: i32 = 164;

    pub const MID_BOOST_STATE: i32 = 165;
    pub const MID_BOOST_GAIN_DB: i32 = 166;
    pub const GENERAL_GAIN_DB: i32 = 169;

    pub const CHATMIX_GAIN_LIN: i32 = 183;
    pub const CAPTURE_CHATMIX_GAIN_LIN: i32 = 184;

    pub const NOISE_CANCELING_STATE: i32 = 185;
    pub const NOISE_CANCELING_MIX_FACTOR: i32 = 186;

    pub const CHANNEL_POS_FL: i32 = 187;
    pub const CHANNEL_POS_FR: i32 = 188;
    pub const CHANNEL_POS_CENTER: i32 = 189;
    pub const CHANNEL_POS_SUB: i32 = 190;
    pub const CHANNEL_POS_RL: i32 = 191;
    pub const CHANNEL_POS_RR: i32 = 192;
    pub const CHANNEL_POS_SL: i32 = 193;
    pub const CHANNEL_POS_SR: i32 = 194;

    // NOTE: Side channels precede Rear channels for GainDB in SonarAPOSettingsControl.ESetting!
    pub const GAIN_DB_FL: i32 = 195;
    pub const GAIN_DB_FR: i32 = 196;
    pub const GAIN_DB_CENTER: i32 = 197;
    pub const GAIN_DB_SUB: i32 = 198;
    pub const GAIN_DB_SL: i32 = 199;
    pub const GAIN_DB_SR: i32 = 200;
    pub const GAIN_DB_RL: i32 = 201;
    pub const GAIN_DB_RR: i32 = 202;

    pub const ADVANCED_SURROUND_STATE: i32 = 203;
    pub const AEC_STATE: i32 = 204;
    pub const AEC_GAME_DEV: i32 = 205;
    pub const AEC_CHAT_DEV: i32 = 206;
    pub const AEC_MEDIA_DEV: i32 = 207;
    pub const AEC_AUX_DEV: i32 = 208;
    pub const FORM_FACTOR: i32 = 209;

    pub const STREAM_REDIR_STATE2: i32 = 210;
    pub const STREAM_REDIR_DEV2: i32 = 211;
    pub const STREAM_REDIR_GAIN_LIN: i32 = 212;
    pub const STREAM_REDIR_MUTE: i32 = 213;
    pub const STREAM_REDIR_GAIN_LIN2: i32 = 214;
    pub const STREAM_REDIR_MUTE2: i32 = 215;

    pub const CAPTURE_PARAMETRIC_EQ_STATE: i32 = 216;
    // Capture filters 1..10 occupy 217..=266 (5 settings each: State, FreqHz, Q, GainDb, Type).

    pub const CAPTURE_STREAM_REDIR_STATE: i32 = 269;
    pub const CAPTURE_STREAM_REDIR_DEV: i32 = 270;
    pub const CAPTURE_STREAM_REDIR_STATE2: i32 = 271;
    pub const CAPTURE_STREAM_REDIR_DEV2: i32 = 272;
    pub const CAPTURE_STREAM_REDIR_GAIN_LIN: i32 = 273;
    pub const CAPTURE_STREAM_REDIR_MUTE: i32 = 274;
    pub const CAPTURE_STREAM_REDIR_GAIN_LIN2: i32 = 275;
    pub const CAPTURE_STREAM_REDIR_MUTE2: i32 = 276;
}

// --- Raw COM dual-interface vtable definitions ---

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
struct IBasicControlVtbl {
    // 0..2 IUnknown
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    // 3..6 IDispatch
    _get_type_info_count: *const c_void,
    _get_type_info: *const c_void,
    _get_ids_of_names: *const c_void,
    _invoke: *const c_void,
    // 7..19 custom methods 0..12
    _m0_get_stream_count: *const c_void,
    _m1_get_application_count: *const c_void,
    _m2_get_application: *const c_void,
    _m3_add_application: *const c_void,
    _m4_remove_application: *const c_void,
    _m5_open_application: *const c_void,
    _m6_open_default_application: *const c_void,
    _m7_get_profile_count: *const c_void,
    _m8_get_profile: *const c_void,
    _m9_add_profile: *const c_void,
    _m10_remove_profile: *const c_void,
    _m11_open_profile: *const c_void,
    _m12_open_default_profile: *const c_void,
    // 20 (custom 13): OpenStore
    open_store: unsafe extern "system" fn(*mut c_void, *mut *mut c_void) -> HRESULT,
    // 21..40 custom methods 14..33
    _m14_get_setting_source: *const c_void,
    _m15_get_vu_meter_energy: *const c_void,
    _m16_get_form_factor_override: *const c_void,
    _m17_set_form_factor_override: *const c_void,
    _m18_register_notification_client: *const c_void,
    _m19_unregister_notification_client: *const c_void,
    _m20_open_application_by_id: *const c_void,
    _m21_duplicate_profile: *const c_void,
    _m22_open_eq_preset_store: *const c_void,
    _m23_add_eq_preset: *const c_void,
    _m24_get_capture_eq_preset_count: *const c_void,
    _m25_get_capture_eq_preset_name: *const c_void,
    _m26_set_current_capture_eq_preset: *const c_void,
    _m27_get_current_capture_eq_preset: *const c_void,
    _m28_set_use_global_profile: *const c_void,
    _m29_get_use_global_profile: *const c_void,
    _m30_add_profile_from_guid: *const c_void,
    _m31_set_global_profile: *const c_void,
    _m32_get_global_profile: *const c_void,
    _m33_add_application_with_id: *const c_void,
    // 41 (custom 34): Initialize
    initialize: unsafe extern "system" fn(*mut c_void, *const u16) -> HRESULT,
}

#[repr(C)]
struct IStoreVtbl {
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    _get_type_info_count: *const c_void,
    _get_type_info: *const c_void,
    _get_ids_of_names: *const c_void,
    _invoke: *const c_void,
    // 7..9
    get_setting_count: unsafe extern "system" fn(*mut c_void, *mut i32) -> HRESULT,
    get_setting: unsafe extern "system" fn(*mut c_void, i32, *mut *mut c_void) -> HRESULT,
    open_setting: unsafe extern "system" fn(*mut c_void, i32, *mut *mut c_void) -> HRESULT,
}

#[repr(C)]
struct ISettingVtbl {
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    _get_type_info_count: *const c_void,
    _get_type_info: *const c_void,
    _get_ids_of_names: *const c_void,
    _invoke: *const c_void,
    // 7..16 custom 0..9
    _m0_get_setting: *const c_void,
    _m1_get_type: *const c_void,
    _m2_get_state: *const c_void,
    _m3_get_class: *const c_void,
    _m4_get_device: *const c_void,
    _m5_get_source: *const c_void,
    _m6_get_name: *const c_void,
    _m7_get_bool_traits: *const c_void,
    _m8_get_long_traits: *const c_void,
    get_float_traits:
        unsafe extern "system" fn(*mut c_void, *mut f32, *mut f32, *mut f32) -> HRESULT,
    // 17..20 custom 10..13
    get_bool_setting: unsafe extern "system" fn(*mut c_void, *mut i16) -> HRESULT,
    get_long_setting: unsafe extern "system" fn(*mut c_void, *mut i32) -> HRESULT,
    get_float_setting: unsafe extern "system" fn(*mut c_void, *mut f32) -> HRESULT,
    get_string_setting: unsafe extern "system" fn(*mut c_void, *mut *mut u16) -> HRESULT,
    // 21..24 custom 14..17
    _m14_get_flt_array: *const c_void,
    _m15_get_flt_couple_array: *const c_void,
    _m16_get_string_array: *const c_void,
    _m17_get_byte_array: *const c_void,
    // 25..28 custom 18..21
    set_bool_setting: unsafe extern "system" fn(*mut c_void, i16) -> HRESULT,
    set_long_setting: unsafe extern "system" fn(*mut c_void, i32) -> HRESULT,
    set_float_setting: unsafe extern "system" fn(*mut c_void, f32) -> HRESULT,
    set_string_setting: unsafe extern "system" fn(*mut c_void, *const u16) -> HRESULT,
}

struct ComObj(*mut c_void);

unsafe impl Send for ComObj {}

impl ComObj {
    unsafe fn release_ptr(ptr: *mut c_void) {
        if !ptr.is_null() {
            let vtbl = *(ptr as *const *const *const c_void);
            let rel: unsafe extern "system" fn(*mut c_void) -> u32 =
                std::mem::transmute(*vtbl.add(2));
            rel(ptr);
        }
    }
}

impl Drop for ComObj {
    fn drop(&mut self) {
        unsafe { Self::release_ptr(self.0) };
        self.0 = std::ptr::null_mut();
    }
}

pub struct ApoRepo {
    _control: ComObj,
    store: ComObj,
    settings_cache: HashMap<i32, ComObj>,
}

impl ApoRepo {
    fn setting(&mut self, id: i32) -> Result<*mut c_void, String> {
        if let Some(cached) = self.settings_cache.get(&id) {
            return Ok(cached.0);
        }
        let mut raw: *mut c_void = std::ptr::null_mut();
        let hr = unsafe {
            let vtbl = &*(*(self.store.0 as *const *const IStoreVtbl));
            (vtbl.open_setting)(self.store.0, id, &mut raw)
        };
        if hr.is_err() || raw.is_null() {
            return Err(format!("OpenSetting({id}) failed: 0x{:08X}", hr.0 as u32));
        }
        self.settings_cache.insert(id, ComObj(raw));
        Ok(raw)
    }

    pub fn setting_count(&self) -> Result<i32, String> {
        let mut cnt = 0i32;
        let hr = unsafe {
            let vtbl = &*(*(self.store.0 as *const *const IStoreVtbl));
            (vtbl.get_setting_count)(self.store.0, &mut cnt)
        };
        if hr.is_err() {
            return Err(format!("GetSettingCount failed: 0x{:08X}", hr.0 as u32));
        }
        Ok(cnt)
    }

    #[allow(dead_code)]
    pub fn get_bool(&mut self, id: i32) -> Result<bool, String> {
        let s = self.setting(id)?;
        let mut v = 0i16;
        let hr = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.get_bool_setting)(s, &mut v)
        };
        if hr.is_err() {
            return Err(format!("GetBoolSetting({id}) failed: 0x{:08X}", hr.0 as u32));
        }
        Ok(v != 0)
    }

    pub fn set_bool(&mut self, id: i32, val: bool) -> Result<(), String> {
        let s = self.setting(id)?;
        let vb = if val { -1i16 } else { 0i16 };
        let hr = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.set_bool_setting)(s, vb)
        };
        if hr.is_err() {
            return Err(format!("SetBoolSetting({id}, {val}) failed: 0x{:08X}", hr.0 as u32));
        }
        Ok(())
    }

    #[allow(dead_code)]
    pub fn get_i32(&mut self, id: i32) -> Result<i32, String> {
        let s = self.setting(id)?;
        let mut v = 0i32;
        let hr = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.get_long_setting)(s, &mut v)
        };
        if hr.is_err() {
            return Err(format!("GetLongSetting({id}) failed: 0x{:08X}", hr.0 as u32));
        }
        Ok(v)
    }

    pub fn set_i32(&mut self, id: i32, val: i32) -> Result<(), String> {
        let s = self.setting(id)?;
        let hr = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.set_long_setting)(s, val)
        };
        if hr.is_err() {
            return Err(format!("SetLongSetting({id}, {val}) failed: 0x{:08X}", hr.0 as u32));
        }
        Ok(())
    }

    pub fn get_f32(&mut self, id: i32) -> Result<f32, String> {
        let s = self.setting(id)?;
        let mut v = 0.0f32;
        let hr = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.get_float_setting)(s, &mut v)
        };
        if hr.is_err() {
            return Err(format!("GetFloatSetting({id}) failed: 0x{:08X}", hr.0 as u32));
        }
        Ok(v)
    }

    pub fn set_f32(&mut self, id: i32, val: f32) -> Result<(), String> {
        let s = self.setting(id)?;
        let mut clamped = if val.is_finite() { val } else { 0.0 };
        let (mut def_v, mut min_v, mut max_v) = (0.0f32, 0.0f32, 0.0f32);
        let traits_ok = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.get_float_traits)(s, &mut def_v, &mut min_v, &mut max_v).is_ok()
        };
        if traits_ok && min_v <= max_v && min_v.is_finite() && max_v.is_finite() {
            clamped = clamped.clamp(min_v, max_v);
        }
        let hr = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.set_float_setting)(s, clamped)
        };
        if hr.is_err() {
            return Err(format!(
                "SetFloatSetting({id}, {clamped}) failed: 0x{:08X}",
                hr.0 as u32
            ));
        }
        Ok(())
    }

    #[allow(dead_code)]
    pub fn get_string(&mut self, id: i32) -> Result<String, String> {
        let s = self.setting(id)?;
        let mut raw_bstr: *mut u16 = std::ptr::null_mut();
        let hr = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.get_string_setting)(s, &mut raw_bstr)
        };
        if hr.is_err() {
            return Err(format!(
                "GetStringSetting({id}) failed: 0x{:08X}",
                hr.0 as u32
            ));
        }
        if raw_bstr.is_null() {
            return Ok(String::new());
        }
        let bstr = unsafe { BSTR::from_raw(raw_bstr) };
        Ok(bstr.to_string())
    }

    pub fn set_string(&mut self, id: i32, val: &str) -> Result<(), String> {
        let s = self.setting(id)?;
        let bstr = BSTR::from(val);
        let hr = unsafe {
            let vtbl = &*(*(s as *const *const ISettingVtbl));
            (vtbl.set_string_setting)(s, bstr.as_ptr())
        };
        if hr.is_err() {
            return Err(format!(
                "SetStringSetting({id}) failed: 0x{:08X}",
                hr.0 as u32
            ));
        }
        Ok(())
    }
}

type DllGetClassObjectFn =
    unsafe extern "system" fn(*const GUID, *const GUID, *mut *mut c_void) -> HRESULT;

struct DllGuard(HMODULE);

unsafe impl Send for DllGuard {}

impl Drop for DllGuard {
    fn drop(&mut self) {
        if !self.0.is_invalid() && !self.0.0.is_null() {
            unsafe {
                let _ = FreeLibrary(self.0);
            }
        }
    }
}

pub struct ApoController {
    _dll: Option<DllGuard>,
    repos: HashMap<&'static str, ApoRepo>,
}

impl ApoController {
    /// Load `Sonar.APOAPI.dll` (bundled copy first, DriverStore fallback) and
    /// initialize all 5 Sonar APO repositories (`Game`, `ChatRender`, `ChatCapture`, `Media`, `Aux`).
    pub fn connect() -> Result<Self, String> {
        let dll_path = super::paths::find_apoapi_dll();
        Self::connect_with_dll(dll_path.as_deref())
    }

    pub fn connect_with_dll(dll_path: Option<&Path>) -> Result<Self, String> {
        let mut dll_guard: Option<DllGuard> = None;
        let mut factory: Option<ComObj> = None;

        if let Some(path) = dll_path {
            if path.is_file() {
                let path_w = HSTRING::from(path.as_os_str());
                if let Ok(hmod) = unsafe {
                    LoadLibraryExW(
                        PCWSTR(path_w.as_ptr()),
                        None,
                        LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR | LOAD_LIBRARY_SEARCH_DEFAULT_DIRS,
                    )
                } {
                    let guard = DllGuard(hmod);
                    let proc = unsafe {
                        GetProcAddress(
                            hmod,
                            windows::core::PCSTR(b"DllGetClassObject\0".as_ptr()),
                        )
                    };
                    if let Some(func) = proc {
                        let get_class_obj: DllGetClassObjectFn = unsafe { std::mem::transmute(func) };
                        let mut fac_ptr: *mut c_void = std::ptr::null_mut();
                        let hr = unsafe {
                            get_class_obj(&CLSID_BASIC_CONTROL, &IID_ICLASS_FACTORY, &mut fac_ptr)
                        };
                        if hr == S_OK && !fac_ptr.is_null() {
                            factory = Some(ComObj(fac_ptr));
                            dll_guard = Some(guard);
                        }
                    }
                }
            }
        }

        let repo_names = ["Game", "ChatRender", "ChatCapture", "Media", "Aux"];
        let mut repos = HashMap::new();

        for repo_name in repo_names {
            let ctrl_ptr: *mut c_void = if let Some(ref fac) = factory {
                let mut raw: *mut c_void = std::ptr::null_mut();
                let hr = unsafe {
                    let vtbl = &*(*(fac.0 as *const *const IClassFactoryVtbl));
                    (vtbl.create_instance)(fac.0, std::ptr::null_mut(), &IID_IBASIC_CONTROL, &mut raw)
                };
                if hr.is_err() || raw.is_null() {
                    return Err(format!(
                        "IClassFactory::CreateInstance failed for {repo_name}: 0x{:08X}",
                        hr.0 as u32
                    ));
                }
                raw
            } else {
                let obj: windows::core::IUnknown = unsafe {
                    CoCreateInstance(&CLSID_BASIC_CONTROL, None, CLSCTX_INPROC_SERVER)
                }
                .map_err(|e| format!("CoCreateInstance(BasicControl) failed: {e}"))?;
                let mut raw: *mut c_void = std::ptr::null_mut();
                let hr = unsafe { obj.query(&IID_IBASIC_CONTROL, &mut raw) };
                if hr.is_err() || raw.is_null() {
                    return Err(format!(
                        "QueryInterface(IBasicControl) failed: 0x{:08X}",
                        hr.0 as u32
                    ));
                }
                raw
            };

            let ctrl = ComObj(ctrl_ptr);
            let repo_bstr = BSTR::from(repo_name);
            let hr_init = unsafe {
                let vtbl = &*(*(ctrl.0 as *const *const IBasicControlVtbl));
                (vtbl.initialize)(ctrl.0, repo_bstr.as_ptr())
            };
            if hr_init.is_err() {
                return Err(format!(
                    "IBasicControl::Initialize({repo_name}) failed: 0x{:08X}",
                    hr_init.0 as u32
                ));
            }

            let mut store_ptr: *mut c_void = std::ptr::null_mut();
            let hr_store = unsafe {
                let vtbl = &*(*(ctrl.0 as *const *const IBasicControlVtbl));
                (vtbl.open_store)(ctrl.0, &mut store_ptr)
            };
            if hr_store.is_err() || store_ptr.is_null() {
                return Err(format!(
                    "IBasicControl::OpenStore({repo_name}) failed: 0x{:08X}",
                    hr_store.0 as u32
                ));
            }

            repos.insert(
                repo_name,
                ApoRepo {
                    _control: ctrl,
                    store: ComObj(store_ptr),
                    settings_cache: HashMap::new(),
                },
            );
        }

        Ok(Self {
            _dll: dll_guard,
            repos,
        })
    }

    pub fn repo_mut(&mut self, role: Role) -> Option<&mut ApoRepo> {
        let key = role_to_repo_name(role)?;
        self.repos.get_mut(key)
    }

    #[allow(dead_code)]
    pub fn repo_by_name_mut(&mut self, name: &str) -> Option<&mut ApoRepo> {
        self.repos.get_mut(name)
    }

    /// Apply a channel preset (`PresetData`) to the live APO repository.
    pub fn apply_preset(&mut self, role: Role, data: &PresetData) -> Result<(), String> {
        match role {
            Role::Game | Role::Media | Role::Aux => self.apply_render_preset(role, data),
            Role::ChatRender | Role::ChatCapture => self.apply_capture_preset(role, data),
            Role::Master => Ok(()),
        }
    }

    pub fn apply_render_preset(&mut self, role: Role, data: &PresetData) -> Result<(), String> {
        let Some(repo) = self.repo_mut(role) else {
            return Ok(());
        };
        let _ = repo.set_bool(esetting::RENDER_BATCH_WRITE_STATE, true);

        let res = (|| -> Result<(), String> {
            repo.set_bool(esetting::RENDER_STATE, data.global_enable)?;
            repo.set_bool(esetting::BASS_BOOST_STATE, data.bass_boost.enabled)?;
            repo.set_f32(esetting::BASS_BOOST_GAIN_DB, data.bass_boost.value)?;
            repo.set_bool(esetting::TREBLE_BOOST_STATE, data.treble_boost.enabled)?;
            repo.set_f32(esetting::TREBLE_BOOST_GAIN_DB, data.treble_boost.value)?;
            repo.set_bool(esetting::MID_BOOST_STATE, data.voice_clarity.enabled)?;
            repo.set_f32(esetting::MID_BOOST_GAIN_DB, data.voice_clarity.value)?;

            repo.set_bool(esetting::COMPRESSOR_STATE, data.smart_volume.enabled)?;
            repo.set_f32(esetting::COMPRESSOR_LEVEL, data.smart_volume.volume_level)?;
            let loudness_db = loudness_to_threshold_db(&data.smart_volume.loudness);
            repo.set_f32(esetting::COMPRESSOR1_THRESHOLD_DB, loudness_db)?;
            repo.set_f32(esetting::COMPRESSOR2_THRESHOLD_DB, loudness_db)?;

            repo.set_f32(esetting::GENERAL_GAIN_DB, data.general_gain)?;

            let ff = if data.form_factor.eq_ignore_ascii_case("speakers") {
                1
            } else {
                0
            };
            repo.set_i32(esetting::FORM_FACTOR, ff)?;

            repo.set_bool(esetting::VIRTUAL_SURROUND_STATE, data.virtual_surround)?;
            repo.set_bool(esetting::ADVANCED_SURROUND_STATE, data.virtual_surround)?;
            repo.set_f32(esetting::REVERB_GAIN_DB, data.reverb_gain_db)?;

            let ch = &data.virtual_surround_channels;
            repo.set_f32(esetting::CHANNEL_POS_FL, ch.front_left.position)?;
            repo.set_f32(esetting::GAIN_DB_FL, ch.front_left.gain)?;
            repo.set_f32(esetting::CHANNEL_POS_FR, ch.front_right.position)?;
            repo.set_f32(esetting::GAIN_DB_FR, ch.front_right.gain)?;
            repo.set_f32(esetting::CHANNEL_POS_CENTER, ch.center.position)?;
            repo.set_f32(esetting::GAIN_DB_CENTER, ch.center.gain)?;
            repo.set_f32(esetting::CHANNEL_POS_SUB, ch.sub_woofer.position)?;
            repo.set_f32(esetting::GAIN_DB_SUB, ch.sub_woofer.gain)?;
            repo.set_f32(esetting::CHANNEL_POS_RL, ch.rear_left.position)?;
            repo.set_f32(esetting::GAIN_DB_RL, ch.rear_left.gain)?;
            repo.set_f32(esetting::CHANNEL_POS_RR, ch.rear_right.position)?;
            repo.set_f32(esetting::GAIN_DB_RR, ch.rear_right.gain)?;
            repo.set_f32(esetting::CHANNEL_POS_SL, ch.side_left.position)?;
            repo.set_f32(esetting::GAIN_DB_SL, ch.side_left.gain)?;
            repo.set_f32(esetting::CHANNEL_POS_SR, ch.side_right.position)?;
            repo.set_f32(esetting::GAIN_DB_SR, ch.side_right.gain)?;

            repo.set_bool(esetting::PARAMETRIC_EQ_STATE, data.parametric_eq.enabled)?;
            for (idx, filter) in data.parametric_eq.bands().iter().enumerate() {
                apply_eq_filter(repo, 109 + (idx as i32) * 5, filter)?;
            }
            Ok(())
        })();

        let _ = repo.set_bool(esetting::RENDER_BATCH_WRITE_STATE, false);
        res
    }

    pub fn apply_capture_preset(&mut self, role: Role, data: &PresetData) -> Result<(), String> {
        let Some(repo) = self.repo_mut(role) else {
            return Ok(());
        };
        let _ = repo.set_bool(esetting::CAPTURE_BATCH_WRITE_STATE, true);

        let res = (|| -> Result<(), String> {
            repo.set_bool(esetting::CAPTURE_STATE, data.global_enable)?;
            repo.set_bool(
                esetting::CAPTURE_COMPRESSOR_STATE,
                data.volume_stabilizer.enabled,
            )?;
            repo.set_f32(
                esetting::CAPTURE_COMPRESSOR_LEVEL,
                data.volume_stabilizer.value,
            )?;
            repo.set_bool(esetting::NOISE_GATE_STATE, data.noise_gate.enabled)?;
            repo.set_bool(
                esetting::NOISE_GATE_AUTO_THRESHOLD,
                data.automatic_noise_gate.enabled,
            )?;
            let _ = repo.set_f32(esetting::NOISE_GATE_OFFSET_DB, 3.0);
            repo.set_f32(esetting::NOISE_GATE_THRESHOLD_DB, data.noise_gate.value)?;

            // Verified from CaptureConfigSettings::Apply: ClearCast AI suppresses classic NR & Impact NR.
            let ai_on = data.noise_canceling.enabled;
            repo.set_bool(
                esetting::CAPTURE_AMBIENT_NR_STATE,
                if ai_on { false } else { data.noise_reduction.enabled },
            )?;
            repo.set_f32(esetting::CAPTURE_AMBIENT_NR_RATE, data.noise_reduction.value)?;
            repo.set_bool(
                esetting::IMPACT_NR_STATE,
                if ai_on {
                    false
                } else {
                    data.impact_noise_reduction.enabled
                },
            )?;
            repo.set_f32(
                esetting::IMPACT_NR_AGGRESSIVENESS,
                data.impact_noise_reduction.value,
            )?;
            repo.set_bool(esetting::NOISE_CANCELING_STATE, ai_on)?;
            repo.set_f32(
                esetting::NOISE_CANCELING_MIX_FACTOR,
                data.noise_canceling.value,
            )?;
            let _ = repo.set_bool(esetting::AEC_STATE, data.acoustic_echo_canceling);

            repo.set_bool(
                esetting::CAPTURE_PARAMETRIC_EQ_STATE,
                data.parametric_eq.enabled,
            )?;
            for (idx, filter) in data.parametric_eq.bands().iter().enumerate() {
                apply_eq_filter(repo, 217 + (idx as i32) * 5, filter)?;
            }
            Ok(())
        })();

        let _ = repo.set_bool(esetting::CAPTURE_BATCH_WRITE_STATE, false);
        res
    }

    /// Configure Stream Redirection Slot 1 (Classic / Monitoring) and Slot 2 (Streaming).
    #[allow(clippy::too_many_arguments)]
    pub fn set_stream_redirection(
        &mut self,
        role: Role,
        slot1_enabled: bool,
        slot1_device_id: &str,
        slot1_gain: f32,
        slot1_muted: bool,
        slot2_enabled: bool,
        slot2_device_id: &str,
        slot2_gain: f32,
        slot2_muted: bool,
    ) -> Result<(), String> {
        let Some(repo) = self.repo_mut(role) else {
            return Ok(());
        };
        let is_capture = role == Role::ChatRender;
        let (st1, dev1, g1, m1, st2, dev2, g2, m2) = if is_capture {
            (
                esetting::CAPTURE_STREAM_REDIR_STATE,
                esetting::CAPTURE_STREAM_REDIR_DEV,
                esetting::CAPTURE_STREAM_REDIR_GAIN_LIN,
                esetting::CAPTURE_STREAM_REDIR_MUTE,
                esetting::CAPTURE_STREAM_REDIR_STATE2,
                esetting::CAPTURE_STREAM_REDIR_DEV2,
                esetting::CAPTURE_STREAM_REDIR_GAIN_LIN2,
                esetting::CAPTURE_STREAM_REDIR_MUTE2,
            )
        } else {
            (
                esetting::STREAM_REDIR_STATE,
                esetting::STREAM_REDIR_DEV,
                esetting::STREAM_REDIR_GAIN_LIN,
                esetting::STREAM_REDIR_MUTE,
                esetting::STREAM_REDIR_STATE2,
                esetting::STREAM_REDIR_DEV2,
                esetting::STREAM_REDIR_GAIN_LIN2,
                esetting::STREAM_REDIR_MUTE2,
            )
        };

        repo.set_string(dev1, slot1_device_id)?;
        repo.set_f32(g1, slot1_gain.clamp(0.0, 1.0))?;
        repo.set_bool(m1, slot1_muted)?;
        repo.set_bool(st1, slot1_enabled && !slot1_device_id.is_empty())?;

        repo.set_string(dev2, slot2_device_id)?;
        repo.set_f32(g2, slot2_gain.clamp(0.0, 1.0))?;
        repo.set_bool(m2, slot2_muted)?;
        repo.set_bool(st2, slot2_enabled && !slot2_device_id.is_empty())?;
        Ok(())
    }

    pub fn set_aec_devices(
        &mut self,
        game_dev: &str,
        chat_dev: &str,
        media_dev: &str,
        aux_dev: &str,
    ) {
        if let Some(repo) = self.repo_mut(Role::ChatCapture) {
            let _ = repo.set_string(esetting::AEC_GAME_DEV, game_dev);
            let _ = repo.set_string(esetting::AEC_CHAT_DEV, chat_dev);
            let _ = repo.set_string(esetting::AEC_MEDIA_DEV, media_dev);
            let _ = repo.set_string(esetting::AEC_AUX_DEV, aux_dev);
        }
    }

    pub fn set_chatmix(&mut self, balance: f32) -> Result<(), String> {
        let (game_gain, chat_gain) = chatmix_gains(balance);
        if let Some(game) = self.repo_mut(Role::Game) {
            game.set_f32(esetting::CHATMIX_GAIN_LIN, game_gain)?;
        }
        if let Some(chat) = self.repo_mut(Role::ChatRender) {
            chat.set_f32(esetting::CAPTURE_CHATMIX_GAIN_LIN, chat_gain)?;
        }
        Ok(())
    }
}

pub fn role_to_repo_name(role: Role) -> Option<&'static str> {
    match role {
        Role::Master => None,
        Role::Game => Some("Game"),
        Role::ChatRender => Some("ChatRender"),
        Role::ChatCapture => Some("ChatCapture"),
        Role::Media => Some("Media"),
        Role::Aux => Some("Aux"),
    }
}

pub fn loudness_to_threshold_db(loudness: &str) -> f32 {
    match crate::model::normalize_loudness_str(loudness) {
        "extreme" => -9.0,
        "soft" => -27.0,
        _ => -18.0,
    }
}

pub fn filter_type_to_id(kind: FilterType) -> i32 {
    match kind {
        FilterType::Bypass => 0,
        FilterType::LowPass => 1,
        FilterType::HighPass => 2,
        FilterType::BandPassPeakQ => 3,
        FilterType::BandPassPeak0dB => 4,
        FilterType::NotchFilter => 5,
        FilterType::AllPass => 6,
        FilterType::PeakingEq => 7,
        FilterType::LowShelving => 8,
        FilterType::HighShelving => 9,
    }
}

fn apply_eq_filter(repo: &mut ApoRepo, base_id: i32, filter: &Filter) -> Result<(), String> {
    repo.set_bool(base_id, filter.enabled)?;
    repo.set_f32(base_id + 1, filter.frequency.clamp(20.0, 20000.0))?;
    repo.set_f32(base_id + 2, filter.q_factor.clamp(0.5, 10.0))?;
    repo.set_f32(base_id + 3, filter.gain.clamp(-12.0, 12.0))?;
    repo.set_i32(base_id + 4, filter_type_to_id(filter.kind))?;
    Ok(())
}

/// Exact `ChatMixService::ToScaled(balance)` curve verified from `SoundStage.Services.dll`.
pub fn chatmix_to_scaled(balance: f32) -> f32 {
    let b = balance.clamp(-1.0, 1.0);
    if b.abs() <= f32::MIN_POSITIVE {
        return 0.0;
    }
    let s = b.signum();
    (s * 2.0 * b) / (b + s)
}

/// Returns `(game_linear_gain, chat_linear_gain)` in `0.0..=1.0`.
pub fn chatmix_gains(balance: f32) -> (f32, f32) {
    let scaled = chatmix_to_scaled(balance);
    if scaled >= 0.0 {
        ((1.0 - scaled).clamp(0.0, 1.0), 1.0)
    } else {
        (1.0, (1.0 + scaled).clamp(0.0, 1.0))
    }
}

struct ComTestGuard(bool);

impl ComTestGuard {
    fn enter() -> Self {
        let hr = unsafe { CoInitializeEx(None, COINIT_MULTITHREADED) };
        Self(hr.is_ok())
    }
}

impl Drop for ComTestGuard {
    fn drop(&mut self) {
        if self.0 {
            unsafe { CoUninitialize() };
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn chatmix_scaled_curve_matches_sonar_il() {
        assert_eq!(chatmix_to_scaled(0.0), 0.0);
        assert!((chatmix_to_scaled(1.0) - 1.0).abs() < 1e-6);
        assert!((chatmix_to_scaled(-1.0) - (-1.0)).abs() < 1e-6);
        // Halfway positive (+0.5): 2*0.5 / (0.5 + 1) = 0.6666667
        assert!((chatmix_to_scaled(0.5) - (2.0 / 3.0)).abs() < 1e-5);
        let (g, c) = chatmix_gains(0.0);
        assert_eq!((g, c), (1.0, 1.0));
        let (g_pos, c_pos) = chatmix_gains(1.0);
        assert!((g_pos - 0.0).abs() < 1e-6 && (c_pos - 1.0).abs() < 1e-6);
        let (g_neg, c_neg) = chatmix_gains(-1.0);
        assert!((g_neg - 1.0).abs() < 1e-6 && (c_neg - 0.0).abs() < 1e-6);
    }

    #[test]
    fn live_apo_read_only_probe_opens_all_five_repos() {
        let _com = ComTestGuard::enter();
        if super::super::paths::find_apoapi_dll().is_none() {
            return;
        }
        let mut ctrl = ApoController::connect().expect("ApoController should connect to bundled Sonar.APOAPI.dll");
        for role in Role::CHANNELS {
            let repo = ctrl.repo_mut(role).expect("repo present");
            let count = repo.setting_count().expect("GetSettingCount");
            assert!(
                count >= 250,
                "Expected >= 250 APO settings for {role:?}, got {count}"
            );
            let _ = repo.get_f32(esetting::CHATMIX_GAIN_LIN).expect("read float");
        }
    }
}
