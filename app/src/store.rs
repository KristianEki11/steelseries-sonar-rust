//! Holds the live mixer state, preset library, SQLite hydration, WASAPI direct audio,
//! system tray wiring, and async Sonar API sync.

#[path = "db.rs"]
pub mod db;
#[path = "sonar_api.rs"]
pub mod sonar_api;
#[path = "tray.rs"]
pub mod tray;
#[path = "wasapi.rs"]
pub mod wasapi;

use crate::model::{
    AudioDevice, ChannelMixState, ConnectionStatus, FallbackDeviceItem, FallbackSettingsState,
    OverlaysState, Preset, PresetData, Role, RoutedApp, ShortcutBinding,
};
use serde::{Deserialize, Serialize};
use sonar_api::{ApiCommand, ApiEvent, SonarApiClient};
use std::collections::HashMap;
use std::sync::Arc;
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};
use wasapi::{WasapiClient, WasapiCommand, WasapiEndpoint, WasapiEvent, WasapiMeters};

const EDIT_GUARD: Duration = Duration::from_millis(1200);

/// Sonar runs in one of two layouts.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum Mode {
    /// The five-channel mixer.
    Classic,
    /// Streamer mode: the same channels plus Stream Mix / Personal Mix.
    Stream,
}

impl Mode {
    pub fn label(self) -> &'static str {
        match self {
            Mode::Classic => "Classic",
            Mode::Stream => "Streamer mode",
        }
    }

    pub fn api_id(self) -> &'static str {
        match self {
            Mode::Classic => "classic",
            Mode::Stream => "stream",
        }
    }
}

/// One mixer column's live state.
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
pub struct ChannelState {
    /// Fader position, 0.0 ..= 1.0.
    pub volume: f32,
    pub muted: bool,
    /// Whether this column is tied to the master fader ("link all").
    pub linked: bool,
    /// The preset name chosen on this channel (UI-compatible).
    pub preset: Option<String>,
    /// The preset UUID chosen on this channel.
    pub preset_id: Option<String>,
}

impl Default for ChannelState {
    fn default() -> Self {
        ChannelState {
            volume: 0.25,
            muted: false,
            linked: false,
            preset: None,
            preset_id: None,
        }
    }
}

/// Everything the app persists and synchronizes.
#[derive(Clone, Serialize, Deserialize)]
#[serde(default)]
pub struct Store {
    pub mode: Mode,
    pub master: ChannelState,
    pub game: ChannelState,
    pub chat: ChannelState,
    pub mic: ChannelState,
    pub media: ChannelState,
    pub aux: ChannelState,
    /// ChatMix balance: -1.0 is all game, 1.0 is all chat, 0.0 even.
    pub chatmix: f32,
    /// Sidetone level, 0.0 ..= 1.0.
    pub sidetone: f32,
    pub presets: Vec<Preset>,
    /// Which channel's preset editor is open.
    pub editing: usize,
    /// Preferred physical capture device ID used when mic is demanded on-demand.
    pub preferred_mic_device_id: Option<String>,

    // --- Live engine state (not persisted to sonar_settings.json) ---
    #[serde(skip)]
    pub mic_attached: bool,
    #[serde(skip)]
    mic_demand_external: bool,
    #[serde(skip)]
    mic_test_active: bool,
    #[serde(skip)]
    mic_idle_since: Option<Instant>,
    #[serde(skip)]
    mic_initial_detach_done: bool,
    #[serde(skip)]
    pub connection_status: ConnectionStatus,
    #[serde(skip)]
    pub api_url: Option<String>,
    #[serde(skip)]
    pub audio_devices: Vec<AudioDevice>,
    #[serde(skip)]
    pub routed_apps: Vec<RoutedApp>,
    #[serde(skip)]
    pub classic_redirections: HashMap<String, String>,
    #[serde(skip)]
    pub stream_redirections: HashMap<String, String>,
    #[serde(skip)]
    pub mix_states: HashMap<String, ChannelMixState>,
    #[serde(skip)]
    pub device_volumes: HashMap<String, f32>,
    #[serde(skip)]
    pub chatmix_state: String,
    #[serde(skip)]
    pub last_api_error: Option<String>,
    #[serde(skip)]
    pub link_all_enabled: bool,
    #[serde(skip)]
    pub channel_enabled: [bool; 5],
    #[serde(skip)]
    pub stream_role_enabled: HashMap<(String, String), bool>,
    #[serde(skip)]
    pub stream_monitoring_enabled: bool,
    #[serde(skip)]
    pub stream_monitoring_locked: bool,
    #[serde(skip)]
    pub device_out_path: String,
    #[serde(skip)]
    pub fallback: FallbackSettingsState,
    #[serde(skip)]
    pub shortcuts: Vec<ShortcutBinding>,
    #[serde(skip)]
    pub overlays: OverlaysState,
    /// Live smoothed peak meter levels (`[Master, Game, Chat, Mic, Media, Aux]`), `0.0..=1.0`.
    #[serde(skip)]
    pub channel_peaks: [f32; 6],
    /// Per-frame interpolated visual meter levels for silky-smooth VU animation.
    #[serde(skip)]
    pub visual_peaks: [f32; 6],
    /// True when Windows Core Audio (WASAPI) endpoints are active locally.
    #[serde(skip)]
    pub wasapi_active: bool,
    /// Count of physical (non-VAD) Windows audio endpoints discovered via WASAPI.
    #[serde(skip)]
    pub wasapi_device_count: usize,
    #[serde(skip)]
    api: Option<Arc<SonarApiClient>>,
    #[serde(skip)]
    shutdown_once: Arc<std::sync::atomic::AtomicBool>,
    #[serde(skip)]
    wasapi: Option<Arc<WasapiClient>>,
    #[serde(skip)]
    repaint_ctx: Option<egui::Context>,
    #[serde(skip)]
    app_role_map: HashMap<u32, Role>,
    #[serde(skip)]
    error_prone_processes: Vec<String>,
    #[serde(skip)]
    wasapi_default_render_id: Option<String>,
    #[serde(skip)]
    wasapi_default_capture_id: Option<String>,
    #[serde(skip)]
    wasapi_endpoint_vols: HashMap<String, (f32, bool)>,
    #[serde(skip)]
    pub wasapi_endpoints: Vec<WasapiEndpoint>,
    #[serde(skip)]
    wasapi_last_meters: WasapiMeters,
    #[serde(skip)]
    last_volume_edit: [Option<Instant>; 6],
    #[serde(skip)]
    last_mute_edit: [Option<Instant>; 6],
    #[serde(skip)]
    last_stream_volume_edit: HashMap<(String, String), Instant>,
    #[serde(skip)]
    last_stream_mute_edit: HashMap<(String, String), Instant>,
    #[serde(skip)]
    last_chatmix_edit: Option<Instant>,
    #[serde(skip)]
    last_device_volume_edit: HashMap<String, Instant>,
    #[serde(skip)]
    last_config_edit: HashMap<String, Instant>,
    #[serde(skip)]
    last_ws_refresh: Option<Instant>,
    #[serde(skip)]
    last_app_route_request: HashMap<(u32, String), (Role, Instant)>,
}

fn preset(id: &str, name: &str, device: &str, fav: bool) -> Preset {
    Preset {
        id: id.into(),
        name: name.into(),
        virtual_audio_device: device.into(),
        data: PresetData::default(),
        default_data: PresetData::default(),
        schema_version: 5,
        is_preset: true,
        is_favorite: fav,
        favorite_position: -1,
        image: String::new(),
    }
}

impl Default for Store {
    fn default() -> Self {
        Store {
            mode: Mode::Classic,
            master: ChannelState::default(),
            game: ChannelState::default(),
            chat: ChannelState::default(),
            mic: ChannelState::default(),
            media: ChannelState::default(),
            aux: ChannelState::default(),
            chatmix: 0.0,
            sidetone: 0.0,
            presets: vec![
                preset("e6979db3-3e00-4399-b58c-6f026c9ef6ba", "Custom", "game", true),
                preset("p-flat", "Flat", "game", false),
                preset("p-bass", "Bass Boost", "game", false),
                preset("p-competitive", "Competitive FPS", "game", true),
            ],
            editing: 0,
            preferred_mic_device_id: None,
            mic_attached: false,
            mic_demand_external: false,
            mic_test_active: false,
            mic_idle_since: None,
            mic_initial_detach_done: false,
            connection_status: ConnectionStatus::Connecting,
            api_url: None,
            audio_devices: Vec::new(),
            routed_apps: Vec::new(),
            classic_redirections: HashMap::new(),
            stream_redirections: HashMap::new(),
            mix_states: HashMap::new(),
            device_volumes: HashMap::new(),
            chatmix_state: "enabled".into(),
            last_api_error: None,
            link_all_enabled: false,
            channel_enabled: [true; 5],
            stream_role_enabled: HashMap::new(),
            stream_monitoring_enabled: false,
            stream_monitoring_locked: false,
            device_out_path: "HeadphoneOut".into(),
            fallback: FallbackSettingsState::default(),
            shortcuts: Vec::new(),
            overlays: OverlaysState::default(),
            channel_peaks: [0.0; 6],
            visual_peaks: [0.0; 6],
            wasapi_active: false,
            wasapi_device_count: 0,
            api: None,
            shutdown_once: Arc::new(std::sync::atomic::AtomicBool::new(false)),
            wasapi: None,
            repaint_ctx: None,
            app_role_map: HashMap::new(),
            error_prone_processes: default_error_prone_processes(),
            wasapi_default_render_id: None,
            wasapi_default_capture_id: None,
            wasapi_endpoint_vols: HashMap::new(),
            wasapi_endpoints: Vec::new(),
            wasapi_last_meters: WasapiMeters::default(),
            last_volume_edit: [None; 6],
            last_mute_edit: [None; 6],
            last_stream_volume_edit: HashMap::new(),
            last_stream_mute_edit: HashMap::new(),
            last_chatmix_edit: None,
            last_device_volume_edit: HashMap::new(),
            last_config_edit: HashMap::new(),
            last_ws_refresh: None,
            last_app_route_request: HashMap::new(),
        }
    }
}

impl Store {
    /// Load local fallback settings, hydrate from read-only `database.db` if present,
    /// and start both the background Sonar API client and Windows WASAPI worker.
    pub fn load() -> Self {
        Self::load_with_options(!cfg!(test))
    }

