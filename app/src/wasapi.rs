//! Windows Core Audio (WASAPI) endpoint, audio session, and 30 FPS peak meter worker.
//!
//! Runs COM in a multithreaded apartment on a dedicated background thread (`sonar-wasapi`)
//! so the egui UI thread never blocks on audio device queries or mutations.

use std::collections::HashMap;
use std::ffi::c_void;
use std::path::Path;
use std::sync::mpsc::{self, Receiver, Sender};
use std::thread::{self, JoinHandle};
use std::time::{Duration, Instant};

use windows::core::{Interface, GUID, HRESULT, HSTRING, PCWSTR, PROPVARIANT, PWSTR};
use windows::Win32::Devices::FunctionDiscovery::PKEY_Device_FriendlyName;
use windows::Win32::Foundation::{CloseHandle, ERROR_SUCCESS, HANDLE, RPC_E_CHANGED_MODE, S_FALSE, S_OK};
use windows::Win32::Media::Audio::Endpoints::{IAudioEndpointVolume, IAudioMeterInformation};
use windows::Win32::Media::Audio::{
    eCapture, eMultimedia, eRender, AudioSessionStateActive, AudioSessionStateExpired,
    EDataFlow, IAudioClient, IAudioSessionControl2, IAudioSessionManager2, IMMDevice,
    IMMDeviceEnumerator, ISimpleAudioVolume, MMDeviceEnumerator, DEVICE_STATE,
    DEVICE_STATEMASK_ALL, DEVICE_STATE_ACTIVE,
};
use windows::Win32::System::Com::{
    CoCreateInstance, CoInitializeEx, CoTaskMemAlloc, CoTaskMemFree, CoUninitialize, CLSCTX_ALL,
    COINIT_MULTITHREADED, STGM_READ, STGM_READWRITE,
};
use windows::Win32::System::Registry::{
    RegCloseKey, RegEnumKeyExW, RegOpenKeyExW, RegQueryValueExW, RegSetValueExW, HKEY,
    HKEY_LOCAL_MACHINE, KEY_READ, KEY_SET_VALUE, KEY_WRITE, REG_MULTI_SZ, REG_SZ,
    REG_VALUE_TYPE,
};
use windows::Win32::System::Threading::{
    OpenProcess, QueryFullProcessImageNameW, PROCESS_NAME_WIN32, PROCESS_QUERY_LIMITED_INFORMATION,
};
use windows::Win32::UI::Shell::PropertiesSystem::PROPERTYKEY;

use crate::model::sanitize_sonar_device_name;

const PKEY_SS_VAD_ROLE: PROPERTYKEY = PROPERTYKEY {
    fmtid: windows::core::GUID::from_u128(0xf141e7cc_921b_466d_802f_879d6d4aec17),
    pid: 0,
};

const PKEY_DEVICE_DESC: PROPERTYKEY = PROPERTYKEY {
    fmtid: windows::core::GUID::from_u128(0xa45c254e_df1c_4efd_8020_67d146a850e0),
    pid: 2,
};

const PKEY_DEVICE_INTERFACE_FRIENDLY_NAME: PROPERTYKEY = PROPERTYKEY {
    fmtid: windows::core::GUID::from_u128(0xb3f8fa53_0004_438e_9003_51a46e139bfc),
    pid: 6,
};

const METER_TICK: Duration = Duration::from_millis(16);
const REFRESH_INTERVAL: Duration = Duration::from_millis(1200);
const MIC_DEMAND_TICK: Duration = Duration::from_millis(250);

#[derive(Debug, Clone)]
pub enum WasapiCommand {
    Refresh,
    SyncVadVisibility {
        mic_render_visible: bool,
        stream_visible: bool,
    },
    DisableAllSonarVads,
    SetEndpointVolume { device_id: String, volume: f32 },
    SetEndpointMute { device_id: String, muted: bool },
    SetAppVolume { process_id: u32, volume: f32 },
    SetAppMute { process_id: u32, muted: bool },
    Shutdown,
}

#[derive(Debug, Clone)]
pub struct WasapiEndpoint {
    pub id: String,
    pub friendly_name: String,
    pub data_flow: String,
    pub role: String,
    pub is_default: bool,
    pub is_vad: bool,
    pub volume: f32,
    pub muted: bool,
    pub channels: i32,
}

#[derive(Debug, Clone)]
#[allow(dead_code)]
pub struct WasapiSession {
    pub id: String,
    pub process_id: u32,
    pub process_name: String,
    pub display_name: String,
    pub is_system_sound: bool,
    pub state: String,
    pub device_id: String,
    pub volume: f32,
    pub muted: bool,
    pub peak: f32,
}

#[derive(Debug, Clone, Default)]
pub struct WasapiSnapshot {
    pub endpoints: Vec<WasapiEndpoint>,
    pub default_render_id: Option<String>,
    pub default_capture_id: Option<String>,
    pub render_volume: f32,
    pub render_muted: bool,
    pub capture_volume: f32,
    pub capture_muted: bool,
    pub render_peak: f32,
    pub capture_peak: f32,
    pub sessions: Vec<WasapiSession>,
}

#[derive(Debug, Clone, Default)]
pub struct WasapiMeters {
    pub render_peak: f32,
    pub capture_peak: f32,
    pub vad_peaks: HashMap<String, f32>,
    pub has_vad_meters: bool,
    pub session_peaks: Vec<(u32, f32)>,
}

#[derive(Debug, Clone)]
#[allow(dead_code)]
pub enum WasapiEvent {
    Snapshot(Box<WasapiSnapshot>),
    Meters(WasapiMeters),
    MicDemandChanged(bool),
    Error(String),
}

pub struct WasapiClient {
    cmd_tx: Sender<WasapiCommand>,
    event_rx: Receiver<WasapiEvent>,
    _worker: Option<JoinHandle<()>>,
}

impl WasapiClient {
    /// Spawn the background WASAPI worker thread and immediately enumerate devices/sessions.
    pub fn start() -> Self {
        let (cmd_tx, cmd_rx) = mpsc::channel();
        let (event_tx, event_rx) = mpsc::channel();

        let worker = thread::Builder::new()
            .name("sonar-wasapi".into())
            .spawn(move || worker_loop(cmd_rx, event_tx))
            .ok();

        WasapiClient {
            cmd_tx,
            event_rx,
            _worker: worker,
        }
    }

    pub fn send(&self, cmd: WasapiCommand) {
        let _ = self.cmd_tx.send(cmd);
    }

    pub fn try_recv(&self) -> Option<WasapiEvent> {
        self.event_rx.try_recv().ok()
    }
}

impl Drop for WasapiClient {
    fn drop(&mut self) {
        let _ = self.cmd_tx.send(WasapiCommand::Shutdown);
    }
}

/// RAII COM apartment guard ensuring `CoUninitialize` is balanced only when
/// `CoInitializeEx` initialized COM on this thread (`S_OK` / `S_FALSE`).
struct ComGuard {
    should_uninit: bool,
}

impl ComGuard {
    fn init_mta() -> Result<Self, String> {
        let hr = unsafe { CoInitializeEx(None, COINIT_MULTITHREADED) };
        if hr == S_OK || hr == S_FALSE {
            Ok(Self {
                should_uninit: true,
            })
        } else if hr == RPC_E_CHANGED_MODE {
            Ok(Self {
                should_uninit: false,
            })
        } else {
            Err(format!("CoInitializeEx failed: 0x{:08X}", hr.0 as u32))
        }
    }
}

impl Drop for ComGuard {
    fn drop(&mut self) {
        if self.should_uninit {
            unsafe { CoUninitialize() };
        }
    }
}

struct HandleGuard(HANDLE);

impl Drop for HandleGuard {
    fn drop(&mut self) {
        if !self.0.is_invalid() && !self.0.0.is_null() {
            unsafe {
                let _ = CloseHandle(self.0);
            }
        }
    }
}

