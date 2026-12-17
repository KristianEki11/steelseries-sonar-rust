# SteelSeries GG Sonar Engine Specification

> Ground-truth specification derived from static .NET IL & attribute inspection (`SteelSeriesSonar.dll`, `SoundStage.Api.dll`, `SoundStage.Models.dll`, `SoundStage.Services.dll`, `SoundStage.AudioRepository.dll`), native DSP disassembly (`Sonar.APO.dll`, `Sonar.APOAPI.dll`), SQLite inspection (`C:\ProgramData\SteelSeries\GG\apps\sonar\db\database.db`), GG frontend bundle verification (`app/.inspect/pretty/render/{249,835,index}.js`), and read-only HTTP `GET` probes against the live GG/Sonar processes.

---

## 1. Discovery & Authentication Chain

### 1.1 Discovery Flow

1. **Read GG Core Properties** (`C:\ProgramData\SteelSeries\GG\coreProps.json`):
   ```json
   {
     "encryptedAddress": "127.0.0.1:49692",
     "ggEncryptedAddress": "127.0.0.1:6327",
     "address": "127.0.0.1:49686"
   }
   ```
   - `ggEncryptedAddress` (`127.0.0.1:6327`) hosts the GG Core HTTPS server (self-signed localhost certificate; clients must bypass strict CA chain validation or trust the GG cert).

2. **Query Sub-Apps** (`GET https://{ggEncryptedAddress}/subApps`, verified live `200 OK` without auth headers):
   ```json
   {
     "subApps": {
       "sonar": {
         "name": "sonar",
         "isEnabled": true,
         "isWindowsSupported": true,
         "toggleViaSettings": true,
         "autoStart": true,
         "isBrowserViewSupported": false,
         "isReady": true,
         "isRunning": true,
         "exitCode": 0,
         "metadata": {
           "encryptedWebServerAddress": "",
           "webServerAddress": "http://127.0.0.1:49867",
           "offlineFrontendAddress": "",
           "onlineFrontendAddress": ""
         },
         "secretMetadata": null
       }
     }
   }
   ```
   - Extract `subApps.sonar.metadata.webServerAddress` when `subApps.sonar.isReady === true` and `isRunning === true`.
   - Note: `subApps.sonar.metadata.encryptedWebServerAddress` is empty (`""`) and `secretMetadata` is `null` in standard local runs.

### 1.2 Server Binding & Auth Reality

Verified from `SteelSeriesSonar.dll` (`Program.<Main>$`, `Program/<>c`, `SwaggerExtensions`), `SoundStage.Api.dll`, and `SoundStage.Services.dll` (`ApplicationConfigurationService`, `HttpClientRepository`, `HttpClient`):

- **Loopback HTTP Binding**:
  - `ApplicationConfigurationService` reads env vars `SOUNDSTAGE_ENCRYPTED_WEB_SERVER_ADDRESS`, `GG_SERVER_ADDRESS` (fallback when env `GG_WS_ENDPOINT` or config is used), `GG_API_AUTH_TOKEN`, `GG_CERT_TEXT`, `APP_DATA_PATH`, `APP_INSTALL_PATH`, `ENGINE_GUID`, `ENVIRONMENT`, `GG_VERSION`.
  - If `EncryptedWebServerAddress` is non-empty, Kestrel binds `http://{EncryptedWebServerAddress}` via `UseUrls`. Otherwise (`Program/<>c::<<Main>$>b__0_4`), Kestrel calls `KestrelServerOptions.Listen(IPAddress.Loopback, 0)` (plain HTTP on `127.0.0.1` with an ephemeral port, e.g., `http://127.0.0.1:49867`).
- **No Inbound Client Auth Required**:
  - Middleware pipeline in `Program.<Main>$`: `UseExceptionHandler("/error")` -> `UseSonarSwagger(app)` (only active when `IsDevelopment() || IsStaging()`, so `/swagger/v1/swagger.json` returns `404` in `Production`) -> `UseAuthorization()` -> `MapControllers()` -> `UseWebSockets()` -> `UseMiddleware<RateObservationMiddleware>()`.
  - `SoundStage.Api.dll` and `SteelSeriesSonar.dll` contain **zero** `[Authorize]` attributes, token filters, or API key middleware.
  - `RateObservationMiddleware` only logs a warning (`"High call rate detected"`) when a `"{Method} - {Path}"` exceeds `RequestNumberLimit = 3`; it does not throttle or reject requests.
  - All read-only live `GET` probes against `http://127.0.0.1:49867/...` succeeded (`200 OK`, or `204 No Content` for `/steelseriesDevice/firstDevice`) with **zero** headers.
- **Role of `GG_API_AUTH_TOKEN`**:
  - Used strictly *outbound* by Sonar (`HttpClient.GetClient` adds `Authorization: Bearer <GG_API_AUTH_TOKEN>`) when `RegisterHttpClientsService` registers `GG` / cloud clients to call GG Core (`POST /subApps/register`, etc.). It is **not** checked on inbound requests to Sonar.

---

## 2. Complete REST API Endpoint Table

### 2.1 Serialization & Routing Conventions

