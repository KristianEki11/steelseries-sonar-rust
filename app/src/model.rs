//! The Sonar audio configuration model.
//!
//! Mirrors the schema stored per preset in `database.db` (`configs.data`,
//! `schemaVersion` 5 for Render/ChatRender and `schemaVersion` 6 for ChatCapture)
//! and returned by the SteelSeries Sonar REST API.

use serde::{Deserialize, Deserializer, Serialize};
use std::f64::consts::PI;

pub const SAMPLE_RATE_HZ: f64 = 48000.0;

fn default_reverb_f32() -> f32 {
    -6.0
}

fn default_form_factor() -> String {
    "headphones".to_string()
}

fn default_loudness() -> String {
    "balanced".to_string()
}

fn de_loudness<'de, D: Deserializer<'de>>(deserializer: D) -> Result<String, D::Error> {
    let raw = String::deserialize(deserializer).unwrap_or_else(|_| default_loudness());
    Ok(normalize_loudness_str(&raw).to_string())
}

pub fn normalize_loudness_str(raw: &str) -> &'static str {
    match raw.trim().to_ascii_lowercase().as_str() {
        "soft" | "quiet" => "soft",
        "extreme" | "loud" => "extreme",
        _ => "balanced",
    }
}

fn de_f32<'de, D: Deserializer<'de>>(deserializer: D) -> Result<f32, D::Error> {
    f64::deserialize(deserializer).map(|v| v as f32)
}

fn default_true() -> bool {
    true
}

fn default_fav_pos() -> i32 {
    -1
}

/// The virtual audio channels in Sonar.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub enum Role {
    Master,
    Game,
    ChatRender,
    ChatCapture,
    Media,
    Aux,
}

pub type ChannelRole = Role;

impl Role {
    pub const COLUMNS: [Role; 6] = [
        Role::Master,
        Role::Game,
        Role::ChatRender,
        Role::ChatCapture,
        Role::Media,
        Role::Aux,
    ];

    pub const CHANNELS: [Role; 5] = [
        Role::Game,
        Role::ChatRender,
        Role::ChatCapture,
        Role::Media,
        Role::Aux,
    ];

    pub fn title(self) -> &'static str {
        match self {
            Role::Master => "Master",
            Role::Game => "Game",
            Role::ChatRender => "Chat",
            Role::ChatCapture => "Mic",
            Role::Media => "Media",
            Role::Aux => "Aux",
        }
    }

    pub fn subtitle(self) -> &'static str {
        match self {
            Role::Master => "Master",
            Role::Game => "Gaming",
            Role::ChatRender => "Chat",
            Role::ChatCapture => "Microphone",
            Role::Media => "Media",
            Role::Aux => "Aux",
        }
    }

    /// Key used in `virtualAudioDevice` and `selected_configs`.
    pub fn device_key(self) -> &'static str {
        match self {
            Role::Master => "Master",
            Role::Game => "game",
            Role::ChatRender => "chatRender",
            Role::ChatCapture => "chatCapture",
            Role::Media => "media",
            Role::Aux => "aux",
        }
    }

    /// Role name used in `/volumeSettings/.../{role}/...` endpoints.
    pub fn api_role(self) -> &'static str {
        match self {
            Role::Master => "Master",
            Role::Game => "game",
            Role::ChatRender => "chatRender",
            Role::ChatCapture => "chatCapture",
            Role::Media => "media",
            Role::Aux => "aux",
        }
    }

    /// Redirection ID used in `/classicRedirections/{id}/...`.
    pub fn redirection_id(self) -> &'static str {
        match self {
            Role::Master => "",
            Role::Game => "game",
            Role::ChatRender => "chat",
            Role::ChatCapture => "mic",
            Role::Media => "media",
            Role::Aux => "aux",
        }
    }

    pub fn from_device_key(key: &str) -> Option<Role> {
        match key {
            "Master" | "master" => Some(Role::Master),
            "game" | "Game" => Some(Role::Game),
            "chatRender" | "chat" | "ChatRender" => Some(Role::ChatRender),
            "chatCapture" | "mic" | "ChatCapture" => Some(Role::ChatCapture),
            "media" | "Media" => Some(Role::Media),
            "aux" | "Aux" => Some(Role::Aux),
            _ => None,
        }
    }

    pub fn from_vad_int(vad: i32) -> Option<Role> {
        match vad {
            1 => Some(Role::Game),
            2 => Some(Role::ChatRender),
            3 => Some(Role::ChatCapture),
            4 => Some(Role::Media),
            5 => Some(Role::Aux),
            _ => None,
        }
    }
}

/// A 10-band parametric EQ filter.
#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct Filter {
    pub enabled: bool,
    #[serde(rename = "qFactor")]
    pub q_factor: f32,
    pub frequency: f32,
    pub gain: f32,
    #[serde(rename = "type")]
    pub kind: FilterType,
}

