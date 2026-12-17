# SteelSeries GG Sonar — Ground-Truth Parity Audit

> **Scope:** Authoritative parity reference derived from:
> - `C:\Program Files\SteelSeries\GG\resources\app.asar` (static Inter WOFF v1 fonts)
> - `C:\Program Files\SteelSeries\GG\apps\sonar\{SoundStage.Api,SoundStage.Services,SoundStage.Models,SteelSeriesSonar}.dll`
> - `app/.inspect/pretty/render/{index,68,122,136,249,301,390,513,835,993}.js`
> - `app/docs/ENGINE_SPEC.md`, `app/docs/UI_SPEC.md`, `attachments/picture-1.png`, and `C:\Program Files\SteelSeries\GG\localization\en_US.json`

---

## 1. Static Inter Font Extraction (`app/assets/fonts/Inter-*.ttf`)

Extracted from `C:\Program Files\SteelSeries\GG\resources\app.asar` (`render/*.woff`, WOFF 1.0) into valid SFNT TrueType (`0x00010000`) `.ttf` binaries using `app/tools/extract_inter_fonts.js` (`fs` + `zlib.inflateSync`, sorted SFNT table directory, recomputed table checksums and `head.checkSumAdjustment`):

| Weight | ASAR Source | Output File | Size (bytes) | Verified Tables |
|---|---|---|---|---|
| 300 Light | `render/1df1a79b5ba2f642b451.woff` | `app/assets/fonts/Inter-Light.ttf` | `384412` | `head=54B`, `cmap=29688B`, `glyf=199986B` |
| 400 Regular | `render/0c4d8533b66adf979dae.woff` | `app/assets/fonts/Inter-Regular.ttf` | `383488` | `head=54B`, `cmap=29688B`, `glyf=200370B` |
| 500 Medium | `render/b1edb54c38f7aa304c6a.woff` | `app/assets/fonts/Inter-Medium.ttf` | `392800` | `head=54B`, `cmap=29688B`, `glyf=203700B` |
| 600 SemiBold | `render/3b2c0d9f8abad0572737.woff` | `app/assets/fonts/Inter-SemiBold.ttf` | `395156` | `head=54B`, `cmap=29688B`, `glyf=205914B` |
| 700 Bold | `render/5484e71af361cb6a2640.woff` | `app/assets/fonts/Inter-Bold.ttf` | `398120` | `head=54B`, `cmap=29688B`, `glyf=208936B` |
| 800 ExtraBold | `render/d452e940f4fdb7cdf402.woff` | `app/assets/fonts/Inter-ExtraBold.ttf` | `407264` | `head=54B`, `cmap=29688B`, `glyf=218020B` |

---

## 2. Backend Decompilation & Protocol Audit

### 2.1 WebSocket `ws://127.0.0.1:<port>/sock` (`WebSocketController`)
- **Envelope** (`390.js:466-468`): Every server push is JSON `{"event": "<EVENT_NAME>", "data": <payload>}`.
- **All 20 Subscribed Events** (`249.js:4771-4814`):
  - Volume / ChatMix: `EVENT_SONAR_CHATMIX_DATA`, `SONAR_EVENT_VOLUME_DATA`, `SONAR_EVENT_DEVICE_VOLUMES_UPDATE`, `SONAR_EVENT_DEVICE_OUT_VOLUME_DATA`
  - Devices / Redirection / Routing: `SONAR_EVENT_DEVICE_STATUS_UPDATE`, `SONAR_EVENT_DEVICE_DEFAULT_UPDATE`, `SONAR_EVENT_REDIRECTION_STATUS_UPDATE`, `SONAR_EVENT_STREAM_MONITORING_LOCK_STATUS_UPDATE`, `SONAR_EVENT_AUDIO_SESSION_OPENED_DATA`, `SONAR_EVENT_AUDIO_SESSION_CLOSED_DATA`, `SONAR_EVENT_ROUTING_DATA`
  - Fallback / Configs / Features: `SONAR_EVENT_FALLBACK_UPDATED`, `SONAR_EVENT_FAVORITE_CONFIGS_UPDATED`, `SONAR_EVENT_SELECTED_CONFIG_UPDATED`, `SONAR_EVENT_FEATURE_UPDATED`
  - Audio Samples / Quickset: `SONAR_EVENT_PLAYER_STOPPED`, `SONAR_EVENT_RECORDING_STOPPED`, `SONAR_EVENT_QUICKSET_IS_ENABLED_UPDATED`, `SONAR_EVENT_QUICKSET_SELECTED_PROFILE_UPDATED`, `SONAR_EVENT_QUICKSET_PROFILES_UPDATED`

