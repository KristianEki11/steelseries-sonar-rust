//! Bundled `.ogg` audio sample decoder (via `symphonia` Ogg/Vorbis) and
//! shared-mode WASAPI render player for channel auditioning and mic test playback.

use std::path::Path;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::thread::{self, JoinHandle};
use std::time::Duration;

use symphonia::core::audio::{Channels, SampleBuffer};
use symphonia::core::codecs::DecoderOptions;
use symphonia::core::errors::Error as SymphoniaError;
use symphonia::core::formats::FormatOptions;
use symphonia::core::io::MediaSourceStream;
use symphonia::core::meta::MetadataOptions;
use symphonia::core::probe::Hint;

use windows::core::{GUID, HSTRING};
use windows::Win32::Media::Audio::{
    eMultimedia, eRender, IAudioClient, IAudioRenderClient, IMMDevice, IMMDeviceEnumerator,
    MMDeviceEnumerator, AUDCLNT_SHAREMODE_SHARED, AUDCLNT_STREAMFLAGS_AUTOCONVERTPCM,
    AUDCLNT_STREAMFLAGS_SRC_DEFAULT_QUALITY, DEVICE_STATE_ACTIVE, WAVEFORMATEX,
};
use windows::Win32::System::Com::{
    CoCreateInstance, CoInitializeEx, CoUninitialize, CLSCTX_ALL, COINIT_MULTITHREADED, STGM_READ,
};
use windows::Win32::UI::Shell::PropertiesSystem::PROPERTYKEY;

use super::paths;

pub const TARGET_SAMPLE_RATE: u32 = 48_000;
const WAVE_FORMAT_IEEE_FLOAT: u16 = 3;

const PKEY_SS_VAD_ROLE: PROPERTYKEY = PROPERTYKEY {
    fmtid: GUID::from_u128(0xf141e7cc_921b_466d_802f_879d6d4aec17),
    pid: 0,
};

#[derive(Debug, Clone)]
pub struct DecodedSample {
    pub sample_rate: u32,
    pub channels: u16,
    /// Interleaved 48 kHz stereo `f32` samples (`[L0, R0, L1, R1, ...]`).
    pub stereo_48k: Vec<f32>,
}

