//! Self-contained native Rust Sonar engine (`NativeSonarEngine`).
//!
//! Coordinates:
//! - Local read/write SQLite preset & state persistence (`LocalSonarDb`)
//! - Direct COM control of `Sonar.APOAPI.dll` (`ApoController`)
//! - Core Audio per-app & system default endpoint routing (`AudioPolicyConfig`)
//! - Real-time ClearCast AI / Noise Gate / Mic EQ redirector (`MicPipeHandle` via `Sonar.APO.dll`)
//! - Bundled `.ogg` sample playback & mic test recording playback (`SamplePlayer`)
//! - Bundled WHQL driver status detection & installation (`paths`)

pub mod apo_com;
pub mod local_db;
pub mod mic_pipe;
pub mod paths;
pub mod policy_routing;
pub mod samples;

use std::collections::{HashMap, HashSet};
use std::sync::mpsc::{Receiver, RecvTimeoutError, Sender};
use std::thread::{self, JoinHandle};
use std::time::{Duration, Instant};

use egui::Context;
use serde::{Deserialize, Serialize};
use windows::core::HSTRING;
use windows::Win32::Media::Audio::Endpoints::IAudioEndpointVolume;
use windows::Win32::Media::Audio::{IMMDeviceEnumerator, MMDeviceEnumerator};
use windows::Win32::System::Com::{
    CoCreateInstance, CoInitializeEx, CoUninitialize, CLSCTX_ALL, COINIT_MULTITHREADED,
};

use crate::model::{
    AudioDevice, AudioSample, ChannelMixState, ConnectionStatus, FallbackDeviceItem,
    FallbackSettingsState, MixEndpoint, OverlaysState, Preset, Role, RoutedApp, ShortcutBinding,
};
use crate::store::sonar_api::{ApiCommand, ApiEvent, ApiSnapshot, WsDelta};
use crate::store::wasapi::{self, WasapiEndpoint, WasapiSnapshot};

use apo_com::ApoController;
use local_db::LocalSonarDb;
use mic_pipe::MicPipeHandle;
use paths::DriverStatus;
use policy_routing::{set_system_default_endpoint, AudioPolicyConfig};
use samples::SamplePlayer;

const KV_NATIVE_STATE: &str = "NATIVE_ENGINE_STATE_V1";

const ALL_CONFIG_ROLES: [&str; 5] = ["game", "chatRender", "chatCapture", "media", "aux"];
const PLAYBACK_ROLES: [&str; 4] = ["game", "chatRender", "media", "aux"];
const CLASSIC_VOL_ROLES: [&str; 6] = ["Master", "game", "chatRender", "chatCapture", "media", "aux"];
const STREAM_IDS: [&str; 2] = ["monitoring", "streaming"];

fn normalize_vol_role(r: &str) -> String {
    match r {
        "master" | "Master" => "Master".to_string(),
        "game" | "Game" => "game".to_string(),
        "chatRender" | "chat" | "ChatRender" => "chatRender".to_string(),
        "chatCapture" | "mic" | "ChatCapture" => "chatCapture".to_string(),
        "media" | "Media" => "media".to_string(),
        "aux" | "Aux" => "aux".to_string(),
        other => other.to_string(),
    }
}