#[derive(Default)]
struct LiveComState {
    endpoint_volumes: HashMap<String, IAudioEndpointVolume>,
    session_volumes: HashMap<u32, Vec<ISimpleAudioVolume>>,
    render_meter: Option<IAudioMeterInformation>,
    capture_meter: Option<IAudioMeterInformation>,
    vad_role_meters: HashMap<String, IAudioMeterInformation>,
    virtual_mic_session_mgr: Option<IAudioSessionManager2>,
    session_meters: Vec<(u32, IAudioMeterInformation)>,
    render_peak_smooth: f32,
    capture_peak_smooth: f32,
    vad_peak_smooth: HashMap<String, f32>,
    session_peak_smooth: HashMap<u32, f32>,
    last_sent_nonzero: bool,
    needs_vad_rebrand: bool,
    mic_capture_in_use: bool,
    last_mic_demand_sent: Option<bool>,
}

impl LiveComState {
    fn clear_handles(&mut self) {
        self.endpoint_volumes.clear();
        self.session_volumes.clear();
        self.render_meter = None;
        self.capture_meter = None;
        self.vad_role_meters.clear();
        self.virtual_mic_session_mgr = None;
        self.session_meters.clear();
    }

    fn refresh(&mut self) -> Result<WasapiSnapshot, String> {
        self.clear_handles();
        self.needs_vad_rebrand = false;
        enumerate_with_handles(Some(self))
    }

    fn check_virtual_mic_demand(&mut self) -> Option<bool> {
        let active = match self.virtual_mic_session_mgr {
            Some(ref mgr) => has_external_active_capture_session(mgr),
            None => false,
        };
        self.mic_capture_in_use = active;
        if self.last_mic_demand_sent != Some(active) {
            self.last_mic_demand_sent = Some(active);
            Some(active)
        } else {
            None
        }
    }

    fn poll_meters(&mut self) -> Option<WasapiMeters> {
        let raw_render = self
            .render_meter
            .as_ref()
            .and_then(|m| unsafe { m.GetPeakValue().ok() })
            .unwrap_or(0.0);
        let raw_capture = if self.mic_capture_in_use {
            self.capture_meter
                .as_ref()
                .and_then(|m| unsafe { m.GetPeakValue().ok() })
                .unwrap_or(0.0)
        } else {
            0.0
        };

        let mut raw_sessions: HashMap<u32, f32> = HashMap::new();
        for (pid, meter) in &self.session_meters {
            let p = unsafe { meter.GetPeakValue().ok() }.unwrap_or(0.0);
            let entry = raw_sessions.entry(*pid).or_insert(0.0);
            if p.is_finite() && p > *entry {
                *entry = p;
            }
        }

        self.render_peak_smooth = step_ballistic(self.render_peak_smooth, raw_render);
        self.capture_peak_smooth = if self.mic_capture_in_use {
            step_ballistic(self.capture_peak_smooth, raw_capture)
        } else {
            0.0
        };

        let mut vad_peaks = HashMap::new();
        for (role_key, meter) in &self.vad_role_meters {
            if role_key == "chatCapture" && !self.mic_capture_in_use {
                self.vad_peak_smooth.remove(role_key);
                continue;
            }
            let raw = unsafe { meter.GetPeakValue().ok() }.unwrap_or(0.0);
            let prev = self.vad_peak_smooth.get(role_key).copied().unwrap_or(0.0);
            let next = step_ballistic(prev, raw);
            if next > 0.0 {
                self.vad_peak_smooth.insert(role_key.clone(), next);
                vad_peaks.insert(role_key.clone(), next);
            } else {
                self.vad_peak_smooth.remove(role_key);
            }
        }

        // Step ballistics for all known PIDs and drop decayed silent ones.
        let mut active_pids: Vec<u32> = self.session_peak_smooth.keys().copied().collect();
        for pid in raw_sessions.keys() {
            if !self.session_peak_smooth.contains_key(pid) {
                active_pids.push(*pid);
            }
        }
        let mut session_peaks = Vec::new();
        for pid in active_pids {
            let target = raw_sessions.get(&pid).copied().unwrap_or(0.0);
            let prev = self.session_peak_smooth.get(&pid).copied().unwrap_or(0.0);
            let next = step_ballistic(prev, target);
            if next > 0.0 {
                self.session_peak_smooth.insert(pid, next);
                session_peaks.push((pid, next));
            } else {
                self.session_peak_smooth.remove(&pid);
            }
        }

        let any_nonzero = self.render_peak_smooth > 0.0
            || self.capture_peak_smooth > 0.0
            || !vad_peaks.is_empty()
            || !session_peaks.is_empty();

        if !any_nonzero && !self.last_sent_nonzero {
            return None;
        }
        self.last_sent_nonzero = any_nonzero;

        Some(WasapiMeters {
            render_peak: self.render_peak_smooth,
            capture_peak: self.capture_peak_smooth,
            vad_peaks,
            has_vad_meters: !self.vad_role_meters.is_empty(),
            session_peaks,
        })
    }
}

/// Smooth attack/release envelope ballistics (zero when silent, never invents peaks).
pub fn step_ballistic(current: f32, target: f32) -> f32 {
    let target = if target.is_finite() {
        target.clamp(0.0, 1.0)
    } else {
        0.0
    };
    if target >= current {
        let next = current + (target - current) * 0.65;
        if next < 0.001 {
            0.0
        } else {
            next.clamp(0.0, 1.0)
        }
    } else {
        let next = current * 0.82;
        if next < 0.002 {
            0.0
        } else {
            next
        }
    }
}

/// Enumerate active Windows audio endpoints, default devices, and audio sessions once.
/// Safely initializes and cleans up COM on the calling thread; never panics.
#[allow(dead_code)]
pub fn enumerate_snapshot() -> Result<WasapiSnapshot, String> {
    let _com = ComGuard::init_mta()?;
    // Keep all COM pointers inside enumerate_with_handles so they drop before _com.
    enumerate_with_handles(None)
}

fn worker_loop(cmd_rx: Receiver<WasapiCommand>, event_tx: Sender<WasapiEvent>) {
    let _com = match ComGuard::init_mta() {
        Ok(g) => g,
        Err(err) => {
            let _ = event_tx.send(WasapiEvent::Error(err));
            return;
        }
    };

    // Declare `live` AFTER `_com` so all COM objects release before `CoUninitialize`.
    if !cfg!(test) {
        rebrand_sonar_vad_endpoints();
    }
    let mut live = LiveComState::default();
    let mut last_refresh = Instant::now() - REFRESH_INTERVAL;
    let mut last_rebrand = Instant::now();
    let mut last_mic_demand = Instant::now() - MIC_DEMAND_TICK;

    loop {
        if last_refresh.elapsed() >= REFRESH_INTERVAL {
            last_refresh = Instant::now();
            match live.refresh() {
                Ok(snap) => {
                    if !cfg!(test)
                        && live.needs_vad_rebrand
                        && last_rebrand.elapsed() >= Duration::from_secs(10)
                    {
                        rebrand_sonar_vad_endpoints();
                        last_rebrand = Instant::now();
                    }
                    let _ = event_tx.send(WasapiEvent::Snapshot(Box::new(snap)));
                }
                Err(err) => {
                    let _ = event_tx.send(WasapiEvent::Error(err));
                }
            }
        }

        if last_mic_demand.elapsed() >= MIC_DEMAND_TICK {
            last_mic_demand = Instant::now();
            if let Some(active) = live.check_virtual_mic_demand() {
                let _ = event_tx.send(WasapiEvent::MicDemandChanged(active));
            }
        }

        if let Some(meters) = live.poll_meters() {
            let _ = event_tx.send(WasapiEvent::Meters(meters));
        }

        match cmd_rx.recv_timeout(METER_TICK) {
            Ok(first) => {
                if handle_commands(first, &cmd_rx, &mut live, &mut last_refresh, &event_tx) {
                    live.clear_handles();
                    return;
                }
            }
            Err(mpsc::RecvTimeoutError::Timeout) => {}
            Err(mpsc::RecvTimeoutError::Disconnected) => {
                live.clear_handles();
                return;
            }
        }
    }
}

