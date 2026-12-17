//! Native Windows Core Audio policy routing:
//! - Per-application default audio endpoint persistence via `Windows.Media.Internal.AudioPolicyConfig`
//!   (`SetPersistedDefaultAudioEndpoint` / `GetPersistedDefaultAudioEndpoint`)
//! - System default render/capture endpoint switching via `IPolicyConfig::SetDefaultEndpoint`

use std::ffi::c_void;
use windows::core::{GUID, HRESULT, HSTRING, Interface, PCWSTR};
use windows::Win32::System::Com::{CoCreateInstance, CLSCTX_ALL};
use windows::Win32::System::WinRT::RoGetActivationFactory;

const SWD_MMDEVAPI_PREFIX: &str = r"\\?\SWD#MMDEVAPI#";
const RENDER_INTERFACE_GUID: &str = "#{e6327cad-dcec-4949-ae8a-991e976a79d2}";
const CAPTURE_INTERFACE_GUID: &str = "#{2eef81be-33fa-4800-9670-1cd474972c3f}";

const IID_POLICY_CONFIG_21H2: GUID = GUID::from_u128(0xab3d4648_e242_459f_b02f_541c70306324);
const IID_POLICY_CONFIG_DOWNLEVEL: GUID = GUID::from_u128(0x2a59116d_6c4f_45e0_a74f_707e3fef9258);

const CLSID_POLICY_CONFIG: GUID = GUID::from_u128(0x870af99c_171d_4f9e_af0d_e63df40c2bc9);
const IID_IPOLICY_CONFIG: GUID = GUID::from_u128(0xf8679f50_850a_41cf_9c72_430f290290c8);

#[repr(C)]
struct IAudioPolicyConfigFactoryVtbl {
    // 0..2 IUnknown
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    // 3..5 IInspectable
    _get_iids: *const c_void,
    _get_runtime_class_name: *const c_void,
    _get_trust_level: *const c_void,
    // 6..24 Unused WinRT methods
    _unused: [*const c_void; 19],
    // 25: SetPersistedDefaultAudioEndpoint(processId, flow, role, HSTRING deviceId)
    set_persisted_default_audio_endpoint:
        unsafe extern "system" fn(*mut c_void, u32, u32, u32, *mut c_void) -> HRESULT,
    // 26: GetPersistedDefaultAudioEndpoint(processId, flow, role, HSTRING* deviceId)
    get_persisted_default_audio_endpoint:
        unsafe extern "system" fn(*mut c_void, u32, u32, u32, *mut HSTRING) -> HRESULT,
    // 27: ClearAllPersistedApplicationDefaultEndpoints
    clear_all_persisted_application_default_endpoints:
        unsafe extern "system" fn(*mut c_void) -> HRESULT,
}

pub struct AudioPolicyConfig {
    ptr: *mut c_void,
}

unsafe impl Send for AudioPolicyConfig {}

impl Drop for AudioPolicyConfig {
    fn drop(&mut self) {
        if !self.ptr.is_null() {
            unsafe {
                let vtbl = &*(*(self.ptr as *const *const IAudioPolicyConfigFactoryVtbl));
                (vtbl.release)(self.ptr);
            }
            self.ptr = std::ptr::null_mut();
        }
    }
}

impl AudioPolicyConfig {
    /// Obtain `Windows.Media.Internal.AudioPolicyConfig` WinRT activation factory.
    pub fn connect() -> Result<Self, String> {
        let class_name = HSTRING::from("Windows.Media.Internal.AudioPolicyConfig");
        for iid in [IID_POLICY_CONFIG_21H2, IID_POLICY_CONFIG_DOWNLEVEL] {
            if let Ok(unk) = unsafe { RoGetActivationFactory::<windows::core::IUnknown>(&class_name) }
            {
                let mut raw: *mut c_void = std::ptr::null_mut();
                let hr = unsafe { unk.query(&iid, &mut raw) };
                if hr.is_ok() && !raw.is_null() {
                    return Ok(Self { ptr: raw });
                }
            }
        }
        Err("Failed to activate Windows.Media.Internal.AudioPolicyConfig".to_string())
    }

    pub fn set_app_default_endpoint(
        &self,
        process_id: u32,
        is_capture: bool,
        mmdevice_id: &str,
    ) -> Result<(), String> {
        if mmdevice_id.trim().is_empty() {
            return Ok(());
        }
        let flow = if is_capture { 1u32 } else { 0u32 };
        let swd = format_swd_device_id(mmdevice_id, is_capture);
        const _: () = assert!(std::mem::size_of::<HSTRING>() == std::mem::size_of::<*mut c_void>());
        let hstr = HSTRING::from(swd.as_str());
        let raw_hstr: *mut c_void = unsafe { std::mem::transmute_copy(&hstr) };

        for role in [1u32, 0u32] {
            let hr = unsafe {
                let vtbl = &*(*(self.ptr as *const *const IAudioPolicyConfigFactoryVtbl));
                (vtbl.set_persisted_default_audio_endpoint)(self.ptr, process_id, flow, role, raw_hstr)
            };
            if hr.is_err() {
                return Err(format!(
                    "SetPersistedDefaultAudioEndpoint(pid={process_id}, flow={flow}, role={role}) failed: 0x{:08X}",
                    hr.0 as u32
                ));
            }
        }
        Ok(())
    }