- **JSON Serializer** (`Program/<>c::<<Main>$>b__0_3`): Newtonsoft.Json with `UseCamelCasing(true)` and `StringEnumConverter`. Most models also apply `[JsonObject(NamingStrategyType = typeof(CamelCaseNamingStrategy))]` (or `SnakeCaseNamingStrategy` on selected telemetry/shortcut/device-metadata types).
- **Enums** (`VirtualAudioDevice`, `DeviceRole`, `DeviceDataFlow`, `DeviceDefaultRoles`, `ModeId`, `RedirectionId`, `StreamRedirectionId`, `ChatMixState`, `FilterType`, `Feature`, `LoudnessType`, `FormFactor`, `State`, `AudioSessionState`): serialized as camelCase strings via `StringEnumConverter(typeof(CamelCaseNamingStrategy))`, except `DeviceOutController.GetAudioPath`/`SetAudioPath` which call `Feature.ToString()` / `JsonConvert.SerializeObject` (`"HeadphoneOut"` / `"LineOut"`).
- **Route Prefix Transform** (`SoundStage.Api.ActionNamePrefixParameterTransformer`): transforms `[Controller]` and `[Area]` tokens by lowercasing only the first character (`ToCamelCase`, e.g., `AudioDeviceRouting` -> `/audioDeviceRouting`, `Area("VolumeSettings")` -> `/volumeSettings`). ASP.NET routing is case-insensitive (`249.js` requests `/AudioDeviceRouting`).
- **Error Shapes**: Global `/error` returns `{"error": "..."}` (`ErrorMessage`); 400 schema validation failures return `{"error": "ERROR_SCHEMA_TOO_BIG"}` (`ConfigsController.Add`).

### 2.2 Mode & Status

| Method | Path | Params / Request Body | Response (`200 OK` unless noted) | Live / Decompiled Notes |
|---|---|---|---|---|
| `GET` | `/mode` | — | `"classic"` \| `"stream"` (`ModeId`) | Live: `"classic"` |
| `PUT` | `/mode/{id}` | Route `id`: `"classic"` \| `"stream"` (`Required`) | Updated `ModeId` string | Switches routing & mixer mode |
| `GET` | `/v1/status` | — | `AppStatus` JSON (see below) | Public v1 status summary |

**Live `GET /v1/status` sample**:
```json
{
  "isEnabled": true,
  "isOnboardingDone": true,
  "mode": "classic",
  "areEndpointsConfigured": true,
  "devices": [
    {
      "id": "{0.0.0.00000000}.{5e3735a1-39de-407e-93de-8934ea2c09a5}",
      "dataFlow": "render",
      "virtualAudioDevice": "game",
      "defaultRole": "multimedia",
      "isChannelEnabled": true,
      "streamRedirectionDevice": "{0.0.0.00000000}.{19a87568-b04d-4215-bc58-d1ad87550959}",
      "streamRedirectionDeviceName": null,
      "config": {
        "id": "80a769e6-3dd8-40c1-9568-b48f72b7d313",
        "name": "Marvel Rivals"
      }
    }
  ]
}
```

### 2.3 Classic & Streamer Volume / Mute / Device Volumes

- Valid `role` (`DeviceRole` enum): `"none"` (0), `"chatRender"` (1), `"game"` (2), `"chatCapture"` (3), `"stream"` (4), `"media"` (5), `"aux"` (6).
- Valid `id` (`StreamRedirectionId` enum): `"streaming"` (0), `"monitoring"` (1), `"mic"` (2 — note `mic` has no master/channel stream mix).
- Volume floats are clamped server-side via `Math.Clamp(value, 0.0f, 1.0f)` (`SonarDeviceVolumeService.Clamp`).
- `ValidateMode`: calling `/volumeSettings/classic/...` mutations in `stream` mode or `/volumeSettings/streamer/...` mutations in `classic` mode throws `InvalidOperationException("Cannot be called in current mode")`.

| Method | Path | Route Params | Response (`VolumeInfo` / `DeviceVolume[]`) |
|---|---|---|---|
| `GET` | `/volumeSettings/classic` | — | `VolumeInfo` |
| `PUT` | `/volumeSettings/classic/Master/Volume/{masterVolume}` | `masterVolume`: `float` (`0..1`) | `VolumeInfo` |
| `PUT` | `/volumeSettings/classic/Master/Mute/{masterMute}` | `masterMute`: `bool` | `VolumeInfo` |
| `PUT` | `/volumeSettings/classic/{role}/Volume/{volume}` | `role`: `DeviceRole`, `volume`: `float` (`0..1`) | `VolumeInfo` |
| `PUT` | `/volumeSettings/classic/{role}/Mute/{mute}` | `role`: `DeviceRole`, `mute`: `bool` | `VolumeInfo` |
| `GET` | `/volumeSettings/streamer` | — | `VolumeInfo` |
| `PUT` | `/volumeSettings/streamer/{id}/master/volume/{masterVolume}` | `id`: `StreamRedirectionId`, `masterVolume`: `float` | `VolumeInfo` |
| `PUT` | `/volumeSettings/streamer/{id}/master/isMuted/{masterMute}` | `id`: `StreamRedirectionId`, `masterMute`: `bool` | `VolumeInfo` |
| `PUT` | `/volumeSettings/streamer/{id}/{role}/volume/{value}` | `id`, `role`, `value`: `float` | `VolumeInfo` |
| `PUT` | `/volumeSettings/streamer/{id}/{role}/isMuted/{value}` | `id`, `role`, `value`: `bool` | `VolumeInfo` |
| `GET` | `/volumeSettings/devices/volumes` | — | `DeviceVolume[]` (`[{deviceId, volume}]`) |
| `PUT` | `/volumeSettings/devices/{deviceId}/volume/{volume}` | `deviceId`: `string`, `volume`: `float` | `DeviceVolume[]` (physical endpoint master volume) |