fn handle_commands(
    first: WasapiCommand,
    cmd_rx: &Receiver<WasapiCommand>,
    live: &mut LiveComState,
    last_refresh: &mut Instant,
    event_tx: &Sender<WasapiEvent>,
) -> bool {
    let mut cmds = vec![first];
    while let Ok(next) = cmd_rx.try_recv() {
        cmds.push(next);
    }

    // Coalesce repeated volume sliders in the same burst so COM stays responsive.
    let mut latest_ep_vol: HashMap<String, f32> = HashMap::new();
    let mut latest_app_vol: HashMap<u32, f32> = HashMap::new();
    let mut ordered = Vec::with_capacity(cmds.len());

    for cmd in cmds {
        match cmd {
            WasapiCommand::Shutdown => return true,
            WasapiCommand::Refresh => {
                *last_refresh = Instant::now() - REFRESH_INTERVAL;
            }
            WasapiCommand::SetEndpointVolume { device_id, volume } => {
                latest_ep_vol.insert(device_id, volume.clamp(0.0, 1.0));
            }
            WasapiCommand::SetAppVolume { process_id, volume } => {
                latest_app_vol.insert(process_id, volume.clamp(0.0, 1.0));
            }
            other => ordered.push(other),
        }
    }

    for (device_id, volume) in latest_ep_vol {
        if let Some(ep_vol) = live.endpoint_volumes.get(&device_id) {
            if let Err(err) = unsafe { ep_vol.SetMasterVolumeLevelScalar(volume, std::ptr::null()) }
            {
                let _ = event_tx.send(WasapiEvent::Error(format!(
                    "SetEndpointVolume failed for {device_id}: {err}"
                )));
                *last_refresh = Instant::now() - REFRESH_INTERVAL;
            }
        }
    }

    for (process_id, volume) in latest_app_vol {
        if let Some(vols) = live.session_volumes.get(&process_id) {
            for sv in vols {
                let _ = unsafe { sv.SetMasterVolume(volume, std::ptr::null()) };
            }
        }
    }

    for cmd in ordered {
        match cmd {
            WasapiCommand::SetEndpointMute { device_id, muted } => {
                if let Some(ep_vol) = live.endpoint_volumes.get(&device_id) {
                    if let Err(err) = unsafe { ep_vol.SetMute(muted, std::ptr::null()) } {
                        let _ = event_tx.send(WasapiEvent::Error(format!(
                            "SetEndpointMute failed for {device_id}: {err}"
                        )));
                        *last_refresh = Instant::now() - REFRESH_INTERVAL;
                    }
                }
            }
            WasapiCommand::SetAppMute { process_id, muted } => {
                if let Some(vols) = live.session_volumes.get(&process_id) {
                    for sv in vols {
                        let _ = unsafe { sv.SetMute(muted, std::ptr::null()) };
                    }
                }
            }
            WasapiCommand::SyncVadVisibility {
                mic_render_visible,
                stream_visible,
            } => {
                if !cfg!(test) {
                    sync_sonar_vad_visibility(mic_render_visible, stream_visible);
                }
            }
            WasapiCommand::DisableAllSonarVads => {
                if !cfg!(test) {
                    disable_all_sonar_vads();
                }
            }
            WasapiCommand::Shutdown
            | WasapiCommand::Refresh
            | WasapiCommand::SetEndpointVolume { .. }
            | WasapiCommand::SetAppVolume { .. } => {}
        }
    }

    false
}

fn enumerate_with_handles(mut live: Option<&mut LiveComState>) -> Result<WasapiSnapshot, String> {
    let enumerator: IMMDeviceEnumerator =
        unsafe { CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL) }
            .map_err(|e| format!("CoCreateInstance(MMDeviceEnumerator) failed: {e}"))?;

    let default_render = unsafe { enumerator.GetDefaultAudioEndpoint(eRender, eMultimedia) }.ok();
    let default_capture = unsafe { enumerator.GetDefaultAudioEndpoint(eCapture, eMultimedia) }.ok();

    let default_render_id = default_render.as_ref().and_then(read_device_id);
    let default_capture_id = default_capture.as_ref().and_then(read_device_id);

    let mut snap = WasapiSnapshot {
        default_render_id: default_render_id.clone(),
        default_capture_id: default_capture_id.clone(),
        render_volume: 1.0,
        capture_volume: 1.0,
        ..Default::default()
    };

    enumerate_flow(
        &enumerator,
        eRender,
        "render",
        default_render_id.as_deref(),
        &mut snap.endpoints,
        live.as_deref_mut(),
    );
    enumerate_flow(
        &enumerator,
        eCapture,
        "capture",
        default_capture_id.as_deref(),
        &mut snap.endpoints,
        live.as_deref_mut(),
    );

    if let Some(ref dev) = default_render {
        let (vol, muted) = read_endpoint_volume(dev);
        snap.render_volume = vol;
        snap.render_muted = muted;
        if let Ok(meter) = unsafe { dev.Activate::<IAudioMeterInformation>(CLSCTX_ALL, None) } {
            snap.render_peak = unsafe { meter.GetPeakValue().ok() }
                .filter(|v| v.is_finite())
                .unwrap_or(0.0)
                .clamp(0.0, 1.0);
            if let Some(ref mut l) = live {
                l.render_meter = Some(meter);
            }
        }
    }

    // Enumerate sessions across default render AND all active Sonar render VAD endpoints
    // so apps playing on Chat, Media, or Aux are captured with their true endpoint device_id.
    let mut session_targets: Vec<String> = Vec::new();
    for ep in &snap.endpoints {
        if ep.data_flow.eq_ignore_ascii_case("render")
            && (ep.is_vad || default_render_id.as_deref() == Some(ep.id.as_str()))
        {
            session_targets.push(ep.id.clone());
        }
    }
    let mut seen_sessions: HashMap<u32, WasapiSession> = HashMap::new();
    for ep_id in session_targets {
        let wide = HSTRING::from(ep_id.as_str());
        if let Ok(dev) = unsafe { enumerator.GetDevice(PCWSTR(wide.as_ptr())) } {
            for s in enumerate_sessions(&dev, &ep_id, live.as_deref_mut()) {
                match seen_sessions.get_mut(&s.process_id) {
                    Some(existing) => {
                        let new_active = s.state.eq_ignore_ascii_case("active");
                        let old_active = existing.state.eq_ignore_ascii_case("active");
                        if (new_active && !old_active)
                            || (new_active == old_active && s.peak > existing.peak)
                        {
                            *existing = s;
                        }
                    }
                    None => {
                        seen_sessions.insert(s.process_id, s);
                    }
                }
            }
        }
    }
    let mut merged_sessions: Vec<WasapiSession> = seen_sessions.into_values().collect();
    merged_sessions.sort_by(|a, b| {
        let a_act = a.state == "active";
        let b_act = b.state == "active";
        b_act
            .cmp(&a_act)
            .then_with(|| a.display_name.to_lowercase().cmp(&b.display_name.to_lowercase()))
    });
    snap.sessions = merged_sessions;

    // Never touch physical capture microphones during enumeration/metering so hardware mic & AI DSP stay idle.
    Ok(snap)
}