impl Default for Filter {
    fn default() -> Self {
        Self::new(1000.0, false)
    }
}

impl Filter {
    pub fn new(frequency: f32, enabled: bool) -> Self {
        Filter {
            enabled,
            q_factor: 0.7071,
            frequency,
            gain: 0.0,
            kind: FilterType::PeakingEq,
        }
    }

    /// RBJ Audio EQ Cookbook direct-form biquad magnitude response in dB at `Fs = 48000 Hz`.
    pub fn response_db(&self, freq_hz: f32) -> f32 {
        if !self.enabled {
            return 0.0;
        }
        let fc = self.frequency as f64;
        let q = self.q_factor as f64;
        let f = freq_hz as f64;
        if fc <= 0.0 || fc >= SAMPLE_RATE_HZ * 0.5 || q <= 0.0 || f <= 0.0 {
            return 0.0;
        }

        match self.kind {
            FilterType::Bypass | FilterType::AllPass => return 0.0,
            _ => {}
        }

        let w0 = 2.0 * PI * fc / SAMPLE_RATE_HZ;
        let w = 2.0 * PI * f / SAMPLE_RATE_HZ;
        let c0 = w0.cos();
        let s0 = w0.sin();
        let alpha = s0 / (2.0 * q);
        let a = 10.0_f64.powf(self.gain as f64 / 40.0);

        let (b0, b1, b2, a0, a1, a2) = match self.kind {
            FilterType::Bypass | FilterType::AllPass => return 0.0,
            FilterType::LowPass => (
                (1.0 - c0) * 0.5,
                1.0 - c0,
                (1.0 - c0) * 0.5,
                1.0 + alpha,
                -2.0 * c0,
                1.0 - alpha,
            ),
            FilterType::HighPass => (
                (1.0 + c0) * 0.5,
                -(1.0 + c0),
                (1.0 + c0) * 0.5,
                1.0 + alpha,
                -2.0 * c0,
                1.0 - alpha,
            ),
            FilterType::BandPassPeakQ => (
                s0 * 0.5,
                0.0,
                -s0 * 0.5,
                1.0 + alpha,
                -2.0 * c0,
                1.0 - alpha,
            ),
            FilterType::BandPassPeak0dB => (
                alpha,
                0.0,
                -alpha,
                1.0 + alpha,
                -2.0 * c0,
                1.0 - alpha,
            ),
            FilterType::NotchFilter => (
                1.0,
                -2.0 * c0,
                1.0,
                1.0 + alpha,
                -2.0 * c0,
                1.0 - alpha,
            ),
            FilterType::PeakingEq => (
                1.0 + alpha * a,
                -2.0 * c0,
                1.0 - alpha * a,
                1.0 + alpha / a,
                -2.0 * c0,
                1.0 - alpha / a,
            ),
            FilterType::LowShelving => {
                let sqrt_a = a.sqrt();
                let two_sqrt_a_alpha = 2.0 * sqrt_a * alpha;
                (
                    a * ((a + 1.0) - (a - 1.0) * c0 + two_sqrt_a_alpha),
                    2.0 * a * ((a - 1.0) - (a + 1.0) * c0),
                    a * ((a + 1.0) - (a - 1.0) * c0 - two_sqrt_a_alpha),
                    (a + 1.0) + (a - 1.0) * c0 + two_sqrt_a_alpha,
                    -2.0 * ((a - 1.0) + (a + 1.0) * c0),
                    (a + 1.0) + (a - 1.0) * c0 - two_sqrt_a_alpha,
                )
            }
            FilterType::HighShelving => {
                let sqrt_a = a.sqrt();
                let two_sqrt_a_alpha = 2.0 * sqrt_a * alpha;
                (
                    a * ((a + 1.0) + (a - 1.0) * c0 + two_sqrt_a_alpha),
                    -2.0 * a * ((a - 1.0) + (a + 1.0) * c0),
                    a * ((a + 1.0) + (a - 1.0) * c0 - two_sqrt_a_alpha),
                    (a + 1.0) - (a - 1.0) * c0 + two_sqrt_a_alpha,
                    2.0 * ((a - 1.0) - (a + 1.0) * c0),
                    (a + 1.0) - (a - 1.0) * c0 - two_sqrt_a_alpha,
                )
            }
        };

        let cw = w.cos();
        let sw = w.sin();
        let c2w = (2.0 * w).cos();
        let s2w = (2.0 * w).sin();

        let num_re = b0 + b1 * cw + b2 * c2w;
        let num_im = b1 * sw + b2 * s2w;
        let den_re = a0 + a1 * cw + a2 * c2w;
        let den_im = a1 * sw + a2 * s2w;

        let num = num_re * num_re + num_im * num_im;
        let den = den_re * den_re + den_im * den_im;
        if den <= 0.0 {
            return 0.0;
        }
        let mag_sq = num / den;
        if mag_sq <= 1e-10 {
            return -100.0;
        }
        (10.0 * mag_sq.log10()) as f32
    }
}