**Live `GET /volumeSettings/classic`**:
```json
{
  "masters": {
    "stream": {},
    "classic": { "volume": 1.0, "muted": false }
  },
  "devices": {
    "game": { "stream": {}, "classic": { "volume": 0.15249987, "muted": false } },
    "chatRender": { "stream": {}, "classic": { "volume": 1.0, "muted": false } },
    "chatCapture": { "stream": {}, "classic": { "volume": 1.0, "muted": false } },
    "media": { "stream": {}, "classic": { "volume": 0.23000002, "muted": false } },
    "aux": { "stream": {}, "classic": { "volume": 0.08, "muted": false } }
  }
}
```

**Live `GET /volumeSettings/streamer`** (`masters` and each key in `devices` include both `stream.streaming` and `stream.monitoring` alongside `classic`):
```json
{
  "masters": {
    "stream": {
      "streaming": { "volume": 1.0, "muted": false },
      "monitoring": { "volume": 1.0, "muted": false }
    },
    "classic": { "volume": 0.0, "muted": false }
  },
  "devices": {
    "game": {
      "stream": {
        "streaming": { "volume": 1.0, "muted": false },
        "monitoring": { "volume": 1.0, "muted": false }
      },
      "classic": { "volume": 0.0, "muted": false }
    }
  }
}
```

### 2.4 ChatMix

- **Important**: The route is `/v1/chatMix` (`Public.V1.ChatMixController` has `[Route("v1/[Controller]")]`; there is **no** unversioned `/chatMix` controller).
- `balance` range: `[-1.0, 1.0]`. `-1.0` = 100% Game / 0% Chat; `0.0` = 100% Game & 100% Chat; `+1.0` = 0% Game / 100% Chat.
- `ChatMixState` values: `"enabled"`, `"finiteWheel"`, `"differentDeviceSelected"`, `"noDeviceSelected"`.
- If a hardware ChatMix wheel controls ChatMix (`ReadonlyResourceException`), `PUT /v1/chatMix` returns **`403 Forbidden`**.

| Method | Path | Query Params | Response |
|---|---|---|---|
| `GET` | `/v1/chatMix` | — | `{"balance": 0.0, "state": "enabled", "id": "00000000-0000-0000-0000-000000000000"}` |
| `PUT` | `/v1/chatMix` | `?balance=<float>&correlationId=<guid?>` | Updated `ChatMix` JSON (`id` echoed from `correlationId`, defaults to empty GUID); `403` if hardware-locked |

### 2.5 Audio Devices, Classic/Stream Redirections & App Routing

| Method | Path | Params / Query | Response |
|---|---|---|---|
| `GET` | `/audioDevices` | Query: `deviceDataFlow` (`render`\|`capture`\|`all`, opt), `onlySteelSeriesVAD` (`bool`, def `false`), `removeSteelSeriesVAD` (`bool`, def `false`) | `AudioDevice[]` |
| `PUT` | `/audioInitialization/{role}/isEnabled/{isEnabled}` | Route: `role` (`DeviceRole`), `isEnabled` (`bool`) | `200 OK` (empty) |
| `PUT` | `/v1/redirection/target/{deviceName}/{dataflow}` | Route: `deviceName`, `dataflow` (`render`\|`capture`) | `204 No Content` or `404 {"error":"Device '...' not found."}` |
| `GET` | `/classicRedirections` | — | `ClassicRedirection[]`: `[{id, deviceId, isRunning}]` (`id`: `game`, `chat`, `media`, `aux`, `mic`) |
| `PUT` | `/classicRedirections/{id}/deviceId/{deviceId}` | Route: `id` (`RedirectionId`: `game`\|`chat`\|`mic`\|`micPlayer`\|`micCopy`\|`media`\|`aux`), URL-encoded MMDevice `deviceId` | `ClassicRedirection` |
| `PUT` | `/classicRedirections/render/deviceId/{deviceId}` | Route: `deviceId` (sets all render classic redirections at once) | `ClassicRedirection[]` |
| `DELETE` | `/classicRedirections/{id}/deviceId` | Route: `id` (`RedirectionId`) | `ClassicRedirection` |
| `GET` | `/streamRedirections` | — | `StreamRedirection[]`: `[{streamRedirectionId, deviceId, status: [{role, isEnabled}], isRunning}]` |
| `PUT` | `/streamRedirections/{id}/deviceId/{deviceId}` | Route: `id` (`streaming`\|`monitoring`\|`mic`), `deviceId` | `StreamRedirection` |
| `DELETE` | `/streamRedirections/{id}/deviceId` | Route: `id` | `StreamRedirection` |
| `PUT` | `/streamRedirections/{id}/redirections/{role}/isEnabled/{isEnabled}` | Route: `id`, `role` (`DeviceRole`), `isEnabled` (`bool`) | `StreamRedirection` (toggles role routing into `streaming` or `monitoring` mix) |
| `GET` | `/streamRedirections/isStreamMonitoringEnabled` | — | `bool` (Live: `false`) |
| `PUT` | `/streamRedirections/isStreamMonitoringEnabled/{isStreamMonitoringEnabled}` | Route: `bool` | `bool` |
| `GET` | `/streamRedirections/isStreamMonitoringLocked` | — | `bool` (Live: `false`) |
| `GET` | `/audioDeviceRouting` | — | `DeviceAudioSessions[]` (active/inactive WASAPI sessions per device) |
| `GET` | `/audioDeviceRouting/{deviceDataFlow}/{processId}` | Route: `deviceDataFlow` (`render`\|`capture`), `processId` (`uint`) | `string` (MMDevice ID of default/routed endpoint) |
| `PUT` | `/audioDeviceRouting/{deviceDataFlow}/{deviceId}/{processId}` | Route: `deviceDataFlow`, `deviceId`, `processId` (`uint`) | `204 No Content` |