    pub fn get_app_default_endpoint(&self, process_id: u32, is_capture: bool) -> Option<String> {
        let flow = if is_capture { 1u32 } else { 0u32 };
        let mut hstr = HSTRING::new();
        let hr = unsafe {
            let vtbl = &*(*(self.ptr as *const *const IAudioPolicyConfigFactoryVtbl));
            (vtbl.get_persisted_default_audio_endpoint)(self.ptr, process_id, flow, 1u32, &mut hstr)
        };
        if hr.is_err() {
            return None;
        }
        let raw = hstr.to_string();
        if raw.is_empty() {
            None
        } else {
            Some(parse_mmdevice_id(&raw))
        }
    }
}

pub fn format_swd_device_id(mmdevice_id: &str, is_capture: bool) -> String {
    let suffix = if is_capture {
        CAPTURE_INTERFACE_GUID
    } else {
        RENDER_INTERFACE_GUID
    };
    format!("{SWD_MMDEVAPI_PREFIX}{mmdevice_id}{suffix}")
}

pub fn parse_mmdevice_id(swd_id: &str) -> String {
    let mut s = swd_id.trim();
    if s.len() >= SWD_MMDEVAPI_PREFIX.len()
        && s[..SWD_MMDEVAPI_PREFIX.len()].eq_ignore_ascii_case(SWD_MMDEVAPI_PREFIX)
    {
        s = &s[SWD_MMDEVAPI_PREFIX.len()..];
    }
    for suffix in [RENDER_INTERFACE_GUID, CAPTURE_INTERFACE_GUID] {
        if s.len() >= suffix.len() && s[s.len() - suffix.len()..].eq_ignore_ascii_case(suffix) {
            s = &s[..s.len() - suffix.len()];
        }
    }
    s.to_string()
}

#[repr(C)]
struct PolicyConfigRawVtbl {
    query_interface:
        unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    _unused: [*const c_void; 8],
    _get_property_value: *const c_void,
    _set_property_value: *const c_void,
    set_default_endpoint: unsafe extern "system" fn(*mut c_void, PCWSTR, u32) -> HRESULT,
    _set_endpoint_visibility: *const c_void,
}

/// Set Windows system default audio endpoint for a given ERole (`0 = eConsole`, `1 = eMultimedia`, `2 = eCommunications`).
pub fn set_system_default_endpoint(device_id: &str, role: u32) -> bool {
    if device_id.trim().is_empty() {
        return false;
    }
    let Ok(unk) = (unsafe { CoCreateInstance::<_, windows::core::IUnknown>(&CLSID_POLICY_CONFIG, None, CLSCTX_ALL) }) else {
        return false;
    };
    let mut ptr: *mut c_void = std::ptr::null_mut();
    let hr = unsafe { unk.query(&IID_IPOLICY_CONFIG, &mut ptr) };
    if hr.is_err() || ptr.is_null() {
        return false;
    }
    let wide = HSTRING::from(device_id);
    let res = unsafe {
        let vtbl = &*(*(ptr as *const *const PolicyConfigRawVtbl));
        let h = (vtbl.set_default_endpoint)(ptr, PCWSTR(wide.as_ptr()), role);
        (vtbl.release)(ptr);
        h
    };
    res.is_ok()
}

#[cfg(test)]
mod tests {
    use super::*;
    use windows::Win32::System::Com::{CoInitializeEx, CoUninitialize, COINIT_MULTITHREADED};

    #[test]
    fn swd_device_id_roundtrip() {
        let raw = "{0.0.0.00000000}.{5e3735a1-39de-407e-93de-8934ea2c09a5}";
        let render_swd = format_swd_device_id(raw, false);
        assert_eq!(parse_mmdevice_id(&render_swd), raw);
        let capture_swd = format_swd_device_id(raw, true);
        assert_eq!(parse_mmdevice_id(&capture_swd), raw);
    }

    #[test]
    fn audio_policy_config_activates_and_reads_cleanly() {
        let hr = unsafe { CoInitializeEx(None, COINIT_MULTITHREADED) };
        if let Ok(policy) = AudioPolicyConfig::connect() {
            let _ = policy.get_app_default_endpoint(std::process::id(), false);
        }
        if hr.is_ok() {
            unsafe { CoUninitialize() };
        }
    }
}