/// All 10 filter shapes from `SoundStage.Models.AudioSettings.Filter/FilterType`.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize)]
pub enum FilterType {
    #[serde(rename = "peakingEQ")]
    #[default]
    PeakingEq,
    #[serde(rename = "lowShelving")]
    LowShelving,
    #[serde(rename = "highShelving")]
    HighShelving,
    #[serde(rename = "highPass")]
    HighPass,
    #[serde(rename = "lowPass")]
    LowPass,
    #[serde(rename = "notchFilter")]
    NotchFilter,
    #[serde(rename = "allPass")]
    AllPass,
    #[serde(rename = "bandPassPeak0dB")]
    BandPassPeak0dB,
    #[serde(rename = "bandPassPeakQ")]
    BandPassPeakQ,
    #[serde(rename = "byPass", alias = "bypass")]
    Bypass,
}

impl FilterType {
    /// The label the original shows (`soundstage.equalizer.filterTypes.*`).
    pub fn label(self) -> &'static str {
        match self {
            FilterType::PeakingEq => "PEAKING EQ",
            FilterType::LowShelving => "LOW SHELVING",
            FilterType::HighShelving => "HIGH SHELVING",
            FilterType::HighPass => "HIGH PASS",
            FilterType::LowPass => "LOW PASS",
            FilterType::NotchFilter => "NOTCH",
            FilterType::AllPass => "ALL PASS",
            FilterType::BandPassPeak0dB => "BAND PASS PEAK 0dB",
            FilterType::BandPassPeakQ => "BAND PASS PEAK Q",
            FilterType::Bypass => "BYPASS",
        }
    }

    pub const ALL: [FilterType; 6] = [
        FilterType::PeakingEq,
        FilterType::LowShelving,
        FilterType::HighShelving,
        FilterType::HighPass,
        FilterType::LowPass,
        FilterType::NotchFilter,
    ];

    pub const ALL_10: [FilterType; 10] = [
        FilterType::Bypass,
        FilterType::LowPass,
        FilterType::HighPass,
        FilterType::BandPassPeakQ,
        FilterType::BandPassPeak0dB,
        FilterType::NotchFilter,
        FilterType::AllPass,
        FilterType::PeakingEq,
        FilterType::LowShelving,
        FilterType::HighShelving,
    ];
}

/// A boost-style control: on/off plus a float dB value (`bassBoostState`, `trebleBoostState`, `voiceClarityState`).
#[derive(Debug, Clone, Copy, Default, PartialEq, Serialize)]
pub struct BoostState {
    pub enabled: bool,
    pub value: f32,
}

impl<'de> Deserialize<'de> for BoostState {
    fn deserialize<D: Deserializer<'de>>(deserializer: D) -> Result<Self, D::Error> {
        #[derive(Deserialize)]
        #[serde(default)]
        struct Raw {
            enabled: bool,
            value: f64,
        }
        impl Default for Raw {
            fn default() -> Self {
                Raw { enabled: false, value: 0.0 }
            }
        }
        let raw = Raw::deserialize(deserializer)?;
        Ok(BoostState {
            enabled: raw.enabled,
            value: raw.value as f32,
        })
    }
}

/// Generic float-valued DSP toggle (`noiseCancelingState`, `noiseReductionState`, `noiseGateState`, etc.).
#[derive(Debug, Clone, Copy, Default, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct FloatState {
    pub enabled: bool,
    pub value: f32,
}

pub type ClearCastAi = FloatState;
pub type NoiseReduction = FloatState;
pub type NoiseGate = FloatState;
pub type Compressor = FloatState;

/// Smart Volume: quieter/louder levelling with a loudness profile (`soft`, `balanced`, `extreme`).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct SmartVolume {
    pub enabled: bool,
    #[serde(rename = "volumeLevel")]
    pub volume_level: f32,
    #[serde(default = "default_loudness", deserialize_with = "de_loudness")]
    pub loudness: String,
}

impl Default for SmartVolume {
    fn default() -> Self {
        SmartVolume {
            enabled: false,
            volume_level: 0.0,
            loudness: default_loudness(),
        }
    }
}

/// Where one virtual speaker sits and how loud it is.
#[derive(Debug, Clone, Copy, Default, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct Speaker {
    pub position: f32,
    pub gain: f32,
}

/// The eight virtual surround speakers, with the default positions.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct SurroundChannels {
    #[serde(rename = "frontLeft")]
    pub front_left: Speaker,
    #[serde(rename = "frontRight")]
    pub front_right: Speaker,
    pub center: Speaker,
    #[serde(rename = "subWoofer")]
    pub sub_woofer: Speaker,
    #[serde(rename = "rearLeft")]
    pub rear_left: Speaker,
    #[serde(rename = "rearRight")]
    pub rear_right: Speaker,
    #[serde(rename = "sideLeft")]
    pub side_left: Speaker,
    #[serde(rename = "sideRight")]
    pub side_right: Speaker,
}