**Live `GET /audioDevices` item sample**:
```json
{
  "friendlyName": "SteelSeries Sonar - Gaming (SteelSeries Sonar Virtual Audio Device)",
  "id": "{0.0.0.00000000}.{5e3735a1-39de-407e-93de-8934ea2c09a5}",
  "dataFlow": "render",
  "role": "game",
  "channels": 8,
  "defaultRole": "multimedia",
  "fwUpdateRequired": false,
  "state": "active",
  "isVad": true
}
```

**Live `GET /audioDeviceRouting` item sample**:
```json
{
  "deviceId": "{0.0.0.00000000}.{0e1a1c91-bc1b-4ea4-bc14-f68cda62856e}",
  "role": "media",
  "dataFlow": "render",
  "audioSessions": [
    {
      "id": "{0.0.0.00000000}.{0e1a1c91-bc1b-4ea4-bc14-f68cda62856e}|\\Device\\HarddiskVolume3\\Program Files\\Mozilla Firefox\\firefox.exe%b{00000000-0000-0000-0000-000000000000}|1%b31644",
      "processName": "firefox",
      "processId": 31644,
      "isSystemSound": false,
      "state": "active",
      "displayName": "Firefox",
      "isRoutingErrorProne": false,
      "routingErrorDetected": false
    }
  ]
}
```

### 2.6 Configs & Presets

- Valid `vad` (`VirtualAudioDevice`): `"game"` (1), `"chatRender"` (2), `"chatCapture"` (3), `"media"` (4), `"aux"` (5).
- Calling `POST /configs` or `PUT /configs` expects a full `Config` object (`{id?, name, virtualAudioDevice, data, schemaVersion, image?, isFavorite?, favoritePosition?, ...}`). If `schemaVersion <= 0` -> `ArgumentException`; if `schemaVersion > latestForVad` -> `400 {"error":"ERROR_SCHEMA_TOO_BIG"}`.

| Method | Path | Params / Request Body | Response |
|---|---|---|---|
| `GET` | `/configs` | Query: `vad` (`VirtualAudioDevice`, opt) | `Config[]` (live: 414 total configs; upgraded in-memory) |
| `GET` | `/configs/selected` | — | `Config[]` (5 items: one selected config per VAD) |
| `GET` | `/configs/options` | — | `ConfigOption[]`: `[{virtualAudioDevice, isFavoriteLimitReached}]` |
| `GET` | `/presets/{vad}` | Route: `vad` (`VirtualAudioDevice`) | `Preset[]`: `[{id, name, isFavorite, favoritePosition}]` |
| `POST` | `/configs` | Body: `Config` JSON | Created `Config` (`400 {"error":"ERROR_SCHEMA_TOO_BIG"}` if future version) |
| `PUT` | `/configs` | Body: `Config` JSON | Updated `Config` (also live-applies APO settings if config is selected) |
| `DELETE` | `/configs/{id}` | Route: `id` (`Guid`) | Remaining `Config[]` |
| `PUT` | `/configs/{id}/select` | Route: `id` (`Guid`) | Selected `Config` (persists `selected_config` & applies to APO) |
| `POST` | `/configs/{id}/isFavorite/{isFavorite}` | Route: `id` (`Guid`), `isFavorite` (`bool`) | Updated `Config[]` |
| `POST` | `/configs/{id}/setFavoritePosition/{position}` | Route: `id` (`Guid`), `position` (`int`) | Updated `Config[]` |
| `POST` | `/configs/{id}/export` | Route: `id` (`Guid`); Body: `{"name": "<string>"}` | `{"shareUrl": "<string>"}` |
| `GET` | `/configs/retrieveFromUrlHash` | Query: `hash=<string>` | `SharedConfig` (`{data: {data, schemaVersion, virtualAudioDevice}, metadata: {name, author}}`) |

### 2.7 Backup Device Switch / Fallback