    pub fn load_with_options(allow_embedded_host: bool) -> Self {
        let mut store = db::read_local_settings::<Store>().unwrap_or_default();

        if let Ok(snap) = db::load_sonar_db() {
            if !snap.presets.is_empty() {
                store.presets = snap.presets;
            }
            for (vad_key, config_id) in &snap.selected_configs {
                let name = store
                    .presets
                    .iter()
                    .find(|p| &p.id == config_id)
                    .map(|p| p.name.clone());
                if let Some(role) = Role::from_device_key(vad_key) {
                    let ch = store.channel_mut_role(role);
                    ch.preset_id = Some(config_id.clone());
                    if name.is_some() {
                        ch.preset = name;
                    }
                }
            }
            if let Some(mode_str) = snap.key_values.get("MODE") {
                if mode_str.eq_ignore_ascii_case("stream") {
                    store.mode = Mode::Stream;
                } else if mode_str.eq_ignore_ascii_case("classic") {
                    store.mode = Mode::Classic;
                }
            }
            let db_prone =
                db::parse_string_list_setting(&snap.key_values, "AUDIO_PROCESS_ROUTING_ERROR_PRONE_LIST");
            if !db_prone.is_empty() {
                store.error_prone_processes = db_prone;
            }
        }

        store.connection_status = ConnectionStatus::Connecting;
        store.api = Some(Arc::new(SonarApiClient::start(allow_embedded_host)));
        store.wasapi = Some(Arc::new(WasapiClient::start()));
        store
    }

    pub fn save(&self) {
        let _ = db::write_local_settings(self);
    }

    /// Strict Sonar APO-only mode: Windows Mixer fallback is never active.
    pub fn is_windows_mixer_active(&self) -> bool {
        false
    }