### 2.2 `/configs` CRUD & Favorites (`index.js:4695-4725`, `ENGINE_SPEC.md §2.6`)
- `POST /configs`: Body is full `Config` JSON (`{name, virtualAudioDevice, data, schemaVersion, image?, isFavorite?, favoritePosition?}`). Returns created `Config`; returns `400 {"error":"ERROR_SCHEMA_TOO_BIG"}` if `schemaVersion` exceeds latest for that VAD.
- `PUT /configs`: Body is full `Config` JSON (including `id`). Updates DB and live-applies APO settings if the config is currently selected.
- `DELETE /configs/{id}`: Deletes custom config, returns remaining `Config[]`.
- `PUT /configs/{id}/select`: Empty body; selects config for its VAD and applies to APO.
- `POST /configs/{id}/isFavorite/{isFavorite}`: Empty body; toggles favorite star, returns `Config[]`.
- `POST /configs/{id}/setFavoritePosition/{position}`: Empty body; sets `favoritePosition` (`int`), returns `Config[]`.
- `GET /configs/options`: Returns `[{virtualAudioDevice, isFavoriteLimitReached}]`.

### 2.3 `/fallbackSettings/*` (`249.js:8068-8130`, `ENGINE_SPEC.md §2.7`)
- `GET /fallbackSettings/isEnabled` | `PUT /fallbackSettings/isEnabled/{bool}`
- `GET /fallbackSettings/isWirelessTriggerEnabled` | `PUT /fallbackSettings/isWirelessTriggerEnabled/{bool}`
- `GET /fallbackSettings/isFallbackOnRebootEnabled` | `PUT /fallbackSettings/isFallbackOnRebootEnabled/{bool}`
- `GET /fallbackSettings/lists` -> `Dictionary<DeviceRole, ExtendedFallbackDeviceData[]>` (`{id, label, isActive, isExcluded, isPrevious, isNext, isSteelseriesWirelessSupported, isSteelseriesWirelessConnected}`)
- `PUT /fallbackSettings/excludeDevice/{role}/{deviceId}` -> `ExtendedFallbackDeviceData[]`
- `PUT /fallbackSettings/includeDevice/{role}/{sourceDeviceId}/{destinationDeviceId?}` -> `ExtendedFallbackDeviceData[]`
- `PUT /fallbackSettings/excludeDeviceFromAll/{deviceId}` -> `Dictionary<DeviceRole, ExtendedFallbackDeviceData[]>`
- `PUT /fallbackSettings/includeDeviceInAll/{sourceDeviceId}/{destinationDeviceId?}` -> `Dictionary<DeviceRole, ExtendedFallbackDeviceData[]>`
- `PUT /fallbackSettings/setDevicePosition/{role}/{sourceDeviceId}/{destinationDeviceId?}` -> `ExtendedFallbackDeviceData[]`
- `PUT /fallbackSettings/setDevicePositionInAll/{sourceDeviceId}/{destinationDeviceId?}` -> `Dictionary<DeviceRole, ExtendedFallbackDeviceData[]>`

### 2.4 Auxiliary Routes (`249.js:5605, 10420, 12653, 13050, 25326`)
- **`/keyboardShortcuts`**: `GET /keyboardShortcuts` -> `[{id, trigger_data, default_trigger}]`; `POST /keyboardShortcuts` -> body `{"id": <int>, "trigger_data": "{\"hidCode\":<int>,\"page\":1,\"type\":<int>,\"direction\":1,\"modifiers\":<int>}"}` (`index.js:2758-2771`); `PUT /keyboardShortcuts/render/{type}/{triggerData}`.
- **`/overlays`**: `GET /overlays`, `GET|PUT /overlays/isHardwareTriggeredEnabled[/{bool}]`, `PUT /overlays/isEnabled/{bool}`, `PUT /overlays/{overlayName}/isEnabled/{bool}`, `PUT /overlays/position/{position}`.
- **`/deviceOut`**: `GET /deviceOut` -> `{selectedDeviceOut, deviceOutSettings: [{volume, mute, feature}]}`, `GET|PUT /deviceOut/audioPath[/{HeadphoneOut|LineOut}]`, `GET|PUT /deviceOut/volume/{feature}[/{float}]`, `GET|PUT /deviceOut/mute/{feature}[/{bool}]`.
- **`/linkAll`**: `GET /linkAll/isRenderLinkAllEnabled` (`bool`), `PUT /linkAll/link/{sourceRole}` -> `{isEnabled, shortcuts, devices, classicRedirections}`, `PUT /linkAll/unlink` -> `bool`.
- **`/audioInitialization`**: `PUT /audioInitialization/{role}/isEnabled/{bool}`.

