//! Native in-process Sonar API client & snapshot/delta event bridge.
//!
//! Replaces legacy HTTP/WebSocket daemon IPC with a direct thread channel to `NativeSonarHandle`.

use std::collections::HashMap;
use std::sync::mpsc::{self, Receiver, Sender};
use std::sync::{Arc, Mutex};

use egui::Context;

use crate::engine::NativeSonarHandle;
use crate::model::{
    AudioDevice, AudioSample, ChannelMixState, ConnectionStatus, FallbackDeviceItem,
    FallbackSettingsState, MixEndpoint, OverlaysState, Preset, RoutedApp, ShortcutBinding,
};

/// Commands sent asynchronously from UI/Store to the native Sonar engine thread.
#[derive(Debug, Clone)]
#[allow(dead_code)]
pub enum ApiCommand {
    RefreshAll,
    Reconnect,
    InstallBundledDrivers,
    SetMode(String),
    SetClassicVolume {
        role: String,
        volume: f32,
    },
    SetClassicMute {
        role: String,
        muted: bool,
    },
    SetStreamerVolume {
        stream_id: String,
        role: String,
        volume: f32,
    },
    SetStreamerMute {
        stream_id: String,
        role: String,
        muted: bool,
    },
    SetPhysicalDeviceVolume {
        device_id: String,
        volume: f32,
    },
    SetChatMix(f32),
    SetChannelEnabled {
        role: String,
        enabled: bool,
    },
    SetLinkAll {
        enabled: bool,
        source_role: String,
    },
    SelectPreset(String),
    SetFavorite {
        id: String,
        is_favorite: bool,
    },
    SetFavoritePosition {
        id: String,
        position: i32,
    },
    CreateConfig {
        temp_id: String,
        preset: Preset,
    },
    UpdateConfig(Preset),
    DeleteConfig(String),
    SetClassicRedirection {
        redirection_id: String,
        device_id: String,
    },
    SetStreamRedirectionDevice {
        stream_id: String,
        device_id: String,
    },
    SetRoleInStreamMix {
        stream_id: String,
        role: String,
        enabled: bool,
    },
    SetStreamMonitoring(bool),
    SetDeviceOutPath(String),
    AttachMicRedirection {
        device_id: String,
        stream_mode: bool,
    },
    DetachMicRedirection,
    AssignApp {
        data_flow: String,
        device_id: String,
        process_id: u32,
    },
    PlayPauseSample {
        role: String,
        sample_index: usize,
    },
    StopSamples {
        role: Option<String>,
    },
    StartMicRecord,
    StopMicRecord,
    SetFallbackEnabled(bool),
    SetFallbackOnReboot(bool),
    SetFallbackWirelessTrigger(bool),
    SetFallbackDeviceExcluded {
        role: Option<String>,
        device_id: String,
        excluded: bool,
    },
    MoveFallbackDevice {
        role: Option<String>,
        source_device_id: String,
        destination_device_id: Option<String>,
    },
    SetShortcut {
        role: String,
        action: String,
        key_combo: String,
    },
    SetOverlaysEnabled(bool),
    SetOverlaysHardwareTriggered(bool),
    SetOverlayKindEnabled {
        kind: String,
        enabled: bool,
    },
    SetOverlayPosition(String),
    SetEngineEnabled(bool),
    Shutdown,
}

#[derive(Debug, Clone)]
#[allow(dead_code)]
pub struct ApiSnapshot {
    pub connection: ConnectionStatus,
    pub engine_enabled: bool,
    pub mode: String,
    pub configs: Option<Vec<Preset>>,
    pub selected_configs: HashMap<String, String>,
    pub audio_devices: Vec<AudioDevice>,
    pub classic_redirections: HashMap<String, String>,
    pub stream_redirections: HashMap<String, String>,
    pub mix_states: HashMap<String, ChannelMixState>,
    pub stream_role_enabled: HashMap<(String, String), bool>,
    pub stream_monitoring_enabled: bool,
    pub stream_monitoring_locked: bool,
    pub chatmix: f32,
    pub chatmix_state: String,
    pub routed_apps: Vec<RoutedApp>,
    pub channel_enabled: [bool; 5],
    pub link_all_enabled: bool,
    pub device_out_path: String,
    pub device_volumes: HashMap<String, f32>,
    pub fallback: FallbackSettingsState,
    pub shortcuts: Vec<ShortcutBinding>,
    pub overlays: OverlaysState,
    pub audio_samples: Vec<AudioSample>,
}