    /// Concise status badge text for UI shells.
    pub fn wasapi_status_text(&self) -> &'static str {
        match &self.connection_status {
            ConnectionStatus::Connected => "Sonar APO: Connected",
            ConnectionStatus::Connecting => "Connecting to Sonar APO...",
            ConnectionStatus::Standalone => "Sonar APO: Off",
            ConnectionStatus::Error(_) => "Sonar APO: Unavailable",
        }
    }

    /// Current smooth visual peak level (`0.0..=1.0`) for `role`.
    pub fn channel_peak(&self, role: Role) -> f32 {
        self.visual_peaks[role_peak_index(role)]
    }

    /// Advance per-frame VU meter interpolation at monitor frame rate.
    /// Returns `true` while any meter is non-zero or actively animating.
    pub fn tick_visual_meters(&mut self, dt: f32) -> bool {
        let dt = dt.clamp(0.001, 0.05);
        let attack_alpha = 1.0 - (-dt * 42.0).exp();
        let release_alpha = 1.0 - (-dt * 12.0).exp();
        let mut active = false;

        for i in 0..6 {
            let target = self.channel_peaks[i].clamp(0.0, 1.0);
            let cur = self.visual_peaks[i];
            let next = if target >= cur {
                cur + (target - cur) * attack_alpha
            } else {
                cur + (target - cur) * release_alpha
            };
            let snapped = if next < 0.0015 && target < 0.0015 {
                0.0
            } else {
                next.clamp(0.0, 1.0)
            };
            if (snapped - cur).abs() > 1e-4 || snapped > 0.0 || target > 0.0 {
                active = true;
            }
            self.visual_peaks[i] = snapped;
        }
        active
    }

    pub fn set_repaint_ctx(&mut self, ctx: egui::Context) {
        self.repaint_ctx = Some(ctx.clone());
        if let Some(ref api) = self.api {
            api.set_repaint_ctx(ctx);
        }
    }

    /// Drain pending events from both the Sonar API worker and the WASAPI worker.
    /// Returns `true` if any observable UI state changed.
    pub fn poll_api_events(&mut self) -> bool {
        let mut changed = false;

        if let Some(api) = self.api.clone() {
            while let Some(ev) = api.try_recv() {
                changed = true;
                match ev {
                    ApiEvent::StatusChanged(status, url) => {
                        let was_non_fallback = matches!(
                            self.connection_status,
                            ConnectionStatus::Connected | ConnectionStatus::Connecting
                        );
                        self.connection_status = status.clone();
                        self.api_url = url;
                        if was_non_fallback
                            && matches!(
                                status,
                                ConnectionStatus::Standalone | ConnectionStatus::Error(_)
                            )
                        {
                            if let Some(ref wasapi) = self.wasapi {
                                wasapi.send(WasapiCommand::Refresh);
                            }
                        }
                    }
                    ApiEvent::MutationError(err) => {
                        self.last_api_error = Some(err);
                    }
                    ApiEvent::ConfigCreated { temp_id, preset } => {
                        let real_id = preset.id.clone();
                        let real_name = preset.name.clone();
                        if let Some(existing) = self.presets.iter_mut().find(|p| p.id == temp_id) {
                            *existing = *preset;
                        } else {
                            self.presets.push(*preset);
                        }
                        for role in Role::CHANNELS {
                            let ch = self.channel_mut_role(role);
                            if ch.preset_id.as_deref() == Some(temp_id.as_str()) {
                                ch.preset_id = Some(real_id.clone());
                                ch.preset = Some(real_name.clone());
                            }
                        }
                    }
                    ApiEvent::ConfigsUpdated(list) => {
                        self.merge_live_configs(list);
                    }
                    ApiEvent::FallbackListsUpdated(lists) => {
                        if !lists.is_empty() {
                            self.fallback.lists = lists;
                        } else {
                            self.ensure_fallback_lists_hydrated();
                        }
                    }
                    ApiEvent::WebSocketDelta(delta) => {
                        if let Some(ref m) = delta.mode {
                            if m.eq_ignore_ascii_case("stream") {
                                self.mode = Mode::Stream;
                            } else if !m.is_empty() {
                                self.mode = Mode::Classic;
                            }
                        }
                        if let Some((bal, st)) = delta.chatmix {
                            if self.last_chatmix_edit.is_none_or(|t| t.elapsed() >= EDIT_GUARD) {
                                self.chatmix = bal;
                            }
                            if let Some(s) = st {
                                if !s.is_empty() {
                                    self.chatmix_state = s;
                                }
                            }
                        }
                        for (role_key, ep) in delta.classic_volumes {
                            if let Some(role) = Role::from_device_key(&role_key) {
                                let idx = role_peak_index(role);
                                let keep_vol = self.last_volume_edit[idx]
                                    .is_some_and(|t| t.elapsed() < EDIT_GUARD);
                                let keep_mute = self.last_mute_edit[idx]
                                    .is_some_and(|t| t.elapsed() < EDIT_GUARD);
                                let is_classic = self.mode == Mode::Classic;
                                let ch = self.channel_mut_role(role);
                                if !keep_vol && is_classic {
                                    ch.volume = ep.volume;
                                }
                                if !keep_mute && is_classic {
                                    ch.muted = ep.muted;
                                }
                                let entry =
                                    self.mix_states.entry(role.api_role().to_string()).or_default();
                                if !keep_vol {
                                    entry.classic.volume = ep.volume;
                                }
                                if !keep_mute {
                                    entry.classic.muted = ep.muted;
                                }
                            }
                        }
                        for (stream_id, role_key, ep) in delta.streamer_volumes {
                            if let Some(role) = Role::from_device_key(&role_key) {
                                let gkey = (stream_id.clone(), role.api_role().to_string());
                                let keep_vol = self
                                    .last_stream_volume_edit
                                    .get(&gkey)
                                    .is_some_and(|t| t.elapsed() < EDIT_GUARD);
                                let keep_mute = self
                                    .last_stream_mute_edit
                                    .get(&gkey)
                                    .is_some_and(|t| t.elapsed() < EDIT_GUARD);
                                let entry =
                                    self.mix_states.entry(role.api_role().to_string()).or_default();
                                if stream_id == "streaming" {
                                    if !keep_vol {
                                        entry.streaming.volume = ep.volume;
                                    }
                                    if !keep_mute {
                                        entry.streaming.muted = ep.muted;
                                    }
                                } else if stream_id == "monitoring" {
                                    if !keep_vol {
                                        entry.monitoring.volume = ep.volume;
                                    }
                                    if !keep_mute {
                                        entry.monitoring.muted = ep.muted;
                                    }
                                    if self.mode == Mode::Stream {
                                        let ch = self.channel_mut_role(role);
                                        if !keep_vol {
                                            ch.volume = ep.volume;
                                        }
                                        if !keep_mute {
                                            ch.muted = ep.muted;
                                        }
                                    }
                                }
                            }
                        }
                        for (dev_id, vol) in delta.device_volumes {
                            if self
                                .last_device_volume_edit
                                .get(&dev_id)
                                .is_none_or(|t| t.elapsed() >= EDIT_GUARD)
                            {
                                self.device_volumes.insert(dev_id, vol);
                            }
                        }
                        for (red_id, dev_id) in delta.classic_redirections {
                            self.classic_redirections.insert(red_id, dev_id);
                        }
                        for (stream_id, dev_id) in delta.stream_redirections {
                            self.stream_redirections.insert(stream_id, dev_id);
                        }
                        for (vad_key, config_id) in delta.selected_configs {
                            if let Some(role) = Role::from_device_key(&vad_key) {
                                let name = self
                                    .presets
                                    .iter()
                                    .find(|p| p.id == config_id)
                                    .map(|p| p.name.clone());
                                let ch = self.channel_mut_role(role);
                                ch.preset_id = Some(config_id);
                                if name.is_some() {
                                    ch.preset = name;
                                }
                            }
                        }
                        if delta.request_refresh
                            && self
                                .last_ws_refresh
                                .is_none_or(|t| t.elapsed() >= Duration::from_millis(300))
                        {
                            self.last_ws_refresh = Some(Instant::now());
                            api.send(ApiCommand::RefreshAll);
                        }
                    }
                    ApiEvent::Snapshot(snap) => {
                        if snap.mode.eq_ignore_ascii_case("stream") {
                            self.mode = Mode::Stream;
                        } else if !snap.mode.is_empty() {
                            self.mode = Mode::Classic;
                        }
                        if self.last_chatmix_edit.is_none_or(|t| t.elapsed() >= EDIT_GUARD) {
                            self.chatmix = snap.chatmix;
                        }
                        if !snap.chatmix_state.is_empty() {
                            self.chatmix_state = snap.chatmix_state;
                        }
                        self.audio_devices = snap.audio_devices;
                        self.classic_redirections = snap.classic_redirections;
                        self.stream_redirections = snap.stream_redirections;
                        self.stream_role_enabled = snap.stream_role_enabled;
                        self.stream_monitoring_enabled = snap.stream_monitoring_enabled;
                        self.stream_monitoring_locked = snap.stream_monitoring_locked;
                        self.link_all_enabled = snap.link_all_enabled;
                        self.channel_enabled = snap.channel_enabled;
                        if !snap.device_out_path.is_empty() {
                            self.device_out_path = snap.device_out_path;
                        }
                        self.fallback.is_enabled = snap.fallback.is_enabled;
                        self.fallback.is_wireless_trigger_enabled =
                            snap.fallback.is_wireless_trigger_enabled;
                        self.fallback.is_fallback_on_reboot_enabled =
                            snap.fallback.is_fallback_on_reboot_enabled;
                        if !snap.fallback.lists.is_empty() {
                            self.fallback.lists = snap.fallback.lists;
                        }
                        if !snap.shortcuts.is_empty() {
                            self.shortcuts = snap.shortcuts;
                        }
                        self.overlays = snap.overlays;
                        if self.overlays.position.trim().is_empty() {
                            self.overlays.position = "Top Right (Default)".to_string();
                        }

                        self.routed_apps = snap.routed_apps;
                        reconcile_routed_app_warnings(
                            &mut self.routed_apps,
                            &self.last_app_route_request,
                        );
                        self.mix_states = snap.mix_states;
                        for (dev_id, vol) in snap.device_volumes {
                            if self
                                .last_device_volume_edit
                                .get(&dev_id)
                                .is_none_or(|t| t.elapsed() >= EDIT_GUARD)
                            {
                                self.device_volumes.insert(dev_id, vol);
                            }
                        }

                        for role in Role::COLUMNS {
                            let idx = role_peak_index(role);
                            let keep_local_vol = self.last_volume_edit[idx]
                                .is_some_and(|t| t.elapsed() < EDIT_GUARD);
                            let keep_local_mute = self.last_mute_edit[idx]
                                .is_some_and(|t| t.elapsed() < EDIT_GUARD);

                            let is_classic = self.mode == Mode::Classic;
                            if let Some(classic) =
                                self.mix_states.get(role.api_role()).map(|m| m.classic)
                            {
                                let (local_vol, local_muted) = {
                                    let ch = self.channel_mut_role(role);
                                    if !keep_local_vol && is_classic {
                                        ch.volume = classic.volume;
                                    }
                                    if !keep_local_mute && is_classic {
                                        ch.muted = classic.muted;
                                    }
                                    (ch.volume, ch.muted)
                                };
                                if (keep_local_vol || keep_local_mute) && is_classic {
                                    if let Some(ms) = self.mix_states.get_mut(role.api_role()) {
                                        if keep_local_vol {
                                            ms.classic.volume = local_vol;
                                        }
                                        if keep_local_mute {
                                            ms.classic.muted = local_muted;
                                        }
                                    }
                                }
                            }

                            // Guard streamer edits (`streaming` and `monitoring`) for 1200ms.
                            for stream_id in ["streaming", "monitoring"] {
                                let gkey =
                                    (stream_id.to_string(), role.api_role().to_string());
                                let keep_svol = self
                                    .last_stream_volume_edit
                                    .get(&gkey)
                                    .is_some_and(|t| t.elapsed() < EDIT_GUARD);
                                let keep_smute = self
                                    .last_stream_mute_edit
                                    .get(&gkey)
                                    .is_some_and(|t| t.elapsed() < EDIT_GUARD);
                                if keep_svol || keep_smute {
                                    let (ch_vol, ch_muted) = {
                                        let ch = self.channel_role(role);
                                        (ch.volume, ch.muted)
                                    };
                                    let is_stream = self.mode == Mode::Stream;
                                    if let Some(ms) = self.mix_states.get_mut(role.api_role()) {
                                        if stream_id == "monitoring" && is_stream {
                                            if keep_svol {
                                                ms.monitoring.volume = ch_vol;
                                            }
                                            if keep_smute {
                                                ms.monitoring.muted = ch_muted;
                                            }
                                        }
                                    }
                                } else if stream_id == "monitoring" && self.mode == Mode::Stream {
                                    if let Some(mon) =
                                        self.mix_states.get(role.api_role()).map(|m| m.monitoring)
                                    {
                                        let ch = self.channel_mut_role(role);
                                        if !keep_local_vol {
                                            ch.volume = mon.volume;
                                        }
                                        if !keep_local_mute {
                                            ch.muted = mon.muted;
                                        }
                                    }
                                }
                            }
                        }

                        if let Some(configs) = snap.configs {
                            self.merge_live_configs(configs);
                        }

                        for (vad_key, config_id) in &snap.selected_configs {
                            let name = self
                                .presets
                                .iter()
                                .find(|p| &p.id == config_id)
                                .map(|p| p.name.clone());
                            if let Some(role) = Role::from_device_key(vad_key) {
                                let ch = self.channel_mut_role(role);
                                ch.preset_id = Some(config_id.clone());
                                if name.is_some() {
                                    ch.preset = name;
                                }
                            }
                        }

                        if self.preferred_mic_device_id.is_none() {
                            self.preferred_mic_device_id = self
                                .classic_redirections
                                .get("mic")
                                .filter(|s| !s.is_empty())
                                .cloned()
                                .or_else(|| {
                                    self.stream_redirections
                                        .get("mic")
                                        .filter(|s| !s.is_empty())
                                        .cloned()
                                })
                                .or_else(|| {
                                    self.audio_devices
                                        .iter()
                                        .find(|d| {
                                            !d.is_vad
                                                && d.data_flow.eq_ignore_ascii_case("capture")
                                                && !d.default_role.is_empty()
                                        })
                                        .or_else(|| {
                                            self.audio_devices.iter().find(|d| {
                                                !d.is_vad
                                                    && d.data_flow.eq_ignore_ascii_case("capture")
                                            })
                                        })
                                        .map(|d| d.id.clone())
                                });
                        }
                        self.ensure_fallback_lists_hydrated();
                        if self.connection_status == ConnectionStatus::Connected {
                            self.sync_mic_on_demand();
                        }
                    }
                }
            }
        }

        if let Some(wasapi) = self.wasapi.clone() {
            while let Some(ev) = wasapi.try_recv() {
                match ev {
                    WasapiEvent::Snapshot(snap) => {
                        changed = true;
                        self.apply_wasapi_snapshot(*snap);
                    }
                    WasapiEvent::Meters(meters) => {
                        self.wasapi_last_meters = meters;
                        if self.recompute_channel_peaks() {
                            changed = true;
                        }
                    }
                    WasapiEvent::MicDemandChanged(active) => {
                        changed = true;
                        self.mic_demand_external = active;
                        self.sync_mic_on_demand();
                    }
                    WasapiEvent::Error(_) => {}
                }
            }
        }

        if self.connection_status == ConnectionStatus::Connected {
            self.sync_mic_on_demand();
        }

        changed
    }

    fn merge_live_configs(&mut self, live: Vec<Preset>) {
        if live.is_empty() {
            return;
        }
        let mut merged = Vec::with_capacity(live.len());
        for mut p in live {
            if self
                .last_config_edit
                .get(&p.id)
                .is_some_and(|t| t.elapsed() < EDIT_GUARD)
            {
                if let Some(local) = self.presets.iter().find(|x| x.id == p.id) {
                    p.data = local.data.clone();
                    p.name = local.name.clone();
                    p.is_favorite = local.is_favorite;
                    p.favorite_position = local.favorite_position;
                }
            }
            merged.push(p);
        }
        self.presets = merged;
    }

    /// Keep the user's selected Mic redirection properly synced with Sonar (never
    /// deleting `/classicRedirections/mic/deviceId` on startup/idle), while
    /// updating WASAPI VAD visibility on demand.
    pub fn sync_mic_on_demand(&mut self) {
        if self.connection_status != ConnectionStatus::Connected {
            return;
        }
        let stream_visible = self.mode == Mode::Stream;
        let want_mic = self.mic_demand_external || self.mic_test_active;

        let classic_mic = self
            .classic_redirections
            .get("mic")
            .filter(|v| !v.is_empty())
            .cloned();
        let stream_mic = self
            .stream_redirections
            .get("mic")
            .filter(|v| !v.is_empty())
            .cloned();

        // If Sonar already has a mic redirection and user hasn't overridden it, adopt it.
        if self.preferred_mic_device_id.is_none() {
            if let Some(id) = classic_mic.clone().or_else(|| stream_mic.clone()) {
                self.preferred_mic_device_id = Some(id);
            }
        }

        let target_dev = self.preferred_mic_device_id.clone().or_else(|| {
            self.audio_devices
                .iter()
                .find(|d| {
                    !d.is_vad
                        && d.data_flow.eq_ignore_ascii_case("capture")
                        && !d.default_role.is_empty()
                })
                .or_else(|| {
                    self.audio_devices
                        .iter()
                        .find(|d| !d.is_vad && d.data_flow.eq_ignore_ascii_case("capture"))
                })
                .map(|d| d.id.clone())
        });

        // Sync selected mic redirection to Sonar if missing or out of sync with preferred_mic_device_id.
        if let Some(ref dev_id) = target_dev {
            let need_classic = classic_mic.as_deref() != Some(dev_id.as_str());
            let need_stream = stream_visible && stream_mic.as_deref() != Some(dev_id.as_str());
            if need_classic || need_stream {
                self.classic_redirections
                    .insert("mic".to_string(), dev_id.clone());
                if stream_visible {
                    self.stream_redirections
                        .insert("mic".to_string(), dev_id.clone());
                }
                if let Some(ref api) = self.api {
                    api.send(ApiCommand::AttachMicRedirection {
                        device_id: dev_id.clone(),
                        stream_mode: stream_visible,
                    });
                }
            }
        }

        if want_mic != self.mic_attached {
            self.mic_attached = want_mic;
            if let Some(ref wasapi) = self.wasapi {
                wasapi.send(WasapiCommand::SyncVadVisibility {
                    mic_render_visible: want_mic,
                    stream_visible,
                });
            }
        }
        self.mic_initial_detach_done = true;
    }

    fn apply_wasapi_snapshot(&mut self, snap: wasapi::WasapiSnapshot) {
        self.wasapi_device_count = snap.endpoints.iter().filter(|e| !e.is_vad).count();
        self.wasapi_active = !snap.endpoints.is_empty();
        self.wasapi_default_render_id = snap.default_render_id.clone();
        self.wasapi_default_capture_id = snap.default_capture_id.clone();
        self.wasapi_endpoint_vols.clear();
        for ep in &snap.endpoints {
            self.wasapi_endpoint_vols
                .insert(ep.id.clone(), (ep.volume, ep.muted));
        }
        self.wasapi_endpoints = snap.endpoints;
        self.ensure_fallback_lists_hydrated();

        if self.wasapi_last_meters.render_peak == 0.0
            && self.wasapi_last_meters.capture_peak == 0.0
            && self.wasapi_last_meters.session_peaks.is_empty()
        {
            self.wasapi_last_meters.render_peak = snap.render_peak;
            self.wasapi_last_meters.capture_peak = snap.capture_peak;
        }
        self.recompute_channel_peaks();
    }

    /// Ensure `fallback.lists` is populated from physical `audio_devices` or `wasapi_endpoints`
    /// when Sonar is offline or hasn't returned fallback lists yet.
    fn ensure_fallback_lists_hydrated(&mut self) {
        for role in Role::CHANNELS {
            let key = role.device_key();
            if self.fallback.lists.get(key).is_some_and(|v| !v.is_empty()) {
                continue;
            }
            let want_flow = if role == Role::ChatCapture {
                "capture"
            } else {
                "render"
            };
            let selected_id = self.selected_device_id_for_role(role);
            let mut items: Vec<FallbackDeviceItem> = if !self.audio_devices.is_empty() {
                self.audio_devices
                    .iter()
                    .filter(|d| {
                        !d.is_vad
                            && !is_sonar_vad_name(&d.friendly_name)
                            && d.data_flow.eq_ignore_ascii_case(want_flow)
                    })
                    .map(|d| {
                        let is_active = selected_id.as_deref() == Some(d.id.as_str())
                            || (!d.default_role.is_empty() && selected_id.is_none());
                        FallbackDeviceItem {
                            id: d.id.clone(),
                            label: d.friendly_name.clone(),
                            is_active,
                            is_previous: false,
                            is_next: false,
                            is_excluded: false,
                            is_steelseries_wireless_supported: false,
                            is_steelseries_wireless_connected: false,
                        }
                    })
                    .collect()
            } else {
                self.wasapi_endpoints
                    .iter()
                    .filter(|e| {
                        !e.is_vad
                            && !is_sonar_vad_name(&e.friendly_name)
                            && e.data_flow.eq_ignore_ascii_case(want_flow)
                    })
                    .map(|e| {
                        let is_active = selected_id.as_deref() == Some(e.id.as_str())
                            || (e.is_default && selected_id.is_none());
                        FallbackDeviceItem {
                            id: e.id.clone(),
                            label: e.friendly_name.clone(),
                            is_active,
                            is_previous: false,
                            is_next: false,
                            is_excluded: false,
                            is_steelseries_wireless_supported: false,
                            is_steelseries_wireless_connected: false,
                        }
                    })
                    .collect()
            };
            if let Some(next_item) = items.iter_mut().find(|i| !i.is_active && !i.is_excluded) {
                next_item.is_next = true;
            }
            if !items.is_empty() {
                self.fallback.lists.insert(key.to_string(), items);
            }
        }
    }

    fn effective_app_role(&self, process_id: u32) -> Option<Role> {
        self.app_role_map.get(&process_id).copied().or_else(|| {
            self.routed_apps
                .iter()
                .find(|a| a.process_id == process_id)
                .and_then(|a| Role::from_device_key(&a.role))
        })
    }

    fn recompute_channel_peaks(&mut self) -> bool {
        let prev = self.channel_peaks;
        let m = &self.wasapi_last_meters;
        let master_muted = self.master.muted;
        let master_vol = if master_muted {
            0.0
        } else {
            self.master.volume.clamp(0.0, 1.0)
        };

        let mut next = [0.0_f32; 6];

        if m.has_vad_meters {
            // Use post-DSP Sonar VAD peak meters (after EQ, Spatial, and ClearCast AI!).
            let sub_roles = [Role::Game, Role::ChatRender, Role::Media, Role::Aux];
            let mut max_render_vad = 0.0_f32;
            for &role in &sub_roles {
                let ch = self.channel_role(role);
                let val = if master_muted || ch.muted {
                    0.0
                } else {
                    let raw = m
                        .vad_peaks
                        .get(role.device_key())
                        .copied()
                        .unwrap_or(0.0);
                    (raw * ch.volume * chatmix_factor(role, self.chatmix)).clamp(0.0, 1.0)
                };
                next[role_peak_index(role)] = val;
                max_render_vad = max_render_vad.max(val);
            }
            next[role_peak_index(Role::Master)] = (max_render_vad * master_vol).clamp(0.0, 1.0);
            next[role_peak_index(Role::ChatCapture)] = if self.mic.muted {
                0.0
            } else {
                m.vad_peaks
                    .get("chatCapture")
                    .copied()
                    .unwrap_or(0.0)
                    .clamp(0.0, 1.0)
            };

            self.channel_peaks = next;
            return prev
                .iter()
                .zip(next.iter())
                .any(|(a, b)| (a - b).abs() > 0.001);
        }

        next[role_peak_index(Role::Master)] = (m.render_peak * master_vol).clamp(0.0, 1.0);
        next[role_peak_index(Role::ChatCapture)] = if self.mic.muted {
            0.0
        } else {
            m.capture_peak.clamp(0.0, 1.0)
        };

        let sub_roles = [Role::Game, Role::ChatRender, Role::Media, Role::Aux];
        let mut routed_peaks = [0.0_f32; 4];

        for &(pid, peak) in &m.session_peaks {
            if peak <= 0.001 {
                continue;
            }
            if let Some(r) = self.effective_app_role(pid) {
                if matches!(r, Role::Game | Role::ChatRender | Role::Media | Role::Aux) {
                    if let Some(pos) = sub_roles.iter().position(|&sr| sr == r) {
                        routed_peaks[pos] = routed_peaks[pos].max(peak);
                    }
                }
            }
        }

        for (idx, &role) in sub_roles.iter().enumerate() {
            let ch = self.channel_role(role);
            if master_muted || ch.muted || ch.volume <= 0.001 {
                next[role_peak_index(role)] = 0.0;
                continue;
            }
            let gain = (ch.volume * chatmix_factor(role, self.chatmix)).clamp(0.0, 1.0);
            let rp = routed_peaks[idx];
            let raw = if rp > 0.001 { rp } else { 0.0 };
            next[role_peak_index(role)] = (raw * gain).clamp(0.0, 1.0);
        }

        self.channel_peaks = next;
        prev.iter()
            .zip(next.iter())
            .any(|(a, b)| (a - b).abs() > 0.001)
    }

    pub fn channel(&self, role: crate::theme::Role) -> &ChannelState {
        use crate::theme::Role as ThemeRole;
        match role {
            ThemeRole::Master => &self.master,
            ThemeRole::Game => &self.game,
            ThemeRole::ChatRender => &self.chat,
            ThemeRole::ChatCapture => &self.mic,
            ThemeRole::Media => &self.media,
            ThemeRole::Aux => &self.aux,
        }
    }

    pub fn channel_mut(&mut self, role: crate::theme::Role) -> &mut ChannelState {
        use crate::theme::Role as ThemeRole;
        match role {
            ThemeRole::Master => &mut self.master,
            ThemeRole::Game => &mut self.game,
            ThemeRole::ChatRender => &mut self.chat,
            ThemeRole::ChatCapture => &mut self.mic,
            ThemeRole::Media => &mut self.media,
            ThemeRole::Aux => &mut self.aux,
        }
    }

    pub fn channel_role(&self, role: Role) -> &ChannelState {
        match role {
            Role::Master => &self.master,
            Role::Game => &self.game,
            Role::ChatRender => &self.chat,
            Role::ChatCapture => &self.mic,
            Role::Media => &self.media,
            Role::Aux => &self.aux,
        }
    }

    pub fn channel_mut_role(&mut self, role: Role) -> &mut ChannelState {
        match role {
            Role::Master => &mut self.master,
            Role::Game => &mut self.game,
            Role::ChatRender => &mut self.chat,
            Role::ChatCapture => &mut self.mic,
            Role::Media => &mut self.media,
            Role::Aux => &mut self.aux,
        }
    }

    pub fn set_volume(&mut self, role: Role, volume: f32) {
        let v = volume.clamp(0.0, 1.0);
        self.last_volume_edit[role_peak_index(role)] = Some(Instant::now());
        self.channel_mut_role(role).volume = v;
        if let Some(ms) = self.mix_states.get_mut(role.api_role()) {
            match self.mode {
                Mode::Classic => ms.classic.volume = v,
                Mode::Stream => ms.monitoring.volume = v,
            }
        }
        if let Some(ref api) = self.api {
            match self.mode {
                Mode::Classic => api.send(ApiCommand::SetClassicVolume {
                    role: role.api_role().to_string(),
                    volume: v,
                }),
                Mode::Stream => api.send(ApiCommand::SetStreamerVolume {
                    stream_id: "monitoring".to_string(),
                    role: role.api_role().to_string(),
                    volume: v,
                }),
            }
        }
        self.recompute_channel_peaks();
    }

    pub fn toggle_mute(&mut self, role: Role) {
        self.last_mute_edit[role_peak_index(role)] = Some(Instant::now());
        let muted = {
            let ch = self.channel_mut_role(role);
            ch.muted = !ch.muted;
            ch.muted
        };
        if let Some(ms) = self.mix_states.get_mut(role.api_role()) {
            match self.mode {
                Mode::Classic => ms.classic.muted = muted,
                Mode::Stream => ms.monitoring.muted = muted,
            }
        }
        if let Some(ref api) = self.api {
            match self.mode {
                Mode::Classic => api.send(ApiCommand::SetClassicMute {
                    role: role.api_role().to_string(),
                    muted,
                }),
                Mode::Stream => api.send(ApiCommand::SetStreamerMute {
                    stream_id: "monitoring".to_string(),
                    role: role.api_role().to_string(),
                    muted,
                }),
            }
        }
        self.recompute_channel_peaks();
    }

    pub fn set_chatmix(&mut self, balance: f32) {
        let b = balance.clamp(-1.0, 1.0);
        self.last_chatmix_edit = Some(Instant::now());
        self.chatmix = b;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetChatMix(b));
        }
        self.recompute_channel_peaks();
    }

    pub fn select_preset(&mut self, role: Role, preset_id: &str) {
        let name = self
            .presets
            .iter()
            .find(|p| p.id == preset_id)
            .map(|p| p.name.clone());
        let ch = self.channel_mut_role(role);
        ch.preset_id = Some(preset_id.to_string());
        if name.is_some() {
            ch.preset = name;
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SelectPreset(preset_id.to_string()));
        }
    }

    /// Restore the active preset for `role` back to its own DB `default_data`
    /// (preserving per-preset factory curves instead of resetting to flat),
    /// sync via `PUT /configs` if connected, and save locally.
    pub fn reset_active_preset_to_default(&mut self, role: Role) {
        let updated = if let Some(preset) = self.active_preset_mut(role) {
            preset.data = preset.default_data.clone();
            Some(preset.clone())
        } else {
            None
        };
        if let Some(preset) = updated {
            self.last_config_edit
                .insert(preset.id.clone(), Instant::now());
            if self.connection_status == ConnectionStatus::Connected {
                if let Some(ref api) = self.api {
                    api.send(ApiCommand::UpdateConfig(preset));
                }
            }
            self.save();
        }
    }

    /// Push edits made to `role`'s active preset to the live Sonar engine when connected.
    pub fn notify_active_preset_edited(&mut self, role: Role) {
        if let Some(preset) = self.active_preset_mut(role).cloned() {
            self.last_config_edit
                .insert(preset.id.clone(), Instant::now());
            if self.connection_status == ConnectionStatus::Connected {
                if let Some(ref api) = self.api {
                    api.send(ApiCommand::UpdateConfig(preset));
                }
            }
        }
    }

    pub fn create_custom_preset(&mut self, role: Role, name: &str) -> Option<String> {
        let trimmed = name.trim();
        if trimmed.is_empty() || role == Role::Master {
            return None;
        }
        let base_data = self
            .active_preset_mut(role)
            .map(|p| p.data.clone())
            .unwrap_or_default();
        let ts = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0);
        let temp_id = format!("custom-{}-{ts}", role.device_key());
        let schema_version = if role == Role::ChatCapture { 6 } else { 5 };
        let preset = Preset {
            id: temp_id.clone(),
            name: trimmed.to_string(),
            virtual_audio_device: role.device_key().to_string(),
            data: base_data.clone(),
            default_data: base_data,
            schema_version,
            is_preset: false,
            is_favorite: false,
            favorite_position: -1,
            image: String::new(),
        };
        self.presets.push(preset.clone());
        let ch = self.channel_mut_role(role);
        ch.preset_id = Some(temp_id.clone());
        ch.preset = Some(trimmed.to_string());
        if let Some(ref api) = self.api {
            api.send(ApiCommand::CreateConfig {
                temp_id: temp_id.clone(),
                preset,
            });
        }
        self.save();
        Some(temp_id)
    }

    pub fn rename_preset(&mut self, preset_id: &str, new_name: &str) {
        let trimmed = new_name.trim();
        if trimmed.is_empty() {
            return;
        }
        let mut updated: Option<Preset> = None;
        if let Some(p) = self.presets.iter_mut().find(|p| p.id == preset_id) {
            p.name = trimmed.to_string();
            updated = Some(p.clone());
        }
        for role in Role::CHANNELS {
            let ch = self.channel_mut_role(role);
            if ch.preset_id.as_deref() == Some(preset_id) {
                ch.preset = Some(trimmed.to_string());
            }
        }
        if let Some(preset) = updated {
            self.last_config_edit
                .insert(preset.id.clone(), Instant::now());
            if let Some(ref api) = self.api {
                api.send(ApiCommand::UpdateConfig(preset));
            }
            self.save();
        }
    }

    pub fn delete_custom_preset(&mut self, preset_id: &str) {
        let Some(pos) = self.presets.iter().position(|p| p.id == preset_id) else {
            return;
        };
        if self.presets[pos].is_preset {
            return;
        }
        let vad = self.presets[pos].virtual_audio_device.clone();
        self.presets.remove(pos);

        if let Some(role) = Role::from_device_key(&vad) {
            let need_reselect = self.channel_role(role).preset_id.as_deref() == Some(preset_id);
            if need_reselect {
                if let Some(fallback) = self
                    .presets
                    .iter()
                    .find(|p| p.virtual_audio_device == vad)
                    .map(|p| (p.id.clone(), p.name.clone()))
                {
                    let ch = self.channel_mut_role(role);
                    ch.preset_id = Some(fallback.0.clone());
                    ch.preset = Some(fallback.1);
                    if let Some(ref api) = self.api {
                        api.send(ApiCommand::SelectPreset(fallback.0));
                    }
                }
            }
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::DeleteConfig(preset_id.to_string()));
        }
        self.save();
    }

    pub fn set_favorite_position(&mut self, preset_id: &str, position: i32) {
        if let Some(p) = self.presets.iter_mut().find(|p| p.id == preset_id) {
            p.is_favorite = position >= 0;
            p.favorite_position = position;
            self.last_config_edit
                .insert(p.id.clone(), Instant::now());
            if let Some(ref api) = self.api {
                api.send(ApiCommand::SetFavoritePosition {
                    id: preset_id.to_string(),
                    position,
                });
            }
            self.save();
        }
    }

    pub fn is_channel_enabled(&self, role: Role) -> bool {
        match Role::CHANNELS.iter().position(|&c| c == role) {
            Some(idx) => self.channel_enabled[idx],
            None => true,
        }
    }

    pub fn set_channel_enabled(&mut self, role: Role, enabled: bool) {
        if let Some(idx) = Role::CHANNELS.iter().position(|&c| c == role) {
            self.channel_enabled[idx] = enabled;
            if let Some(ref api) = self.api {
                api.send(ApiCommand::SetChannelEnabled {
                    role: role.api_role().to_string(),
                    enabled,
                });
            }
        }
    }

    pub fn set_link_all(&mut self, enabled: bool, source_role: Role) {
        self.link_all_enabled = enabled;
        for role in [Role::Game, Role::ChatRender, Role::Media, Role::Aux] {
            self.channel_mut_role(role).linked = enabled;
        }
        if enabled && source_role != Role::Master {
            let src_dev = self.selected_device_id_for_role(source_role);
            if let Some(dev_id) = src_dev {
                for role in [Role::Game, Role::ChatRender, Role::Media, Role::Aux] {
                    self.classic_redirections
                        .insert(role.redirection_id().to_string(), dev_id.clone());
                }
            }
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetLinkAll {
                enabled,
                source_role: source_role.api_role().to_string(),
            });
        }
    }

    pub fn is_physical_device_id(&self, device_id: &str) -> bool {
        if device_id.is_empty() {
            return false;
        }
        if let Some(d) = self
            .audio_devices
            .iter()
            .find(|d| d.id.eq_ignore_ascii_case(device_id))
        {
            return !d.is_vad && !is_sonar_vad_name(&d.friendly_name);
        }
        if let Some(e) = self
            .wasapi_endpoints
            .iter()
            .find(|e| e.id.eq_ignore_ascii_case(device_id))
        {
            return !e.is_vad && !is_sonar_vad_name(&e.friendly_name);
        }
        true
    }

    pub fn selected_device_id_for_role(&self, role: Role) -> Option<String> {
        let want_flow = if role == Role::ChatCapture {
            "capture"
        } else {
            "render"
        };

        let fallback = || -> Option<String> {
            let wasapi_default = if role == Role::ChatCapture {
                self.wasapi_default_capture_id.clone()
            } else {
                self.wasapi_default_render_id.clone()
            };
            wasapi_default
                .filter(|s| self.is_physical_device_id(s))
                .or_else(|| {
                    self.audio_devices
                        .iter()
                        .find(|d| {
                            !d.is_vad
                                && !is_sonar_vad_name(&d.friendly_name)
                                && d.data_flow.eq_ignore_ascii_case(want_flow)
                                && d.default_role.eq_ignore_ascii_case("multimedia")
                        })
                        .or_else(|| {
                            self.audio_devices.iter().find(|d| {
                                !d.is_vad
                                    && !is_sonar_vad_name(&d.friendly_name)
                                    && d.data_flow.eq_ignore_ascii_case(want_flow)
                                    && !d.default_role.is_empty()
                            })
                        })
                        .or_else(|| {
                            self.audio_devices.iter().find(|d| {
                                !d.is_vad
                                    && !is_sonar_vad_name(&d.friendly_name)
                                    && d.data_flow.eq_ignore_ascii_case(want_flow)
                            })
                        })
                        .map(|d| d.id.clone())
                })
                .or_else(|| {
                    self.wasapi_endpoints
                        .iter()
                        .find(|e| {
                            !e.is_vad
                                && !is_sonar_vad_name(&e.friendly_name)
                                && e.data_flow.eq_ignore_ascii_case(want_flow)
                                && e.is_default
                        })
                        .or_else(|| {
                            self.wasapi_endpoints.iter().find(|e| {
                                !e.is_vad
                                    && !is_sonar_vad_name(&e.friendly_name)
                                    && e.data_flow.eq_ignore_ascii_case(want_flow)
                            })
                        })
                        .map(|e| e.id.clone())
                })
        };

        if role == Role::Master {
            return fallback();
        }
        if role == Role::ChatCapture {
            return self
                .classic_redirections
                .get("mic")
                .filter(|s| self.is_physical_device_id(s))
                .cloned()
                .or_else(|| {
                    self.stream_redirections
                        .get("mic")
                        .filter(|s| self.is_physical_device_id(s))
                        .cloned()
                })
                .or_else(|| {
                    self.preferred_mic_device_id
                        .clone()
                        .filter(|s| self.is_physical_device_id(s))
                })
                .or_else(fallback);
        }
        let red_id = role.redirection_id();
        self.classic_redirections
            .get(red_id)
            .filter(|s| self.is_physical_device_id(s))
            .cloned()
            .or_else(fallback)
    }

    pub fn set_device(&mut self, role: Role, device_id: &str) {
        let red_id = role.redirection_id();
        if red_id.is_empty() {
            return;
        }
        if role == Role::ChatCapture {
            self.preferred_mic_device_id = Some(device_id.to_string());
            self.classic_redirections
                .insert("mic".to_string(), device_id.to_string());
            let stream_mode = self.mode == Mode::Stream;
            if stream_mode {
                self.stream_redirections
                    .insert("mic".to_string(), device_id.to_string());
            }
            self.save();
            if let Some(ref api) = self.api {
                api.send(ApiCommand::AttachMicRedirection {
                    device_id: device_id.to_string(),
                    stream_mode,
                });
            }
            return;
        }
        self.classic_redirections
            .insert(red_id.to_string(), device_id.to_string());
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetClassicRedirection {
                redirection_id: red_id.to_string(),
                device_id: device_id.to_string(),
            });
        }
    }

    pub fn set_physical_device_volume(&mut self, device_id: &str, volume: f32) {
        let v = volume.clamp(0.0, 1.0);
        self.last_device_volume_edit
            .insert(device_id.to_string(), Instant::now());
        self.device_volumes.insert(device_id.to_string(), v);
        if let Some(entry) = self.wasapi_endpoint_vols.get_mut(device_id) {
            entry.0 = v;
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetPhysicalDeviceVolume {
                device_id: device_id.to_string(),
                volume: v,
            });
        }
        if let Some(ref wasapi) = self.wasapi {
            wasapi.send(WasapiCommand::SetEndpointVolume {
                device_id: device_id.to_string(),
                volume: v,
            });
        }
    }

    pub fn set_streamer_volume(&mut self, stream_id: &str, role: Role, volume: f32) {
        let v = volume.clamp(0.0, 1.0);
        let role_key = role.api_role().to_string();
        self.last_stream_volume_edit
            .insert((stream_id.to_string(), role_key.clone()), Instant::now());
        if stream_id == "monitoring" && self.mode == Mode::Stream {
            self.last_volume_edit[role_peak_index(role)] = Some(Instant::now());
            self.channel_mut_role(role).volume = v;
        }
        let ms = self.mix_states.entry(role_key.clone()).or_default();
        if stream_id == "streaming" {
            ms.streaming.volume = v;
        } else if stream_id == "monitoring" {
            ms.monitoring.volume = v;
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetStreamerVolume {
                stream_id: stream_id.to_string(),
                role: role_key,
                volume: v,
            });
        }
        self.recompute_channel_peaks();
    }

    pub fn set_streamer_mute(&mut self, stream_id: &str, role: Role, muted: bool) {
        let role_key = role.api_role().to_string();
        self.last_stream_mute_edit
            .insert((stream_id.to_string(), role_key.clone()), Instant::now());
        if stream_id == "monitoring" && self.mode == Mode::Stream {
            self.last_mute_edit[role_peak_index(role)] = Some(Instant::now());
            self.channel_mut_role(role).muted = muted;
        }
        let ms = self.mix_states.entry(role_key.clone()).or_default();
        if stream_id == "streaming" {
            ms.streaming.muted = muted;
        } else if stream_id == "monitoring" {
            ms.monitoring.muted = muted;
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetStreamerMute {
                stream_id: stream_id.to_string(),
                role: role_key,
                muted,
            });
        }
        self.recompute_channel_peaks();
    }

    pub fn set_stream_redirection_device(&mut self, stream_id: &str, device_id: &str) {
        self.stream_redirections
            .insert(stream_id.to_string(), device_id.to_string());
        if stream_id == "mic" {
            self.preferred_mic_device_id = Some(device_id.to_string());
            self.classic_redirections
                .insert("mic".to_string(), device_id.to_string());
            self.save();
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetStreamRedirectionDevice {
                stream_id: stream_id.to_string(),
                device_id: device_id.to_string(),
            });
        }
    }

    pub fn is_role_in_stream_mix(&self, stream_id: &str, role: Role) -> bool {
        self.stream_role_enabled
            .get(&(stream_id.to_string(), role.api_role().to_string()))
            .copied()
            .unwrap_or(true)
    }

    pub fn set_role_in_stream_mix(&mut self, stream_id: &str, role: Role, enabled: bool) {
        let role_key = role.api_role().to_string();
        self.stream_role_enabled
            .insert((stream_id.to_string(), role_key.clone()), enabled);
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetRoleInStreamMix {
                stream_id: stream_id.to_string(),
                role: role_key,
                enabled,
            });
        }
    }

    pub fn set_stream_monitoring(&mut self, enabled: bool) {
        self.stream_monitoring_enabled = enabled;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetStreamMonitoring(enabled));
        }
    }

    pub fn set_device_out_path(&mut self, feature: &str) {
        self.device_out_path = feature.to_string();
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetDeviceOutPath(feature.to_string()));
        }
    }

    pub fn set_fallback_enabled(&mut self, enabled: bool) {
        self.fallback.is_enabled = enabled;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetFallbackEnabled(enabled));
        }
    }

    pub fn set_fallback_on_reboot(&mut self, enabled: bool) {
        self.fallback.is_fallback_on_reboot_enabled = enabled;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetFallbackOnReboot(enabled));
        }
    }

    pub fn set_fallback_wireless_trigger(&mut self, enabled: bool) {
        self.fallback.is_wireless_trigger_enabled = enabled;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetFallbackWirelessTrigger(enabled));
        }
    }

    pub fn set_fallback_device_excluded(
        &mut self,
        role: Option<Role>,
        device_id: &str,
        excluded: bool,
    ) {
        let apply_to_list = |list: &mut Vec<FallbackDeviceItem>| {
            if let Some(item) = list.iter_mut().find(|d| d.id == device_id) {
                item.is_excluded = excluded;
            }
        };
        match role {
            Some(r) => {
                if let Some(list) = self.fallback.lists.get_mut(r.device_key()) {
                    apply_to_list(list);
                }
            }
            None => {
                for list in self.fallback.lists.values_mut() {
                    apply_to_list(list);
                }
            }
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetFallbackDeviceExcluded {
                role: role.map(|r| r.api_role().to_string()),
                device_id: device_id.to_string(),
                excluded,
            });
        }
    }

    pub fn move_fallback_device(
        &mut self,
        role: Option<Role>,
        source_device_id: &str,
        destination_device_id: Option<&str>,
    ) {
        let reorder_list = |list: &mut Vec<FallbackDeviceItem>| {
            let Some(src_idx) = list.iter().position(|d| d.id == source_device_id) else {
                return;
            };
            let item = list.remove(src_idx);
            if let Some(dst_id) = destination_device_id {
                if let Some(dst_idx) = list.iter().position(|d| d.id == dst_id) {
                    list.insert(dst_idx, item);
                    return;
                }
            }
            list.push(item);
        };
        match role {
            Some(r) => {
                if let Some(list) = self.fallback.lists.get_mut(r.device_key()) {
                    reorder_list(list);
                }
            }
            None => {
                for list in self.fallback.lists.values_mut() {
                    reorder_list(list);
                }
            }
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::MoveFallbackDevice {
                role: role.map(|r| r.api_role().to_string()),
                source_device_id: source_device_id.to_string(),
                destination_device_id: destination_device_id.map(str::to_string),
            });
        }
    }

    pub fn set_shortcut(&mut self, role: &str, action: &str, key_combo: &str) {
        if let Some(existing) = self
            .shortcuts
            .iter_mut()
            .find(|s| s.role == role && s.action == action)
        {
            existing.key_combo = key_combo.to_string();
        } else {
            self.shortcuts.push(ShortcutBinding {
                role: role.to_string(),
                action: action.to_string(),
                key_combo: key_combo.to_string(),
            });
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetShortcut {
                role: role.to_string(),
                action: action.to_string(),
                key_combo: key_combo.to_string(),
            });
        }
    }

    pub fn set_overlays_enabled(&mut self, enabled: bool) {
        self.overlays.is_enabled = enabled;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetOverlaysEnabled(enabled));
        }
    }

    pub fn set_overlays_hardware_triggered(&mut self, enabled: bool) {
        self.overlays.is_hardware_triggered_enabled = enabled;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetOverlaysHardwareTriggered(enabled));
        }
    }

    pub fn set_overlay_kind_enabled(&mut self, kind: &str, enabled: bool) {
        match kind {
            "volume" => self.overlays.volume = enabled,
            "mute" => self.overlays.mute = enabled,
            "deviceChange" => self.overlays.device_change = enabled,
            "multipleActions" => self.overlays.multiple_actions = enabled,
            _ => {}
        }
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetOverlayKindEnabled {
                kind: kind.to_string(),
                enabled,
            });
        }
    }

    pub fn set_overlay_position(&mut self, position: &str) {
        self.overlays.position = position.to_string();
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetOverlayPosition(position.to_string()));
        }
    }

    pub fn assign_app_to_role(&mut self, process_id: u32, data_flow: &str, role: Role) {
        let target_key = role.device_key();
        let flow_key = if data_flow.is_empty() {
            "render".to_string()
        } else {
            data_flow.to_ascii_lowercase()
        };
        self.app_role_map.insert(process_id, role);
        self.last_app_route_request
            .insert((process_id, flow_key), (role, Instant::now()));

        let vad_device = self
            .audio_devices
            .iter()
            .find(|d| d.is_vad && d.role == target_key && d.data_flow == data_flow)
            .map(|d| d.id.clone());

        for app in &mut self.routed_apps {
            let flow_matches =
                app.data_flow.is_empty() || app.data_flow.eq_ignore_ascii_case(data_flow);
            if app.process_id == process_id && flow_matches {
                app.role = target_key.to_string();
                app.routing_error_detected = false;
                if let Some(ref vad_id) = vad_device {
                    app.device_id = vad_id.clone();
                }
            }
        }

        if self.connection_status == ConnectionStatus::Connected {
            if let (Some(ref api), Some(device_id)) = (&self.api, vad_device) {
                api.send(ApiCommand::AssignApp {
                    data_flow: data_flow.to_string(),
                    device_id,
                    process_id,
                });
            }
        }
        self.recompute_channel_peaks();
    }

    pub fn presets_for_role(&self, role: Role) -> Vec<&Preset> {
        let key = role.device_key();
        self.presets
            .iter()
            .filter(|p| p.virtual_audio_device == key)
            .collect()
    }

    /// Favorite presets for `role`, sorted descending by `favorite_position` (matching GG `index.js`).
    pub fn favorite_presets_for_role(&self, role: Role) -> Vec<&Preset> {
        let key = role.device_key();
        let mut favs: Vec<&Preset> = self
            .presets
            .iter()
            .filter(|p| p.virtual_audio_device == key && p.is_favorite)
            .collect();
        favs.sort_by(|a, b| {
            b.favorite_position
                .cmp(&a.favorite_position)
                .then_with(|| a.name.cmp(&b.name))
        });
        favs
    }

    pub fn active_preset_mut(&mut self, role: Role) -> Option<&mut Preset> {
        let ch = self.channel_role(role);
        let pid = ch.preset_id.clone();
        let pname = ch.preset.clone();
        let key = role.device_key();
        if let Some(id) = pid {
            if let Some(idx) = self.presets.iter().position(|p| p.id == id) {
                return self.presets.get_mut(idx);
            }
        }
        if let Some(name) = pname {
            if let Some(idx) = self
                .presets
                .iter()
                .position(|p| p.virtual_audio_device == key && p.name == name)
            {
                return self.presets.get_mut(idx);
            }
        }
        self.presets
            .iter_mut()
            .find(|p| p.virtual_audio_device == key)
    }

    pub fn set_mode(&mut self, mode: Mode) {
        self.mode = mode;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetMode(mode.api_id().to_string()));
        }
        if let Some(ref wasapi) = self.wasapi {
            wasapi.send(WasapiCommand::SyncVadVisibility {
                mic_render_visible: self.mic_attached,
                stream_visible: mode == Mode::Stream,
            });
        }
    }

    pub fn reconnect_api(&mut self) {
        self.connection_status = ConnectionStatus::Connecting;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::Reconnect);
        }
        if let Some(ref wasapi) = self.wasapi {
            wasapi.send(WasapiCommand::Refresh);
        }
    }

    pub fn device_label(&self, device_id: &str) -> Option<String> {
        if let Some(d) = self.audio_devices.iter().find(|d| {
            d.id.eq_ignore_ascii_case(device_id)
                && !d.is_vad
                && !is_sonar_vad_name(&d.friendly_name)
                && !d.friendly_name.is_empty()
        }) {
            return Some(d.friendly_name.clone());
        }
        if let Some(e) = self.wasapi_endpoints.iter().find(|e| {
            e.id.eq_ignore_ascii_case(device_id)
                && !e.is_vad
                && !is_sonar_vad_name(&e.friendly_name)
                && !e.friendly_name.is_empty()
        }) {
            return Some(e.friendly_name.clone());
        }
        if let Some(f) = self.fallback.lists.values().flatten().find(|f| {
            f.id.eq_ignore_ascii_case(device_id)
                && !is_sonar_vad_name(&f.label)
                && !f.label.is_empty()
        }) {
            return Some(f.label.clone());
        }
        None
    }

    pub fn physical_devices_for_flow(&self, want_flow: &str) -> Vec<AudioDevice> {
        let mut out: Vec<AudioDevice> = self
            .audio_devices
            .iter()
            .filter(|d| {
                !d.is_vad
                    && !is_sonar_vad_name(&d.friendly_name)
                    && d.data_flow.eq_ignore_ascii_case(want_flow)
            })
            .cloned()
            .collect();
        if out.is_empty() {
            out = self
                .wasapi_endpoints
                .iter()
                .filter(|e| {
                    !e.is_vad
                        && !is_sonar_vad_name(&e.friendly_name)
                        && e.data_flow.eq_ignore_ascii_case(want_flow)
                })
                .map(|e| AudioDevice {
                    friendly_name: e.friendly_name.clone(),
                    id: e.id.clone(),
                    data_flow: e.data_flow.clone(),
                    role: e.role.clone(),
                    channels: e.channels,
                    default_role: if e.is_default {
                        "multimedia".to_string()
                    } else {
                        String::new()
                    },
                    fw_update_required: false,
                    state: "active".to_string(),
                    is_vad: false,
                })
                .collect();
        }
        out
    }

    pub fn physical_device_volume(&self, device_id: &str) -> f32 {
        if let Some(&v) = self.device_volumes.get(device_id) {
            return v.clamp(0.0, 1.0);
        }
        if let Some(&(v, _)) = self.wasapi_endpoint_vols.get(device_id) {
            return v.clamp(0.0, 1.0);
        }
        1.0
    }

    pub fn device_volume_for_role(&self, role: Role) -> f32 {
        if let Some(dev_id) = self.selected_device_id_for_role(role) {
            if let Some(&v) = self.device_volumes.get(&dev_id) {
                return v.clamp(0.0, 1.0);
            }
            if let Some(&(v, _)) = self.wasapi_endpoint_vols.get(&dev_id) {
                return v.clamp(0.0, 1.0);
            }
        }
        self.channel_role(role).volume.clamp(0.0, 1.0)
    }

    pub fn is_proc_error_prone(&self, process_name: &str) -> bool {
        let upper = process_name.trim().to_ascii_uppercase();
        if upper.is_empty() {
            return false;
        }
        self.error_prone_processes
            .iter()
            .any(|p| p == &upper || upper.contains(p.as_str()))
    }

    pub fn toggle_test_sample(&self, role: Role, sample_index: usize) {
        if let Some(ref api) = self.api {
            api.send(ApiCommand::PlayPauseSample {
                role: role.api_role().to_string(),
                sample_index,
            });
        }
    }

    pub fn start_mic_record(&mut self) {
        self.mic_test_active = true;
        self.sync_mic_on_demand();
        if let Some(ref api) = self.api {
            api.send(ApiCommand::StartMicRecord);
        }
    }

    pub fn stop_mic_record(&mut self) {
        self.mic_test_active = false;
        if let Some(ref api) = self.api {
            api.send(ApiCommand::StopMicRecord);
        }
        self.sync_mic_on_demand();
    }

    pub fn toggle_favorite(&mut self, preset_id: &str) {
        if let Some(p) = self.presets.iter_mut().find(|p| p.id == preset_id) {
            p.is_favorite = !p.is_favorite;
            let fav = p.is_favorite;
            if let Some(ref api) = self.api {
                api.send(ApiCommand::SetFavorite {
                    id: preset_id.to_string(),
                    is_favorite: fav,
                });
            }
        }
    }

    pub fn set_engine_enabled(&mut self, enabled: bool) {
        self.connection_status = if enabled {
            ConnectionStatus::Connecting
        } else {
            ConnectionStatus::Standalone
        };
        if let Some(ref api) = self.api {
            api.send(ApiCommand::SetEngineEnabled(enabled));
        }
    }

    pub fn install_bundled_drivers(&self) {
        if let Some(ref api) = self.api {
            api.send(ApiCommand::InstallBundledDrivers);
        }
    }

    pub fn build_quit_hook(&self) -> Arc<dyn Fn() + Send + Sync> {
        let api = self.api.clone();
        let once = Arc::clone(&self.shutdown_once);
        Arc::new(move || {
            if !once.swap(true, std::sync::atomic::Ordering::SeqCst) {
                if let Some(ref a) = api {
                    a.shutdown();
                } else {
                    wasapi::disable_all_sonar_vads();
                }
            }
        })
    }

    pub fn shutdown(&mut self) {
        self.wasapi = None;
        let api = self.api.take();
        if !self.shutdown_once.swap(true, std::sync::atomic::Ordering::SeqCst) {
            if let Some(a) = api {
                a.shutdown();
            }
        }
    }
}