### 2.5 Mic Redirection (`ClassicRedirectionService` vs `StreamRedirectionService`)
- **Classic Mode** (`249.js:9148-9156, 9640-9668`): `GET /classicRedirections` returns `[{id, deviceId, isRunning}]` for `game`, `chat`, `media`, `aux`, `mic`. Setting `PUT /classicRedirections/mic/deviceId/{deviceId}` binds the physical capture endpoint to `chatCapture`. (`micPlayer` and `micCopy` are internal `RedirectionId`s used for audio sample playback/recording loopback.)
- **Stream Mode** (`249.js:21928-21995`): `GET /streamRedirections` returns `[{streamRedirectionId, deviceId, status: [{role, isEnabled}], isRunning}]` for `streaming`, `monitoring`, and `mic` (`streamer-mic`). `mic` has **no** `status` mix array (no master/channel stream mix); `PUT /streamRedirections/mic/deviceId/{deviceId}` selects the physical mic input, while routing `chatCapture` into `streaming` or `monitoring` is toggled via `PUT /streamRedirections/{streaming|monitoring}/redirections/chatCapture/isEnabled/{bool}`.

---

## 3. Frontend CSS/JSX & UX Parity Audit

### 3.1 Mixer Columns & Inline `EditorPanel` / `MasterEditorPanel` (`index.js:37472-38410`)
- **Column Dimensions**: Standard mixer column `min-width: 177px; max-width: 177px; gap: 1px` (0px in editor mode). `MasterMixer__Container`: `min-width: 210px; max-width: 210px`. Header height: `39px`, bg `#171F24` (`BLACK_SECONDARY_100`), `padding: 0 44px 0 10px`.
- **Gear `SwitchButton`**: `24x24px` circle (`border-radius: 100%`), `right: 10px`, bg `#293239` (`GREY_PRIMARY_10`), icon color `#D0D9F6`. Clicking toggles the column body in-place between the fader/device view and `EditorPanel` / `MasterEditorPanel`.
- **`EditorPanel` (`#171F24`)**:
  - `EditorContainer`: `padding: 0 10px`, `gap: 10px`.
  - In **Stream mode**: `StreamModePanel` (`gap: 10px`) renders `Add to` (`soundstage.mixer.addTo` uppercase) with two checkboxes: `Personal mix` (`soundstage.redirection.checkbox.monitor`) and `Stream mix` (`soundstage.redirection.checkbox.stream`).
  - `ShortcutsContainer`: 2-column CSS grid (`grid-template-columns: 48% 48%; column-gap: 4%; row-gap: 8px`), last child spans 2 columns in Classic mode.
  - `LowerContainer` (`margin-top: auto; padding-bottom: 10px`): `DisableButton` (`width: 100%; height: 32px; padding: 6px; 16x16 svg`).
- **`MasterEditorPanel` (`#171F24`, `padding: 10px; gap: 20px`)**:
  - In **Stream mode**: `StreamModeDevicesContainer` (`DEVICES` + Personal/Stream output device selectors), optional `BindingsContainer` (`BINDINGS | <device>`) and `AudioPortContainer` (`HeadphoneOut`/`LineOut` switch when mic supports both).
  - Always renders `ShortcutsContainer` (`48% 48%` grid).

### 3.2 Fader, ChatMix, Boost, & Toggle Interaction Specs (`68.js:6961-7060`, `index.js:42807-42860`)
- **Vertical Fader (`68.js:6961-7002`)**:
  - `Slider__Container`: `width: 25px; height: 100%; display: grid; grid-template-columns: 1fr auto; gap: 4px`.
  - Track: `width: 6px; left: 5px`; active segment `#4B60DF` (`PRIMARY_PURPLE_90`), inactive `#1B2126` (`BLACK_PRIMARY_40`), `0.5` alpha when disabled.
  - Thumb: `16x22px` (`margin-top: -10px`), `#F2F4F9` (`GREY_SECONDARY_100`), `border-radius: 2px`, `box-shadow: 0px 4px 4px rgba(0,0,0,0.25)`, inner `10x2px` `#4B60DF` notch.
  - Active Tooltip (`.thumb.active > &:after`): `height: 20px; min-width: 45px; padding: 4px; top: -22px; border-radius: 4px`, bg `#161A1F` (`BLACK_SECONDARY_30`), text `#BDC6E1` (`GREY_PRIMARY_90`), `font-variant-numeric: tabular-nums`.
- **Boost Sliders (`index.js:42807-42860`)**:
  - `Bass` (`80 Hz`), `Voice` (`2000 Hz`), `Treble` (`8000 Hz`), range `-12..+12 dB`, `step = 0.1`, `snapToCenterOffset = 1`.
  - `BoostEffect__Label`: `width: 50px; height: 16px`, color `#868FA2`.
  - `BoostEffect__InputContainer`: `width: 75px; height: 26px; margin-left: 10px; margin-right: 22px`, bg `#293239`, border `1px solid #293239` (`#484E5D` on hover, `#FF5359` on invalid).

