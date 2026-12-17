# Sonar — Verified Architecture & Mechanics

Ground-truth behavior of SteelSeries GG Sonar and how this Rust (`eframe`/`egui`) rebuild implements it. Every dimension, color token, SQLite schema, REST route, and DSP formula below is verified from `app/docs/UI_SPEC.md`, `app/docs/ENGINE_SPEC.md`, `attachments/picture-1.png`, and the Rust implementation under `app/src/`.

## 1. Original Architecture vs. Rebuild Scope

| Part | Original GG / Sonar | Evidence |
|---|---|---|
| `SteelSeriesGG.exe` | Go launcher serving GG Core HTTPS on `ggEncryptedAddress` (`127.0.0.1:6327` in `coreProps.json`) | `ENGINE_SPEC.md` §1.1 |
| `resources/app.asar` | Electron + React GG shell (`122.js`, `136.js`, `249.js`, `301.js`, `68.js`, `835.js`, `993.js`, `index.js`) | `UI_SPEC.md` |
| `apps/sonar/SteelSeriesSonar.exe` | .NET 8 background service (`SoundStage.Api.dll`, `SoundStage.Models.dll`, `SoundStage.Services.dll`) + native APO DSP (`Sonar.APO.dll`, `Sonar.APOAPI.dll`) | `ENGINE_SPEC.md` |
| Local SQLite store | `C:\ProgramData\SteelSeries\GG\apps\sonar\db\database.db` (`configs`, `selected_config`, `key_value`) | `ENGINE_SPEC.md` §3 |

This rebuild renders the **Sonar** workspace inside the GG shell (TitleBar + narrowed SideNav with **Sonar** and **Settings** gear only — omitting Engine, Moments, Aim Tools, Giveaways, News, account avatar, Discord, and Feedback per `attachments/picture-1.png`), hydrates all **414 presets** read-only from `database.db`, and syncs live over loopback HTTP when `SteelSeriesSonar.exe` is running (falling back cleanly to standalone mode with `sonar_settings.json` next to the executable).

## 2. Window & Shell Geometry

Verified in `UI_SPEC.md` §2 (`picture-1.png` `2892x1799` @ `175%` DPI) and `app/src/ui/mod.rs`:

| Element | Verified Value | Implementation |
|---|---|---|
| Default window (`WINDOW_SIZE`) | `1520 x 900` px | `app/src/ui/mod.rs` |
| Minimum window (`MIN_SIZE`) | `1022 x 620` px | `app/src/ui/mod.rs` |
| `TitleBar` height | `32` px (`#161A1F` `BLACK_SECONDARY_30`) | SteelSeries emblem + `1px x 16px` `#FC4C02` (`BRAND_ORANGE`) divider + GG wordmark + Min/Max/Close controls |
| `SideNav` rail width | `72` px (`80px` outer with `4px` padding in GG) | **Sonar** tab (with `4px` `#FC4C02` left active indicator bar) + bottom **Settings** gear (`Shortcuts` / `Overlays` / connection status) |
| Sub-navigation tabs | `Mixer \| Game Chat Media Aux Mic` + `[≡]` overflow menu | Active tab uses channel role primary text + secondary pill fill; `2px x 16px` `#434956` divider after `Mixer` |

## 3. Channels, Colors & 6-Column Mixer Grid

Verified across `UI_SPEC.md` §1.3 & §3 (`249.js`, `122.js`, `index.js`, `picture-1.png`) and `app/src/theme.rs` / `app/src/ui/mixer.rs`:

