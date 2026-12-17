//! Self-contained runtime asset locator, local data directory management,
//! and bundled WHQL driver installation (`pnputil` + `Sonar.AgsSetup.exe`).

use std::path::{Path, PathBuf};
use windows::core::{HSTRING, PCWSTR};
use windows::Win32::Foundation::ERROR_SUCCESS;
use windows::Win32::System::Registry::{
    RegCloseKey, RegOpenKeyExW, RegQueryValueExW, HKEY, HKEY_CLASSES_ROOT, KEY_READ, REG_EXPAND_SZ,
    REG_SZ, REG_VALUE_TYPE,
};
use windows::Win32::UI::Shell::ShellExecuteW;
use windows::Win32::UI::WindowsAndMessaging::SW_HIDE;

const CLSID_BASIC_CONTROL_INPROC: &str =
    r"CLSID\{DEA05346-7BE3-4DB0-AE9F-14423648EA7B}\InprocServer32";
const CLSID_MIC_APO_INPROC: &str =
    r"CLSID\{4B7758C2-9361-4F88-83E9-44D8F05184EF}\InprocServer32";

#[derive(Debug, Clone, Default)]
#[allow(dead_code)]
pub struct DriverStatus {
    pub vad_present: bool,
    pub apo_loadable: bool,
    pub bundled_dir: Option<PathBuf>,
}

/// Locate the bundled `runtime` folder relative to the executable or crate manifest.
pub fn locate_runtime_dir() -> Option<PathBuf> {
    let mut candidates: Vec<PathBuf> = Vec::new();
    if let Ok(exe) = std::env::current_exe() {
        if let Some(dir) = exe.parent() {
            candidates.push(dir.join("runtime"));
            if let Some(p1) = dir.parent() {
                candidates.push(p1.join("runtime"));
                if let Some(p2) = p1.parent() {
                    candidates.push(p2.join("runtime"));
                }
            }
        }
    }
    candidates.push(PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("runtime"));

    for c in candidates {
        if c.is_dir() && (c.join("drivers").is_dir() || c.join("db").is_dir()) {
            return Some(c);
        }
    }
    None
}

/// Writable local data directory for `database.db` and `sonar_settings.json`.
/// Prefers `<exe_dir>/data` when portable & writable, falling back to `%LOCALAPPDATA%\Sonar`.
pub fn local_data_dir() -> PathBuf {
    if !cfg!(test) {
        if let Ok(exe) = std::env::current_exe() {
            if let Some(exe_dir) = exe.parent() {
                let portable = exe_dir.join("data");
                if std::fs::create_dir_all(&portable).is_ok() {
                    let probe = portable.join(".write_probe");
                    if std::fs::write(&probe, b"1").is_ok() {
                        let _ = std::fs::remove_file(&probe);
                        return portable;
                    }
                }
            }
        }
    }
    if let Ok(local_app_data) = std::env::var("LOCALAPPDATA") {
        let p = PathBuf::from(local_app_data).join("Sonar");
        let _ = std::fs::create_dir_all(&p);
        return p;
    }
    std::env::temp_dir().join("Sonar")
}

/// Path to the bundled seed `database.db` inside `runtime/db/database.db`.
pub fn runtime_db_seed_path() -> Option<PathBuf> {
    let p = locate_runtime_dir()?.join("db").join("database.db");
    p.is_file().then_some(p)
}

/// Path to the user's writable local database if it already exists.
#[allow(dead_code)]
pub fn existing_local_db_path() -> Option<PathBuf> {
    let p = local_data_dir().join("database.db");
    p.is_file().then_some(p)
}

/// Ensure a writable `database.db` exists in `local_data_dir()`, seeding from `runtime/db/database.db`.
pub fn ensure_local_db() -> Result<PathBuf, String> {
    let target = local_data_dir().join("database.db");
    if target.is_file() {
        return Ok(target);
    }
    if let Some(parent) = target.parent() {
        std::fs::create_dir_all(parent)
            .map_err(|e| format!("Failed to create local DB directory: {e}"))?;
    }
    let seed = runtime_db_seed_path()
        .ok_or_else(|| "Bundled seed database runtime/db/database.db not found".to_string())?;
    std::fs::copy(&seed, &target).map_err(|e| {
        format!(
            "Failed to seed database from {} to {}: {e}",
            seed.display(),
            target.display()
        )
    })?;
    Ok(target)
}

