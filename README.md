# SteelSeries Sonar — Native Rust Rebuild

Aplikasi desktop mandiri berbasis **Rust** (`eframe` / `egui`) yang mereplikasi antarmuka dan mesin audio **SteelSeries GG — Sonar** secara penuh tanpa memerlukan `SteelSeriesGG.exe`, daemon `.NET` `SteelSeriesSonar.exe`, atau folder instalasi SteelSeries GG asli.

---

## Fitur Utama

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

---

## Instalasi (Windows 10/11 x64)

1. Unduh **`Sonar-v1.0.0-Setup.exe`** dari halaman [GitHub Releases](https://github.com/KristianEki11/steelseries-sonar-rust/releases).
2. Jalankan `Sonar-v1.0.0-Setup.exe`:
   - Meng-install aplikasi ke `%LOCALAPPDATA%\Programs\Sonar`
   - Membuat shortcut di Desktop & Start Menu serta mendaftarkan `Uninstall.exe`
   - Secara otomatis meng-install driver WHQL Sonar Virtual Audio & APO bawaan jika belum terpasang di sistem (membutuhkan izin UAC Administrator).

*(Alternatif portabel: unduh `Sonar-v1.0.0-Portable.zip`, ekstrak, lalu jalankan `Install-Sonar.bat` atau `sonar.exe` langsung.)*

---

## Build dari Source

### Prasyarat
- Windows 10/11 (x64)
- [Rust toolchain](https://rustup.rs/) (`cargo`)
- Windows 10/11 SDK (`rc.exe` untuk resource ikon)
- [NSIS 3.x](https://nsis.sourceforge.io/) *(opsional, untuk membangun `Sonar-v1.0.0-Setup.exe`)*

### Perintah Build & Test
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

## Struktur Proyek

```text
app/
├── assets/          # Ikon aplikasi & resource Win32 (.ico, .png, .rc)
├── build.rs         # Embed ikon PE ke sonar.exe via Windows SDK rc.exe
├── installer.nsi    # Skrip NSIS installer & uninstaller
├── package_standalone.ps1
├── runtime/         # Bundel driver WHQL (vad, apoDriverPackage), database.db, audio_samples/*.ogg
└── src/
    ├── engine/      # NativeSonarEngine (COM APO, mic pipe, policy routing, SQLite, samples)
    ├── ui/          # Antarmuka egui (Mixer, Channel EQ, Settings, Device Manager)
    ├── main.rs      # Entry point, CLI flags (--install-drivers, --disable-vads, --screenshot)
    ├── store.rs     # State aplikasi & sinkronisasi UI/engine
    ├── tray.rs      # Integrasi system tray Windows
    └── wasapi.rs    # Enumerasi endpoint WASAPI, sesi audio, dan peak meter
```