| Column / Tab | `Role` / `virtualAudioDevice` | Primary Color | Active Tab Pill Bg | Width |
|---|---|---|---|---|
| **Mixer / MASTER** | `Master` | `#5168F4` (`PRIMARY_PURPLE_100`) | `#334189` (`PRIMARY_PURPLE_50`) | `210` px (`MASTER_WIDTH`) |
| **Game / GAME** | `game` | `#02DDBC` (`SUPPORT_GREEN_100`) | `#0C7B6D` (`SUPPORT_GREEN_50`) | `177` px (`CHANNEL_WIDTH`) |
| **Chat / CHAT** | `chatRender` | `#2DB1FC` (`SUPPORT_BLUE_100`) | `#21658D` (`SUPPORT_BLUE_50`) | `177` px (`CHANNEL_WIDTH`) |
| **Media / MEDIA** | `media` | `#FF53B0` (`PRIMARY_FUCHSIA_100`) | `#802A58` (`PRIMARY_FUCHSIA_50`) | `177` px (`CHANNEL_WIDTH`) |
| **Aux / AUX** | `aux` | `#8F51F4` (`PRIMARY_VIOLET_100`) | `#48297A` (`PRIMARY_VIOLET_50`) | `177` px (`CHANNEL_WIDTH`) |
| **Mic / MIC** | `chatCapture` | `#FAA630` (`SUPPORT_ORANGE_100`) | `#886027` (`SUPPORT_ORANGE_50`) | `177` px (`CHANNEL_WIDTH`) |

- **Palette tokens (`theme.rs`):** `BRAND_ORANGE #FC4C02`, `BLACK_SECONDARY_30 #161A1F` (TitleBar/chrome), `BLACK_PRIMARY_100 #232B32` (main canvas, column gaps, peak well, `Apps` cutout), `BLACK_SECONDARY_100 #171F24` (mixer column header & `Presets` row), `SECONDARY_TROUT_20 #222931` (`Devices` row & popups), `SECONDARY_TROUT_40 #2D343D` (fader body & `CHATMIX` card), `GREY_PRIMARY_100 #D0D9F6` (primary text), `GREY_PRIMARY_70 #98A1B7` (secondary labels).
- **6-column mixer grid (`ui/mixer.rs`):** `3` px column gap (`COL_GAP`), `1` px vertical row gap (`ROW_GAP`), `14` px separator slot (`MIC_SEP_TOTAL`) before `MIC`, panel height clamped `538..598` px.
- **Row anatomy:** `39` px header (`SwitchButton` gear), `32` px `Presets` row, `32` px `Devices` row, vertical fader (`0..100` steps, `6` px well, `16x22` px `#F2F4F9` thumb with `#4B60DF` center notch, `26x26` px mute button), and `Apps to be routed` / `Apps` cutout box (omitted on `MIC`).
- **`CHATMIX` card:** `50` px tall (`CHATMIX_H`), spans directly beneath `GAME` + `CHAT`, `[-1.0, +1.0]` balance between `#1E8B76` Gamepad and `#4271FF` Chat bubble.
- **Streamer mode (`Mode::Stream`):** Replaces each single fader with dual **Personal Mix** (`monitoring`) and **Stream Mix** (`streaming`) faders per column.

## 4. Presets & SQLite Hydration (`database.db`)

Verified in `ENGINE_SPEC.md` §3 and `app/src/db.rs`:

- `db::load_sonar_db` opens `C:\ProgramData\SteelSeries\GG\apps\sonar\db\database.db` with `SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_NO_MUTEX`.
- Loads all **414 presets** from `configs` (`360` `game`, `8` `chatRender`, `14` `chatCapture`, `23` `media`, `9` `aux`), plus `selected_config` (`5` rows) and `key_value` defaults (`HEADPHONE_OUT_VOLUME = 0.25`, `MODE`, etc.).
- **Schema versions:** `schema_version = 5` for Render & ChatRender (`game`, `chatRender`, `media`, `aux`) and `schema_version = 6` for `chatCapture`.
- **Render `data` fields:** `globalEnableState`, `generalGain`, `parametricEQ` (`filter1..filter10`), `bassBoostState` (`80 Hz`), `voiceClarityState` (`2000 Hz`), `trebleBoostState` (`8000 Hz`), `smartVolume` (`extreme` / `balanced` / `soft`), `virtualSurroundState`, `virtualSurroundChannels` (`8` speakers: `frontLeft` `30°`, `frontRight` `-30°`, `center` `0°`, `subWoofer` `0°`, `rearLeft` `150°`, `rearRight` `-150°`, `sideLeft` `90°`, `sideRight` `-90°`), `reverbGainDB` (`-12..0` dB, default `-6`), `formFactor` (`headphones` / `speakers`).
- **Chat / Mic `data` fields:** `globalEnableState`, `parametricEQ`, `noiseCancelingState` (ClearCast AI), `noiseReductionState`, `impactNoiseReductionState`, `noiseGateState`, `automaticNoiseGateState`, `volumeStabilizerState` (Compressor), `acousticEchoCancelingState` (AEC).