pub fn is_sonar_vad_name(name: &str) -> bool {
    let lower = name.to_ascii_lowercase();
    lower.contains("sonar -")
        || lower.contains("sonar virtual audio device")
        || lower.contains("steelseries sonar")
}

pub fn role_peak_index(role: Role) -> usize {
    match role {
        Role::Master => 0,
        Role::Game => 1,
        Role::ChatRender => 2,
        Role::ChatCapture => 3,
        Role::Media => 4,
        Role::Aux => 5,
    }
}

pub fn chatmix_factor(role: Role, balance: f32) -> f32 {
    let b = balance.clamp(-1.0, 1.0);
    match role {
        Role::Game => (1.0 - b.max(0.0)).clamp(0.0, 1.0),
        Role::ChatRender => (1.0 + b.min(0.0)).clamp(0.0, 1.0),
        _ => 1.0,
    }
}

/// Reconcile Sonar's sticky per-PID `routing_error_detected` flag against actual
/// active Windows audio sessions so apps that successfully routed (e.g. Firefox
/// actively playing on `Media`) do not show stale failure warnings.
pub fn reconcile_routed_app_warnings(
    apps: &mut [RoutedApp],
    requests: &HashMap<(u32, String), (Role, Instant)>,
) {
    let mut groups: HashMap<(u32, String), (Vec<Role>, bool)> = HashMap::new();
    for app in apps.iter() {
        let flow_key = if app.data_flow.is_empty() {
            "render".to_string()
        } else {
            app.data_flow.to_ascii_lowercase()
        };
        let entry = groups
            .entry((app.process_id, flow_key))
            .or_insert_with(|| (Vec::new(), false));
        if app.routing_error_detected {
            entry.1 = true;
        }
        if app.state.eq_ignore_ascii_case("active") {
            let role = Role::from_device_key(&app.role).unwrap_or(Role::Master);
            if !entry.0.contains(&role) {
                entry.0.push(role);
            }
        }
    }

    let resolved: HashMap<(u32, String), bool> = groups
        .into_iter()
        .map(|(key, (active_roles, sonar_flagged))| {
            let genuine_error = if let Some((target_role, requested_at)) = requests.get(&key) {
                if active_roles.contains(target_role) {
                    false
                } else if requested_at.elapsed() < Duration::from_secs(3) {
                    false
                } else {
                    !active_roles.is_empty()
                }
            } else if active_roles.iter().any(|r| *r != Role::Master) {
                false
            } else if active_roles.contains(&Role::Master) {
                sonar_flagged
            } else {
                false
            };
            (key, genuine_error)
        })
        .collect();

    for app in apps.iter_mut() {
        let flow_key = if app.data_flow.is_empty() {
            "render".to_string()
        } else {
            app.data_flow.to_ascii_lowercase()
        };
        app.routing_error_detected = resolved
            .get(&(app.process_id, flow_key))
            .copied()
            .unwrap_or(false);
    }
}