impl Default for SurroundChannels {
    fn default() -> Self {
        SurroundChannels {
            front_left: Speaker { position: 30.0, gain: 0.0 },
            front_right: Speaker { position: -30.0, gain: 0.0 },
            center: Speaker { position: 0.0, gain: 0.0 },
            sub_woofer: Speaker { position: 0.0, gain: 0.0 },
            rear_left: Speaker { position: 150.0, gain: 0.0 },
            rear_right: Speaker { position: -150.0, gain: 0.0 },
            side_left: Speaker { position: 90.0, gain: 0.0 },
            side_right: Speaker { position: -90.0, gain: 0.0 },
        }
    }
}

/// Grouped spatial audio settings.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(default)]
pub struct SpatialAudio {
    pub enabled: bool,
    pub reverb_gain_db: f32,
    pub form_factor: String,
    pub channels: SurroundChannels,
}

/// The ten-band EQ block.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct ParametricEq {
    pub enabled: bool,
    pub filter1: Filter,
    pub filter2: Filter,
    pub filter3: Filter,
    pub filter4: Filter,
    pub filter5: Filter,
    pub filter6: Filter,
    pub filter7: Filter,
    pub filter8: Filter,
    pub filter9: Filter,
    pub filter10: Filter,
}

impl Default for ParametricEq {
    fn default() -> Self {
        ParametricEq {
            enabled: true,
            filter1: Filter::new(35.0, true),
            filter2: Filter::new(120.0, true),
            filter3: Filter::new(1000.0, true),
            filter4: Filter::new(6000.0, true),
            filter5: Filter::new(18000.0, true),
            filter6: Filter::new(1000.0, false),
            filter7: Filter::new(2000.0, false),
            filter8: Filter::new(4000.0, false),
            filter9: Filter::new(8000.0, false),
            filter10: Filter::new(16000.0, false),
        }
    }
}

impl ParametricEq {
    pub fn bands(&self) -> [Filter; 10] {
        [
            self.filter1, self.filter2, self.filter3, self.filter4, self.filter5, self.filter6,
            self.filter7, self.filter8, self.filter9, self.filter10,
        ]
    }

    pub fn band_mut(&mut self, index: usize) -> &mut Filter {
        match index {
            0 => &mut self.filter1,
            1 => &mut self.filter2,
            2 => &mut self.filter3,
            3 => &mut self.filter4,
            4 => &mut self.filter5,
            5 => &mut self.filter6,
            6 => &mut self.filter7,
            7 => &mut self.filter8,
            8 => &mut self.filter9,
            _ => &mut self.filter10,
        }
    }

    /// Composite parametric EQ magnitude response in dB at `freq_hz` (`Fs = 48000 Hz`).
    pub fn response_db(&self, freq_hz: f32) -> f32 {
        if !self.enabled {
            return 0.0;
        }
        self.bands()
            .iter()
            .filter(|b| b.enabled)
            .map(|b| b.response_db(freq_hz))
            .sum()
    }
}

/// One preset: what the original keeps in a `configs` row.
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct Preset {
    pub id: String,
    pub name: String,
    #[serde(rename = "virtualAudioDevice")]
    pub virtual_audio_device: String,
    pub data: PresetData,
    #[serde(default)]
    pub default_data: PresetData,
    #[serde(rename = "schemaVersion")]
    pub schema_version: i32,
    #[serde(rename = "isPreset")]
    pub is_preset: bool,
    #[serde(rename = "isFavorite")]
    pub is_favorite: bool,
    #[serde(rename = "favoritePosition", default = "default_fav_pos")]
    pub favorite_position: i32,
    pub image: String,
}

/// The audio processing settings a preset carries (supports Render v5, ChatRender v5, and ChatCapture v6).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct PresetData {
    // --- Render fields (game, media, aux, chatRender) ---
    #[serde(rename = "bassBoostState")]
    pub bass_boost: BoostState,
    #[serde(rename = "trebleBoostState")]
    pub treble_boost: BoostState,
    #[serde(rename = "voiceClarityState")]
    pub voice_clarity: BoostState,
    #[serde(rename = "smartVolume")]
    pub smart_volume: SmartVolume,
    #[serde(rename = "generalGain", default, deserialize_with = "de_f32")]
    pub general_gain: f32,
    #[serde(rename = "parametricEQ")]
    pub parametric_eq: ParametricEq,
    #[serde(rename = "virtualSurroundState")]
    pub virtual_surround: bool,
    #[serde(rename = "virtualSurroundChannels")]
    pub virtual_surround_channels: SurroundChannels,
    #[serde(
        rename = "reverbGainDB",
        default = "default_reverb_f32",
        deserialize_with = "de_f32"
    )]
    pub reverb_gain_db: f32,
    #[serde(rename = "formFactor", default = "default_form_factor")]
    pub form_factor: String,
    #[serde(rename = "globalEnableState", default = "default_true")]
    pub global_enable: bool,

    // --- Chat / Capture fields (chatRender v5 & chatCapture v6) ---
    #[serde(rename = "noiseCancelingState")]
    pub noise_canceling: ClearCastAi,
    #[serde(rename = "noiseReductionState")]
    pub noise_reduction: NoiseReduction,
    #[serde(rename = "impactNoiseReductionState")]
    pub impact_noise_reduction: NoiseReduction,
    #[serde(rename = "noiseGateState")]
    pub noise_gate: NoiseGate,
    #[serde(rename = "automaticNoiseGateState")]
    pub automatic_noise_gate: NoiseGate,
    #[serde(rename = "volumeStabilizerState")]
    pub volume_stabilizer: Compressor,
    #[serde(rename = "acousticEchoCancelingState")]
    pub acoustic_echo_canceling: bool,
}