## 5. Live REST API Discovery & Routes

Verified in `ENGINE_SPEC.md` §1–2 and `app/src/sonar_api.rs`:

1. **Discovery chain:** Read `C:\ProgramData\SteelSeries\GG\coreProps.json` (`ggEncryptedAddress`, e.g. `127.0.0.1:6327`) -> `GET https://{ggEncryptedAddress}/subApps` (self-signed localhost TLS) -> read `subApps.sonar.metadata.webServerAddress` when `isReady && isRunning` (ephemeral loopback HTTP port bound by `SteelSeriesSonar.exe`, e.g. `http://127.0.0.1:49867`, with zero inbound client auth).
2. **Active routes in `sonar_api.rs` (from `SoundStage.Api.dll`):**
   - Mode: `GET /mode`, `PUT /mode/{id}` (`classic` | `stream`)
   - Classic volumes/mutes: `GET /volumeSettings/classic`, `PUT /volumeSettings/classic/{role}/Volume/{volume}`, `PUT /volumeSettings/classic/{role}/Mute/{mute}`
   - Streamer volumes/mutes: `GET /volumeSettings/streamer`, `PUT /volumeSettings/streamer/{id}/{role}/volume/{value}`, `PUT /volumeSettings/streamer/{id}/{role}/isMuted/{value}` (`id`: `streaming` | `monitoring`)
   - ChatMix: `GET /v1/chatMix`, `PUT /v1/chatMix?balance=<float>` (`403` when locked to hardware ChatMix dial)
   - Devices & routing: `GET /audioDevices`, `GET /classicRedirections`, `PUT /classicRedirections/{id}/deviceId/{deviceId}`, `GET /streamRedirections`, `GET /audioDeviceRouting`, `PUT /audioDeviceRouting/{dataFlow}/{deviceId}/{processId}`
   - Configs & presets: `GET /configs`, `GET /configs/selected`, `PUT /configs/{id}/select`, `POST /configs/{id}/isFavorite/{isFavorite}`

## 6. Parametric EQ & RBJ Biquad Math (`48000 Hz`)

Verified from `Sonar.APO.dll` (`SignalPrimitives::BiQuadParameters::GenTaps`), `835.js`, and `app/src/model.rs` (`SAMPLE_RATE_HZ = 48000.0`):

- Evaluates all **10 `FilterType` variants** using Robert Bristow-Johnson (RBJ) direct-form biquad transfer function $|H(e^{j\omega})|^2$ at $F_s = 48000\text{ Hz}$ with $\omega_0 = 2\pi f_c / 48000$, $\omega = 2\pi f / 48000$, $\alpha = \sin(\omega_0)/(2Q)$, $A = 10^{G_{\text{dB}}/40}$:
  - `byPass` (`0`), `lowPass` (`1`), `highPass` (`2`), `bandPassPeakQ` (`3`), `bandPassPeak0dB` (`4`), `notchFilter` (`5`), `allPass` (`6`), `peakingEQ` (`7`), `lowShelving` (`8`), `highShelving` (`9`).
- Across the `414`-preset `database.db` catalogue (`4,140` band slots): `peakingEQ` `3958`, `highShelving` `75`, `highPass` `73`, `lowShelving` `28`, `lowPass` `5`, `notchFilter` `1`.
- Enabled bands sum linearly in dB across `20 Hz..20 kHz` (`-12..+12 dB` interactive range), using the 10 verified band marker colors (`#8F51F4` .. `#2DB1FC`).

## 7. CLI Flags

Implemented in `app/src/main.rs` and `app/src/ui/mod.rs`:

- `--tab <mixer|game|chat|media|aux|mic|streamer|settings>` (or `--tab=<value>`): opens directly on the requested Sonar tab (`streamer`/`stream` selects `ActiveTab::Mixer` in `Mode::Stream`; `mixer`/`classic` selects `ActiveTab::Mixer` in `Mode::Classic`).
- `--screenshot <path>` (or `--screenshot=<path>`): launches unfocused/off-visibility (`AlwaysOnBottom`), renders `120` frames (`shot::FRAMES`), captures the egui viewport image, writes the PNG, and exits.