#[derive(Debug, Clone, Default)]
#[allow(dead_code)]
pub struct WsDelta {
    pub mode: Option<String>,
    pub selected_configs: Vec<(String, String)>,
    pub classic_redirections: Vec<(String, String)>,
    pub stream_redirections: Vec<(String, String)>,
    pub classic_volumes: Vec<(String, MixEndpoint)>,
    pub streamer_volumes: Vec<(String, String, MixEndpoint)>,
    pub chatmix: Option<(f32, Option<String>)>,
    pub routed_apps: Option<Vec<RoutedApp>>,
    pub audio_devices: Option<Vec<AudioDevice>>,
    pub channel_enabled: Option<[bool; 5]>,
    pub stream_role_enabled: Option<HashMap<(String, String), bool>>,
    pub stream_monitoring_enabled: Option<bool>,
    pub link_all_enabled: Option<bool>,
    pub device_out_path: Option<String>,
    pub device_volumes: Vec<(String, f32)>,
    pub fallback: Option<FallbackSettingsState>,
    pub shortcuts: Option<Vec<ShortcutBinding>>,
    pub overlays: Option<OverlaysState>,
    pub audio_samples: Option<Vec<AudioSample>>,
    pub request_refresh: bool,
}

#[derive(Debug, Clone)]
pub enum ApiEvent {
    StatusChanged(ConnectionStatus, Option<String>),
    Snapshot(Box<ApiSnapshot>),
    MutationError(String),
    ConfigCreated {
        temp_id: String,
        preset: Box<Preset>,
    },
    ConfigsUpdated(Vec<Preset>),
    FallbackListsUpdated(HashMap<String, Vec<FallbackDeviceItem>>),
    WebSocketDelta(WsDelta),
}

pub struct SonarApiClient {
    cmd_tx: Sender<ApiCommand>,
    ev_rx: Mutex<Receiver<ApiEvent>>,
    repaint_ctx: Arc<Mutex<Option<Context>>>,
    worker: Mutex<Option<NativeSonarHandle>>,
}

impl SonarApiClient {
    /// Start the Sonar engine client.
    /// When `allow_live_engine` is `false` (unit tests and `--screenshot`),
    /// no live COM/APO/VAD mutations are started.
    pub fn start(allow_live_engine: bool) -> Self {
        let (cmd_tx, cmd_rx) = mpsc::channel::<ApiCommand>();
        let (ev_tx, ev_rx) = mpsc::channel::<ApiEvent>();
        let repaint_ctx = Arc::new(Mutex::new(None));

        let worker = if allow_live_engine {
            Some(NativeSonarHandle::spawn(
                cmd_rx,
                ev_tx,
                Arc::clone(&repaint_ctx),
            ))
        } else {
            drop(cmd_rx);
            drop(ev_tx);
            None
        };

        Self {
            cmd_tx,
            ev_rx: Mutex::new(ev_rx),
            repaint_ctx,
            worker: Mutex::new(worker),
        }
    }

    pub fn set_repaint_ctx(&self, ctx: Context) {
        if let Ok(mut guard) = self.repaint_ctx.lock() {
            *guard = Some(ctx);
        }
    }

    pub fn send(&self, cmd: ApiCommand) {
        let _ = self.cmd_tx.send(cmd);
    }

    pub fn try_recv(&self) -> Option<ApiEvent> {
        self.ev_rx.lock().ok()?.try_recv().ok()
    }

    pub fn shutdown(&self) {
        let _ = self.cmd_tx.send(ApiCommand::Shutdown);
        if let Ok(mut guard) = self.worker.lock() {
            if let Some(mut handle) = guard.take() {
                handle.join();
            }
        }
    }
}

impl Drop for SonarApiClient {
    fn drop(&mut self) {
        self.shutdown();
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn disabled_client_does_not_spawn_live_engine() {
        let client = SonarApiClient::start(false);
        assert!(client.worker.lock().unwrap().is_none());
        client.send(ApiCommand::RefreshAll);
        assert!(client.try_recv().is_none());
        client.shutdown();
    }

    #[test]
    fn ws_delta_defaults_and_commands_construct() {
        let mut d = WsDelta::default();
        d.classic_volumes.push((
            "game".into(),
            MixEndpoint {
                volume: 0.75,
                muted: false,
            },
        ));
        assert_eq!(d.classic_volumes.len(), 1);
        let cmd = ApiCommand::InstallBundledDrivers;
        assert!(matches!(cmd, ApiCommand::InstallBundledDrivers));
    }
}