impl Default for PresetData {
    fn default() -> Self {
        PresetData {
            bass_boost: BoostState {
                enabled: false,
                value: 0.0,
            },
            treble_boost: BoostState {
                enabled: false,
                value: 0.0,
            },
            voice_clarity: BoostState {
                enabled: false,
                value: 0.0,
            },
            smart_volume: SmartVolume::default(),
            general_gain: 0.0,
            parametric_eq: ParametricEq::default(),
            virtual_surround: false,
            virtual_surround_channels: SurroundChannels::default(),
            reverb_gain_db: -6.0,
            form_factor: default_form_factor(),
            global_enable: true,
            noise_canceling: ClearCastAi::default(),
            noise_reduction: NoiseReduction::default(),
            impact_noise_reduction: NoiseReduction::default(),
            noise_gate: NoiseGate::default(),
            automatic_noise_gate: NoiseGate::default(),
            volume_stabilizer: Compressor::default(),
            acoustic_echo_canceling: false,
        }
    }
}

/// Exact `BaseGameApoConfig` v5 JSON shape expected by `ConfigsService::IsDataConfigValid`.
#[derive(Debug, Clone, Serialize)]
pub struct RenderConfigData<'a> {
    #[serde(rename = "globalEnableState")]
    pub global_enable: bool,
    #[serde(rename = "bassBoostState")]
    pub bass_boost: BoostState,
    #[serde(rename = "trebleBoostState")]
    pub treble_boost: BoostState,
    #[serde(rename = "voiceClarityState")]
    pub voice_clarity: BoostState,
    #[serde(rename = "smartVolume")]
    pub smart_volume: &'a SmartVolume,
    #[serde(rename = "generalGain")]
    pub general_gain: f32,
    #[serde(rename = "parametricEQ")]
    pub parametric_eq: &'a ParametricEq,
    #[serde(rename = "virtualSurroundState")]
    pub virtual_surround: bool,
    #[serde(rename = "virtualSurroundChannels")]
    pub virtual_surround_channels: &'a SurroundChannels,
    #[serde(rename = "reverbGainDB")]
    pub reverb_gain_db: f32,
    #[serde(rename = "formFactor")]
    pub form_factor: &'a str,
}

/// Exact `BaseCaptureConfig` v5/v6 JSON shape expected by `ConfigsService::IsDataConfigValid`.
#[derive(Debug, Clone, Serialize)]
pub struct CaptureConfigData<'a> {
    #[serde(rename = "globalEnableState")]
    pub global_enable: bool,
    #[serde(rename = "noiseReductionState")]
    pub noise_reduction: NoiseReduction,
    #[serde(rename = "volumeStabilizerState")]
    pub volume_stabilizer: Compressor,
    #[serde(rename = "noiseGateState")]
    pub noise_gate: NoiseGate,
    #[serde(rename = "automaticNoiseGateState")]
    pub automatic_noise_gate: NoiseGate,
    #[serde(rename = "parametricEQ")]
    pub parametric_eq: &'a ParametricEq,
    #[serde(rename = "impactNoiseReductionState")]
    pub impact_noise_reduction: NoiseReduction,
    #[serde(rename = "noiseCancelingState")]
    pub noise_canceling: ClearCastAi,
    #[serde(rename = "acousticEchoCancelingState")]
    pub acoustic_echo_canceling: bool,
}

