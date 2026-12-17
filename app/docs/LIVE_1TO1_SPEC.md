# SteelSeries GG Sonar — Live 1:1 Capture Diff & Rust Conversion Spec

> **Ground-Truth Basis:** 50 live captures (`2660x1575` physical px = `1520x900` @ `1.75` DPI) of the real `SteelSeriesGGClient.exe` in `reference/live_captures/`, cross-checked against `app/.inspect/pretty/render/{index,68,122,249}.js` and prior Rust screenshots (`verify_*.png`).

---

## 1. Live Capture Index (`reference/live_captures/`)

- **Mixer & Shell**: `01_mixer_classic_idle.png`, `02a..02c_titlebar_hover_*.png`, `03_mixer_overflow_menu.png`, `03b_overflow_hover.png`, `04_mixer_preset_dropdown.png`, `05a_mixer_device_dropdown_game.png`, `05b_mixer_device_dropdown_mic.png`, `06a_fader_hover.png`, `06b_fader_drag.png`, `06c_mute_clicked.png`, `07_mixer_inline_editor_master.png`, `08_mixer_inline_editor_game.png`, `09a_media_editor.png`, `09_mixer_disable_channel_modal.png`, `10_mixer_apps_learn_more_modal.png`, `11a_chatmix_hover.png`, `12_mixer_streamer_mode.png`, `13_mixer_streamer_inline_editors.png`.
- **Per-Channel DSP Tabs**: `16_game_tab_top.png`, `17_game_eq_band_hover.png`, `18_game_eq_expanded_table.png`, `19a_eq_card_menu.png`, `19b_eq_help_tooltip.png`, `20a_preset_more_menu.png`, `20b_preset_browser_modal.png`, `21_game_tab_scrolled_a.png`, `21c_game_tab_bottom.png`, `23_chat_tab_top.png`, `24_chat_tab_scrolled_a.png`, `25_media_tab.png`, `26_aux_tab.png`, `27_mic_tab_top.png`, `28_mic_tab_scrolled_a.png`.
- **Device Manager & Settings**: `29_settings_backup_device_switch_output.png`, `31_settings_shortcuts.png`, `32_settings_overlays.png`.

---

## 2. Exact Live-vs-Rust Diff & 1:1 Conversion Spec

### 2.1 Backend & Physical Device Routing (`@backend`: `src/store.rs`, `src/sonar_api.rs`)
1. **No Sonar VAD as Physical Device** (`01_mixer_classic_idle.png` vs `verify_mixer.png`):
   - Live GG shows `Speakers (Realtek(R)... 100%` on `GAME/CHAT/MEDIA/AUX` and `Microphone Array (2- Inte... 90%` on `MIC`.
   - Ensure `Store::selected_device_id_for_role`, `device_label`, and `ensure_fallback_lists_hydrated` never select or display a Sonar VAD (`is_vad == true` or `"Sonar -"` / `"SteelSeries Sonar"`).
2. **Favorites Ordering** (`16_game_tab_top.png` vs `verify_game.png`):
   - Live GG renders Favorites **ascending** by `favoritePosition` (`0..8`) left-to-right (`Marvel Rivals`, `Sons Of The Forest`, `Valorant Pro Preset`, `007 First Light`).

### 2.2 Theme, Icons & Widgets (`@theme-ux`: `src/theme.rs`, `src/icons.rs`, `src/widgets.rs`)
1. **Solid Preset Badge (`icons.rs`)**: Row 2 `PRESETS` icon on Mixer must be a solid `#5168F4` filled circle with white preset swirl inside (`01_mixer_classic_idle.png`), not a bare colored outline.
2. **Mute Button (`widgets.rs`)**: Muted state (`06c_mute_clicked.png`) uses `1px solid #FF5359` border + `#FF5359` speaker-X icon on dark `#222931` background (no solid red fill).
3. **EQ Tooltip & Q-Handles (`widgets.rs` / `eq_graph.rs`)**:
   - Tooltip (`17_game_eq_band_hover.png`): `69px` tall, `#161A1F` bg, `#BDC6E1` text; Row 1 = `[colored dot] Enabled` + `[filter icon] Peaking EQ`; Row 2 = `5.0 dB / Gain`, `60.0 Hz / Freq`, `0.679 / Q`.
   - `qHandles` & single-band fill appear **only** when a band is hovered/selected (`16` has neither at idle), and the single-band fill under the curve is **5% opacity** (`alpha = 0.05`), not heavy purple!