| Method | Path | Params / Query | Response |
|---|---|---|---|
| `GET` | `/fallbackSettings/isEnabled` | — | `bool` (Live: `true`) |
| `PUT` | `/fallbackSettings/isEnabled/{isEnabled}` | Route: `bool` | `bool` |
| `GET` | `/fallbackSettings/isWirelessTriggerEnabled` | — | `bool` (Live: `true`) |
| `PUT` | `/fallbackSettings/isWirelessTriggerEnabled/{isEnabled}` | Route: `bool` | `bool` |
| `GET` | `/fallbackSettings/isFallbackOnRebootEnabled` | — | `bool` (Live: `true`) |
| `PUT` | `/fallbackSettings/isFallbackOnRebootEnabled/{isEnabled}` | Route: `bool` | `bool` |
| `GET` | `/fallbackSettings/lists` | — | Dictionary keyed by `DeviceRole` (`chatRender`, `game`, `chatCapture`, `media`, `aux`) -> `ExtendedFallbackDeviceData[]` |
| `PUT` | `/fallbackSettings/excludeDevice/{role}/{deviceId}` | Route: `role`, `deviceId` | `ExtendedFallbackDeviceData[]` (for that role) |
| `PUT` | `/fallbackSettings/includeDevice/{role}/{sourceDeviceId}/{destinationDeviceId?}` | Route: `role`, `sourceDeviceId`, optional `destinationDeviceId` | `ExtendedFallbackDeviceData[]` |
| `PUT` | `/fallbackSettings/excludeDeviceFromAll/{deviceId}` | Route: `deviceId` | `Dictionary<DeviceRole, ExtendedFallbackDeviceData[]>` |
| `PUT` | `/fallbackSettings/includeDeviceInAll/{sourceDeviceId}/{destinationDeviceId?}` | Route: `sourceDeviceId`, optional `destinationDeviceId` | `Dictionary<DeviceRole, ExtendedFallbackDeviceData[]>` |
| `PUT` | `/fallbackSettings/setDevicePosition/{role}/{sourceDeviceId}/{destinationDeviceId?}` | Route: `role`, `sourceDeviceId`, optional `destinationDeviceId` | `ExtendedFallbackDeviceData[]` |
| `PUT` | `/fallbackSettings/setDevicePositionInAll/{sourceDeviceId}/{destinationDeviceId?}` | Route: `sourceDeviceId`, optional `destinationDeviceId` | `Dictionary<DeviceRole, ExtendedFallbackDeviceData[]>` |

**Live `ExtendedFallbackDeviceData` item shape**:
```json
{
  "isPrevious": false,
  "isNext": false,
  "label": "Headphones (Redmi Buds 6 Lite)",
  "isActive": false,
  "isSteelseriesWirelessSupported": false,
  "isSteelseriesWirelessConnected": false,
  "id": "{0.0.0.00000000}.{f4291f4b-e685-4f01-9fa0-159b00ad79d6}",
  "isExcluded": false
}
```

### 2.8 Auxiliary Controllers & WebSocket

| Surface | Routes & Behavior |
|---|---|
| **Device Out** | `GET /deviceOut` -> `{selectedDeviceOut, deviceOutSettings: [{volume, mute, feature}]}`; `GET /deviceOut/audioPath`, `PUT /deviceOut/audioPath/{feature}`, `GET\|PUT /deviceOut/volume/{feature}[/{volume}]`, `GET\|PUT /deviceOut/mute/{feature}[/{mute}]` |
| **Link All** | `GET /linkAll/isRenderLinkAllEnabled` (`false`), `PUT /linkAll/link/{sourceRole}` -> `LinkAllData`, `PUT /linkAll/unlink` -> `bool` |
| **Features** | `GET /features` (`[]`), `GET /features/development`, `GET /features/{feature}`, `PUT /features/{feature}` or `PUT /features/{feature}/isEnabled/{isEnabled}` |
| **Onboarding** | `GET /onboarding` (`{"finished": true}`), `POST /onboarding` (body `{devices: {role: deviceId}}`), `PUT /onboarding/configure`, `PUT /v1/onboarding/configure` |
| **Overlays** | `GET /overlays`, `GET\|PUT /overlays/isHardwareTriggeredEnabled[/{isEnabled}]`, `PUT /overlays/isEnabled/{isEnabled}`, `PUT /overlays/{overlayName}/isEnabled/{isEnabled}`, `PUT /overlays/position/{position}` |
| **Quickset** | `GET /quickset/isEnabled` (`false`), `GET /quickset/selected`, `GET /quickset/profiles` |
| **Shortcuts** | `GET /keyboardShortcuts`, `POST /keyboardShortcuts`, `PUT /keyboardShortcuts/render/{type}/{triggerData}` |
| **Audio Samples** | `GET /audioSamples/samples?role=...`, `PUT /audioSamples/{role}/{sampleId}`, `PUT /audioSamples/stop/{role}`, `GET /audioSamples/isRecording`, `PUT /audioSamples/startRecord`, `PUT /audioSamples/stopRecord` |
| **Other HTTP** | `GET /snoozableAlert/targetDeviceAlert`, `PUT /snoozableAlert/snoozeTargetDeviceAlert`, `GET /steelseriesDevice/firstDevice` (`204` if none), `GET /steelseriesDevice/preferredDevice/{deviceName}`, `GET /content/inAppToastMessage`, `POST /analytics/track` |
| **WebSocket** | `GET ws://127.0.0.1:<port>/sock` (`WebSocketController.Connect`, accepts upgrades, pushes `WebSocketEvent` JSON for volume, ChatMix, and action updates) |

---

## 3. Complete SQLite Schema (`database.db`)

File: `C:\ProgramData\SteelSeries\GG\apps\sonar\db\database.db` (SQLite `3.46.1`, `3,563,520` bytes, `870` pages @ `4096` B, `wal_mode: false`, `utf-8`).

### 3.1 Exact `CREATE TABLE` Statements & Row Counts

