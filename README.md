# SteelSeries Sonar — Native Rust Rebuild

[English](#english) | [Bahasa Indonesia](#bahasa-indonesia)

---

## English

A self-contained native **Rust** (`eframe` / `egui`) desktop rebuild of **SteelSeries GG — Sonar**, running completely standalone without `SteelSeriesGG.exe`, the `.NET` `SteelSeriesSonar.exe` daemon, or the original SteelSeries GG installation folder.

### Key Features

- **Classic Mixer & Streamer Mode**: Supports all 6 channels (`Master`, `Game`, `Chat`, `Media`, `Aux`, `Mic`), `ChatMix` balance, and Streamer dual-mix (`Personal` / `Stream`).
- **Native DSP & Equalizer via `Sonar.APOAPI.dll` / `Sonar.APO.dll`**:
  - 10-band Parametric EQ + Bass Boost, Voice Clarity, and Treble Boost
  - Smart Volume, 7.1 Spatial Audio, and Acoustic Echo Cancellation (AEC)
  - ClearCast AI Noise Cancellation, Noise Gate, Compressor, and Mic EQ
- **Local Preset Database (414+ Built-in Presets)**:
  - Backed by local SQLite (`runtime/db/database.db`), supporting custom presets, real-time EQ editing, favorites, and persistent settings.
- **Per-App Audio Routing & Backup Device Switch**:
  - Routes applications to specific Sonar channels via Windows `AudioPolicyConfig` and automatically falls back when audio devices are unplugged or reconnected.
- **System Tray & Built-in Audio Samples**:
  - Windows system tray integration (`Open Sonar`, tab switching, `Mute Master`, `Quit Sonar`) and bundled `.ogg` audio samples for testing each channel.
- **Lightweight & Self-Contained**:
  - `sonar.exe` (~11.6 MB) + `runtime/` (~44.6 MB) with bundled WHQL-signed Virtual Audio Device (`vad`) and `apoDriverPackage` drivers.

### Installation (Windows 10/11 x64)

1. Download **`Sonar-v1.0.0-Setup.exe`** from [GitHub Releases](https://github.com/KristianEki11/steelseries-sonar-rust/releases).
2. Run `Sonar-v1.0.0-Setup.exe`:
   - Installs to `%LOCALAPPDATA%\Programs\Sonar`
   - Creates Desktop & Start Menu shortcuts and registers `Uninstall.exe`
   - Automatically installs the bundled WHQL Sonar Virtual Audio & APO drivers if not already present (requires UAC Administrator permission).

*(Portable alternative: download `Sonar-v1.0.0-Portable.zip`, extract it, and run `Install-Sonar.bat` or `sonar.exe` directly.)*

### Building from Source

#### Prerequisites
- Windows 10/11 (x64)
- [Rust toolchain](https://rustup.rs/) (`cargo`)
- Windows 10/11 SDK (`rc.exe` for embedding the executable icon)
- [NSIS 3.x](https://nsis.sourceforge.io/) *(optional, for building `Sonar-v1.0.0-Setup.exe`)*

#### Build & Test Commands
```powershell
# Run all unit tests (66 tests)
Push-Location app
cargo test

# Build release binary
cargo build --release
Pop-Location

# Package standalone folder into app\dist\
powershell -ExecutionPolicy Bypass -File app\package_standalone.ps1

# (Optional) Build NSIS installer into app\dist\Sonar-v1.0.0-Setup.exe
Push-Location app
& "C:\Program Files (x86)\NSIS\makensis.exe" installer.nsi
Pop-Location
```

---

## Bahasa Indonesia

Aplikasi desktop mandiri berbasis **Rust** (`eframe` / `egui`) yang mereplikasi antarmuka dan mesin audio **SteelSeries GG — Sonar** secara penuh tanpa memerlukan `SteelSeriesGG.exe`, daemon `.NET` `SteelSeriesSonar.exe`, atau folder instalasi SteelSeries GG asli.

### Fitur Utama

- **Mixer Klasik & Mode Streamer**: Mendukung 6 kanal (`Master`, `Game`, `Chat`, `Media`, `Aux`, `Mic`), kontrol `ChatMix`, serta dual-mix `Personal` / `Stream` pada mode Streamer.
- **DSP & Equalizer Native via `Sonar.APOAPI.dll` / `Sonar.APO.dll`**:
  - 10-band Parametric EQ + Bass Boost, Voice Clarity, dan Treble Boost
  - Smart Volume, Spatial Audio 7.1, Acoustic Echo Cancellation (AEC)
  - ClearCast AI Noise Cancellation, Noise Gate, Compressor, dan Mic EQ
- **Database Preset Lokal (414+ Preset Bawaan)**:
  - Terintegrasi dengan SQLite lokal (`runtime/db/database.db`), mendukung pembuatan preset kustom, edit EQ real-time, favorit, dan persistensi pengaturan.
- **Per-App Audio Routing & Backup Device Switch**:
  - Mengarahkan aplikasi ke kanal Sonar tertentu melalui Windows `AudioPolicyConfig` serta fallback otomatis saat perangkat audio dicabut/dipasang.
- **System Tray & Audio Sample**:
  - Integrasi system tray Windows (`Open Sonar`, pindah tab, `Mute Master`, `Quit Sonar`) dan pemutar sample `.ogg` bawaan untuk uji audio tiap kanal.
- **Ringan & Mandiri**:
  - Binary `sonar.exe` (~11.6 MB) + folder `runtime/` (~44.6 MB) dengan bundel driver WHQL Virtual Audio Device (`vad`) dan `apoDriverPackage`.

### Instalasi (Windows 10/11 x64)

1. Unduh **`Sonar-v1.0.0-Setup.exe`** dari halaman [GitHub Releases](https://github.com/KristianEki11/steelseries-sonar-rust/releases).
2. Jalankan `Sonar-v1.0.0-Setup.exe`:
   - Meng-install aplikasi ke `%LOCALAPPDATA%\Programs\Sonar`
   - Membuat shortcut di Desktop & Start Menu serta mendaftarkan `Uninstall.exe`
   - Secara otomatis meng-install driver WHQL Sonar Virtual Audio & APO bawaan jika belum terpasang di sistem (membutuhkan izin UAC Administrator).

*(Alternatif portabel: unduh `Sonar-v1.0.0-Portable.zip`, ekstrak, lalu jalankan `Install-Sonar.bat` atau `sonar.exe` langsung.)*

### Build dari Source

#### Prasyarat
- Windows 10/11 (x64)
- [Rust toolchain](https://rustup.rs/) (`cargo`)
- Windows 10/11 SDK (`rc.exe` untuk resource ikon)
- [NSIS 3.x](https://nsis.sourceforge.io/) *(opsional, untuk membangun `Sonar-v1.0.0-Setup.exe`)*

#### Perintah Build & Test
```powershell
# Jalankan seluruh unit test (66 tests)
Push-Location app
cargo test

# Build release binary
cargo build --release
Pop-Location

# Kemas folder standalone ke app\dist\
powershell -ExecutionPolicy Bypass -File app\package_standalone.ps1

# (Opsional) Buat installer NSIS ke app\dist\Sonar-v1.0.0-Setup.exe
Push-Location app
& "C:\Program Files (x86)\NSIS\makensis.exe" installer.nsi
Pop-Location
```

---

## Project Structure / Struktur Proyek

```text
app/
├── assets/          # App icons & Win32 resources (.ico, .png, .rc)
├── build.rs         # Embeds PE icon into sonar.exe via Windows SDK rc.exe
├── installer.nsi    # NSIS installer & uninstaller script
├── package_standalone.ps1
├── runtime/         # Bundled WHQL drivers (vad, apoDriverPackage), database.db, audio_samples/*.ogg
└── src/
    ├── engine/      # NativeSonarEngine (COM APO, mic pipe, policy routing, SQLite, samples)
    ├── ui/          # egui UI (Mixer, Channel EQ, Settings, Device Manager)
    ├── main.rs      # Entry point, CLI flags (--install-drivers, --disable-vads, --screenshot)
    ├── store.rs     # App state & UI/engine synchronization
    ├── tray.rs      # Windows system tray integration
    └── wasapi.rs    # WASAPI endpoint enumeration, audio sessions, and peak meters
```