### 2.3 Mixer & Shell (`@mixer-shell`: `src/main.rs`, `src/shot.rs`, `src/ui/mod.rs`, `src/ui/mixer.rs`)
1. **Row 3 Devices**: Show unlinked chain-with-slash icon before `Speakers (Realtek(R)...` on output channels when `!store.link_all_enabled`; omit icon on `MIC` (`01_mixer_classic_idle.png`).
2. **Preset & Device Dropdowns (`04`, `05a`, `05b`)**:
   - Preset popup (`#222931`): `"Favorites"` header, `#5168F4` circle icon + preset name rows, full-width `#5168F4` `"Browse"` button.
   - Device popup (`#222931`): `"GAME OUTPUT"` / `"MIC INPUT"` header, `6-dot` drag handle + device name, `"EXCLUDED DEVICES"` (`"No device"`), full-width `#5168F4` `"Device Manager"` button.
3. **Inline `EditorPanel` (`07`, `08`, `09a`, `13`)**:
   - Classic `MASTER`: `SHORTCUTS (i)` + `48% 48%` grid (`vol-`, `vol+`, full-width `mute`).
   - Classic `GAME/CHAT/MEDIA/AUX/MIC`: `SHORTCUTS (i)` + `48% 48%` grid (`prev`, `next`, `vol-`, `vol+`, full-width `mute`) + full-width `#E84D53` `"Disable channel"` button (`32px` tall) on disableable channels.
   - Streamer `MASTER` (`13`): `DEVICES` (`PERSONAL MIX` + `100%`, `STREAM MIX` + `100%`, `MIC INPUT` + `90%`) + `SHORTCUTS (i)` `Personal | Stream` 2-col grid.
   - Streamer `GAME/CHAT/MEDIA/AUX/MIC` (`13`): `FORMAT` (`Hi-Res 24 bit / 96 kHz`), `ADD TO` (`Add to personal mix` / `Add to stream mix` `#5168F4` checkboxes), `SHORTCUTS (i)` `Personal | Stream` 2-col grid.
4. **Modals (`09`, `10`)**:
   - `Disable channel`: `"WARNING"` modal with 4 bullet points + `"Cancel"` / `#E84D53` `"Disable"`.
   - `Learn More`: 2-pane modal (left illustration, right `"Assign your apps like a pro"`, `"Learn More ↗"`, `#5168F4` `"I got it"`).

### 2.4 DSP Tabs, EQ & Settings (`@dsp-settings`: `src/ui/channel_tab.rs`, `src/ui/eq_graph.rs`, `src/ui/settings.rs`)
1. **Favorites & Preset Card (`16`, `20a`, `20b`)**:
   - Render Favorites **left-to-right** (`0..8`) with active channel-colored bottom bar on the selected tile.
   - Preset card has share icon (`<`), favorite star, `...` menu (`Modify / Reset / Duplicate / Delete`), and magnifying-glass `Browse` button opening the inline `BROWSE` grid (`All | SteelSeries | Favorites | My presets | New`, `+ Add New`, `Search`).
2. **EQ Graph (`16`, `17`, `18`)**:
   - **No** `qHandles` and **no** shaded band fill at idle (`16`). Show `qHandles`, `5%` opacity single-band fill (`bandMarkerGainColorZone`), and `69px` tooltip (`17`) only on band hover/drag/active selection.
   - `[▼]` button on the right of `SUB BASS .. HIGHS` opens the **Label Preset** dropdown (`Apex Legends .. Valorant`, `18_game_eq_expanded_table.png`).
3. **ClearCast AI & Comms (`24`, `28`)**:
   - Multi-color animated waveform + `Min .. Max` slider; `NOISE REDUCTION` displays `"Disabled while ClearCast AI noise cancellation is active"` when ClearCast AI is ON.
4. **Device Manager, Shortcuts, Overlays (`29`, `31`, `32`)**:
   - **Device Manager (`29`)**: Top channel pill tabs (`Game | Chat | Media | Aux | Mic`), `"SHOW: Only active devices | All devices"`, left `"OUTPUT DEVICE PRIORITY LIST ?"` (`CURRENT DEVICE` `#04C9AC` dot + `100%` badge, no `"Exclude"` button) & `"Use the same device on all output channels ?"` toggle, right `"CHANNEL FORMAT"` + `"SHORTCUTS ?"` cards, bottom `"BACKUP DEVICE SWITCH ?"` card with `"Manual | Auto"` toggle.
   - **Shortcuts (`31`)**: `Sonar | Sonar for Streamers` tabs, `All | Master | Game | Chat | Media | Aux | Mic` filter pills, `"Device change"` & `"Volume & mute"` rows with `"Assign Key"` buttons.
   - **Overlays (`32`)**: `"Display overlays"` & `"Display hardware triggered overlays"` toggles, 4 checkboxes (`Volume`, `Mute / Unmute`, `Multiple actions`, `Device change`), and `80px`-tall `"Overlay position"` dropdown with monitor preview icon.