fn enumerate_flow(
    enumerator: &IMMDeviceEnumerator,
    flow: EDataFlow,
    flow_name: &str,
    default_id: Option<&str>,
    out: &mut Vec<WasapiEndpoint>,
    mut live: Option<&mut LiveComState>,
) {
    let Ok(collection) = (unsafe { enumerator.EnumAudioEndpoints(flow, DEVICE_STATE_ACTIVE) })
    else {
        return;
    };
    let count = unsafe { collection.GetCount() }.unwrap_or(0);
    for idx in 0..count {
        let Ok(dev) = (unsafe { collection.Item(idx) }) else {
            continue;
        };
        let Some(id) = read_device_id(&dev) else {
            continue;
        };
        let friendly_name = read_friendly_name(&dev);
        let display_name = if friendly_name.is_empty() {
            id.clone()
        } else {
            friendly_name
        };
        let (is_vad, vad_role) = match read_sonar_vad_role(&dev) {
            Some(role) => (true, role),
            None => detect_sonar_vad(&display_name),
        };
        let is_physical_capture = flow_name == "capture" && !is_vad;
        let (volume, muted) = read_endpoint_volume(&dev);
        let channels = if is_physical_capture {
            2
        } else {
            read_device_channels(&dev)
        };
        let is_default = default_id.is_some_and(|d| d == id);

        if let Some(ref mut l) = live {
            if is_vad && display_name.to_ascii_lowercase().contains("steelseries") {
                l.needs_vad_rebrand = true;
            }
            if let Ok(ep_vol) = unsafe { dev.Activate::<IAudioEndpointVolume>(CLSCTX_ALL, None) } {
                l.endpoint_volumes.insert(id.clone(), ep_vol);
            }
            if flow_name == "capture" && is_vad && vad_role == "chatCapture" {
                if let Ok(mgr) = unsafe { dev.Activate::<IAudioSessionManager2>(CLSCTX_ALL, None) }
                {
                    l.virtual_mic_session_mgr = Some(mgr);
                }
            }
            let allow_vad_meter = (flow_name == "render"
                && matches!(vad_role, "game" | "chatRender" | "media" | "aux"))
                || (flow_name == "capture" && vad_role == "chatCapture" && l.mic_capture_in_use);
            if is_vad && allow_vad_meter {
                if let Ok(meter) = unsafe { dev.Activate::<IAudioMeterInformation>(CLSCTX_ALL, None) }
                {
                    l.vad_role_meters.insert(vad_role.to_string(), meter);
                }
            }
        }

        out.push(WasapiEndpoint {
            id,
            friendly_name: sanitize_sonar_device_name(&display_name),
            data_flow: flow_name.to_string(),
            role: vad_role.to_string(),
            is_default,
            is_vad,
            volume,
            muted,
            channels,
        });
    }
}

fn enumerate_sessions(
    device: &IMMDevice,
    device_id: &str,
    mut live: Option<&mut LiveComState>,
) -> Vec<WasapiSession> {
    let Ok(mgr) = (unsafe { device.Activate::<IAudioSessionManager2>(CLSCTX_ALL, None) }) else {
        return Vec::new();
    };
    let Ok(enumerator) = (unsafe { mgr.GetSessionEnumerator() }) else {
        return Vec::new();
    };
    let count = unsafe { enumerator.GetCount() }.unwrap_or(0);

    // Deduplicate multi-stream processes while caching every stream's COM handle.
    let mut by_key: HashMap<(bool, u32), WasapiSession> = HashMap::new();
    let mut order: Vec<(bool, u32)> = Vec::new();

    for idx in 0..count {
        let Ok(ctrl) = (unsafe { enumerator.GetSession(idx) }) else {
            continue;
        };
        let Ok(state) = (unsafe { ctrl.GetState() }) else {
            continue;
        };
        if state == AudioSessionStateExpired {
            continue;
        }
        let Ok(ctrl2) = ctrl.cast::<IAudioSessionControl2>() else {
            continue;
        };

        let is_system_sound = unsafe { ctrl2.IsSystemSoundsSession() } == S_OK;
        let process_id = unsafe { ctrl2.GetProcessId() }.unwrap_or(0);
        if is_system_sound || process_id == 0 || process_id == 4 {
            continue;
        }

        let session_id = unsafe { ctrl2.GetSessionInstanceIdentifier() }
            .map(|p| unsafe { pwstr_to_string_and_free(p) })
            .ok()
            .filter(|s| !s.is_empty())
            .unwrap_or_else(|| format!("{device_id}|{process_id}|{idx}"));

        let raw_display = unsafe { ctrl.GetDisplayName() }
            .map(|p| unsafe { pwstr_to_string_and_free(p) })
            .unwrap_or_default();

        let proc_name = resolve_process_name(process_id).unwrap_or_default();
        let display_name = clean_session_display_name(&raw_display, &proc_name, process_id);
        let process_name = if proc_name.is_empty() {
            display_name.clone()
        } else {
            proc_name
        };

        if raw_display.to_ascii_lowercase().contains("audiosrv.dll")
            || is_internal_audio_service(process_id, is_system_sound, &process_name, &display_name)
        {
            continue;
        }

        let (volume, muted) = if let Ok(sv) = ctrl.cast::<ISimpleAudioVolume>() {
            let v = unsafe { sv.GetMasterVolume().ok() }
                .filter(|v| v.is_finite())
                .unwrap_or(1.0)
                .clamp(0.0, 1.0);
            let m = unsafe { sv.GetMute().ok() }.is_some_and(|b| b.as_bool());
            if let Some(ref mut l) = live {
                l.session_volumes.entry(process_id).or_default().push(sv);
            }
            (v, m)
        } else {
            (1.0, false)
        };

        let peak = if let Ok(meter) = ctrl.cast::<IAudioMeterInformation>() {
            let p = unsafe { meter.GetPeakValue().ok() }
                .filter(|v| v.is_finite())
                .unwrap_or(0.0)
                .clamp(0.0, 1.0);
            if let Some(ref mut l) = live {
                l.session_meters.push((process_id, meter));
            }
            p
        } else {
            0.0
        };

        let state_str = if state == AudioSessionStateActive {
            "active"
        } else {
            "inactive"
        };

        let key = (is_system_sound, process_id);
        if let Some(existing) = by_key.get_mut(&key) {
            if state_str == "active" {
                existing.state = "active".to_string();
            }
            if peak > existing.peak {
                existing.peak = peak;
            }
        } else {
            order.push(key);
            by_key.insert(
                key,
                WasapiSession {
                    id: session_id,
                    process_id,
                    process_name,
                    display_name,
                    is_system_sound,
                    state: state_str.to_string(),
                    device_id: device_id.to_string(),
                    volume,
                    muted,
                    peak,
                },
            );
        }
    }

    let mut sessions: Vec<WasapiSession> = order
        .into_iter()
        .filter_map(|k| by_key.remove(&k))
        .collect();
    sessions.sort_by(|a, b| {
        let a_act = a.state == "active";
        let b_act = b.state == "active";
        b_act
            .cmp(&a_act)
            .then_with(|| a.display_name.to_lowercase().cmp(&b.display_name.to_lowercase()))
    });
    sessions
}

fn read_device_id(device: &IMMDevice) -> Option<String> {
    let pwstr = unsafe { device.GetId() }.ok()?;
    let id = unsafe { pwstr_to_string_and_free(pwstr) };
    if id.is_empty() {
        None
    } else {
        Some(id)
    }
}

fn read_friendly_name(device: &IMMDevice) -> String {
    read_property_string(device, &PKEY_Device_FriendlyName)
}

fn read_property_string(device: &IMMDevice, key: &PROPERTYKEY) -> String {
    read_property_string_and_vt(device, key).0
}