fn role_to_redir_id(role_key: &str) -> &'static str {
    match role_key {
        "game" | "Game" => "game",
        "chatRender" | "chat" | "ChatRender" => "chat",
        "chatCapture" | "mic" | "ChatCapture" => "mic",
        "media" | "Media" => "media",
        "aux" | "Aux" => "aux",
        _ => "game",
    }
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
#[serde(default)]
struct SavedWindowsDefaults {
    render_multimedia_id: Option<String>,
    render_comm_id: Option<String>,
    capture_id: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
struct PersistedFallback {
    enabled: bool,
    on_reboot: bool,
    wireless_trigger: bool,
    priority_order: HashMap<String, Vec<String>>,
    excluded: HashMap<String, Vec<String>>,
}

impl Default for PersistedFallback {
    fn default() -> Self {
        Self {
            enabled: true,
            on_reboot: false,
            wireless_trigger: false,
            priority_order: HashMap::new(),
            excluded: HashMap::new(),
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
struct PersistedOverlays {
    is_enabled: bool,
    is_hardware_triggered_enabled: bool,
    volume: bool,
    mute: bool,
    device_change: bool,
    multiple_actions: bool,
    position: String,
}

impl Default for PersistedOverlays {
    fn default() -> Self {
        Self {
            is_enabled: false,
            is_hardware_triggered_enabled: false,
            volume: true,
            mute: true,
            device_change: true,
            multiple_actions: true,
            position: "topLeft".into(),
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
struct EnginePersistState {
    mode: String,
    engine_enabled: bool,
    link_all_enabled: bool,
    chat_mix_balance: f32,
    classic_volumes: HashMap<String, f32>,
    classic_mutes: HashMap<String, bool>,
    classic_redirections: HashMap<String, String>,
    stream_volumes: HashMap<String, HashMap<String, f32>>,
    stream_mutes: HashMap<String, HashMap<String, bool>>,
    stream_in_mix: HashMap<String, HashMap<String, bool>>,
    stream_redirections: HashMap<String, String>,
    stream_monitoring: bool,
    channel_enabled: HashMap<String, bool>,
    device_out_path: String,
    fallback: PersistedFallback,
    shortcuts: HashMap<String, String>,
    overlays: PersistedOverlays,
    saved_windows_defaults: Option<SavedWindowsDefaults>,
}

impl Default for EnginePersistState {
    fn default() -> Self {
        let mut classic_volumes = HashMap::new();
        let mut classic_mutes = HashMap::new();
        for r in CLASSIC_VOL_ROLES {
            classic_volumes.insert(r.to_string(), 1.0);
            classic_mutes.insert(r.to_string(), false);
        }

        let mut stream_volumes = HashMap::new();
        let mut stream_mutes = HashMap::new();
        let mut stream_in_mix = HashMap::new();
        for sid in STREAM_IDS {
            let mut vols = HashMap::new();
            let mut mutes = HashMap::new();
            let mut mix = HashMap::new();
            for r in CLASSIC_VOL_ROLES {
                vols.insert(r.to_string(), 1.0);
                mutes.insert(r.to_string(), false);
                if r != "master" {
                    mix.insert(r.to_string(), true);
                }
            }
            stream_volumes.insert(sid.to_string(), vols);
            stream_mutes.insert(sid.to_string(), mutes);
            stream_in_mix.insert(sid.to_string(), mix);
        }

        let mut channel_enabled = HashMap::new();
        channel_enabled.insert("media".to_string(), true);
        channel_enabled.insert("aux".to_string(), true);

        Self {
            mode: "classic".to_string(),
            engine_enabled: true,
            link_all_enabled: false,
            chat_mix_balance: 0.0,
            classic_volumes,
            classic_mutes,
            classic_redirections: HashMap::new(),
            stream_volumes,
            stream_mutes,
            stream_in_mix,
            stream_redirections: HashMap::new(),
            stream_monitoring: true,
            channel_enabled,
            device_out_path: "monitoring".to_string(),
            fallback: PersistedFallback::default(),
            shortcuts: HashMap::new(),
            overlays: PersistedOverlays::default(),
            saved_windows_defaults: None,
        }
    }
}

/// Handle returned to `SonarApiClient` owning the native worker thread.
pub struct NativeSonarHandle {
    thread: Option<JoinHandle<()>>,
}

impl NativeSonarHandle {
    pub fn spawn(
        cmd_rx: Receiver<ApiCommand>,
        ev_tx: Sender<ApiEvent>,
        repaint_ctx: std::sync::Arc<std::sync::Mutex<Option<Context>>>,
    ) -> Self {
        let thread = thread::Builder::new()
            .name("sonar-native-engine".into())
            .spawn(move || engine_worker_main(cmd_rx, ev_tx, repaint_ctx))
            .ok();
        Self { thread }
    }

    pub fn join(&mut self) {
        if let Some(h) = self.thread.take() {
            let _ = h.join();
        }
    }
}

fn is_capture_ep(ep: &WasapiEndpoint) -> bool {
    ep.data_flow.eq_ignore_ascii_case("capture")
}

fn is_vad_role(ep: &WasapiEndpoint, vad_role: &str) -> bool {
    ep.is_vad && ep.role.eq_ignore_ascii_case(vad_role)
}

struct NativeSonarEngine {
    db: Option<LocalSonarDb>,
    apo: Option<ApoController>,
    policy: Option<AudioPolicyConfig>,
    mic_pipe: Option<MicPipeHandle>,
    samples: SamplePlayer,
    persisted: EnginePersistState,
    presets: Vec<Preset>,
    selected_configs: HashMap<String, String>,
    wasapi: Option<WasapiSnapshot>,
    device_volumes: HashMap<String, f32>,
    driver_status: DriverStatus,
    known_physical_ids: HashSet<String>,
    startup_error: Option<String>,
}

impl NativeSonarEngine {
    fn initialize() -> Self {
        let driver_status = paths::check_driver_status();

        let (db, presets, selected_configs, mut persisted, db_err) =
            match LocalSonarDb::open_default() {
                Ok(db) => {
                    let loaded_state = db
                        .get_kv_json::<EnginePersistState>(KV_NATIVE_STATE)
                        .unwrap_or_default();
                    match db.load_snapshot() {
                        Ok(snap) => (
                            Some(db),
                            snap.presets,
                            snap.selected_configs,
                            loaded_state,
                            None,
                        ),
                        Err(e) => (
                            Some(db),
                            Vec::new(),
                            HashMap::new(),
                            loaded_state,
                            Some(e),
                        ),
                    }
                }
                Err(e) => {
                    let snap = crate::store::db::load_sonar_db().ok();
                    let (p, s) = snap
                        .map(|sn| (sn.presets, sn.selected_configs))
                        .unwrap_or_default();
                    (None, p, s, EnginePersistState::default(), Some(e))
                }
            };

        normalize_persisted_state(&mut persisted);

        let mut engine = Self {
            db,
            apo: None,
            policy: AudioPolicyConfig::connect().ok(),
            mic_pipe: None,
            samples: SamplePlayer::new(),
            persisted,
            presets,
            selected_configs,
            wasapi: None,
            device_volumes: HashMap::new(),
            driver_status,
            known_physical_ids: HashSet::new(),
            startup_error: db_err,
        };

        engine.ensure_selected_configs();
        engine.refresh_wasapi_and_defaults(true);

        if engine.persisted.engine_enabled {
            engine.bring_engine_online();
        }

        engine
    }

    fn bring_engine_online(&mut self) {
        self.driver_status = paths::check_driver_status();
        let is_stream = self.persisted.mode == "stream";

        if self.driver_status.vad_present {
            wasapi::sync_sonar_vad_visibility(false, is_stream);
            wasapi::rebrand_sonar_vad_endpoints();
        }

        self.refresh_wasapi_and_defaults(true);

        if self.apo.is_none() {
            match ApoController::connect() {
                Ok(ctrl) => self.apo = Some(ctrl),
                Err(e) => {
                    if self.startup_error.is_none() {
                        self.startup_error = Some(e);
                    }
                }
            }
        }

        if self.mic_pipe.is_none() && self.driver_status.vad_present {
            self.mic_pipe = Some(MicPipeHandle::start());
        }

        self.apply_all_presets_to_apo();
        self.sync_all_routing_and_gains_to_hardware();

        if self.driver_status.vad_present {
            self.activate_sonar_windows_defaults();
        }
        self.save_persisted();
    }

    fn bring_engine_offline(&mut self) {
        self.samples.stop();
        if let Some(mut mp) = self.mic_pipe.take() {
            mp.stop();
        }
        self.disable_all_apo_redirections();
        self.restore_original_windows_defaults();
        wasapi::disable_all_sonar_vads();
        self.refresh_wasapi_and_defaults(false);
        self.save_persisted();
    }

    fn shutdown(&mut self) {
        self.samples.stop();
        if let Some(mut mp) = self.mic_pipe.take() {
            mp.stop();
        }
        self.disable_all_apo_redirections();
        self.restore_original_windows_defaults();
        self.save_persisted();
        wasapi::disable_all_sonar_vads();
    }

    fn ensure_selected_configs(&mut self) {
        for role_key in ALL_CONFIG_ROLES {
            let valid = self
                .selected_configs
                .get(role_key)
                .is_some_and(|id| self.presets.iter().any(|p| p.id == *id));
            if !valid {
                if let Some(default_p) = self
                    .presets
                    .iter()
                    .find(|p| {
                        p.virtual_audio_device == role_key
                            && p.name.eq_ignore_ascii_case("default")
                    })
                    .or_else(|| {
                        self.presets
                            .iter()
                            .find(|p| p.virtual_audio_device == role_key)
                    })
                {
                    let id = default_p.id.clone();
                    self.selected_configs.insert(role_key.to_string(), id.clone());
                    if let (Some(ref db), Some(role)) =
                        (&self.db, Role::from_device_key(role_key))
                    {
                        let _ = db.select_config(role, &id);
                    }
                }
            }
        }
    }

    fn refresh_wasapi_and_defaults(&mut self, handle_fallback: bool) {
        let Ok(snap) = wasapi::enumerate_snapshot() else {
            return;
        };

        let current_physical_ids: HashSet<String> = snap
            .endpoints
            .iter()
            .filter(|e| !e.is_vad)
            .map(|e| e.id.clone())
            .collect();

        let newly_plugged: Vec<String> = current_physical_ids
            .difference(&self.known_physical_ids)
            .cloned()
            .collect();
        let initial_scan = self.known_physical_ids.is_empty();
        self.known_physical_ids = current_physical_ids;

        for role_key in ALL_CONFIG_ROLES {
            let is_capture = role_key == "chatCapture";
            let matching_devs: Vec<String> = snap
                .endpoints
                .iter()
                .filter(|e| !e.is_vad && is_capture_ep(e) == is_capture)
                .map(|e| e.id.clone())
                .collect();

            let excluded_ids = self.persisted.fallback.excluded.get(role_key).cloned();
            let order = self
                .persisted
                .fallback
                .priority_order
                .entry(role_key.to_string())
                .or_default();

            for id in &matching_devs {
                if !order.contains(id) {
                    let is_excl = excluded_ids
                        .as_ref()
                        .is_some_and(|list| list.iter().any(|x| x == id));
                    if !initial_scan
                        && self.persisted.fallback.wireless_trigger
                        && newly_plugged.contains(id)
                        && !is_excl
                    {
                        order.insert(0, id.clone());
                    } else {
                        order.push(id.clone());
                    }
                }
            }
        }

        let default_phys_render = snap
            .endpoints
            .iter()
            .find(|e| !e.is_vad && !is_capture_ep(e) && e.is_default)
            .or_else(|| snap.endpoints.iter().find(|e| !e.is_vad && !is_capture_ep(e)))
            .map(|e| e.id.clone())
            .unwrap_or_default();
        let default_phys_capture = snap
            .endpoints
            .iter()
            .find(|e| !e.is_vad && is_capture_ep(e) && e.is_default)
            .or_else(|| snap.endpoints.iter().find(|e| !e.is_vad && is_capture_ep(e)))
            .map(|e| e.id.clone())
            .unwrap_or_default();

        for role_key in PLAYBACK_ROLES {
            let redir_id = role_to_redir_id(role_key);
            let entry = self
                .persisted
                .classic_redirections
                .entry(redir_id.to_string())
                .or_default();
            if entry.is_empty() {
                *entry = default_phys_render.clone();
            }
        }
        {
            let mic_entry = self
                .persisted
                .classic_redirections
                .entry("mic".to_string())
                .or_default();
            if mic_entry.is_empty() {
                *mic_entry = default_phys_capture.clone();
            }
        }

        for sid in STREAM_IDS {
            let entry = self
                .persisted
                .stream_redirections
                .entry(sid.to_string())
                .or_default();
            if entry.is_empty() {
                if sid == "streaming" {
                    if let Some(stream_vad) = snap
                        .endpoints
                        .iter()
                        .find(|e| is_vad_role(e, "stream") && !is_capture_ep(e))
                    {
                        *entry = stream_vad.id.clone();
                    } else {
                        *entry = default_phys_render.clone();
                    }
                } else {
                    *entry = default_phys_render.clone();
                }
            }
        }

        let mut fallback_changed = false;
        if handle_fallback && self.persisted.fallback.enabled && !initial_scan {
            for role_key in ALL_CONFIG_ROLES {
                let is_capture = role_key == "chatCapture";
                let redir_id = role_to_redir_id(role_key);
                let cur = self
                    .persisted
                    .classic_redirections
                    .get(redir_id)
                    .cloned()
                    .unwrap_or_default();
                let still_active = snap
                    .endpoints
                    .iter()
                    .any(|e| e.id == cur && !e.is_vad && is_capture_ep(e) == is_capture);
                if !still_active {
                    if let Some(replacement) =
                        self.best_fallback_device(role_key, is_capture, &snap)
                    {
                        self.persisted
                            .classic_redirections
                            .insert(redir_id.to_string(), replacement);
                        fallback_changed = true;
                    }
                }
            }

            if !newly_plugged.is_empty() && self.persisted.fallback.wireless_trigger {
                for role_key in ALL_CONFIG_ROLES {
                    let is_capture = role_key == "chatCapture";
                    let redir_id = role_to_redir_id(role_key);
                    if let Some(top_dev) = self.best_fallback_device(role_key, is_capture, &snap) {
                        if newly_plugged.contains(&top_dev) {
                            self.persisted
                                .classic_redirections
                                .insert(redir_id.to_string(), top_dev);
                            fallback_changed = true;
                        }
                    }
                }
            }
        }

        for ep in &snap.endpoints {
            if !ep.is_vad {
                if let Some(vol) = get_physical_device_volume(&ep.id) {
                    self.device_volumes.insert(ep.id.clone(), vol);
                }
            }
        }
        self.wasapi = Some(snap);

        if fallback_changed && self.persisted.engine_enabled {
            self.sync_all_routing_and_gains_to_hardware();
            self.save_persisted();
        }
    }

    fn is_excluded(&self, role_key: &str, device_id: &str) -> bool {
        self.persisted
            .fallback
            .excluded
            .get(role_key)
            .is_some_and(|list| list.iter().any(|x| x == device_id))
    }

    fn best_fallback_device(
        &self,
        role_key: &str,
        is_capture: bool,
        snap: &WasapiSnapshot,
    ) -> Option<String> {
        if let Some(order) = self.persisted.fallback.priority_order.get(role_key) {
            for id in order {
                if !self.is_excluded(role_key, id)
                    && snap
                        .endpoints
                        .iter()
                        .any(|e| &e.id == id && !e.is_vad && is_capture_ep(e) == is_capture)
                {
                    return Some(id.clone());
                }
            }
        }
        snap.endpoints
            .iter()
            .find(|e| {
                !e.is_vad
                    && is_capture_ep(e) == is_capture
                    && !self.is_excluded(role_key, &e.id)
            })
            .map(|e| e.id.clone())
    }

    fn activate_sonar_windows_defaults(&mut self) {
        let Some(ref snap) = self.wasapi else {
            return;
        };

        if self.persisted.saved_windows_defaults.is_none() {
            let orig_render_mm = snap
                .endpoints
                .iter()
                .find(|e| !e.is_vad && !is_capture_ep(e) && e.is_default)
                .map(|e| e.id.clone());
            let orig_capture = snap
                .endpoints
                .iter()
                .find(|e| !e.is_vad && is_capture_ep(e) && e.is_default)
                .map(|e| e.id.clone());

            if orig_render_mm.is_some() || orig_capture.is_some() {
                self.persisted.saved_windows_defaults = Some(SavedWindowsDefaults {
                    render_multimedia_id: orig_render_mm.clone(),
                    render_comm_id: orig_render_mm,
                    capture_id: orig_capture,
                });
            }
        }

        if let Some(game_id) = self.find_vad_id("game", false) {
            let _ = set_system_default_endpoint(&game_id, 0);
            let _ = set_system_default_endpoint(&game_id, 1);
        }
        if let Some(chat_id) = self.find_vad_id("chatRender", false) {
            let _ = set_system_default_endpoint(&chat_id, 2);
        }
        if let Some(mic_id) = self.find_vad_id("chatCapture", true) {
            let _ = set_system_default_endpoint(&mic_id, 0);
            let _ = set_system_default_endpoint(&mic_id, 1);
            let _ = set_system_default_endpoint(&mic_id, 2);
        }
    }

    fn restore_original_windows_defaults(&mut self) {
        let Some(saved) = self.persisted.saved_windows_defaults.take() else {
            if let Some(ref snap) = self.wasapi {
                if let Some(phys_r) = snap
                    .endpoints
                    .iter()
                    .find(|e| !e.is_vad && !is_capture_ep(e))
                {
                    let _ = set_system_default_endpoint(&phys_r.id, 0);
                    let _ = set_system_default_endpoint(&phys_r.id, 1);
                    let _ = set_system_default_endpoint(&phys_r.id, 2);
                }
                if let Some(phys_c) = snap
                    .endpoints
                    .iter()
                    .find(|e| !e.is_vad && is_capture_ep(e))
                {
                    let _ = set_system_default_endpoint(&phys_c.id, 0);
                    let _ = set_system_default_endpoint(&phys_c.id, 1);
                    let _ = set_system_default_endpoint(&phys_c.id, 2);
                }
            }
            return;
        };

        if let Some(ref r_mm) = saved.render_multimedia_id {
            let _ = set_system_default_endpoint(r_mm, 0);
            let _ = set_system_default_endpoint(r_mm, 1);
        }
        if let Some(ref r_comm) = saved.render_comm_id.or(saved.render_multimedia_id) {
            let _ = set_system_default_endpoint(r_comm, 2);
        }
        if let Some(ref cap) = saved.capture_id {
            let _ = set_system_default_endpoint(cap, 0);
            let _ = set_system_default_endpoint(cap, 1);
            let _ = set_system_default_endpoint(cap, 2);
        }
    }

    fn find_vad_id(&self, vad_role: &str, is_capture: bool) -> Option<String> {
        self.wasapi.as_ref().and_then(|snap| {
            snap.endpoints
                .iter()
                .find(|e| is_vad_role(e, vad_role) && is_capture_ep(e) == is_capture)
                .map(|e| e.id.clone())
        })
    }

    fn apply_all_presets_to_apo(&mut self) {
        let pairs: Vec<(Role, Preset)> = ALL_CONFIG_ROLES
            .iter()
            .filter_map(|rk| {
                let role = Role::from_device_key(rk)?;
                let pid = self.selected_configs.get(*rk)?;
                let preset = self.presets.iter().find(|p| &p.id == pid)?.clone();
                Some((role, preset))
            })
            .collect();

        if let Some(ref mut apo) = self.apo {
            for (role, preset) in pairs {
                let _ = apo.apply_preset(role, &preset.data);
            }
        }
    }

    fn apply_preset_for_role(&mut self, role_key: &str) {
        let Some(role) = Role::from_device_key(role_key) else {
            return;
        };
        let Some(pid) = self.selected_configs.get(role_key) else {
            return;
        };
        let Some(preset) = self.presets.iter().find(|p| &p.id == pid).cloned() else {
            return;
        };
        if let Some(ref mut apo) = self.apo {
            let _ = apo.apply_preset(role, &preset.data);
        }
    }

    fn disable_all_apo_redirections(&mut self) {
        if let Some(ref mut apo) = self.apo {
            for rk in PLAYBACK_ROLES {
                if let Some(role) = Role::from_device_key(rk) {
                    let _ = apo.set_stream_redirection(
                        role, false, "", 1.0, false, false, "", 1.0, false,
                    );
                }
            }
        }
    }

    fn sync_all_routing_and_gains_to_hardware(&mut self) {
        let is_stream = self.persisted.mode == "stream";
        let engine_enabled = self.persisted.engine_enabled;
        let stream_monitoring = self.persisted.stream_monitoring;
        let chat_mix_balance = self.persisted.chat_mix_balance;
        let mic_vad_render = self.find_vad_id("chatCapture", false).unwrap_or_default();
        let stream_vad_render = self.find_vad_id("stream", false).unwrap_or_else(|| {
            self.persisted
                .stream_redirections
                .get("streaming")
                .cloned()
                .unwrap_or_default()
        });

        let mon_dev = self
            .persisted
            .stream_redirections
            .get("monitoring")
            .cloned()
            .unwrap_or_default();
        let str_dev = self
            .persisted
            .stream_redirections
            .get("streaming")
            .cloned()
            .unwrap_or_else(|| stream_vad_render.clone());

        struct RedirPlan {
            role: Role,
            s1_en: bool,
            s1_dev: String,
            s1_gain: f32,
            s1_mute: bool,
            s2_en: bool,
            s2_dev: String,
            s2_gain: f32,
            s2_mute: bool,
        }

        let mut plans = Vec::with_capacity(PLAYBACK_ROLES.len());
        if !engine_enabled {
            for rk in PLAYBACK_ROLES {
                if let Some(role) = Role::from_device_key(rk) {
                    plans.push(RedirPlan {
                        role,
                        s1_en: false,
                        s1_dev: String::new(),
                        s1_gain: 1.0,
                        s1_mute: false,
                        s2_en: false,
                        s2_dev: String::new(),
                        s2_gain: 1.0,
                        s2_mute: false,
                    });
                }
            }
        } else if !is_stream {
            let master_mute = self
                .persisted
                .classic_mutes
                .get("Master")
                .copied()
                .unwrap_or(false);
            for rk in PLAYBACK_ROLES {
                let Some(role) = Role::from_device_key(rk) else {
                    continue;
                };
                let enabled_ch = self.channel_enabled_flag(rk);
                let redir_id = role_to_redir_id(rk);
                let dev_id = self
                    .persisted
                    .classic_redirections
                    .get(redir_id)
                    .cloned()
                    .unwrap_or_default();
                let vol = self
                    .persisted
                    .classic_volumes
                    .get(rk)
                    .copied()
                    .unwrap_or(1.0);
                let ch_mute = self.persisted.classic_mutes.get(rk).copied().unwrap_or(false);
                plans.push(RedirPlan {
                    role,
                    s1_en: enabled_ch && !dev_id.is_empty(),
                    s1_dev: dev_id,
                    s1_gain: vol,
                    s1_mute: master_mute || ch_mute,
                    s2_en: false,
                    s2_dev: String::new(),
                    s2_gain: 1.0,
                    s2_mute: false,
                });
            }
        } else {
            let mon_master_vol = self.stream_vol("monitoring", "Master");
            let mon_master_mute = self.stream_mute("monitoring", "Master");
            let str_master_vol = self.stream_vol("streaming", "Master");
            let str_master_mute = self.stream_mute("streaming", "Master");
            for rk in PLAYBACK_ROLES {
                let Some(role) = Role::from_device_key(rk) else {
                    continue;
                };
                let enabled_ch = self.channel_enabled_flag(rk);
                let mon_in_mix = self.stream_role_in_mix("monitoring", rk);
                let str_in_mix = self.stream_role_in_mix("streaming", rk);

                let mon_gain =
                    (mon_master_vol * self.stream_vol("monitoring", rk)).clamp(0.0, 1.0);
                let mon_mute = mon_master_mute || self.stream_mute("monitoring", rk);

                let str_gain =
                    (str_master_vol * self.stream_vol("streaming", rk)).clamp(0.0, 1.0);
                let str_mute = str_master_mute || self.stream_mute("streaming", rk);

                plans.push(RedirPlan {
                    role,
                    s1_en: enabled_ch && stream_monitoring && mon_in_mix && !mon_dev.is_empty(),
                    s1_dev: mon_dev.clone(),
                    s1_gain: mon_gain,
                    s1_mute: mon_mute,
                    s2_en: enabled_ch && str_in_mix && !str_dev.is_empty(),
                    s2_dev: str_dev.clone(),
                    s2_gain: str_gain,
                    s2_mute: str_mute,
                });
            }
        }

        let (aec_g, aec_c, aec_m, aec_a) = if !is_stream {
            (
                self.persisted
                    .classic_redirections
                    .get("game")
                    .cloned()
                    .unwrap_or_default(),
                self.persisted
                    .classic_redirections
                    .get("chat")
                    .cloned()
                    .unwrap_or_default(),
                self.persisted
                    .classic_redirections
                    .get("media")
                    .cloned()
                    .unwrap_or_default(),
                self.persisted
                    .classic_redirections
                    .get("aux")
                    .cloned()
                    .unwrap_or_default(),
            )
        } else {
            (
                mon_dev.clone(),
                mon_dev.clone(),
                mon_dev.clone(),
                mon_dev.clone(),
            )
        };

        if let Some(ref mut apo) = self.apo {
            for p in &plans {
                let _ = apo.set_stream_redirection(
                    p.role,
                    p.s1_en,
                    &p.s1_dev,
                    p.s1_gain,
                    p.s1_mute,
                    p.s2_en,
                    &p.s2_dev,
                    p.s2_gain,
                    p.s2_mute,
                );
            }
            if engine_enabled {
                apo.set_aec_devices(&aec_g, &aec_c, &aec_m, &aec_a);
            }
            let _ = apo.set_chatmix(chat_mix_balance);
        }

        // Update MicPipeHandle (physical capture -> Sonar.APO.dll -> Sonar Microphone render VAD + Streamer copy).
        let phys_mic = self
            .persisted
            .classic_redirections
            .get("mic")
            .cloned()
            .unwrap_or_default();
        let copy_target = if is_stream && self.stream_role_in_mix("streaming", "chatCapture") {
            if !str_dev.is_empty() {
                Some(str_dev.as_str())
            } else if !stream_vad_render.is_empty() {
                Some(stream_vad_render.as_str())
            } else {
                None
            }
        } else {
            None
        };

        let (out_gain, out_mute, copy_gain, copy_mute) = if !is_stream {
            let master_mute = self
                .persisted
                .classic_mutes
                .get("Master")
                .copied()
                .unwrap_or(false);
            let mic_vol = self
                .persisted
                .classic_volumes
                .get("chatCapture")
                .copied()
                .unwrap_or(1.0);
            let mic_mute = self
                .persisted
                .classic_mutes
                .get("chatCapture")
                .copied()
                .unwrap_or(false);
            (mic_vol, master_mute || mic_mute, 1.0, true)
        } else {
            let mon_gain = (self.stream_vol("monitoring", "Master")
                * self.stream_vol("monitoring", "chatCapture"))
            .clamp(0.0, 1.0);
            let mon_mute = self.stream_mute("monitoring", "Master")
                || self.stream_mute("monitoring", "chatCapture")
                || !self.stream_role_in_mix("monitoring", "chatCapture");

            let str_gain = (self.stream_vol("streaming", "Master")
                * self.stream_vol("streaming", "chatCapture"))
            .clamp(0.0, 1.0);
            let str_mute = self.stream_mute("streaming", "Master")
                || self.stream_mute("streaming", "chatCapture")
                || !self.stream_role_in_mix("streaming", "chatCapture");
            (mon_gain, mon_mute, str_gain, str_mute)
        };

        if let Some(ref mp) = self.mic_pipe {
            if !phys_mic.is_empty() {
                mp.configure(&phys_mic, &mic_vad_render, copy_target);
            }
            mp.set_output_gain(out_gain);
            mp.set_output_mute(out_mute);
            mp.set_copy_gain(copy_gain);
            mp.set_copy_mute(copy_mute);
        }
    }

    fn channel_enabled_flag(&self, role_key: &str) -> bool {
        match role_key {
            "media" | "aux" => self
                .persisted
                .channel_enabled
                .get(role_key)
                .copied()
                .unwrap_or(true),
            _ => true,
        }
    }

    fn stream_vol(&self, stream_id: &str, role_key: &str) -> f32 {
        self.persisted
            .stream_volumes
            .get(stream_id)
            .and_then(|m| m.get(role_key))
            .copied()
            .unwrap_or(1.0)
    }

    fn stream_mute(&self, stream_id: &str, role_key: &str) -> bool {
        self.persisted
            .stream_mutes
            .get(stream_id)
            .and_then(|m| m.get(role_key))
            .copied()
            .unwrap_or(false)
    }

    fn stream_role_in_mix(&self, stream_id: &str, role_key: &str) -> bool {
        self.persisted
            .stream_in_mix
            .get(stream_id)
            .and_then(|m| m.get(role_key))
            .copied()
            .unwrap_or(true)
    }

    fn save_persisted(&self) {
        if let Some(ref db) = self.db {
            let _ = db.set_kv_json(KV_NATIVE_STATE, &self.persisted);
        }
    }

    fn handle_command(&mut self, cmd: ApiCommand) -> Vec<ApiEvent> {
        let mut events = Vec::new();
        match cmd {
            ApiCommand::RefreshAll => {
                self.refresh_wasapi_and_defaults(true);
                events.push(ApiEvent::Snapshot(Box::new(self.build_snapshot())));
            }
            ApiCommand::Reconnect => {
                self.driver_status = paths::check_driver_status();
                if self.persisted.engine_enabled {
                    self.bring_engine_online();
                } else {
                    self.refresh_wasapi_and_defaults(false);
                }
                events.push(ApiEvent::Snapshot(Box::new(self.build_snapshot())));
            }
            ApiCommand::InstallBundledDrivers => {
                match paths::install_bundled_drivers() {
                    Ok(()) => {
                        self.driver_status = paths::check_driver_status();
                        self.startup_error = None;
                        if self.persisted.engine_enabled {
                            self.bring_engine_online();
                        }
                    }
                    Err(e) => {
                        self.startup_error = Some(e.clone());
                        events.push(ApiEvent::MutationError(e));
                    }
                }
                events.push(ApiEvent::Snapshot(Box::new(self.build_snapshot())));
            }
            ApiCommand::SetMode(mode) => {
                let norm = if mode.eq_ignore_ascii_case("stream") {
                    "stream".to_string()
                } else {
                    "classic".to_string()
                };
                if self.persisted.mode != norm {
                    self.persisted.mode = norm.clone();
                    if self.persisted.engine_enabled {
                        wasapi::sync_sonar_vad_visibility(false, norm == "stream");
                        self.refresh_wasapi_and_defaults(false);
                        self.sync_all_routing_and_gains_to_hardware();
                    }
                    self.save_persisted();
                    events.push(ApiEvent::WebSocketDelta(self.build_delta()));
                }
            }
            ApiCommand::SetClassicVolume { role, volume } => {
                let role = normalize_vol_role(&role);
                let vol = volume.clamp(0.0, 1.0);
                if role == "Master" {
                    let old_m = self
                        .persisted
                        .classic_volumes
                        .get("Master")
                        .copied()
                        .unwrap_or(1.0);
                    for ch in ALL_CONFIG_ROLES {
                        let old_c = self.persisted.classic_volumes.get(ch).copied().unwrap_or(1.0);
                        let new_c = if old_m <= 0.001 {
                            vol
                        } else {
                            (old_c / old_m * vol).clamp(0.0, 1.0)
                        };
                        self.persisted.classic_volumes.insert(ch.to_string(), new_c);
                    }
                    self.persisted.classic_volumes.insert("Master".to_string(), vol);
                } else {
                    self.persisted.classic_volumes.insert(role, vol);
                }
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetClassicMute { role, muted } => {
                let role = normalize_vol_role(&role);
                self.persisted.classic_mutes.insert(role, muted);
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetStreamerVolume {
                stream_id,
                role,
                volume,
            } => {
                let role = normalize_vol_role(&role);
                let vol = volume.clamp(0.0, 1.0);
                self.persisted
                    .stream_volumes
                    .entry(stream_id)
                    .or_default()
                    .insert(role, vol);
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetStreamerMute {
                stream_id,
                role,
                muted,
            } => {
                let role = normalize_vol_role(&role);
                self.persisted
                    .stream_mutes
                    .entry(stream_id)
                    .or_default()
                    .insert(role, muted);
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetPhysicalDeviceVolume { device_id, volume } => {
                let vol = volume.clamp(0.0, 1.0);
                let _ = set_physical_device_volume(&device_id, vol);
                self.device_volumes.insert(device_id, vol);
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetChatMix(balance) => {
                self.persisted.chat_mix_balance = balance.clamp(-1.0, 1.0);
                if self.persisted.engine_enabled {
                    if let Some(ref mut apo) = self.apo {
                        let _ = apo.set_chatmix(self.persisted.chat_mix_balance);
                    }
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetChannelEnabled { role, enabled } => {
                self.persisted.channel_enabled.insert(role, enabled);
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetLinkAll {
                enabled,
                source_role,
            } => {
                self.persisted.link_all_enabled = enabled;
                if enabled {
                    let src_redir = role_to_redir_id(&source_role);
                    let target = self
                        .persisted
                        .classic_redirections
                        .get(src_redir)
                        .or_else(|| self.persisted.classic_redirections.get("game"))
                        .cloned()
                        .unwrap_or_default();
                    if !target.is_empty() {
                        for rk in PLAYBACK_ROLES {
                            self.persisted
                                .classic_redirections
                                .insert(role_to_redir_id(rk).to_string(), target.clone());
                        }
                    }
                }
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SelectPreset(id) => {
                if let Some(preset) = self.presets.iter().find(|p| p.id == id).cloned() {
                    let rk = preset.virtual_audio_device.clone();
                    self.selected_configs.insert(rk.clone(), id.clone());
                    if let (Some(ref db), Some(role)) = (&self.db, Role::from_device_key(&rk)) {
                        let _ = db.select_config(role, &id);
                    }
                    if self.persisted.engine_enabled {
                        self.apply_preset_for_role(&rk);
                    }
                    events.push(ApiEvent::WebSocketDelta(self.build_delta()));
                }
            }
            ApiCommand::SetFavorite { id, is_favorite } => {
                if let Some(ref db) = self.db {
                    if let Ok(updated) = db.set_favorite(&id, is_favorite) {
                        self.presets = updated;
                    }
                } else if let Some(p) = self.presets.iter_mut().find(|p| p.id == id) {
                    p.is_favorite = is_favorite;
                }
                events.push(ApiEvent::ConfigsUpdated(self.presets.clone()));
            }
            ApiCommand::SetFavoritePosition { id, position } => {
                if let Some(ref db) = self.db {
                    if let Ok(updated) = db.set_favorite_position(&id, position) {
                        self.presets = updated;
                    }
                } else if let Some(p) = self.presets.iter_mut().find(|p| p.id == id) {
                    p.is_favorite = position >= 0;
                    p.favorite_position = position;
                }
                events.push(ApiEvent::ConfigsUpdated(self.presets.clone()));
            }
            ApiCommand::CreateConfig { temp_id, preset } => {
                let rk = preset.virtual_audio_device.clone();
                if let Some(ref db) = self.db {
                    match db.create_config(&preset) {
                        Ok(created) => {
                            self.presets.push(created.clone());
                            self.selected_configs.insert(rk.clone(), created.id.clone());
                            if let Some(role) = Role::from_device_key(&rk) {
                                let _ = db.select_config(role, &created.id);
                            }
                            if self.persisted.engine_enabled {
                                self.apply_preset_for_role(&rk);
                            }
                            events.push(ApiEvent::ConfigCreated {
                                temp_id,
                                preset: Box::new(created),
                            });
                            events.push(ApiEvent::ConfigsUpdated(self.presets.clone()));
                        }
                        Err(e) => events.push(ApiEvent::MutationError(e)),
                    }
                }
            }
            ApiCommand::UpdateConfig(preset) => {
                let rk = preset.virtual_audio_device.clone();
                if let Some(ref db) = self.db {
                    let _ = db.update_config(&preset);
                }
                if let Some(slot) = self.presets.iter_mut().find(|p| p.id == preset.id) {
                    *slot = preset.clone();
                }
                if self.selected_configs.get(&rk) == Some(&preset.id) && self.persisted.engine_enabled
                {
                    self.apply_preset_for_role(&rk);
                }
                events.push(ApiEvent::ConfigsUpdated(self.presets.clone()));
            }
            ApiCommand::DeleteConfig(id) => {
                if let Some(ref db) = self.db {
                    if let Ok(updated) = db.delete_config(&id) {
                        self.presets = updated;
                    }
                } else {
                    self.presets.retain(|p| p.id != id);
                }
                self.ensure_selected_configs();
                if self.persisted.engine_enabled {
                    self.apply_all_presets_to_apo();
                }
                events.push(ApiEvent::ConfigsUpdated(self.presets.clone()));
            }
            ApiCommand::SetClassicRedirection {
                redirection_id,
                device_id,
            } => {
                let redir = role_to_redir_id(&redirection_id);
                if self.persisted.link_all_enabled && redir != "mic" {
                    for rk in PLAYBACK_ROLES {
                        self.persisted
                            .classic_redirections
                            .insert(role_to_redir_id(rk).to_string(), device_id.clone());
                    }
                } else {
                    self.persisted
                        .classic_redirections
                        .insert(redir.to_string(), device_id);
                }
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetStreamRedirectionDevice {
                stream_id,
                device_id,
            } => {
                self.persisted
                    .stream_redirections
                    .insert(stream_id, device_id);
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetRoleInStreamMix {
                stream_id,
                role,
                enabled,
            } => {
                self.persisted
                    .stream_in_mix
                    .entry(stream_id)
                    .or_default()
                    .insert(role, enabled);
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetStreamMonitoring(enabled) => {
                self.persisted.stream_monitoring = enabled;
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetDeviceOutPath(path) => {
                self.persisted.device_out_path = path;
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::AttachMicRedirection {
                device_id,
                stream_mode: _,
            } => {
                self.persisted
                    .classic_redirections
                    .insert("mic".to_string(), device_id);
                if self.persisted.engine_enabled {
                    self.sync_all_routing_and_gains_to_hardware();
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::DetachMicRedirection => {
                self.persisted
                    .classic_redirections
                    .insert("mic".to_string(), String::new());
                if let Some(ref mp) = self.mic_pipe {
                    mp.configure("", "", None);
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::AssignApp {
                data_flow,
                device_id,
                process_id,
            } => {
                let is_capture = data_flow.eq_ignore_ascii_case("capture")
                    || data_flow.eq_ignore_ascii_case("input");
                if let Some(ref policy) = self.policy {
                    let _ = policy.set_app_default_endpoint(process_id, is_capture, &device_id);
                }
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::PlayPauseSample { role, sample_index } => {
                let recorded = if role == "chatCapture" {
                    self.mic_pipe.as_ref().map(|mp| mp.recorded_stereo_48k())
                } else {
                    None
                };
                let mon_dev = self
                    .persisted
                    .classic_redirections
                    .get("game")
                    .or_else(|| self.persisted.classic_redirections.get("chat"))
                    .cloned();
                let _ =
                    self.samples
                        .toggle_sample(&role, sample_index as u8, recorded, mon_dev);
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::StopSamples { role } => {
                if let Some(rk) = role {
                    self.samples.stop_if_role(&rk);
                } else {
                    self.samples.stop();
                }
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::StartMicRecord => {
                self.samples.stop();
                if self.persisted.engine_enabled && self.driver_status.vad_present {
                    wasapi::sync_sonar_vad_visibility(true, self.persisted.mode == "stream");
                    self.refresh_wasapi_and_defaults(false);
                    self.sync_all_routing_and_gains_to_hardware();
                }
                if let Some(ref mp) = self.mic_pipe {
                    mp.start_record();
                }
            }
            ApiCommand::StopMicRecord => {
                if let Some(ref mp) = self.mic_pipe {
                    mp.stop_record();
                }
                if self.persisted.engine_enabled && self.driver_status.vad_present {
                    wasapi::sync_sonar_vad_visibility(false, self.persisted.mode == "stream");
                }
            }
            ApiCommand::SetFallbackEnabled(enabled) => {
                self.persisted.fallback.enabled = enabled;
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetFallbackOnReboot(on_reboot) => {
                self.persisted.fallback.on_reboot = on_reboot;
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetFallbackWirelessTrigger(wt) => {
                self.persisted.fallback.wireless_trigger = wt;
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetFallbackDeviceExcluded {
                role,
                device_id,
                excluded,
            } => {
                if let Some(role) = role {
                    let list = self
                        .persisted
                        .fallback
                        .excluded
                        .entry(role)
                        .or_default();
                    if excluded {
                        if !list.contains(&device_id) {
                            list.push(device_id);
                        }
                    } else {
                        list.retain(|x| x != &device_id);
                    }
                    self.save_persisted();
                }
                events.push(ApiEvent::FallbackListsUpdated(
                    self.build_fallback_lists(),
                ));
            }
            ApiCommand::MoveFallbackDevice {
                role,
                source_device_id,
                destination_device_id,
            } => {
                if let Some(role) = role {
                    let order = self
                        .persisted
                        .fallback
                        .priority_order
                        .entry(role.clone())
                        .or_default();
                    if let Some(from_idx) = order.iter().position(|x| x == &source_device_id) {
                        let item = order.remove(from_idx);
                        if let Some(ref dest) = destination_device_id {
                            if let Some(to_idx) = order.iter().position(|x| x == dest) {
                                order.insert(to_idx, item);
                            } else {
                                order.push(item);
                            }
                        } else {
                            order.push(item);
                        }
                        if order.first() == Some(&source_device_id)
                            && !self.is_excluded(&role, &source_device_id)
                        {
                            self.persisted
                                .classic_redirections
                                .insert(role_to_redir_id(&role).to_string(), source_device_id);
                            if self.persisted.engine_enabled {
                                self.sync_all_routing_and_gains_to_hardware();
                            }
                        }
                        self.save_persisted();
                    }
                }
                events.push(ApiEvent::FallbackListsUpdated(
                    self.build_fallback_lists(),
                ));
            }
            ApiCommand::SetShortcut {
                role,
                action,
                key_combo,
            } => {
                let k = format!("{role}:{action}");
                if key_combo.is_empty() {
                    self.persisted.shortcuts.remove(&k);
                } else {
                    self.persisted.shortcuts.insert(k, key_combo);
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetOverlaysEnabled(en) => {
                self.persisted.overlays.is_enabled = en;
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetOverlaysHardwareTriggered(hw) => {
                self.persisted.overlays.is_hardware_triggered_enabled = hw;
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetOverlayKindEnabled { kind, enabled } => {
                match kind.as_str() {
                    "volume" => self.persisted.overlays.volume = enabled,
                    "mute" => self.persisted.overlays.mute = enabled,
                    "deviceChange" | "device_change" => {
                        self.persisted.overlays.device_change = enabled;
                    }
                    "multipleActions" | "multiple_actions" => {
                        self.persisted.overlays.multiple_actions = enabled;
                    }
                    _ => {}
                }
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetOverlayPosition(pos) => {
                self.persisted.overlays.position = pos;
                self.save_persisted();
                events.push(ApiEvent::WebSocketDelta(self.build_delta()));
            }
            ApiCommand::SetEngineEnabled(enabled) => {
                if self.persisted.engine_enabled != enabled {
                    self.persisted.engine_enabled = enabled;
                    if enabled {
                        self.bring_engine_online();
                    } else {
                        self.bring_engine_offline();
                    }
                    events.push(ApiEvent::Snapshot(Box::new(self.build_snapshot())));
                }
            }
            ApiCommand::Shutdown => {}
        }
        events
    }

    fn connection_status(&self) -> ConnectionStatus {
        if let Some(ref err) = self.startup_error {
            if !self.driver_status.vad_present || !self.driver_status.apo_loadable {
                return ConnectionStatus::Error(err.clone());
            }
        }
        if !self.driver_status.vad_present {
            return ConnectionStatus::Error(
                "Bundled Sonar Virtual Audio Driver is not installed yet.".into(),
            );
        }
        ConnectionStatus::Connected
    }

    fn build_mix_states(&self) -> HashMap<String, ChannelMixState> {
        let mut map = HashMap::new();
        for rk in CLASSIC_VOL_ROLES {
            map.insert(
                rk.to_string(),
                ChannelMixState {
                    classic: MixEndpoint {
                        volume: self
                            .persisted
                            .classic_volumes
                            .get(rk)
                            .copied()
                            .unwrap_or(1.0),
                        muted: self
                            .persisted
                            .classic_mutes
                            .get(rk)
                            .copied()
                            .unwrap_or(false),
                    },
                    streaming: MixEndpoint {
                        volume: self.stream_vol("streaming", rk),
                        muted: self.stream_mute("streaming", rk),
                    },
                    monitoring: MixEndpoint {
                        volume: self.stream_vol("monitoring", rk),
                        muted: self.stream_mute("monitoring", rk),
                    },
                },
            );
        }
        map
    }

    fn build_fallback_lists(&self) -> HashMap<String, Vec<FallbackDeviceItem>> {
        let endpoints = self
            .wasapi
            .as_ref()
            .map(|w| w.endpoints.as_slice())
            .unwrap_or(&[]);
        let mut lists = HashMap::new();
        for rk in ALL_CONFIG_ROLES {
            let is_capture = rk == "chatCapture";
            let active_id = self
                .persisted
                .classic_redirections
                .get(role_to_redir_id(rk))
                .cloned()
                .unwrap_or_default();
            let mut items = Vec::new();
            let order = self
                .persisted
                .fallback
                .priority_order
                .get(rk)
                .cloned()
                .unwrap_or_default();
            let mut next_assigned = false;
            for id in order {
                if let Some(ep) = endpoints
                    .iter()
                    .find(|e| e.id == id && !e.is_vad && is_capture_ep(e) == is_capture)
                {
                    let is_act = ep.id == active_id;
                    let excl = self.is_excluded(rk, &ep.id);
                    let is_nxt = !is_act && !excl && !next_assigned;
                    if is_nxt {
                        next_assigned = true;
                    }
                    items.push(FallbackDeviceItem {
                        id: ep.id.clone(),
                        label: ep.friendly_name.clone(),
                        is_active: is_act,
                        is_previous: false,
                        is_next: is_nxt,
                        is_excluded: excl,
                        is_steelseries_wireless_supported: false,
                        is_steelseries_wireless_connected: false,
                    });
                }
            }
            lists.insert(rk.to_string(), items);
        }
        lists
    }

    fn build_fallback_state(&self) -> FallbackSettingsState {
        FallbackSettingsState {
            is_enabled: self.persisted.fallback.enabled,
            is_fallback_on_reboot_enabled: self.persisted.fallback.on_reboot,
            is_wireless_trigger_enabled: self.persisted.fallback.wireless_trigger,
            lists: self.build_fallback_lists(),
        }
    }

    fn build_shortcuts(&self) -> Vec<ShortcutBinding> {
        let mut out = Vec::new();
        let mut keys: Vec<&String> = self.persisted.shortcuts.keys().collect();
        keys.sort();
        for k in keys {
            if let Some((role, action)) = k.split_once(':') {
                if let Some(combo) = self.persisted.shortcuts.get(k) {
                    out.push(ShortcutBinding {
                        role: role.to_string(),
                        action: action.to_string(),
                        key_combo: combo.clone(),
                    });
                }
            }
        }
        out
    }

    fn build_overlays(&self) -> OverlaysState {
        OverlaysState {
            is_enabled: self.persisted.overlays.is_enabled,
            is_hardware_triggered_enabled: self.persisted.overlays.is_hardware_triggered_enabled,
            volume: self.persisted.overlays.volume,
            mute: self.persisted.overlays.mute,
            device_change: self.persisted.overlays.device_change,
            multiple_actions: self.persisted.overlays.multiple_actions,
            position: self.persisted.overlays.position.clone(),
        }
    }

    fn build_audio_samples(&self) -> Vec<AudioSample> {
        let cur = self.samples.current_state();
        let mut out = Vec::new();
        if let Some(st) = cur {
            out.push(AudioSample {
                id: format!("{}:{}", st.role, st.sample_index),
                name: samples::role_sample_filename(&st.role, st.sample_index)
                    .unwrap_or("MicTest")
                    .to_string(),
                is_playing: true,
            });
        }
        out
    }

    fn channel_enabled_array(&self) -> [bool; 5] {
        [
            true,
            true,
            true,
            self.channel_enabled_flag("media"),
            self.channel_enabled_flag("aux"),
        ]
    }

    fn build_stream_role_enabled_map(&self) -> HashMap<(String, String), bool> {
        let mut out = HashMap::new();
        for sid in STREAM_IDS {
            for rk in ALL_CONFIG_ROLES {
                out.insert(
                    (sid.to_string(), rk.to_string()),
                    self.stream_role_in_mix(sid, rk),
                );
            }
        }
        out
    }

    fn build_audio_devices(&self) -> Vec<AudioDevice> {
        let Some(ref snap) = self.wasapi else {
            return Vec::new();
        };
        snap.endpoints
            .iter()
            .map(|ep| AudioDevice {
                friendly_name: ep.friendly_name.clone(),
                id: ep.id.clone(),
                data_flow: ep.data_flow.clone(),
                role: if ep.is_vad {
                    ep.role.clone()
                } else {
                    "none".into()
                },
                channels: ep.channels,
                default_role: if ep.is_default {
                    "multimedia".into()
                } else {
                    String::new()
                },
                fw_update_required: false,
                state: "active".into(),
                is_vad: ep.is_vad,
            })
            .collect()
    }

    fn build_routed_apps(&self) -> Vec<RoutedApp> {
        let Some(ref snap) = self.wasapi else {
            return Vec::new();
        };
        snap.sessions
            .iter()
            .map(|s| {
                let policy_dev = self
                    .policy
                    .as_ref()
                    .and_then(|p| p.get_app_default_endpoint(s.process_id, false));
                let dev_id = policy_dev.unwrap_or_else(|| s.device_id.clone());
                let vad_role = snap
                    .endpoints
                    .iter()
                    .find(|e| e.id == dev_id && e.is_vad)
                    .map(|e| e.role.clone())
                    .unwrap_or_default();
                RoutedApp {
                    id: s.id.clone(),
                    process_name: s.process_name.clone(),
                    process_id: s.process_id,
                    is_system_sound: s.is_system_sound,
                    state: s.state.clone(),
                    display_name: s.display_name.clone(),
                    is_routing_error_prone: false,
                    routing_error_detected: false,
                    device_id: dev_id,
                    role: vad_role,
                    data_flow: "render".into(),
                }
            })
            .collect()
    }

    fn build_snapshot(&self) -> ApiSnapshot {
        ApiSnapshot {
            connection: self.connection_status(),
            engine_enabled: self.persisted.engine_enabled,
            mode: self.persisted.mode.clone(),
            configs: Some(self.presets.clone()),
            selected_configs: self.selected_configs.clone(),
            audio_devices: self.build_audio_devices(),
            classic_redirections: self.persisted.classic_redirections.clone(),
            stream_redirections: self.persisted.stream_redirections.clone(),
            mix_states: self.build_mix_states(),
            stream_role_enabled: self.build_stream_role_enabled_map(),
            stream_monitoring_enabled: self.persisted.stream_monitoring,
            stream_monitoring_locked: false,
            chatmix: self.persisted.chat_mix_balance,
            chatmix_state: "connected".into(),
            routed_apps: self.build_routed_apps(),
            channel_enabled: self.channel_enabled_array(),
            link_all_enabled: self.persisted.link_all_enabled,
            device_out_path: self.persisted.device_out_path.clone(),
            device_volumes: self.device_volumes.clone(),
            fallback: self.build_fallback_state(),
            shortcuts: self.build_shortcuts(),
            overlays: self.build_overlays(),
            audio_samples: self.build_audio_samples(),
        }
    }

    fn build_delta(&self) -> WsDelta {
        let classic_volumes = CLASSIC_VOL_ROLES
            .iter()
            .map(|rk| {
                (
                    (*rk).to_string(),
                    MixEndpoint {
                        volume: self
                            .persisted
                            .classic_volumes
                            .get(*rk)
                            .copied()
                            .unwrap_or(1.0),
                        muted: self
                            .persisted
                            .classic_mutes
                            .get(*rk)
                            .copied()
                            .unwrap_or(false),
                    },
                )
            })
            .collect();

        let mut streamer_volumes = Vec::new();
        for sid in STREAM_IDS {
            for rk in CLASSIC_VOL_ROLES {
                streamer_volumes.push((
                    sid.to_string(),
                    rk.to_string(),
                    MixEndpoint {
                        volume: self.stream_vol(sid, rk),
                        muted: self.stream_mute(sid, rk),
                    },
                ));
            }
        }

        let selected_configs = self
            .selected_configs
            .iter()
            .map(|(k, v)| (k.clone(), v.clone()))
            .collect();
        let classic_redirections = self
            .persisted
            .classic_redirections
            .iter()
            .map(|(k, v)| (k.clone(), v.clone()))
            .collect();
        let stream_redirections = self
            .persisted
            .stream_redirections
            .iter()
            .map(|(k, v)| (k.clone(), v.clone()))
            .collect();
        let device_volumes = self
            .device_volumes
            .iter()
            .map(|(k, v)| (k.clone(), *v))
            .collect();

        WsDelta {
            mode: Some(self.persisted.mode.clone()),
            selected_configs,
            classic_redirections,
            stream_redirections,
            classic_volumes,
            streamer_volumes,
            chatmix: Some((self.persisted.chat_mix_balance, Some("connected".into()))),
            routed_apps: Some(self.build_routed_apps()),
            audio_devices: Some(self.build_audio_devices()),
            channel_enabled: Some(self.channel_enabled_array()),
            stream_role_enabled: Some(self.build_stream_role_enabled_map()),
            stream_monitoring_enabled: Some(self.persisted.stream_monitoring),
            link_all_enabled: Some(self.persisted.link_all_enabled),
            device_out_path: Some(self.persisted.device_out_path.clone()),
            device_volumes,
            fallback: Some(self.build_fallback_state()),
            shortcuts: Some(self.build_shortcuts()),
            overlays: Some(self.build_overlays()),
            audio_samples: Some(self.build_audio_samples()),
            request_refresh: false,
        }
    }
}

fn normalize_persisted_state(st: &mut EnginePersistState) {
    if let Some(v) = st.classic_volumes.remove("master") {
        st.classic_volumes.entry("Master".to_string()).or_insert(v);
    }
    if let Some(m) = st.classic_mutes.remove("master") {
        st.classic_mutes.entry("Master".to_string()).or_insert(m);
    }
    if let Some(d) = st.classic_redirections.remove("chatRender") {
        st.classic_redirections.entry("chat".to_string()).or_insert(d);
    }
    if let Some(d) = st.classic_redirections.remove("chatCapture") {
        st.classic_redirections.entry("mic".to_string()).or_insert(d);
    }
    for r in CLASSIC_VOL_ROLES {
        st.classic_volumes.entry(r.to_string()).or_insert(1.0);
        st.classic_mutes.entry(r.to_string()).or_insert(false);
    }
    for sid in STREAM_IDS {
        let vols = st.stream_volumes.entry(sid.to_string()).or_default();
        if let Some(v) = vols.remove("master") {
            vols.entry("Master".to_string()).or_insert(v);
        }
        let mutes = st.stream_mutes.entry(sid.to_string()).or_default();
        if let Some(m) = mutes.remove("master") {
            mutes.entry("Master".to_string()).or_insert(m);
        }
        let mix = st.stream_in_mix.entry(sid.to_string()).or_default();
        for r in CLASSIC_VOL_ROLES {
            vols.entry(r.to_string()).or_insert(1.0);
            mutes.entry(r.to_string()).or_insert(false);
            if r != "Master" {
                mix.entry(r.to_string()).or_insert(true);
            }
        }
    }
    st.channel_enabled.entry("media".to_string()).or_insert(true);
    st.channel_enabled.entry("aux".to_string()).or_insert(true);
}

fn get_physical_device_volume(device_id: &str) -> Option<f32> {
    if device_id.trim().is_empty() {
        return None;
    }
    unsafe {
        let enumerator: IMMDeviceEnumerator =
            CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL).ok()?;
        let dev = enumerator.GetDevice(&HSTRING::from(device_id)).ok()?;
        let ep_vol: IAudioEndpointVolume = dev.Activate(CLSCTX_ALL, None).ok()?;
        ep_vol.GetMasterVolumeLevelScalar().ok()
    }
}

fn set_physical_device_volume(device_id: &str, volume: f32) -> Result<(), String> {
    if device_id.trim().is_empty() {
        return Ok(());
    }
    unsafe {
        let enumerator: IMMDeviceEnumerator =
            CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL)
                .map_err(|e| format!("MMDeviceEnumerator failed: {e}"))?;
        let dev = enumerator
            .GetDevice(&HSTRING::from(device_id))
            .map_err(|e| format!("GetDevice({device_id}) failed: {e}"))?;
        let ep_vol: IAudioEndpointVolume = dev
            .Activate(CLSCTX_ALL, None)
            .map_err(|e| format!("Activate(IAudioEndpointVolume) failed: {e}"))?;
        ep_vol
            .SetMasterVolumeLevelScalar(volume.clamp(0.0, 1.0), std::ptr::null())
            .map_err(|e| format!("SetMasterVolumeLevelScalar failed: {e}"))?;
        Ok(())
    }
}

fn request_repaint(ctx_lock: &std::sync::Arc<std::sync::Mutex<Option<Context>>>) {
    if let Ok(guard) = ctx_lock.lock() {
        if let Some(ctx) = guard.as_ref() {
            ctx.request_repaint();
        }
    }
}

fn engine_worker_main(
    cmd_rx: Receiver<ApiCommand>,
    ev_tx: Sender<ApiEvent>,
    repaint_ctx: std::sync::Arc<std::sync::Mutex<Option<Context>>>,
) {
    let hr = unsafe { CoInitializeEx(None, COINIT_MULTITHREADED) };
    let should_uninit = hr.is_ok();

    let mut engine = NativeSonarEngine::initialize();
    let _ = ev_tx.send(ApiEvent::StatusChanged(
        engine.connection_status(),
        Some("Native Rust Engine".into()),
    ));
    let _ = ev_tx.send(ApiEvent::Snapshot(Box::new(engine.build_snapshot())));
    request_repaint(&repaint_ctx);

    let mut last_poll = Instant::now();
    let poll_interval = Duration::from_millis(1500);

    loop {
        let wait = poll_interval.saturating_sub(last_poll.elapsed());
        match cmd_rx.recv_timeout(wait) {
            Ok(ApiCommand::Shutdown) => {
                engine.shutdown();
                break;
            }
            Ok(cmd) => {
                let mut events = engine.handle_command(cmd);
                let mut shut_down = false;
                while let Ok(next_cmd) = cmd_rx.try_recv() {
                    if matches!(next_cmd, ApiCommand::Shutdown) {
                        shut_down = true;
                        break;
                    }
                    events = engine.handle_command(next_cmd);
                }
                for ev in events {
                    let _ = ev_tx.send(ev);
                }
                request_repaint(&repaint_ctx);
                if shut_down {
                    engine.shutdown();
                    break;
                }
            }
            Err(RecvTimeoutError::Timeout) => {
                last_poll = Instant::now();
                engine.refresh_wasapi_and_defaults(true);
                let _ = ev_tx.send(ApiEvent::WebSocketDelta(self_delta(&engine)));
                request_repaint(&repaint_ctx);
            }
            Err(RecvTimeoutError::Disconnected) => {
                engine.shutdown();
                break;
            }
        }
    }

    if should_uninit {
        unsafe { CoUninitialize() };
    }
}

fn self_delta(engine: &NativeSonarEngine) -> WsDelta {
    engine.build_delta()
}