/// Resolve a bundled `.ogg` audio sample from `runtime/audio_samples/<filename>`.
pub fn audio_sample_path(filename: &str) -> Option<PathBuf> {
    let p = locate_runtime_dir()?.join("audio_samples").join(filename);
    p.is_file().then_some(p)
}

/// Find `Sonar.APOAPI.dll` via Windows COM DriverStore registration in HKCR first,
/// falling back to the bundled `runtime/drivers/apoDriverPackage/`.
pub fn find_apoapi_dll() -> Option<PathBuf> {
    if let Some(reg) = read_hkcr_default_string(CLSID_BASIC_CONTROL_INPROC)
        .map(PathBuf::from)
        .filter(|p| p.is_file())
    {
        return Some(reg);
    }
    if let Some(rt) = locate_runtime_dir() {
        let bundled = rt
            .join("drivers")
            .join("apoDriverPackage")
            .join("Sonar.APOAPI.dll");
        if bundled.is_file() {
            return Some(bundled);
        }
    }
    None
}

/// Find `Sonar.APO.dll` via Windows COM DriverStore registration in HKCR first,
/// falling back to the bundled `runtime/drivers/apoDriverPackage/`.
pub fn find_apo_dll() -> Option<PathBuf> {
    if let Some(reg) = read_hkcr_default_string(CLSID_MIC_APO_INPROC)
        .map(PathBuf::from)
        .filter(|p| p.is_file())
    {
        return Some(reg);
    }
    if let Some(rt) = locate_runtime_dir() {
        let bundled = rt
            .join("drivers")
            .join("apoDriverPackage")
            .join("Sonar.APO.dll");
        if bundled.is_file() {
            return Some(bundled);
        }
    }
    None
}

/// Check whether Sonar VAD endpoints and APO DLLs are available on this machine.
pub fn check_driver_status() -> DriverStatus {
    let vad_present = crate::store::wasapi::has_installed_sonar_vad();
    let apo_loadable = find_apoapi_dll().is_some();
    let bundled_dir = locate_runtime_dir().map(|r| r.join("drivers"));
    DriverStatus {
        vad_present,
        apo_loadable,
        bundled_dir,
    }
}

/// Install the bundled WHQL-signed Sonar VAD and APO driver packages with elevation (`runas`).
pub fn install_bundled_drivers() -> Result<(), String> {
    let rt = locate_runtime_dir()
        .ok_or_else(|| "Bundled runtime directory not found".to_string())?;
    let vad_dir = rt.join("drivers").join("vad");
    let apo_dir = rt.join("drivers").join("apoDriverPackage");

    let vad_inf = vad_dir.join("SteelSeries-Sonar-VAD.inf");
    let vad_ext_inf = vad_dir.join("SteelSeries-Sonar-VAD-Extension.inf");
    let apo_inf = apo_dir.join("Sonar.Apo.inf");
    let ags_setup = apo_dir.join("Sonar.AgsSetup.exe");

    for req in [&vad_inf, &vad_ext_inf, &apo_inf] {
        if !req.is_file() {
            return Err(format!("Missing bundled driver file: {}", req.display()));
        }
    }

    let ags_cmd = if ags_setup.is_file() {
        format!(
            "if (-not (Get-PnpDevice -Class AudioEndpoint -FriendlyName '*Sonar*' -ErrorAction SilentlyContinue)) {{ Start-Process -FilePath '{}' -WorkingDirectory '{}' -Wait }};",
            escape_ps(&ags_setup),
            escape_ps(&apo_dir)
        )
    } else {
        String::new()
    };

    let script = format!(
        "pnputil /add-driver '{}' /install; \
         pnputil /add-driver '{}' /install; \
         pnputil /add-driver '{}' /install; \
         {ags_cmd}",
        escape_ps(&vad_inf),
        escape_ps(&vad_ext_inf),
        escape_ps(&apo_inf)
    );

    let verb = HSTRING::from("runas");
    let file = HSTRING::from("powershell.exe");
    let params = HSTRING::from(format!(
        "-NoProfile -ExecutionPolicy Bypass -Command \"{}\"",
        script.replace('"', "\\\"")
    ));

    let res = unsafe {
        ShellExecuteW(
            None,
            PCWSTR(verb.as_ptr()),
            PCWSTR(file.as_ptr()),
            PCWSTR(params.as_ptr()),
            PCWSTR::null(),
            SW_HIDE,
        )
    };
    if (res.0 as isize) <= 32 {
        return Err(format!(
            "Elevated driver installation failed or was cancelled (ShellExecuteW={:?})",
            res.0
        ));
    }
    for _ in 0..10 {
        if crate::store::wasapi::has_installed_sonar_vad() {
            break;
        }
        std::thread::sleep(std::time::Duration::from_millis(500));
    }
    crate::store::wasapi::sync_sonar_vad_visibility(false, false);
    crate::store::wasapi::rebrand_sonar_vad_endpoints();
    Ok(())
}