impl PresetData {
    /// Three quick boost peaking filters matching `index.js` (`80 Hz Q=0.707`, `2000 Hz Q=0.5`, `8000 Hz Q=0.707`).
    pub fn boost_filters(&self) -> [Filter; 3] {
        let eq_on = self.parametric_eq.enabled;
        [
            Filter {
                enabled: eq_on && self.bass_boost.enabled,
                frequency: 80.0,
                gain: self.bass_boost.value,
                q_factor: 0.707,
                kind: FilterType::PeakingEq,
            },
            Filter {
                enabled: eq_on && self.voice_clarity.enabled,
                frequency: 2000.0,
                gain: self.voice_clarity.value,
                q_factor: 0.5,
                kind: FilterType::PeakingEq,
            },
            Filter {
                enabled: eq_on && self.treble_boost.enabled,
                frequency: 8000.0,
                gain: self.treble_boost.value,
                q_factor: 0.707,
                kind: FilterType::PeakingEq,
            },
        ]
    }

    /// Composite EQ curve including parametric bands and optional Bass/Voice/Treble boosts.
    pub fn composite_eq_response_db(&self, freq_hz: f32, include_boosts: bool) -> f32 {
        if !self.parametric_eq.enabled {
            return 0.0;
        }
        let mut db = self.parametric_eq.response_db(freq_hz);
        if include_boosts {
            for f in self.boost_filters() {
                db += f.response_db(freq_hz);
            }
        }
        db
    }

    pub fn as_render_config_data(&self) -> RenderConfigData<'_> {
        RenderConfigData {
            global_enable: self.global_enable,
            bass_boost: self.bass_boost,
            treble_boost: self.treble_boost,
            voice_clarity: self.voice_clarity,
            smart_volume: &self.smart_volume,
            general_gain: self.general_gain,
            parametric_eq: &self.parametric_eq,
            virtual_surround: self.virtual_surround,
            virtual_surround_channels: &self.virtual_surround_channels,
            reverb_gain_db: self.reverb_gain_db,
            form_factor: &self.form_factor,
        }
    }

    pub fn as_capture_config_data(&self) -> CaptureConfigData<'_> {
        CaptureConfigData {
            global_enable: self.global_enable,
            noise_reduction: self.noise_reduction,
            volume_stabilizer: self.volume_stabilizer,
            noise_gate: self.noise_gate,
            automatic_noise_gate: self.automatic_noise_gate,
            parametric_eq: &self.parametric_eq,
            impact_noise_reduction: self.impact_noise_reduction,
            noise_canceling: self.noise_canceling,
            acoustic_echo_canceling: self.acoustic_echo_canceling,
        }
    }
}

/// Built-in test audio sample returned by `GET /audioSamples/samples?role=...`.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(default)]
pub struct AudioSample {
    pub id: String,
    pub name: String,
    #[serde(rename = "isPlaying", default)]
    pub is_playing: bool,
}

fn de_null_string<'de, D: Deserializer<'de>>(deserializer: D) -> Result<String, D::Error> {
    Ok(Option::<String>::deserialize(deserializer)?.unwrap_or_default())
}

fn de_null_i32<'de, D: Deserializer<'de>>(deserializer: D) -> Result<i32, D::Error> {
    Ok(Option::<i32>::deserialize(deserializer)?.unwrap_or_default())
}

fn de_null_bool<'de, D: Deserializer<'de>>(deserializer: D) -> Result<bool, D::Error> {
    Ok(Option::<bool>::deserialize(deserializer)?.unwrap_or_default())
}

/// Physical or virtual Windows MMDevice from `GET /audioDevices`.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(default)]
pub struct AudioDevice {
    #[serde(rename = "friendlyName", deserialize_with = "de_null_string")]
    pub friendly_name: String,
    #[serde(deserialize_with = "de_null_string")]
    pub id: String,
    #[serde(rename = "dataFlow", deserialize_with = "de_null_string")]
    pub data_flow: String,
    #[serde(deserialize_with = "de_null_string")]
    pub role: String,
    #[serde(deserialize_with = "de_null_i32")]
    pub channels: i32,
    #[serde(rename = "defaultRole", deserialize_with = "de_null_string")]
    pub default_role: String,
    #[serde(rename = "fwUpdateRequired", deserialize_with = "de_null_bool")]
    pub fw_update_required: bool,
    #[serde(deserialize_with = "de_null_string")]
    pub state: String,
    #[serde(rename = "isVad", deserialize_with = "de_null_bool")]
    pub is_vad: bool,
}

/// An active or inactive WASAPI audio session from `GET /audioDeviceRouting`.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(default)]
pub struct RoutedApp {
    pub id: String,
    #[serde(rename = "processName")]
    pub process_name: String,
    #[serde(rename = "processId")]
    pub process_id: u32,
    #[serde(rename = "isSystemSound")]
    pub is_system_sound: bool,
    pub state: String,
    #[serde(rename = "displayName")]
    pub display_name: String,
    #[serde(rename = "isRoutingErrorProne", default)]
    pub is_routing_error_prone: bool,
    #[serde(rename = "routingErrorDetected", default)]
    pub routing_error_detected: bool,
    #[serde(skip)]
    pub device_id: String,
    #[serde(skip)]
    pub role: String,
    #[serde(skip)]
    pub data_flow: String,
}