fn read_property_string_and_vt(device: &IMMDevice, key: &PROPERTYKEY) -> (String, u16) {
    let Ok(store) = (unsafe { device.OpenPropertyStore(STGM_READ) }) else {
        return (String::new(), 0);
    };
    let Ok(prop) = (unsafe { store.GetValue(key) }) else {
        return (String::new(), 0);
    };
    let vt = unsafe { prop.as_raw().Anonymous.Anonymous.vt };
    (prop.to_string(), vt)
}

fn read_sonar_vad_role(device: &IMMDevice) -> Option<&'static str> {
    let store = unsafe { device.OpenPropertyStore(STGM_READ) }.ok()?;
    let prop = unsafe { store.GetValue(&PKEY_SS_VAD_ROLE) }.ok()?;
    let val: u32 = prop.to_string().trim().parse().ok()?;
    match val {
        0 => None,
        1 => Some("chatRender"),
        2 => Some("game"),
        3 => Some("chatCapture"),
        4 => Some("stream"),
        5 => Some("media"),
        6 => Some("aux"),
        _ => Some(""),
    }
}

fn read_endpoint_volume(device: &IMMDevice) -> (f32, bool) {
    let Ok(ep_vol) = (unsafe { device.Activate::<IAudioEndpointVolume>(CLSCTX_ALL, None) }) else {
        return (1.0, false);
    };
    let vol = unsafe { ep_vol.GetMasterVolumeLevelScalar().ok() }
        .filter(|v| v.is_finite())
        .unwrap_or(1.0)
        .clamp(0.0, 1.0);
    let muted = unsafe { ep_vol.GetMute().ok() }.is_some_and(|b| b.as_bool());
    (vol, muted)
}

fn read_device_channels(device: &IMMDevice) -> i32 {
    let Ok(client) = (unsafe { device.Activate::<IAudioClient>(CLSCTX_ALL, None) }) else {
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
        n as i32
    };
    if ch > 0 {
        ch
    } else {
        2
    }
}

unsafe fn pwstr_to_string_and_free(pwstr: PWSTR) -> String {
    if pwstr.is_null() {
        return String::new();
    }
    let s = pwstr.to_string().unwrap_or_default();
    CoTaskMemFree(Some(pwstr.0.cast()));
    s
}

fn resolve_process_name(pid: u32) -> Option<String> {
    if pid == 0 {
        return None;
    }
    let handle = unsafe { OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, false, pid) }.ok()?;
    let _guard = HandleGuard(handle);
    let mut buf = vec![0u16; 512];
    let mut len = buf.len() as u32;
    unsafe {
        QueryFullProcessImageNameW(
            handle,
            PROCESS_NAME_WIN32,
            PWSTR(buf.as_mut_ptr()),
            &mut len,
        )
        .ok()?;
    }
    let path = String::from_utf16_lossy(&buf[..len as usize]);
    let stem = Path::new(&path)
        .file_stem()
        .and_then(|s| s.to_str())
        .map(str::to_string)?;
    if stem.is_empty() {
        None
    } else {
        Some(stem)
    }
}

fn clean_session_display_name(raw_display: &str, proc_name: &str, pid: u32) -> String {
    let trimmed = raw_display.trim();
    if !trimmed.is_empty() && !trimmed.starts_with('@') {
        return trimmed.to_string();
    }
    if !proc_name.is_empty() {
        let mut chars = proc_name.chars();
        if let Some(first) = chars.next() {
            return format!("{}{}", first.to_uppercase(), chars.as_str());
        }
        return proc_name.to_string();
    }
    format!("PID {pid}")
}

/// Returns `true` for internal Windows audio/driver services and system sessions that
/// should be excluded from `routed_apps` (`Apps` / `Apps to be routed`).
pub fn is_internal_audio_service(
    process_id: u32,
    is_system_sound: bool,
    process_name: &str,
    display_name: &str,
) -> bool {
    if is_system_sound || process_id == 0 || process_id == 4 {
        return true;
    }
    is_service_token(process_name) || is_service_token(display_name)
}

fn is_service_token(raw: &str) -> bool {
    let base = raw
        .trim()
        .rsplit(['\\', '/'])
        .next()
        .unwrap_or("")
        .to_ascii_lowercase();
    let stem = base.strip_suffix(".exe").unwrap_or(&base).trim();
    if stem.is_empty() {
        return false;
    }
    matches!(
        stem,
        "audiodg"
            | "svchost"
            | "idle"
            | "system"
            | "system sounds"
            | "system idle process"
            | "rtkauduservice64"
            | "rtkauduservice"
            | "rtkaudbg64"
            | "rtkaudbg"
            | "rtkaudioservice64"
            | "rtkaudioservice"
    ) || stem.starts_with("rtkaud")
        || stem.contains("audiosrv.dll")
        || stem.contains("audio device graph isolation")
}

fn detect_sonar_vad(friendly_name: &str) -> (bool, &'static str) {
    let lower = friendly_name.to_ascii_lowercase();
    let is_sonar = lower.contains("steelseries sonar")
        || lower.contains("sonar -")
        || lower.contains("sonar virtual audio device");
    if !is_sonar {
        return (false, "");
    }
    if lower.contains("gaming") {
        (true, "game")
    } else if lower.contains("chat") {
        (true, "chatRender")
    } else if lower.contains("microphone") {
        (true, "chatCapture")
    } else if lower.contains("media") {
        (true, "media")
    } else if lower.contains("aux") {
        (true, "aux")
    } else if lower.contains("stream") {
        (true, "stream")
    } else {
        (true, "")
    }
}

struct RegKeyGuard(HKEY);

impl Drop for RegKeyGuard {
    fn drop(&mut self) {
        if !self.0.is_invalid() && !self.0.0.is_null() {
            unsafe {
                let _ = RegCloseKey(self.0);
            }
        }
    }
}

fn reg_open(root: HKEY, subkey: &str, access: windows::Win32::System::Registry::REG_SAM_FLAGS) -> Option<RegKeyGuard> {
    let subkey_w = HSTRING::from(subkey);
    let mut hkey = HKEY::default();
    let err = unsafe { RegOpenKeyExW(root, PCWSTR(subkey_w.as_ptr()), 0, access, &mut hkey) };
    if err == ERROR_SUCCESS {
        Some(RegKeyGuard(hkey))
    } else {
        None
    }
}

fn reg_enum_subkeys(hkey: HKEY) -> Vec<String> {
    let mut out = Vec::new();
    let mut idx = 0u32;
    let mut buf = vec![0u16; 256];
    loop {
        let mut len = buf.len() as u32;
        let err = unsafe {
            RegEnumKeyExW(
                hkey,
                idx,
                PWSTR(buf.as_mut_ptr()),
                &mut len,
                None,
                PWSTR::null(),
                None,
                None,
            )
        };
        if err != ERROR_SUCCESS {
            break;
        }
        out.push(String::from_utf16_lossy(&buf[..len as usize]));
        idx += 1;
    }
    out
}

fn reg_read_string(hkey: HKEY, value_name: &str) -> Option<String> {
    let name_w = HSTRING::from(value_name);
    let mut reg_type = REG_VALUE_TYPE::default();
    let mut size = 0u32;
    let err = unsafe {
        RegQueryValueExW(
            hkey,
            PCWSTR(name_w.as_ptr()),
            None,
            Some(&mut reg_type),
            None,
            Some(&mut size),
        )
    };
    if err != ERROR_SUCCESS || size == 0 {
        return None;
    }
    let mut buf = vec![0u8; size as usize];
    let err = unsafe {
        RegQueryValueExW(
            hkey,
            PCWSTR(name_w.as_ptr()),
            None,
            Some(&mut reg_type),
            Some(buf.as_mut_ptr()),
            Some(&mut size),
        )
    };
    if err != ERROR_SUCCESS {
        return None;
    }
    if reg_type != REG_SZ && reg_type != REG_MULTI_SZ {
        return None;
    }
    let words: Vec<u16> = buf[..size as usize]
        .chunks_exact(2)
        .map(|c| u16::from_le_bytes([c[0], c[1]]))
        .collect();
    let s = String::from_utf16_lossy(&words);
    Some(s.trim_end_matches('\0').to_string())
}