fn escape_ps(p: &Path) -> String {
    p.to_string_lossy().replace('\'', "''")
}

fn read_hkcr_default_string(subkey: &str) -> Option<String> {
    let subkey_w = HSTRING::from(subkey);
    let mut hkey = HKEY::default();
    let err = unsafe {
        RegOpenKeyExW(
            HKEY_CLASSES_ROOT,
            PCWSTR(subkey_w.as_ptr()),
            0,
            KEY_READ,
            &mut hkey,
        )
    };
    if err != ERROR_SUCCESS {
        return None;
    }

    let mut reg_type = REG_VALUE_TYPE::default();
    let mut size = 0u32;
    let q1 = unsafe {
        RegQueryValueExW(
            hkey,
            PCWSTR::null(),
            None,
            Some(&mut reg_type),
            None,
            Some(&mut size),
        )
    };
    if q1 != ERROR_SUCCESS || size == 0 {
        unsafe {
            let _ = RegCloseKey(hkey);
        }
        return None;
    }

    let mut buf = vec![0u8; size as usize];
    let q2 = unsafe {
        RegQueryValueExW(
            hkey,
            PCWSTR::null(),
            None,
            Some(&mut reg_type),
            Some(buf.as_mut_ptr()),
            Some(&mut size),
        )
    };
    unsafe {
        let _ = RegCloseKey(hkey);
    }
    if q2 != ERROR_SUCCESS || (reg_type != REG_SZ && reg_type != REG_EXPAND_SZ) {
        return None;
    }

    let words: Vec<u16> = buf[..size as usize]
        .chunks_exact(2)
        .map(|c| u16::from_le_bytes([c[0], c[1]]))
        .collect();
    let raw = String::from_utf16_lossy(&words)
        .trim_end_matches('\0')
        .to_string();
    if raw.is_empty() {
        return None;
    }
    let expanded = expand_env_vars(&raw);
    Some(expanded)
}

fn expand_env_vars(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    let mut rest = s;
    while let Some(start) = rest.find('%') {
        out.push_str(&rest[..start]);
        let after = &rest[start + 1..];
        if let Some(end) = after.find('%') {
            let var_name = &after[..end];
            if !var_name.is_empty() {
                if let Ok(val) = std::env::var(var_name) {
                    out.push_str(&val);
                    rest = &after[end + 1..];
                    continue;
                }
            }
            out.push('%');
            out.push_str(var_name);
            out.push('%');
            rest = &after[end + 1..];
        } else {
            out.push_str(&rest[start..]);
            return out;
        }
    }
    out.push_str(rest);
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn runtime_bundle_assets_exist() {
        let rt = locate_runtime_dir().expect("runtime dir should exist");
        assert!(rt.join("db").join("database.db").is_file());
        assert!(rt.join("drivers").join("vad").join("SteelSeries-Sonar-VAD.sys").is_file());
        assert!(rt.join("drivers").join("vad").join("SteelSeries-Sonar-VAD.inf").is_file());
        assert!(rt
            .join("drivers")
            .join("vad")
            .join("SteelSeries-Sonar-VAD-Extension.inf")
            .is_file());
        assert!(rt
            .join("drivers")
            .join("apoDriverPackage")
            .join("Sonar.APOAPI.dll")
            .is_file());
        assert!(rt
            .join("drivers")
            .join("apoDriverPackage")
            .join("Sonar.APO.dll")
            .is_file());
        assert!(rt
            .join("drivers")
            .join("apoDriverPackage")
            .join("DnnProcessor.dll")
            .is_file());
        for sample in [
            "Gaming.ogg",
            "Chat.ogg",
            "Chat_Noisy.ogg",
            "Movie.ogg",
            "Music.ogg",
            "VirtualSurround.ogg",
        ] {
            assert!(
                audio_sample_path(sample).is_some(),
                "Missing sample {sample}"
            );
        }
    }
}