/// Volume + mute for a single mix endpoint.
#[derive(Debug, Clone, Copy, Default, Serialize, Deserialize)]
#[serde(default)]
pub struct MixEndpoint {
    pub volume: f32,
    pub muted: bool,
}

/// Classic + Streamer (Personal / Stream) mix state for a channel.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(default)]
pub struct ChannelMixState {
    pub classic: MixEndpoint,
    pub streaming: MixEndpoint,
    pub monitoring: MixEndpoint,
}

/// Connection state to the live `SteelSeriesSonar.exe` HTTP daemon.
#[derive(Debug, Clone, PartialEq, Eq, Default, Serialize, Deserialize)]
pub enum ConnectionStatus {
    #[default]
    Connecting,
    Connected,
    Standalone,
    Error(String),
}

/// Physical device entry in Backup Device Switch priority / excluded lists (`/fallbackSettings/lists`).
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default)]
pub struct FallbackDeviceItem {
    pub id: String,
    pub label: String,
    #[serde(rename = "isActive")]
    pub is_active: bool,
    #[serde(rename = "isPrevious")]
    pub is_previous: bool,
    #[serde(rename = "isNext")]
    pub is_next: bool,
    #[serde(rename = "isExcluded")]
    pub is_excluded: bool,
    #[serde(rename = "isSteelseriesWirelessSupported")]
    pub is_steelseries_wireless_supported: bool,
    #[serde(rename = "isSteelseriesWirelessConnected")]
    pub is_steelseries_wireless_connected: bool,
}

/// Backup Device Switch configuration and per-role priority lists.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default)]
pub struct FallbackSettingsState {
    pub is_enabled: bool,
    pub is_wireless_trigger_enabled: bool,
    pub is_fallback_on_reboot_enabled: bool,
    pub lists: std::collections::HashMap<String, Vec<FallbackDeviceItem>>,
}

impl Default for FallbackSettingsState {
    fn default() -> Self {
        Self {
            is_enabled: true,
            is_wireless_trigger_enabled: true,
            is_fallback_on_reboot_enabled: true,
            lists: std::collections::HashMap::new(),
        }
    }
}

/// Keyboard shortcut binding for a Sonar role + action.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default)]
pub struct ShortcutBinding {
    pub role: String,
    pub action: String,
    pub key_combo: String,
}

/// On-screen overlay configuration (`/overlays`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default)]
pub struct OverlaysState {
    #[serde(rename = "isEnabled")]
    pub is_enabled: bool,
    #[serde(rename = "isHardwareTriggeredEnabled")]
    pub is_hardware_triggered_enabled: bool,
    pub position: String,
    pub volume: bool,
    pub mute: bool,
    #[serde(rename = "deviceChange")]
    pub device_change: bool,
    #[serde(rename = "multipleActions")]
    pub multiple_actions: bool,
}

impl Default for OverlaysState {
    fn default() -> Self {
        Self {
            is_enabled: true,
            is_hardware_triggered_enabled: true,
            position: "Top Right (Default)".to_string(),
            volume: true,
            mute: true,
            device_change: true,
            multiple_actions: true,
        }
    }
}