fn reg_value_exists(hkey: HKEY, value_name: &str) -> bool {
    let name_w = HSTRING::from(value_name);
    let mut size = 0u32;
    let err = unsafe {
        RegQueryValueExW(
            hkey,
            PCWSTR(name_w.as_ptr()),
            None,
            None,
            None,
            Some(&mut size),
        )
    };
    err == ERROR_SUCCESS
}

fn reg_write_sz(hkey: HKEY, value_name: &str, value: &str) {
    let name_w = HSTRING::from(value_name);
    let mut wide: Vec<u16> = value.encode_utf16().collect();
    wide.push(0);
    let bytes: &[u8] =
        unsafe { std::slice::from_raw_parts(wide.as_ptr().cast::<u8>(), wide.len() * 2) };
    let _ = unsafe { RegSetValueExW(hkey, PCWSTR(name_w.as_ptr()), 0, REG_SZ, Some(bytes)) };
}

const VT_LPWSTR_CODE: u16 = 31;

fn make_lpwstr_propvariant(s: &str) -> PROPVARIANT {
    let mut wide: Vec<u16> = s.encode_utf16().collect();
    wide.push(0);
    let byte_len = wide.len() * std::mem::size_of::<u16>();
    unsafe {
        let ptr = CoTaskMemAlloc(byte_len) as *mut u16;
        if ptr.is_null() {
            return PROPVARIANT::new();
        }
        std::ptr::copy_nonoverlapping(wide.as_ptr(), ptr, wide.len());
        let mut raw: windows::core::imp::PROPVARIANT = std::mem::zeroed();
        raw.Anonymous.Anonymous.vt = VT_LPWSTR_CODE;
        raw.Anonymous.Anonymous.Anonymous.pwszVal = ptr;
        PROPVARIANT::from_raw(raw)
    }
}

fn rebrand_com_endpoints() {
    let Ok(enumerator) =
        (unsafe { CoCreateInstance::<_, IMMDeviceEnumerator>(&MMDeviceEnumerator, None, CLSCTX_ALL) })
    else {
        return;
    };

    for flow in [eRender, eCapture] {
        let Ok(collection) =
            (unsafe { enumerator.EnumAudioEndpoints(flow, DEVICE_STATE(DEVICE_STATEMASK_ALL)) })
        else {
            continue;
        };
        let count = unsafe { collection.GetCount() }.unwrap_or(0);
        for idx in 0..count {
            let Ok(dev) = (unsafe { collection.Item(idx) }) else {
                continue;
            };
            let is_sonar = read_sonar_vad_role(&dev).is_some()
                || read_friendly_name(&dev)
                    .to_ascii_lowercase()
                    .contains("steelseries sonar");
            if !is_sonar {
                continue;
            }

            let (desc, desc_vt) = read_property_string_and_vt(&dev, &PKEY_DEVICE_DESC);
            let (iface, iface_vt) =
                read_property_string_and_vt(&dev, &PKEY_DEVICE_INTERFACE_FRIENDLY_NAME);
            let new_desc = sanitize_sonar_device_name(&desc);
            let new_iface = sanitize_sonar_device_name(&iface);

            let update_desc = !desc.is_empty() && (new_desc != desc || desc_vt != VT_LPWSTR_CODE);
            let update_iface =
                !iface.is_empty() && (new_iface != iface || iface_vt != VT_LPWSTR_CODE);

            if !update_desc && !update_iface {
                continue;
            }

            let Ok(store) = (unsafe { dev.OpenPropertyStore(STGM_READWRITE) }) else {
                continue;
            };
            if update_desc {
                let pv = make_lpwstr_propvariant(&new_desc);
                let _ = unsafe { store.SetValue(&PKEY_DEVICE_DESC, &pv) };
            }
            if update_iface {
                let pv = make_lpwstr_propvariant(&new_iface);
                let _ = unsafe { store.SetValue(&PKEY_DEVICE_INTERFACE_FRIENDLY_NAME, &pv) };
            }
            let _ = unsafe { store.Commit() };
        }
    }
}

fn rebrand_registry_endpoints() {
    // 1. Enum\ROOT\MEDIA\*
    let root_media_path = r"SYSTEM\CurrentControlSet\Enum\ROOT\MEDIA";
    if let Some(root_media) = reg_open(HKEY_LOCAL_MACHINE, root_media_path, KEY_READ) {
        for sub in reg_enum_subkeys(root_media.0) {
            let full = format!(r"{root_media_path}\{sub}");
            let Some(key_ro) = reg_open(HKEY_LOCAL_MACHINE, &full, KEY_READ) else {
                continue;
            };
            let Some(hw_id) = reg_read_string(key_ro.0, "HardwareID") else {
                continue;
            };
            if !hw_id.to_ascii_lowercase().contains(r"root\ven_ssgg&dev_0001") {
                continue;
            }
            let needs_update = match reg_read_string(key_ro.0, "FriendlyName") {
                Some(name) => name.to_ascii_lowercase().contains("steelseries"),
                None => true,
            };
            if needs_update {
                if let Some(key_rw) = reg_open(HKEY_LOCAL_MACHINE, &full, KEY_SET_VALUE) {
                    reg_write_sz(key_rw.0, "FriendlyName", "Sonar Virtual Audio Device");
                }
            }
        }
    }

    // 2. Control\Class\{4d36e96c-e325-11ce-bfc1-08002be10318}\*
    const MEDIA_CLASS_PATH: &str =
        r"SYSTEM\CurrentControlSet\Control\Class\{4d36e96c-e325-11ce-bfc1-08002be10318}";
    const MEDIA_CATEGORY_GUIDS: [&str; 6] = [
        "{43C0BAD3-6957-4F08-A5C6-AE13C17D9DFA}",
        "{7113199D-1914-4A23-B3D6-F53C40A2FD40}",
        "{B86FDF6D-14D5-44C3-B42F-E31A0682080C}",
        "{201B3AE5-D970-4EB5-B6B3-0F34A00841B5}",
        "{155C1287-171A-4BC6-BB85-10B31BE2746E}",
        "{2D0F2039-EA2E-4473-B780-0097A3D84E8A}",
    ];
    if let Some(class_root) = reg_open(HKEY_LOCAL_MACHINE, MEDIA_CLASS_PATH, KEY_READ) {
        for sub in reg_enum_subkeys(class_root.0) {
            let sub_path = format!(r"{MEDIA_CLASS_PATH}\{sub}");
            let sentinel = format!(r"{sub_path}\MediaCategories\{}", MEDIA_CATEGORY_GUIDS[0]);
            if reg_open(HKEY_LOCAL_MACHINE, &sentinel, KEY_READ).is_none() {
                continue;
            }
            if let Some(key_rw) = reg_open(HKEY_LOCAL_MACHINE, &sub_path, KEY_READ | KEY_WRITE) {
                if let Some(desc) = reg_read_string(key_rw.0, "DriverDesc") {
                    if desc.to_ascii_lowercase().contains("steelseries") {
                        let sanitized = sanitize_sonar_device_name(&desc);
                        if sanitized != desc {
                            reg_write_sz(key_rw.0, "DriverDesc", &sanitized);
                        }
                    }
                }
            }
            for guid in MEDIA_CATEGORY_GUIDS {
                let cat_path = format!(r"{sub_path}\MediaCategories\{guid}");
                if let Some(cat_rw) = reg_open(HKEY_LOCAL_MACHINE, &cat_path, KEY_READ | KEY_WRITE) {
                    if let Some(name) = reg_read_string(cat_rw.0, "Name") {
                        let sanitized = sanitize_sonar_device_name(&name);
                        if sanitized != name {
                            reg_write_sz(cat_rw.0, "Name", &sanitized);
                        }
                    }
                }
            }
        }
    }

    // 3. Direct fallback on MMDevices\Audio\{Render|Capture}\*\Properties
    const PKEY_VAD_ROLE_VAL: &str = "{f141e7cc-921b-466d-802f-879d6d4aec17},0";
    const PKEY_DESC_VAL: &str = "{a45c254e-df1c-4efd-8020-67d146a850e0},2";
    const PKEY_IFACE_VAL: &str = "{b3f8fa53-0004-438e-9003-51a46e139bfc},6";
    for flow in ["Render", "Capture"] {
        let flow_path =
            format!(r"SOFTWARE\Microsoft\Windows\CurrentVersion\MMDevices\Audio\{flow}");
        let Some(flow_key) = reg_open(HKEY_LOCAL_MACHINE, &flow_path, KEY_READ) else {
            continue;
        };
        for ep_id in reg_enum_subkeys(flow_key.0) {
            let props_path = format!(r"{flow_path}\{ep_id}\Properties");
            let Some(props_ro) = reg_open(HKEY_LOCAL_MACHINE, &props_path, KEY_READ) else {
                continue;
            };
            if !reg_value_exists(props_ro.0, PKEY_VAD_ROLE_VAL) {
                continue;
            }
            for val_name in [PKEY_DESC_VAL, PKEY_IFACE_VAL] {
                if let Some(raw) = reg_read_string(props_ro.0, val_name) {
                    if raw.to_ascii_lowercase().contains("steelseries") {
                        let sanitized = sanitize_sonar_device_name(&raw);
                        if sanitized != raw {
                            if let Some(props_rw) =
                                reg_open(HKEY_LOCAL_MACHINE, &props_path, KEY_SET_VALUE)
                            {
                                reg_write_sz(props_rw.0, val_name, &sanitized);
                            }
                        }
                    }
                }
            }
        }
    }
}