| Table | Row Count | Exact `CREATE TABLE` Statement |
|---|---|---|
| `configs` | `414` | `CREATE TABLE "configs" (id TEXT NOT NULL UNIQUE, name TEXT NOT NULL, vad INTEGER NOT NULL, data TEXT NOT NULL, schema_version INTEGER NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, is_preset INTEGER NOT NULL, default_data TEXT NOT NULL, default_data_last_update datetime DEFAULT NULL, image TEXT NOT NULL DEFAULT '', is_favorite BOOL NOT NULL DEFAULT false, favorite_position INTEGER NOT NULL DEFAULT -1, game_ids TEXT NOT NULL DEFAULT '', release_version TEXT DEFAULT NULL, PRIMARY KEY(id))` |
| `selected_config` | `5` | `CREATE TABLE "selected_config" (vad INTEGER NOT NULL UNIQUE, config_id TEXT NOT NULL UNIQUE, FOREIGN KEY(config_id) REFERENCES "configs"(id))` |
| `key_value` | `96` | `CREATE TABLE key_value (key TEXT NOT NULL, value TEXT NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, PRIMARY KEY(key))` |
| `goose_db_version` | `109` | `CREATE TABLE goose_db_version (id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE, version_id integer NOT NULL, is_applied integer NOT NULL, tstamp text NULL default (datetime('now')))` |
| `application_metadata` | `0` | `CREATE TABLE application_metadata (key text NOT NULL DEFAULT '', value text NOT NULL DEFAULT '', UNIQUE(key))` |
| `sqlite_sequence` | `1` | `CREATE TABLE sqlite_sequence(name,seq)` |

### 3.2 `selected_config` Live Mapping (`5` Rows) & `414` Preset Breakdown

| `vad` (int) | Enum Name | Live Selected `config_id` | Live Config Name | Total `configs` Rows | DB `schema_version` |
|---:|---|---|---|---:|---:|
| `1` | `game` | `80a769e6-3dd8-40c1-9568-b48f72b7d313` | `Marvel Rivals` | `360` | `5` |
| `2` | `chatRender` | `50fd125f-5b7e-47c8-b05e-376a0d5def68` | `Balanced` | `8` | `5` |
| `3` | `chatCapture` | `86db87da-9b56-4b92-82c0-193a5bcd0f00` | `Alias Pro - Boom Arm` | `14` | `6` |
| `4` | `media` | `289a9546-190d-4250-98fd-84281359724c` | `Movie: Immersion` | `23` | `5` |
| `5` | `aux` | `c75b5225-041c-430a-abda-dd27bbbe9485` | `Music: Bright` | `9` | `5` |

*Note on `schema_version`*: `GameConfig`/`MediaConfig`/`AuxConfig` (`V4` class hierarchy) serialize at `schema_version: 5` (since `VadConfig` base adds `globalEnableState`), `ChatRenderConfig` (`V4` -> `V5`) is at `schema_version: 5`, and `ChatCaptureConfig` upgrades v5 -> **v6** (`ChatCapture.V4Extensions.Upgrade` forces `noiseCancelingState.enabled = true`).

### 3.3 `configs.data` JSON Schema (Render v5 & Chat/Capture v5/v6)

#### A. Render Channels (`game`, `media`, `aux` — `schemaVersion: 5`, `BaseGameApoConfig`)

| JSON Field | Model Type / Structure | Semantics & Observed Values (`414`-row audit) |
|---|---|---|
| `globalEnableState` | `bool` | Master DSP bypass/enable for the channel (`true`/`false`) |
| `generalGain` | `float` | Pre-EQ general gain in dB (preset values observed: `0`) |
| `parametricEQ` | `ParametricEQ`: `{ enabled: bool, filter1..filter10: Filter }` | Each `Filter`: `{ enabled: bool, qFactor: float, frequency: float, gain: float, type: FilterType }`. Observed ranges: `frequency` `20..20000`, `gain` `-12..12`, `qFactor` `0.5..10`. |
| `bassBoostState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | Bass boost gain (`index.js` centers at `80 Hz`; presets: `-2.1..2.9`) |
| `trebleBoostState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | Treble boost gain (`index.js` centers at `8000 Hz`; presets: `-5.4..0`) |
| `voiceClarityState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | Mid/voice boost (`kSet_MidBoostFrequencyHz`, `index.js` centers at `2000 Hz`; presets: `0..2.4`) |
| `smartVolume` | `SmartVolume`: `{ enabled: bool, volumeLevel: float, loudness: LoudnessType }` | `loudness`: `"extreme"` (0) \| `"balanced"` (1) \| `"soft"` (2); `volumeLevel` presets: `0..0.9` |
| `virtualSurroundState` | `bool` | UI **"Spatial Audio"** enable/disable (also maps to `SetVirtualSurroundState` + `SetAdvancedVirtualSurroundState`) |
| `virtualSurroundChannels` | `SurroundChannels`: `{ frontLeft, frontRight, center, subWoofer, rearLeft, rearRight, sideLeft, sideRight }` | 8 virtual speaker objects, each `{ position: float, gain: float }`; defaults `position` = `30, -30, 0, 0, 150, -150, 90, -90` deg |
| `reverbGainDB` | `float` | Spatial reverb / room distance gain in dB (presets: `-12..0`, default `-6`) |
| `formFactor` | `FormFactor` | `"headphones"` (0) \| `"speakers"` (1) |

#### B. Chat Render (`chatRender` — `schemaVersion: 5`) & Mic Capture (`chatCapture` — `schemaVersion: 6`, `BaseCaptureConfig`)

| JSON Field | Model Type / Structure | UI Name & Semantics |
|---|---|---|
| `globalEnableState` | `bool` | Master DSP enable for Chat / Mic channel |
| `parametricEQ` | `ParametricEQ` (`enabled`, `filter1..filter10`) | Same 10-band `Filter` shape as Render |
| `noiseCancelingState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | **ClearCast AI Noise Cancellation** (`value` mix factor, e.g., `0.9`; defaulted `enabled: true` in `chatCapture` v6 upgrade) |
| `noiseReductionState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | Classic background **Noise Reduction** level (`0..1`) |
| `impactNoiseReductionState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | Impact / click noise reduction aggressiveness (`0..1`) |
| `noiseGateState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | Manual **Noise Gate** threshold in dB (e.g., `-60.0`) |
| `automaticNoiseGateState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | **Smart Voice / Auto Noise Gate** offset (`enabled` tracks automatic threshold) |
| `volumeStabilizerState` | `StateWithFloatValue`: `{ enabled: bool, value: float }` | **Compressor / Volume Stabilizer** level (`0..1`, `index.js`: `soundstage.volumeStabilizer.label`) |
| `acousticEchoCancelingState` | `bool` | **Acoustic Echo Cancellation (AEC)** enable flag |