impl DecodedSample {
    pub fn duration_secs(&self) -> f32 {
        (self.stereo_48k.len() / 2) as f32 / TARGET_SAMPLE_RATE as f32
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct SamplePlayState {
    pub role: String,
    pub sample_index: u8,
    pub loop_playback: bool,
    pub position_secs: f32,
    pub duration_secs: f32,
}

/// Map `(role, sample_index)` from the Sonar UI to the bundled `.ogg` filename
/// inside `runtime/audio_samples/`.
pub fn role_sample_filename(role: &str, sample_index: u8) -> Option<&'static str> {
    match role {
        "chatRender" => match sample_index {
            0 => Some("Chat.ogg"),
            1 => Some("Chat_Noisy.ogg"),
            _ => None,
        },
        "game" | "media" | "aux" | "stream" => match sample_index {
            0 => Some("Gaming.ogg"),
            1 => Some("VirtualSurround.ogg"),
            2 => Some("Movie.ogg"),
            3 => Some("Music.ogg"),
            _ => None,
        },
        _ => None,
    }
}

fn channel_weights(channels: Channels, count: usize) -> Vec<(f32, f32)> {
    if count <= 1 {
        return vec![(1.0, 1.0)];
    }
    if count == 2 {
        return vec![(1.0, 0.0), (0.0, 1.0)];
    }

    let mut weights = Vec::with_capacity(count);
    let mut mapped_from_mask = 0usize;
    let candidates = [
        (Channels::FRONT_LEFT, (1.0, 0.0)),
        (Channels::FRONT_CENTRE, (0.707, 0.707)),
        (Channels::FRONT_RIGHT, (0.0, 1.0)),
        (Channels::REAR_LEFT, (0.75, 0.0)),
        (Channels::REAR_CENTRE, (0.5, 0.5)),
        (Channels::REAR_RIGHT, (0.0, 0.75)),
        (Channels::SIDE_LEFT, (0.75, 0.0)),
        (Channels::SIDE_RIGHT, (0.0, 0.75)),
        (Channels::FRONT_LEFT_CENTRE, (0.85, 0.35)),
        (Channels::FRONT_RIGHT_CENTRE, (0.35, 0.85)),
        (Channels::LFE1, (0.25, 0.25)),
        (Channels::TOP_FRONT_LEFT, (0.5, 0.0)),
        (Channels::TOP_FRONT_RIGHT, (0.0, 0.5)),
    ];
    for (flag, lr) in candidates {
        if channels.contains(flag) {
            weights.push(lr);
            mapped_from_mask += 1;
        }
    }
    if mapped_from_mask == count {
        return weights;
    }

    // Fallback alternating stereo mix if the mask does not expose all channels.
    (0..count)
        .map(|idx| match idx % 2 {
            0 => (0.65, 0.0),
            _ => (0.0, 0.65),
        })
        .collect()
}

fn append_as_stereo(samples: &[f32], channels: usize, weights: &[(f32, f32)], out: &mut Vec<f32>) {
    if channels == 2 {
        out.extend_from_slice(samples);
        return;
    }
    if channels == 1 {
        out.reserve(samples.len() * 2);
        for &s in samples {
            out.push(s);
            out.push(s);
        }
        return;
    }
    for frame in samples.chunks_exact(channels) {
        let mut l = 0.0f32;
        let mut r = 0.0f32;
        for (idx, &s) in frame.iter().enumerate() {
            let (wl, wr) = weights.get(idx).copied().unwrap_or((0.5, 0.5));
            l += s * wl;
            r += s * wr;
        }
        out.push(l.clamp(-1.0, 1.0));
        out.push(r.clamp(-1.0, 1.0));
    }
}

fn resample_stereo_linear(input: &[f32], src_rate: u32, dst_rate: u32) -> Vec<f32> {
    if src_rate == dst_rate || src_rate == 0 || input.len() < 4 {
        return input.to_vec();
    }
    let src_frames = input.len() / 2;
    let dst_frames = ((src_frames as u64 * dst_rate as u64) / src_rate as u64).max(1) as usize;
    let mut out = Vec::with_capacity(dst_frames * 2);
    let step = src_rate as f64 / dst_rate as f64;
    for i in 0..dst_frames {
        let pos = i as f64 * step;
        let idx0 = (pos.floor() as usize).min(src_frames.saturating_sub(1));
        let idx1 = (idx0 + 1).min(src_frames.saturating_sub(1));
        let frac = (pos - idx0 as f64) as f32;
        let l = input[idx0 * 2] * (1.0 - frac) + input[idx1 * 2] * frac;
        let r = input[idx0 * 2 + 1] * (1.0 - frac) + input[idx1 * 2 + 1] * frac;
        out.push(l);
        out.push(r);
    }
    out
}

/// Decode an `.ogg` Vorbis file to 48 kHz stereo `f32` PCM.
pub fn decode_ogg_to_stereo_48k(path: &Path) -> Result<DecodedSample, String> {
    let file =
        std::fs::File::open(path).map_err(|e| format!("Failed to open {}: {e}", path.display()))?;
    let mss = MediaSourceStream::new(Box::new(file), Default::default());
    let mut hint = Hint::new();
    hint.with_extension("ogg");

    let probed = symphonia::default::get_probe()
        .format(
            &hint,
            mss,
            &FormatOptions::default(),
            &MetadataOptions::default(),
        )
        .map_err(|e| format!("Failed to probe {}: {e}", path.display()))?;

    let mut format = probed.format;
    let track = format
        .default_track()
        .ok_or_else(|| format!("No default audio track in {}", path.display()))?;
    let track_id = track.id;
    let codec_params = track.codec_params.clone();

    let mut decoder = symphonia::default::get_codecs()
        .make(&codec_params, &DecoderOptions::default())
        .map_err(|e| format!("Failed to build decoder for {}: {e}", path.display()))?;

    let mut stereo_raw: Vec<f32> = Vec::new();
    let mut src_rate = codec_params.sample_rate.unwrap_or(TARGET_SAMPLE_RATE);
    let mut src_channels: u16 = 2;

    loop {
        let packet = match format.next_packet() {
            Ok(p) => p,
            Err(SymphoniaError::IoError(ref e))
                if e.kind() == std::io::ErrorKind::UnexpectedEof =>
            {
                break;
            }
            Err(SymphoniaError::ResetRequired) => {
                decoder.reset();
                continue;
            }
            Err(e) => return Err(format!("Read packet error in {}: {e}", path.display())),
        };

        if packet.track_id() != track_id {
            continue;
        }

        match decoder.decode(&packet) {
            Ok(decoded) => {
                let spec = *decoded.spec();
                if decoded.frames() == 0 {
                    continue;
                }
                src_rate = spec.rate;
                let ch = spec.channels.count().max(1);
                src_channels = ch as u16;
                let weights = channel_weights(spec.channels, ch);

                let mut sbuf = SampleBuffer::<f32>::new(decoded.capacity() as u64, spec);
                sbuf.copy_interleaved_ref(decoded);
                append_as_stereo(sbuf.samples(), ch, &weights, &mut stereo_raw);
            }
            Err(SymphoniaError::DecodeError(_)) => continue,
            Err(e) => return Err(format!("Decode error in {}: {e}", path.display())),
        }
    }

    if stereo_raw.is_empty() {
        return Err(format!("Decoded 0 audio samples from {}", path.display()));
    }

    let stereo_48k = resample_stereo_linear(&stereo_raw, src_rate, TARGET_SAMPLE_RATE);
    Ok(DecodedSample {
        sample_rate: src_rate,
        channels: src_channels,
        stereo_48k,
    })
}

fn role_to_vad_index(role: &str) -> Option<u32> {
    match role {
        "chatRender" => Some(1),
        "game" => Some(2),
        "chatCapture" => Some(3),
        "stream" => Some(4),
        "media" => Some(5),
        "aux" => Some(6),
        _ => None,
    }
}

fn find_render_endpoint_for_role(role: &str) -> Result<IMMDevice, String> {
    unsafe {
        let enumerator: IMMDeviceEnumerator =
            CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL)
                .map_err(|e| format!("MMDeviceEnumerator failed: {e}"))?;

        if let Some(target_vad_idx) = role_to_vad_index(role) {
            if role != "chatCapture" {
                if let Ok(col) = enumerator.EnumAudioEndpoints(eRender, DEVICE_STATE_ACTIVE) {
                    let count = col.GetCount().unwrap_or(0);
                    for i in 0..count {
                        if let Ok(dev) = col.Item(i) {
                            if let Ok(props) = dev.OpenPropertyStore(STGM_READ) {
                                if let Ok(val) = props.GetValue(&PKEY_SS_VAD_ROLE) {
                                    if let Ok(idx) = u32::try_from(&val) {
                                        if idx == target_vad_idx {
                                            return Ok(dev);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        enumerator
            .GetDefaultAudioEndpoint(eRender, eMultimedia)
            .map_err(|e| format!("Default render endpoint lookup failed: {e}"))
    }
}

struct PlaybackWorker {
    stop_flag: Arc<AtomicBool>,
    state: Arc<Mutex<Option<SamplePlayState>>>,
    thread: Option<JoinHandle<()>>,
}

impl PlaybackWorker {
    fn stop(&mut self) {
        self.stop_flag.store(true, Ordering::Relaxed);
        if let Some(t) = self.thread.take() {
            let _ = t.join();
        }
        if let Ok(mut s) = self.state.lock() {
            *s = None;
        }
    }
}

/// Manages single-active-sample playback into Sonar VAD render endpoints
/// (or monitoring device for `chatCapture` recorded voice playback).
pub struct SamplePlayer {
    worker: Option<PlaybackWorker>,
    state: Arc<Mutex<Option<SamplePlayState>>>,
}

impl Default for SamplePlayer {
    fn default() -> Self {
        Self::new()
    }
}

impl SamplePlayer {
    pub fn new() -> Self {
        Self {
            worker: None,
            state: Arc::new(Mutex::new(None)),
        }
    }

    pub fn current_state(&self) -> Option<SamplePlayState> {
        self.state.lock().ok().and_then(|g| g.clone())
    }

    pub fn stop(&mut self) {
        if let Some(mut w) = self.worker.take() {
            w.stop();
        }
        if let Ok(mut g) = self.state.lock() {
            *g = None;
        }
    }

    pub fn stop_if_role(&mut self, role: &str) {
        if self
            .current_state()
            .as_ref()
            .is_some_and(|s| s.role == role)
        {
            self.stop();
        }
    }

    /// Toggle play/pause of a bundled sample or recorded mic buffer.
    /// Returns `Ok(true)` if playback started, `Ok(false)` if toggled off.
    pub fn toggle_sample(
        &mut self,
        role: &str,
        sample_index: u8,
        mic_recording_stereo_48k: Option<Vec<f32>>,
        monitoring_device_id: Option<String>,
    ) -> Result<bool, String> {
        let same_active = self
            .current_state()
            .as_ref()
            .is_some_and(|s| s.role == role && s.sample_index == sample_index);

        self.stop();
        if same_active {
            return Ok(false);
        }

        let (pcm_stereo_48k, loop_playback, explicit_device_id) = if role == "chatCapture" {
            let pcm = mic_recording_stereo_48k.unwrap_or_default();
            if pcm.len() < 2 {
                return Err("No recorded microphone test sample available yet".into());
            }
            (pcm, false, monitoring_device_id)
        } else {
            let fname = role_sample_filename(role, sample_index)
                .ok_or_else(|| format!("Unknown sample ({role}, {sample_index})"))?;
            let path = paths::audio_sample_path(fname)
                .ok_or_else(|| format!("Bundled audio sample not found: {fname}"))?;
            let decoded = decode_ogg_to_stereo_48k(&path)?;
            (decoded.stereo_48k, true, None)
        };

        let duration_secs = (pcm_stereo_48k.len() / 2) as f32 / TARGET_SAMPLE_RATE as f32;
        if let Ok(mut g) = self.state.lock() {
            *g = Some(SamplePlayState {
                role: role.to_string(),
                sample_index,
                loop_playback,
                position_secs: 0.0,
                duration_secs,
            });
        }

        let stop_flag = Arc::new(AtomicBool::new(false));
        let stop_clone = Arc::clone(&stop_flag);
        let state_clone = Arc::clone(&self.state);
        let role_owned = role.to_string();

        let thread = thread::Builder::new()
            .name("sonar-sample-player".into())
            .spawn(move || {
                let _ = run_wasapi_playback_loop(
                    &role_owned,
                    explicit_device_id.as_deref(),
                    &pcm_stereo_48k,
                    loop_playback,
                    &stop_clone,
                    &state_clone,
                );
                if let Ok(mut g) = state_clone.lock() {
                    if g.as_ref()
                        .is_some_and(|s| s.role == role_owned && s.sample_index == sample_index)
                    {
                        *g = None;
                    }
                }
            })
            .map_err(|e| format!("Failed to spawn sample playback thread: {e}"))?;

        self.worker = Some(PlaybackWorker {
            stop_flag,
            state: Arc::clone(&self.state),
            thread: Some(thread),
        });
        Ok(true)
    }
}

impl Drop for SamplePlayer {
    fn drop(&mut self) {
        self.stop();
    }
}

fn run_wasapi_playback_loop(
    role: &str,
    explicit_device_id: Option<&str>,
    stereo_48k: &[f32],
    loop_playback: bool,
    stop_flag: &AtomicBool,
    state: &Arc<Mutex<Option<SamplePlayState>>>,
) -> Result<(), String> {
    if stereo_48k.len() < 2 {
        return Ok(());
    }

    unsafe {
        let hr = CoInitializeEx(None, COINIT_MULTITHREADED);
        let should_uninit = hr.is_ok();
        let res = (|| -> Result<(), String> {
            let device = if let Some(id) = explicit_device_id {
                let enumerator: IMMDeviceEnumerator =
                    CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL)
                        .map_err(|e| format!("MMDeviceEnumerator failed: {e}"))?;
                enumerator
                    .GetDevice(&HSTRING::from(id))
                    .or_else(|_| find_render_endpoint_for_role(role))?
            } else {
                find_render_endpoint_for_role(role)?
            };

            let client: IAudioClient = device
                .Activate(CLSCTX_ALL, None)
                .map_err(|e| format!("IAudioClient activate failed: {e}"))?;

            let wfx = WAVEFORMATEX {
                wFormatTag: WAVE_FORMAT_IEEE_FLOAT,
                nChannels: 2,
                nSamplesPerSec: TARGET_SAMPLE_RATE,
                nAvgBytesPerSec: TARGET_SAMPLE_RATE * 8,
                nBlockAlign: 8,
                wBitsPerSample: 32,
                cbSize: 0,
            };

            client
                .Initialize(
                    AUDCLNT_SHAREMODE_SHARED,
                    AUDCLNT_STREAMFLAGS_AUTOCONVERTPCM | AUDCLNT_STREAMFLAGS_SRC_DEFAULT_QUALITY,
                    1_000_000, // 100 ms buffer
                    0,
                    &wfx,
                    None,
                )
                .map_err(|e| format!("IAudioClient initialize failed: {e}"))?;

            let buffer_frames = client
                .GetBufferSize()
                .map_err(|e| format!("GetBufferSize failed: {e}"))?;
            let render: IAudioRenderClient = client
                .GetService()
                .map_err(|e| format!("IAudioRenderClient get failed: {e}"))?;

            client
                .Start()
                .map_err(|e| format!("IAudioClient start failed: {e}"))?;

            let total_frames = stereo_48k.len() / 2;
            let mut frame_cursor = 0usize;

            while !stop_flag.load(Ordering::Relaxed) {
                let padding = client.GetCurrentPadding().unwrap_or(buffer_frames);
                let avail = buffer_frames.saturating_sub(padding) as usize;
                if avail == 0 {
                    thread::sleep(Duration::from_millis(8));
                    continue;
                }

                let frames_left = total_frames.saturating_sub(frame_cursor);
                if frames_left == 0 {
                    if loop_playback {
                        frame_cursor = 0;
                    } else {
                        // Drain buffer briefly then exit.
                        thread::sleep(Duration::from_millis(120));
                        break;
                    }
                }

                let to_write = if loop_playback {
                    avail
                } else {
                    avail.min(total_frames - frame_cursor)
                };
                if to_write == 0 {
                    continue;
                }

                let ptr = render
                    .GetBuffer(to_write as u32)
                    .map_err(|e| format!("Render GetBuffer failed: {e}"))?;
                let dst = std::slice::from_raw_parts_mut(ptr as *mut f32, to_write * 2);

                for i in 0..to_write {
                    if frame_cursor >= total_frames {
                        if loop_playback {
                            frame_cursor = 0;
                        } else {
                            dst[i * 2] = 0.0;
                            dst[i * 2 + 1] = 0.0;
                            continue;
                        }
                    }
                    dst[i * 2] = stereo_48k[frame_cursor * 2];
                    dst[i * 2 + 1] = stereo_48k[frame_cursor * 2 + 1];
                    frame_cursor += 1;
                }

                render
                    .ReleaseBuffer(to_write as u32, 0)
                    .map_err(|e| format!("Render ReleaseBuffer failed: {e}"))?;

                if let Ok(mut g) = state.lock() {
                    if let Some(st) = g.as_mut() {
                        st.position_secs = frame_cursor as f32 / TARGET_SAMPLE_RATE as f32;
                    }
                }

                thread::sleep(Duration::from_millis(8));
            }

            let _ = client.Stop();
            Ok(())
        })();
        if should_uninit {
            CoUninitialize();
        }
        res
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn role_sample_filename_maps_all_channels() {
        assert_eq!(role_sample_filename("game", 0), Some("Gaming.ogg"));
        assert_eq!(role_sample_filename("game", 1), Some("VirtualSurround.ogg"));
        assert_eq!(role_sample_filename("media", 2), Some("Movie.ogg"));
        assert_eq!(role_sample_filename("aux", 3), Some("Music.ogg"));
        assert_eq!(role_sample_filename("chatRender", 0), Some("Chat.ogg"));
        assert_eq!(role_sample_filename("chatRender", 1), Some("Chat_Noisy.ogg"));
        assert_eq!(role_sample_filename("chatCapture", 0), None);
        assert_eq!(role_sample_filename("game", 99), None);
    }

    #[test]
    fn decode_all_bundled_ogg_samples_to_48k_stereo() {
        let samples = [
            "Chat.ogg",
            "Chat_Noisy.ogg",
            "Gaming.ogg",
            "Movie.ogg",
            "Music.ogg",
            "VirtualSurround.ogg",
        ];
        for fname in samples {
            let path = paths::audio_sample_path(fname)
                .unwrap_or_else(|| panic!("Missing bundled audio sample {fname}"));
            let decoded = decode_ogg_to_stereo_48k(&path)
                .unwrap_or_else(|e| panic!("Decode failed for {fname}: {e}"));
            assert!(decoded.sample_rate >= 8_000, "{fname} invalid rate");
            assert!(decoded.channels >= 1, "{fname} invalid channel count");
            assert_eq!(decoded.stereo_48k.len() % 2, 0);
            assert!(
                decoded.duration_secs() > 0.5,
                "{fname} decoded duration unexpectedly short: {:.3}s",
                decoded.duration_secs()
            );
            assert!(
                decoded.stereo_48k.iter().all(|s| s.is_finite()),
                "{fname} contains non-finite samples"
            );
        }
    }
}