/// Best-effort, idempotent rebranding of Sonar Virtual Audio Device endpoints
/// (COM `IPropertyStore` + persistent Windows Registry) to strip `"SteelSeries "` prefixes.
/// Silently tolerates `E_ACCESSDENIED` / `ERROR_ACCESS_DENIED` when non-elevated.
pub fn rebrand_sonar_vad_endpoints() {
    rebrand_com_endpoints();
    rebrand_registry_endpoints();
}

const CLSID_POLICY_CONFIG: GUID = GUID::from_u128(0x870af99c_171d_4f9e_af0d_e63df40c2bc9);
const IID_IPOLICY_CONFIG: GUID = GUID::from_u128(0xf8679f50_850a_41cf_9c72_430f290290c8);

#[repr(C)]
struct PolicyConfigVtbl {
    query_interface: unsafe extern "system" fn(*mut c_void, *const GUID, *mut *mut c_void) -> HRESULT,
    add_ref: unsafe extern "system" fn(*mut c_void) -> u32,
    release: unsafe extern "system" fn(*mut c_void) -> u32,
    unused1: *const c_void,
    unused2: *const c_void,
    unused3: *const c_void,
    unused4: *const c_void,
    unused5: *const c_void,
    unused6: *const c_void,
    unused7: *const c_void,
    unused8: *const c_void,
    get_property_value: *const c_void,
    set_property_value: *const c_void,
    set_default_endpoint: *const c_void,
    set_endpoint_visibility: unsafe extern "system" fn(*mut c_void, PCWSTR, i32) -> HRESULT,
}

#[repr(C)]
struct PolicyConfigRaw {
    vtbl: *const PolicyConfigVtbl,
}

struct PolicyConfigGuard(*mut PolicyConfigRaw);

impl Drop for PolicyConfigGuard {
    fn drop(&mut self) {
        if !self.0.is_null() {
            unsafe {
                ((*(*self.0).vtbl).release)(self.0.cast());
            }
        }
    }
}

fn create_policy_config() -> Option<PolicyConfigGuard> {
    let unknown: windows::core::IUnknown = unsafe {
        windows::Win32::System::Com::CoCreateInstance(&CLSID_POLICY_CONFIG, None, CLSCTX_ALL)
    }
    .ok()?;
    let mut ptr: *mut c_void = std::ptr::null_mut();
    let hr = unsafe { unknown.query(&IID_IPOLICY_CONFIG, &mut ptr) };
    if hr.is_err() || ptr.is_null() {
        return None;
    }
    Some(PolicyConfigGuard(ptr.cast()))
}

/// Enable or disable a Windows audio endpoint via `IPolicyConfig::SetEndpointVisibility`.
pub fn set_endpoint_visibility(device_id: &str, visible: bool) -> bool {
    let Ok(_com) = ComGuard::init_mta() else {
        return false;
    };
    let Some(policy) = create_policy_config() else {
        return false;
    };
    set_endpoint_visibility_with(&policy, device_id, visible)
}

fn set_endpoint_visibility_with(policy: &PolicyConfigGuard, device_id: &str, visible: bool) -> bool {
    let wide = HSTRING::from(device_id);
    let vis = if visible { 1i32 } else { 0i32 };
    let hr = unsafe { ((*(*policy.0).vtbl).set_endpoint_visibility)(policy.0.cast(), PCWSTR(wide.as_ptr()), vis) };
    hr.is_ok()
}

/// Check whether any Sonar Virtual Audio Device endpoint exists on the system
/// (including endpoints currently in `DEVICE_STATE_DISABLED`).
pub fn has_installed_sonar_vad() -> bool {
    let Ok(_com) = ComGuard::init_mta() else {
        return false;
    };
    let Ok(enumerator) =
        (unsafe { CoCreateInstance::<_, IMMDeviceEnumerator>(&MMDeviceEnumerator, None, CLSCTX_ALL) })
    else {
        return false;
    };
    for flow in [eRender, eCapture] {
        let Ok(collection) =
            (unsafe { enumerator.EnumAudioEndpoints(flow, DEVICE_STATE(DEVICE_STATEMASK_ALL)) })
        else {
            continue;
        };
        let count = unsafe { collection.GetCount() }.unwrap_or(0);
        for idx in 0..count {
            let Ok(dev) = (unsafe { collection.Item(idx) }) else {
                continue;
            };
            if read_sonar_vad_role(&dev).is_some() {
                return true;
            }
        }
    }
    false
}

/// Disable all 8 Sonar Virtual Audio Device endpoints in Windows Core Audio.
pub fn disable_all_sonar_vads() {
    let Ok(_com) = ComGuard::init_mta() else {
        return;
    };
    let Some(policy) = create_policy_config() else {
        return;
    };
    let Ok(enumerator) =
        (unsafe { CoCreateInstance::<_, IMMDeviceEnumerator>(&MMDeviceEnumerator, None, CLSCTX_ALL) })
    else {
        return;
    };
    for flow in [eRender, eCapture] {
        let Ok(collection) =
            (unsafe { enumerator.EnumAudioEndpoints(flow, DEVICE_STATE(DEVICE_STATEMASK_ALL)) })
        else {
            continue;
        };
        let count = unsafe { collection.GetCount() }.unwrap_or(0);
        for idx in 0..count {
            let Ok(dev) = (unsafe { collection.Item(idx) }) else {
                continue;
            };
            if read_sonar_vad_role(&dev).is_none() {
                continue;
            }
            let Some(id) = read_device_id(&dev) else {
                continue;
            };
            let state = unsafe { dev.GetState() }.unwrap_or(DEVICE_STATE(0));
            if state == DEVICE_STATE_ACTIVE {
                let _ = set_endpoint_visibility_with(&policy, &id, false);
            }
        }
    }
}