/// Strip every case-insensitive `"SteelSeries "` prefix immediately preceding `"Sonar"`
/// so redundant driver branding is not shown repeatedly in device pickers.
pub fn sanitize_sonar_device_name(name: &str) -> String {
    let mut out = String::with_capacity(name.len());
    let mut i = 0;
    while i < name.len() {
        if let Some(slice) = name.get(i..i + 17) {
            if slice.eq_ignore_ascii_case("SteelSeries Sonar") {
                i += 12;
                continue;
            }
        }
        let ch = name[i..].chars().next().unwrap();
        out.push(ch);
        i += ch.len_utf8();
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn biquad_flat_eq_is_zero_db() {
        let eq = ParametricEq::default();
        for &f in &[20.0, 100.0, 1000.0, 6000.0, 20000.0] {
            let db = eq.response_db(f);
            assert!(
                db.abs() < 1e-4,
                "Expected ~0.0 dB at {f} Hz, got {db}"
            );
        }
    }

    #[test]
    fn biquad_peaking_eq_plus_6db_at_1000hz() {
        let mut eq = ParametricEq::default();
        // Disable all except band 3 (1000 Hz)
        for i in 0..10 {
            eq.band_mut(i).enabled = false;
        }
        let f3 = eq.band_mut(2);
        f3.enabled = true;
        f3.frequency = 1000.0;
        f3.gain = 6.0;
        f3.q_factor = 1.414;
        f3.kind = FilterType::PeakingEq;

        let at_center = eq.response_db(1000.0);
        let at_20 = eq.response_db(20.0);
        let at_20k = eq.response_db(20000.0);

        assert!(
            (at_center - 6.0).abs() < 0.05,
            "Expected ~6.0 dB at 1000 Hz, got {at_center}"
        );
        assert!(
            at_20.abs() < 0.05,
            "Expected ~0.0 dB at 20 Hz, got {at_20}"
        );
        assert!(
            at_20k.abs() < 0.05,
            "Expected ~0.0 dB at 20000 Hz, got {at_20k}"
        );
    }

    #[test]
    fn deserialize_chat_capture_v6_and_render_v5() {
        let capture_json = r#"{
            "globalEnableState": true,
            "parametricEQ": { "enabled": true },
            "noiseCancelingState": { "enabled": true, "value": 0.9 },
            "noiseReductionState": { "enabled": false, "value": 0.2 },
            "impactNoiseReductionState": { "enabled": false, "value": 0.0 },
            "noiseGateState": { "enabled": true, "value": -60.0 },
            "automaticNoiseGateState": { "enabled": true, "value": 0.0 },
            "volumeStabilizerState": { "enabled": true, "value": 0.5 },
            "acousticEchoCancelingState": false
        }"#;
        let data: PresetData = serde_json::from_str(capture_json).unwrap();
        assert!(data.noise_canceling.enabled);
        assert!((data.noise_canceling.value - 0.9).abs() < 1e-5);
        assert!((data.noise_gate.value - (-60.0)).abs() < 1e-5);

        let render_json = r#"{
            "globalEnableState": true,
            "generalGain": 0,
            "bassBoostState": { "enabled": true, "value": -2.1 },
            "trebleBoostState": { "enabled": true, "value": -5.4 },
            "voiceClarityState": { "enabled": true, "value": 2.4 },
            "smartVolume": { "enabled": true, "volumeLevel": 0.7, "loudness": "balanced" },
            "virtualSurroundState": true,
            "reverbGainDB": -6,
            "formFactor": "headphones"
        }"#;
        let rdata: PresetData = serde_json::from_str(render_json).unwrap();
        assert!((rdata.bass_boost.value - (-2.1)).abs() < 1e-5);
        assert!((rdata.smart_volume.volume_level - 0.7).abs() < 1e-5);
        assert!((rdata.reverb_gain_db - (-6.0)).abs() < 1e-5);
    }

    #[test]
    fn render_and_capture_config_data_serialize_exact_fields() {
        let mut data = PresetData::default();
        data.bass_boost = BoostState {
            enabled: true,
            value: 4.5,
        };
        data.reverb_gain_db = -3.5;

        let render_val = serde_json::to_value(data.as_render_config_data()).unwrap();
        let r_obj = render_val.as_object().unwrap();
        assert_eq!(r_obj.len(), 11);
        assert!(r_obj.contains_key("bassBoostState"));
        assert!(!r_obj.contains_key("noiseCancelingState"));
        assert!((r_obj["reverbGainDB"].as_f64().unwrap() - (-3.5)).abs() < 1e-5);

        let cap_val = serde_json::to_value(data.as_capture_config_data()).unwrap();
        let c_obj = cap_val.as_object().unwrap();
        assert_eq!(c_obj.len(), 9);
        assert!(c_obj.contains_key("noiseCancelingState"));
        assert!(!c_obj.contains_key("bassBoostState"));
    }

    #[test]
    fn composite_eq_includes_boost_filters_when_enabled() {
        let mut data = PresetData::default();
        data.parametric_eq.enabled = true;
        data.bass_boost = BoostState {
            enabled: true,
            value: 6.0,
        };
        data.voice_clarity = BoostState {
            enabled: true,
            value: 3.0,
        };
        data.treble_boost = BoostState {
            enabled: true,
            value: -4.0,
        };

        let at_80 = data.composite_eq_response_db(80.0, true);
        let at_2k = data.composite_eq_response_db(2000.0, true);
        let at_8k = data.composite_eq_response_db(8000.0, true);
        assert!(at_80 > 5.0, "Expected Bass boost near +6 dB, got {at_80}");
        assert!(at_2k > 2.5, "Expected Voice boost near +3 dB, got {at_2k}");
        assert!(at_8k < -3.0, "Expected Treble cut near -4 dB, got {at_8k}");
    }

    #[test]
    fn sanitize_sonar_device_name_strips_redundant_steelseries_prefixes() {
        assert_eq!(
            sanitize_sonar_device_name(
                "SteelSeries Sonar - Media (SteelSeries Sonar Virtual Audio Device)"
            ),
            "Sonar - Media (Sonar Virtual Audio Device)"
        );
        assert_eq!(
            sanitize_sonar_device_name("SteelSeries Sonar - Gaming"),
            "Sonar - Gaming"
        );
        assert_eq!(
            sanitize_sonar_device_name("Speakers (Realtek(R) Audio)"),
            "Speakers (Realtek(R) Audio)"
        );
        assert_eq!(
            sanitize_sonar_device_name("Sonar - Media (Sonar Virtual Audio Device)"),
            "Sonar - Media (Sonar Virtual Audio Device)"
        );
    }
}