---

## 4. Audio EQ Cookbook Biquad Magnitude Formulas (`Fs = 48000 Hz`)

Verified directly from two independent shipped components:
1. **Native DSP (`Sonar.APO.dll`)**: `SignalPrimitives::BiQuadParameters::GenTaps` at `0x180479c30` computes Robert Bristow-Johnson (RBJ) Audio EQ Cookbook direct-form biquad taps $(b_0, b_1, b_2, a_0, a_1, a_2)$ when the `Q`-parameterized flag (`[rdi+0x10] & 1`) is set.
2. **GG UI EQ Graph (`app/.inspect/pretty/render/835.js:968-1061`, module `5204`, `P0`)**: uses `sampleRate = 48000` (`index.js:41920`), computing the bilinear-prewarped analog prototype magnitude squared and summing `dB` across enabled bands (`513.js`). Numeric cross-checks verify that the RBJ discrete $|H(e^{j2\pi f/48000})|^2$ and `835.js` `P0` agree to $\le 3.3 \times 10^{-11}\text{ dB}$ across all 6 UI filter types.

### 4.1 Common Variables & Magnitude Formula

Given sample rate $F_s = 48000\text{ Hz}$, center/cutoff frequency $f_c\text{ (Hz)}$, gain $G_{\text{dB}}\text{ (dB)}$, quality factor $Q > 0$, and evaluation frequency $f \in [20, 20000]\text{ Hz}$:

$$\omega_0 = \frac{2\pi f_c}{48000}, \qquad \omega = \frac{2\pi f}{48000}, \qquad c_0 = \cos(\omega_0), \qquad s_0 = \sin(\omega_0)$$

$$\alpha = \frac{s_0}{2Q}, \qquad A = 10^{G_{\text{dB}} / 40}$$

For any biquad $H(z) = \frac{b_0 + b_1 z^{-1} + b_2 z^{-2}}{a_0 + a_1 z^{-1} + a_2 z^{-2}}$ evaluated at $z = e^{j\omega}$:

$$|H(e^{j\omega})|^2 = \frac{(b_0 + b_1\cos\omega + b_2\cos 2\omega)^2 + (b_1\sin\omega + b_2\sin 2\omega)^2}{(a_0 + a_1\cos\omega + a_2\cos 2\omega)^2 + (a_1\sin\omega + a_2\sin 2\omega)^2}$$

$$\text{dB}(f) = 10 \log_{10}\!\left(|H(e^{j\omega})|^2\right)$$

Equivalently (used by `835.js` for the 6 UI shapes), with prewarped normalized frequency ratio $t = \dfrac{\tan(\pi f / 48000)}{\tan(\pi f_c / 48000)}$ and analog prototype $|H_a(jt)|^2 = \dfrac{(o - Vt^2)^2 + H^2 t^2}{(c - ut^2)^2 + L^2 t^2}$:

$$\text{dB}(f) = 10 \log_{10}\!\left(\frac{(o - Vt^2)^2 + H^2 t^2}{(c - ut^2)^2 + L^2 t^2}\right)$$

### 4.2 Exact Coefficients & Magnitude Formulas for All 10 `FilterType` Variants

`SoundStage.Models.AudioSettings.Filter/FilterType` enum values (camelCase serialized JSON string, `int` enum):