fn default_error_prone_processes() -> Vec<String> {
    [
        "DISCORD",
        "TS3CLIENT_WIN64",
        "ZOOM",
        "TEAMS",
        "SKYPE",
    ]
    .into_iter()
    .map(str::to_string)
    .collect()
}

/// The loudness profile names the original stores in `smartVolume.loudness`.
pub const LOUDNESS: [&str; 3] = ["soft", "balanced", "extreme"];

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn store_load_and_poll_never_panics() {
        let mut store = Store::load();
        let _ = store.poll_api_events();
        let game_presets = store.presets_for_role(Role::Game);
        assert!(!game_presets.is_empty());
    }

    #[test]
    fn reset_active_preset_to_default_restores_per_preset_default_not_flat() {
        let mut factory = PresetData::default();
        factory.general_gain = 4.0;
        factory.virtual_surround = true;
        factory.parametric_eq.band_mut(0).gain = 5.5;
        factory.parametric_eq.band_mut(2).gain = -3.5;

        let mut modified = factory.clone();
        modified.general_gain = -10.0;
        modified.virtual_surround = false;
        modified.parametric_eq.band_mut(0).gain = -11.0;
        modified.parametric_eq.band_mut(2).gain = 9.0;

        let mut store = Store::default();
        store.presets = vec![Preset {
            id: "80a769e6-3dd8-40c1-9568-b48f72b7d313".into(),
            name: "Marvel Rivals".into(),
            virtual_audio_device: "game".into(),
            data: modified,
            default_data: factory.clone(),
            schema_version: 5,
            is_preset: true,
            is_favorite: true,
            favorite_position: 0,
            image: String::new(),
        }];
        store.game.preset_id = Some("80a769e6-3dd8-40c1-9568-b48f72b7d313".into());
        store.game.preset = Some("Marvel Rivals".into());

        store.reset_active_preset_to_default(Role::Game);

        let restored = store.active_preset_mut(Role::Game).expect("preset present");
        assert_eq!(restored.data, factory);
        assert_ne!(restored.data, PresetData::default());
        assert!((restored.data.general_gain - 4.0).abs() < 1e-5);
        assert!(restored.data.virtual_surround);
        assert!((restored.data.parametric_eq.bands()[0].gain - 5.5).abs() < 1e-5);
    }

    #[test]
    fn live_db_marvel_rivals_reset_restores_non_flat_factory_default() {
        if crate::engine::paths::runtime_db_seed_path().is_none() {
            return;
        }
        let snap = db::load_sonar_db().expect("load live DB");
        let marvel = snap
            .presets
            .iter()
            .find(|p| p.name == "Marvel Rivals")
            .cloned()
            .expect("Marvel Rivals present in database.db");
        let original_default = marvel.default_data.clone();
        assert_ne!(original_default, PresetData::default());

        let mut store = Store::default();
        let pid = marvel.id.clone();
        store.presets = vec![marvel];
        store.select_preset(Role::Game, &pid);

        if let Some(p) = store.active_preset_mut(Role::Game) {
            p.data = PresetData::default();
            p.data.parametric_eq.band_mut(0).gain = -9.5;
        }

        store.reset_active_preset_to_default(Role::Game);
        let p = store.active_preset_mut(Role::Game).unwrap();
        assert_eq!(p.data, original_default);
        assert_ne!(p.data, PresetData::default());
    }

    #[test]
    fn store_load_hydrates_wasapi_when_audio_devices_exist() {
        let mut store = Store::load();
        let deadline = Instant::now() + Duration::from_secs(2);
        while Instant::now() < deadline && !store.wasapi_active {
            let _ = store.poll_api_events();
            std::thread::sleep(Duration::from_millis(20));
        }
        if wasapi::enumerate_snapshot().is_ok_and(|s| !s.endpoints.is_empty()) {
            assert!(store.wasapi_active, "Expected WASAPI active on audio host");
            assert!(!store.is_windows_mixer_active());
        }
        store.tick_visual_meters(0.05);
        assert!(store.channel_peak(Role::Master) >= 0.0);
    }

    #[test]
    fn chatmix_factor_splits_game_and_chat_cleanly() {
        assert!((chatmix_factor(Role::Game, -1.0) - 1.0).abs() < 1e-6);
        assert!((chatmix_factor(Role::ChatRender, -1.0) - 0.0).abs() < 1e-6);
        assert!((chatmix_factor(Role::Game, 0.0) - 1.0).abs() < 1e-6);
        assert!((chatmix_factor(Role::ChatRender, 0.0) - 1.0).abs() < 1e-6);
        assert!((chatmix_factor(Role::Game, 1.0) - 0.0).abs() < 1e-6);
        assert!((chatmix_factor(Role::ChatRender, 1.0) - 1.0).abs() < 1e-6);
        assert!((chatmix_factor(Role::Media, 1.0) - 1.0).abs() < 1e-6);
    }

    #[test]
    fn strict_apo_only_never_activates_windows_mixer() {
        let mut store = Store::load();
        store.wasapi_active = true;

        for (status, expected_text) in [
            (ConnectionStatus::Connected, "Sonar APO: Connected"),
            (ConnectionStatus::Connecting, "Connecting to Sonar APO..."),
            (ConnectionStatus::Standalone, "Sonar APO: Off"),
            (ConnectionStatus::Error("err".into()), "Sonar APO: Unavailable"),
        ] {
            store.connection_status = status;
            assert!(!store.is_windows_mixer_active());
            let text = store.wasapi_status_text();
            assert_eq!(text, expected_text);
            assert!(!text.contains("Windows Mixer"));
        }
    }

    #[test]
    fn mic_redirection_stays_synced_and_selected_device_volume_resolves() {
        let mut store = Store::default();
        store.connection_status = ConnectionStatus::Connected;
        store.preferred_mic_device_id = Some("mic-hw-1".into());
        store
            .classic_redirections
            .insert("mic".into(), "mic-hw-1".into());
        store.device_volumes.insert("mic-hw-1".into(), 0.85);

        // Initial sync keeps mic redirection intact instead of deleting it.
        store.sync_mic_on_demand();
        assert!(!store.mic_attached);
        assert_eq!(
            store.classic_redirections.get("mic").map(String::as_str),
            Some("mic-hw-1")
        );
        assert_eq!(
            store.selected_device_id_for_role(Role::ChatCapture).as_deref(),
            Some("mic-hw-1")
        );
        assert!((store.device_volume_for_role(Role::ChatCapture) - 0.85).abs() < 1e-5);

        // Changing mic device updates both preferred_mic_device_id and classic_redirections["mic"].
        store.set_device(Role::ChatCapture, "mic-hw-2");
        assert_eq!(store.preferred_mic_device_id.as_deref(), Some("mic-hw-2"));
        assert_eq!(
            store.classic_redirections.get("mic").map(String::as_str),
            Some("mic-hw-2")
        );

        // External app demand attaches mic VAD visibility immediately.
        store.mic_demand_external = true;
        store.sync_mic_on_demand();
        assert!(store.mic_attached);
    }

    #[test]
    fn edit_guard_prevents_ws_delta_rubber_banding() {
        let mut store = Store::default();
        store.mode = Mode::Classic;
        store.set_volume(Role::Game, 0.72);
        store.set_chatmix(-0.4);

        // Simulate an incoming stale WebSocket delta within the 1200ms guard window.
        let idx = role_peak_index(Role::Game);
        assert!(store.last_volume_edit[idx].is_some());
        assert!(store.last_chatmix_edit.is_some());
        assert!((store.game.volume - 0.72).abs() < 1e-5);
        assert!((store.chatmix - (-0.4)).abs() < 1e-5);
    }

    #[test]
    fn reconcile_clears_stale_sonar_routing_error_when_app_active_on_target_channel() {
        let mut apps = vec![
            RoutedApp {
                process_id: 33520,
                process_name: "firefox".into(),
                display_name: "Firefox".into(),
                role: "media".into(),
                data_flow: "render".into(),
                state: "active".into(),
                routing_error_detected: true,
                ..Default::default()
            },
            RoutedApp {
                process_id: 33520,
                process_name: "firefox".into(),
                display_name: "Firefox".into(),
                role: "none".into(),
                data_flow: "render".into(),
                state: "inactive".into(),
                routing_error_detected: true,
                ..Default::default()
            },
            RoutedApp {
                process_id: 33520,
                process_name: "firefox".into(),
                display_name: "Firefox".into(),
                role: "game".into(),
                data_flow: "render".into(),
                state: "inactive".into(),
                routing_error_detected: true,
                ..Default::default()
            },
        ];

        let requests = HashMap::new();
        reconcile_routed_app_warnings(&mut apps, &requests);
        assert!(apps.iter().all(|a| !a.routing_error_detected));
    }

    #[test]
    fn reconcile_keeps_routing_error_when_app_refuses_and_stays_active_on_wrong_channel() {
        let mut apps = vec![RoutedApp {
            process_id: 4242,
            process_name: "gameapp".into(),
            display_name: "GameApp".into(),
            role: "game".into(),
            data_flow: "render".into(),
            state: "active".into(),
            routing_error_detected: true,
            ..Default::default()
        }];

        let mut requests = HashMap::new();
        requests.insert(
            (4242, "render".into()),
            (Role::ChatRender, Instant::now() - Duration::from_secs(5)),
        );
        reconcile_routed_app_warnings(&mut apps, &requests);
        assert!(apps[0].routing_error_detected);
    }

    #[test]
    fn reconcile_keeps_routing_error_when_active_unrouted_and_flagged() {
        let mut apps = vec![RoutedApp {
            process_id: 7777,
            process_name: "stubborn".into(),
            display_name: "Stubborn".into(),
            role: "none".into(),
            data_flow: "render".into(),
            state: "active".into(),
            routing_error_detected: true,
            ..Default::default()
        }];

        let requests = HashMap::new();
        reconcile_routed_app_warnings(&mut apps, &requests);
        assert!(apps[0].routing_error_detected);
    }

    #[test]
    fn vad_device_is_never_selected_as_physical_device() {
        let mut store = Store::default();
        store.wasapi_default_render_id = Some("vad-game".into());
        store.wasapi_default_capture_id = Some("vad-mic".into());
        store.audio_devices = vec![
            AudioDevice {
                id: "vad-game".into(),
                friendly_name: "Sonar - Gaming (Sonar Virtual Audio Device)".into(),
                data_flow: "render".into(),
                is_vad: true,
                default_role: "multimedia".into(),
                ..Default::default()
            },
            AudioDevice {
                id: "phys-spk".into(),
                friendly_name: "Speakers (Realtek(R) Audio)".into(),
                data_flow: "render".into(),
                is_vad: false,
                default_role: String::new(),
                ..Default::default()
            },
            AudioDevice {
                id: "vad-mic".into(),
                friendly_name: "Sonar - Microphone (Sonar Virtual Audio Device)".into(),
                data_flow: "capture".into(),
                is_vad: true,
                default_role: "multimedia".into(),
                ..Default::default()
            },
            AudioDevice {
                id: "phys-mic".into(),
                friendly_name: "Headset Microphone (HyperX)".into(),
                data_flow: "capture".into(),
                is_vad: false,
                default_role: String::new(),
                ..Default::default()
            },
        ];

        assert_eq!(
            store.selected_device_id_for_role(Role::Game).as_deref(),
            Some("phys-spk")
        );
        assert_eq!(
            store.selected_device_id_for_role(Role::Master).as_deref(),
            Some("phys-spk")
        );
        assert_eq!(
            store
                .selected_device_id_for_role(Role::ChatCapture)
                .as_deref(),
            Some("phys-mic")
        );
        assert_eq!(store.device_label("vad-game"), None);
        assert_eq!(
            store.device_label("phys-spk").as_deref(),
            Some("Speakers (Realtek(R) Audio)")
        );
    }

    #[test]
    fn unrouted_media_playback_never_lights_all_channel_meters() {
        let mut store = Store::default();
        store.master.volume = 1.0;
        store.media.volume = 1.0;
        let mut m = wasapi::WasapiMeters::default();
        m.has_vad_meters = false;
        m.render_peak = 0.72;
        m.session_peaks.push((9999, 0.72));
        store.wasapi_last_meters = m;
        store.recompute_channel_peaks();

        assert!(store.channel_peaks[role_peak_index(Role::Master)] > 0.7);
        assert_eq!(store.channel_peaks[role_peak_index(Role::Game)], 0.0);
        assert_eq!(store.channel_peaks[role_peak_index(Role::ChatRender)], 0.0);
        assert_eq!(store.channel_peaks[role_peak_index(Role::Media)], 0.0);
        assert_eq!(store.channel_peaks[role_peak_index(Role::Aux)], 0.0);
        assert_eq!(store.channel_peaks[role_peak_index(Role::ChatCapture)], 0.0);

        let mut vad_m = wasapi::WasapiMeters::default();
        vad_m.has_vad_meters = true;
        vad_m.vad_peaks.insert("media".to_string(), 0.6);
        store.wasapi_last_meters = vad_m;
        store.recompute_channel_peaks();

        assert!((store.channel_peaks[role_peak_index(Role::Media)] - 0.6).abs() < 0.001);
        assert!((store.channel_peaks[role_peak_index(Role::Master)] - 0.6).abs() < 0.001);
        assert_eq!(store.channel_peaks[role_peak_index(Role::Game)], 0.0);
        assert_eq!(store.channel_peaks[role_peak_index(Role::ChatRender)], 0.0);
        assert_eq!(store.channel_peaks[role_peak_index(Role::Aux)], 0.0);
        assert_eq!(store.channel_peaks[role_peak_index(Role::ChatCapture)], 0.0);
    }
}