/// Synchronize visibility of Sonar VAD endpoints:
/// - Render `game`, `chatRender`, `media`, `aux` -> always visible
/// - Capture `chatCapture` -> always visible (so apps can see Sonar Mic input)
/// - Render `chatCapture` (`Sonar - Microphone` speaker) -> `mic_render_visible` (hidden when idle)
/// - Render/Capture `stream` -> `stream_visible` (hidden in Classic mode)
pub fn sync_sonar_vad_visibility(mic_render_visible: bool, stream_visible: bool) {
    let Ok(_com) = ComGuard::init_mta() else {
        return;
    };
    let Some(policy) = create_policy_config() else {
        return;
    };
    let Ok(enumerator) =
        (unsafe { CoCreateInstance::<_, IMMDeviceEnumerator>(&MMDeviceEnumerator, None, CLSCTX_ALL) })
    else {
        return;
    };

    for (flow, is_render) in [(eRender, true), (eCapture, false)] {
        let Ok(collection) =
            (unsafe { enumerator.EnumAudioEndpoints(flow, DEVICE_STATE(DEVICE_STATEMASK_ALL)) })
        else {
            continue;
        };
        let count = unsafe { collection.GetCount() }.unwrap_or(0);
        for idx in 0..count {
            let Ok(dev) = (unsafe { collection.Item(idx) }) else {
                continue;
            };
            let Some(role) = read_sonar_vad_role(&dev) else {
                continue;
            };
            let Some(id) = read_device_id(&dev) else {
                continue;
            };
            let want_visible = match (is_render, role) {
                (true, "game" | "chatRender" | "media" | "aux") => true,
                (false, "chatCapture") => true,
                (true, "chatCapture") => mic_render_visible,
                (_, "stream") => stream_visible,
                _ => continue,
            };
            let cur_state = unsafe { dev.GetState() }.unwrap_or(DEVICE_STATE(0));
            let is_active = cur_state == DEVICE_STATE_ACTIVE;
            if is_active != want_visible {
                let _ = set_endpoint_visibility_with(&policy, &id, want_visible);
            }
        }
    }
}

pub fn is_ignored_mic_session_process(process_id: u32, current_pid: u32, process_name: &str) -> bool {
    if process_id == 0 || process_id == 4 || process_id == current_pid {
        return true;
    }
    if is_service_token(process_name) {
        return true;
    }
    let stem = process_name
        .trim()
        .rsplit(['\\', '/'])
        .next()
        .unwrap_or("")
        .to_ascii_lowercase();
    let base = stem.strip_suffix(".exe").unwrap_or(&stem).trim();
    matches!(base, "steelseriessonar" | "sonar")
}

fn has_external_active_capture_session(mgr: &IAudioSessionManager2) -> bool {
    let Ok(enumerator) = (unsafe { mgr.GetSessionEnumerator() }) else {
        return false;
    };
    let count = unsafe { enumerator.GetCount() }.unwrap_or(0);
    let current_pid = std::process::id();

    for idx in 0..count {
        let Ok(ctrl) = (unsafe { enumerator.GetSession(idx) }) else {
            continue;
        };
        let Ok(state) = (unsafe { ctrl.GetState() }) else {
            continue;
        };
        if state != AudioSessionStateActive {
            continue;
        }
        let Ok(ctrl2) = ctrl.cast::<IAudioSessionControl2>() else {
            continue;
        };
        let pid = unsafe { ctrl2.GetProcessId() }.unwrap_or(0);
        let proc_name = resolve_process_name(pid).unwrap_or_default();
        if !is_ignored_mic_session_process(pid, current_pid, &proc_name) {
            return true;
        }
    }
    false
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn wasapi_enumerate_snapshot_does_not_panic() {
        let res = enumerate_snapshot();
        if let Ok(snap) = res {
            for ep in &snap.endpoints {
                assert!(!ep.id.is_empty());
                assert!(!ep.friendly_name.is_empty());
                assert!((0.0..=1.0).contains(&ep.volume));
            }
            assert!((0.0..=1.0).contains(&snap.render_volume));
            assert!((0.0..=1.0).contains(&snap.capture_volume));
        }
    }

    #[test]
    fn ballistics_silence_stays_zero_and_decays_cleanly() {
        assert_eq!(step_ballistic(0.0, 0.0), 0.0);
        let rising = step_ballistic(0.0, 1.0);
        assert!(rising > 0.5 && rising <= 1.0);
        let mut val = rising;
        for _ in 0..60 {
            val = step_ballistic(val, 0.0);
        }
        assert_eq!(val, 0.0);
    }

    #[test]
    fn internal_windows_audio_services_are_excluded_while_user_apps_stay() {
        assert!(is_internal_audio_service(0, false, "", ""));
        assert!(is_internal_audio_service(4, false, "System", "System"));
        assert!(is_internal_audio_service(123, true, "System Sounds", "System Sounds"));
        for svc in [
            "audiodg",
            "audiodg.exe",
            "RtkAudUService64.exe",
            "rtkauduservice64",
            "RtkAudBG64.exe",
            "rtkaudbg64",
            "svchost.exe",
            "svchost",
            "Idle",
            "System",
            "System Sounds",
        ] {
            assert!(
                is_internal_audio_service(999, false, svc, svc),
                "expected {svc} to be excluded"
            );
        }

        for app in ["firefox.exe", "chrome.exe", "Discord", "Spotify", "MarvelRivals"] {
            assert!(
                !is_internal_audio_service(4242, false, app, app),
                "expected user app {app} to remain visible"
            );
        }
    }

    #[test]
    fn detect_sonar_vad_matches_both_legacy_and_rebranded_names() {
        let cases = [
            ("Gaming", "game"),
            ("Chat", "chatRender"),
            ("Microphone", "chatCapture"),
            ("Media", "media"),
            ("Aux", "aux"),
            ("Stream", "stream"),
        ];
        for (label, expected_role) in cases {
            let legacy = format!("SteelSeries Sonar - {label} (SteelSeries Sonar Virtual Audio Device)");
            assert_eq!(detect_sonar_vad(&legacy), (true, expected_role));

            let rebranded = format!("Sonar - {label} (Sonar Virtual Audio Device)");
            assert_eq!(detect_sonar_vad(&rebranded), (true, expected_role));
        }

        for physical in [
            "Speakers (Realtek(R) Audio)",
            "Headphones (HyperX Cloud II)",
            "Microphone (Blue Yeti)",
        ] {
            assert_eq!(detect_sonar_vad(physical), (false, ""));
        }
    }

    #[test]
    fn make_lpwstr_propvariant_sets_vt_lpwstr() {
        let pv = make_lpwstr_propvariant("Sonar - Gaming");
        let vt = unsafe { pv.as_raw().Anonymous.Anonymous.vt };
        assert_eq!(vt, VT_LPWSTR_CODE);
        assert_eq!(pv.to_string(), "Sonar - Gaming");
    }

    #[test]
    fn mic_session_filter_ignores_sonar_and_system_and_detects_apps() {
        assert!(is_ignored_mic_session_process(0, 1000, ""));
        assert!(is_ignored_mic_session_process(4, 1000, "System"));
        assert!(is_ignored_mic_session_process(1000, 1000, "sonar.exe"));
        assert!(is_ignored_mic_session_process(2000, 1000, "SteelSeriesSonar.exe"));
        assert!(is_ignored_mic_session_process(2001, 1000, "audiodg.exe"));
        assert!(is_ignored_mic_session_process(2002, 1000, "RtkAudUService64.exe"));

        assert!(!is_ignored_mic_session_process(3001, 1000, "Discord.exe"));
        assert!(!is_ignored_mic_session_process(3002, 1000, "Zoom.exe"));
        assert!(!is_ignored_mic_session_process(3003, 1000, "obs64.exe"));
    }
}