| `FilterType` (JSON / Enum ID) | RBJ Taps `[b0, b1, b2, a0, a1, a2]` (`Sonar.APO.dll` `GenTaps`) | Prewarped `P0` `[o, H, V, c, L, u]` / Closed-form `dB(f)` | Notes (`414`-preset count / UI) |
|---|---|---|---|
| `"byPass"` (`ByPass = 0`) | `[1, 0, 0, 1, 0, 0]` | `[1, 0, 0, 1, 0, 0]` $\implies \text{dB}(f) = 0$ | Unity pass (`0` in DB presets) |
| `"lowPass"` (`LowPass = 1`) | `[(1 - c0)/2, 1 - c0, (1 - c0)/2, 1 + α, -2 c0, 1 - α]` | `[1, 0, 0, 1, 1/Q, 1]` $\implies 10\log_{10}\!\left(\dfrac{1}{(1-t^2)^2 + t^2/Q^2}\right)$ | `5` uses in DB; in UI `835.js` |
| `"highPass"` (`HighPass = 2`) | `[(1 + c0)/2, -(1 + c0), (1 + c0)/2, 1 + α, -2 c0, 1 - α]` | `[0, 0, 1, 1, 1/Q, 1]` $\implies 10\log_{10}\!\left(\dfrac{t^4}{(1-t^2)^2 + t^2/Q^2}\right)$ | `73` uses in DB; in UI `835.js` |
| `"bandPassPeakQ"` (`BandPassPeakQ = 3`) | `[s0/2, 0, -s0/2, 1 + α, -2 c0, 1 - α]` (note $s_0/2 = Q\alpha$) | $10\log_{10}\!\left(\dfrac{Q^2 \alpha^2 (1 - \cos 2\omega)^2 + Q^2 \alpha^2 \sin^2 2\omega}{(a_0 + a_1\cos\omega + a_2\cos 2\omega)^2 + (a_1\sin\omega + a_2\sin 2\omega)^2}\right)$ = $10\log_{10}\!\left(\dfrac{t^2}{(1-t^2)^2 + t^2/Q^2}\right)$ (peak $20\log_{10} Q$) | Constant skirt gain; in `Sonar.APO.dll` (`0` uses in DB; not in UI `835.js`) |
| `"bandPassPeak0dB"` (`BandPassPeak0dB = 4`) | `[α, 0, -α, 1 + α, -2 c0, 1 - α]` | $10\log_{10}\!\left(\dfrac{t^2/Q^2}{(1-t^2)^2 + t^2/Q^2}\right)$ (peak `0 dB` at $f=f_c$) | Constant 0 dB peak; in `Sonar.APO.dll` (`0` uses in DB; not in UI `835.js`) |
| `"notchFilter"` (`NotchFilter = 5`) | `[1, -2 c0, 1, 1 + α, -2 c0, 1 - α]` | `[1, 0, 1, 1, 1/Q, 1]` $\implies 10\log_{10}\!\left(\dfrac{(1-t^2)^2}{(1-t^2)^2 + t^2/Q^2}\right)$ | `1` use in DB; UI `835.js` clamps min bin to `-100 dB` |
| `"allPass"` (`AllPass = 6`) | `[1 - α, -2 c0, 1 + α, 1 + α, -2 c0, 1 - α]` | $|H(e^{j\omega})|^2 = 1 \implies \text{dB}(f) = 0\ \forall f$ | Phase-only filter (`0` uses in DB; UI fallback `0 dB`) |
| `"peakingEQ"` (`PeakingEQ = 7`) | `[1 + αA, -2 c0, 1 - αA, 1 + α/A, -2 c0, 1 - α/A]` | `[1, A/Q, 1, 1, 1/(AQ), 1]` $\implies 10\log_{10}\!\left(\dfrac{(1-t^2)^2 + (At/Q)^2}{(1-t^2)^2 + (t/(AQ))^2}\right)$ | `3958` uses in DB; in UI `835.js` |
| `"lowShelving"` (`LowShelving = 8`) | `b0 = A((A+1) - (A-1)c0 + 2√A α)`<br>`b1 = 2A((A-1) - (A+1)c0)`<br>`b2 = A((A+1) - (A-1)c0 - 2√A α)`<br>`a0 = (A+1) + (A-1)c0 + 2√A α`<br>`a1 = -2((A-1) + (A+1)c0)`<br>`a2 = (A+1) + (A-1)c0 - 2√A α` | `[A², A√A/Q, A, 1, √A/Q, A]` $\implies 10\log_{10}\!\left(\dfrac{(A^2-At^2)^2 + A^3 t^2/Q^2}{(1-At^2)^2 + A t^2/Q^2}\right)$ | `28` uses in DB; in UI `835.js` |
| `"highShelving"` (`HighShelving = 9`) | `b0 = A((A+1) + (A-1)c0 + 2√A α)`<br>`b1 = -2A((A-1) + (A+1)c0)`<br>`b2 = A((A+1) + (A-1)c0 - 2√A α)`<br>`a0 = (A+1) - (A-1)c0 + 2√A α`<br>`a1 = 2((A-1) - (A+1)c0)`<br>`a2 = (A+1) - (A-1)c0 - 2√A α` | `[A, A√A/Q, A², A, √A/Q, 1]` $\implies 10\log_{10}\!\left(\dfrac{(A-A^2 t^2)^2 + A^3 t^2/Q^2}{(A-t^2)^2 + A t^2/Q^2}\right)$ | `75` uses in DB; in UI `835.js` |

### 4.3 Composite EQ Curve Summation & Boost Filters

- When `parametricEQ.enabled === true` (and `globalEnableState === true`), the total parametric EQ response in dB at frequency $f$ is the linear sum of individual band dB responses for all bands $k \in \{1..10\}$ where `filter_k.enabled === true` (and $f_c < F_s/2 = 24000\text{ Hz}$, $Q > 0$):
  $$\text{dB}_{\text{EQ}}(f) = \sum_{\substack{k=1 \\ \text{filter}_k.\text{enabled}}}^{10} \text{dB}_k(f)$$
- On render channels, the UI also layers the three quick boost sliders (`bassBoostState` centered at `80 Hz`, `voiceClarityState` at `2000 Hz`, `trebleBoostState` at `8000 Hz`) into the composite frequency-response visualization when `boostSettings` are active (`index.js:41468-41474`).