### 3.3 Parametric EQ (`index.js:41665-43135`)
- **Graph Geometry**: `ParametricEqualizer__Container` `padding: 20px`; `GraphArea` CSS grid (`topAreaRowHeight = 38px`, `freqRowHeight = 28px`, `dbColumnWidth = 54px`); `StyledGraph` `height: 344px`; `GridContainer` bg `#1F262C` (`BLACK_PRIMARY_70`), gridlines `#293239` @ `0.3` opacity.
- **Coordinate Ranges**: `fMin = 20 Hz`, `fMax = 20000 Hz`, `visibleFMax = 24000 Hz`, `dbMin = -12 dB`, `dbMax = +12 dB`, `visibleDb = -13.75..+13.75 dB`, `qMin = 0.5`, `qMax = 10.0`, `sampleRate = 48000 Hz`.
- **10 Band Colors**: `1:#8F51F4`, `2:#5168F4`, `3:#FF53B0`, `4:#FF5359`, `5:#FF7C53`, `6:#FAA630`, `7:#ADFA30`, `8:#02DDBC`, `9:#2DEFFC`, `10:#2DB1FC`.
- **Active Band Curve & Fill**: `bandMarkerGainLine` renders the selected band's single-biquad curve in its band color; `bandMarkerGainColorZone` fills between that curve and `0 dB` at **`5%` opacity** (`rgba(..., 0.05)`) underneath the `#D0D9F6` composite `globalGainLine`.
- **Q-Handles (`qHandles`)**: Horizontal bar (`height: 0.4 * r`) + 2 side circles (`radius: 0.6 * r`, `lockMovementY: true`) centered on the selected band dot; dragging left/right adjusts `qFactor` (`0.5..10.0`).
- **Tooltip (`BandMarkerTooltip__Container`)**: `height: 69px; min-width: 200px; border-radius: 4px; transform: translate(-50%, calc(-100% - 30px))`, bg `#161A1F`, text `#BDC6E1`, 2 flex rows (`upperRow` `flex: 3; padding: 0 15px`, lower row `flex: 4; padding: 0 5px`).

### 3.4 Spatial `SpeakerWheel` (`index.js:43350-43560`)
- **Concentric Disks**: `.bottom` `100%` `#1F262C`, `.middle` `72%` `#1E242A`, `.top` `62%` `#1C2228` (`border-radius: 50%`).
- **Center `HeadIcon`**: `26x22` SVG (`#D0D9F6` head, `#868FA2` face shadow).
- **Radial Speakers**: `18px` `Speaker__StyledSpeakerIcon`; selected `#5168F4`, muted `#FF5359`.
- **Tooltip**: `Speaker__StyledTooltip` bg `#1A1E22` (`GREY_SECONDARY_2`), text `#BDC6E1` (`GREY_PRIMARY_90`), `typography.label`.

### 3.5 Device Manager / Shortcuts / Overlays (`index.js:12465-12685, 39313-40230`)
- **Device Manager**:
  - Two-column priority & excluded lists: `DeviceList__Body` bg `#171F24`, `border-radius: 4px`, `padding: 10px 5px 0 10px`; `DeviceList__StyledList` `height: 390px`.
  - Drag handle (`DeviceList__StyledDragIndicator`): `24x24px`, `2px solid #383E4A`.
  - Status header (`DeviceList__LabelHeader`): `8px` uppercase `#98A1B7`; `CURRENT DEVICE` adds `8x8px` `#04C9AC` (`SUPPORT_GREEN_90`) circle (`gap: 4px`). Selected item bg `#2D343D`.
  - Wireless pill: `24x24px` (`14.4x14.4px` SVG).
  - Toggles: `Backup device switch`, `Automatic backup device switch at boot/reboot`, `Auto-switch when Nova Wireless headset is powered off`.
- **Shortcuts (`SonarShortcuts`)**: Mode filter tabs + VAD filter tabs, followed by `Device change` (`Previous device` / `Next device`) and `Volume & mute` (`Volume up` / `Volume down` / `Mute / Unmute`) shortcut capture rows.
- **Overlays (`SonarOverlays`)**: `Display overlays` switch, `Display hardware triggered overlays` switch, `Overlays__CheckboxList` (per-overlay toggles), and `80px`-tall `Overlay position` select with `80px` monitor preview thumbnails (`Top Right (Default)`, `Center Right`, `Bottom Right`, `Top Left`, `Center Left`, `Bottom Left`).
