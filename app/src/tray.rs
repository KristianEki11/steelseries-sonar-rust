#![allow(dead_code)]
//! Windows system tray integration for SteelSeries GG — Sonar.
//!
//! Creates a crisp 32x32 programmatic Sonar orange wave tray icon with a context menu
//! (`Open Sonar`, channel tabs, `Mute Master`, `Quit Sonar`) and wakes a hidden
//! eframe viewport immediately on Open/Tab actions.

use std::sync::{Arc, Mutex};
use std::time::Duration;
use tray_icon::menu::{Menu, MenuEvent, MenuId, MenuItem, PredefinedMenuItem};
use tray_icon::{Icon, MouseButton, MouseButtonState, TrayIcon, TrayIconBuilder, TrayIconEvent};
use windows::core::{HSTRING, PCWSTR};
use windows::Win32::Foundation::{HWND, LPARAM, WPARAM};
use windows::Win32::UI::WindowsAndMessaging::{
    FindWindowW, GetWindowThreadProcessId, PostMessageW, SetForegroundWindow, ShowWindow,
    SW_RESTORE, SW_SHOW, WM_CLOSE,
};

const ID_OPEN: &str = "sonar.tray.open";
const ID_MIXER: &str = "sonar.tray.tab.mixer";
const ID_GAME: &str = "sonar.tray.tab.game";
const ID_CHAT: &str = "sonar.tray.tab.chat";
const ID_MEDIA: &str = "sonar.tray.tab.media";
const ID_AUX: &str = "sonar.tray.tab.aux";
const ID_MIC: &str = "sonar.tray.tab.mic";
const ID_MUTE_MASTER: &str = "sonar.tray.mute_master";
const ID_QUIT: &str = "sonar.tray.quit";

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum TrayAction {
    Open,
    SelectTab(&'static str),
    ToggleMuteMaster,
    Quit,
}

pub struct SonarTray {
    _tray_icon: TrayIcon,
    mute_item: MenuItem,
    queue: Arc<Mutex<Vec<TrayAction>>>,
}

impl SonarTray {
    /// Create the Windows system tray icon and install non-blocking event handlers.
    /// Returns `None` gracefully if the tray subsystem or window message loop is unavailable.
    pub fn install(
        ctx: egui::Context,
        on_quit: Arc<dyn Fn() + Send + Sync>,
    ) -> Option<Self> {
        let icon = build_sonar_icon().ok()?;

        let open_item = MenuItem::with_id(ID_OPEN, "Open Sonar", true, None);
        let mixer_item = MenuItem::with_id(ID_MIXER, "Mixer", true, None);
        let game_item = MenuItem::with_id(ID_GAME, "Game", true, None);
        let chat_item = MenuItem::with_id(ID_CHAT, "Chat", true, None);
        let media_item = MenuItem::with_id(ID_MEDIA, "Media", true, None);
        let aux_item = MenuItem::with_id(ID_AUX, "Aux", true, None);
        let mic_item = MenuItem::with_id(ID_MIC, "Mic", true, None);
        let mute_item = MenuItem::with_id(ID_MUTE_MASTER, "Mute Master", true, None);
        let quit_item = MenuItem::with_id(ID_QUIT, "Quit Sonar", true, None);

        let sep1 = PredefinedMenuItem::separator();
        let sep2 = PredefinedMenuItem::separator();
        let sep3 = PredefinedMenuItem::separator();

        let menu = Menu::new();
        menu.append_items(&[
            &open_item,
            &sep1,
            &mixer_item,
            &game_item,
            &chat_item,
            &media_item,
            &aux_item,
            &mic_item,
            &sep2,
            &mute_item,
            &sep3,
            &quit_item,
        ])
        .ok()?;

        let tray_icon = TrayIconBuilder::new()
            .with_tooltip("SteelSeries GG — Sonar")
            .with_icon(icon)
            .with_menu(Box::new(menu))
            .with_menu_on_left_click(false)
            .build()
            .ok()?;

        let queue: Arc<Mutex<Vec<TrayAction>>> = Arc::new(Mutex::new(Vec::new()));

        {
            let q = Arc::clone(&queue);
            let ctx_tray = ctx.clone();
            TrayIconEvent::set_event_handler(Some(move |event: TrayIconEvent| {
                let should_open = matches!(
                    event,
                    TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state: MouseButtonState::Up,
                        ..
                    } | TrayIconEvent::DoubleClick {
                        button: MouseButton::Left,
                        ..
                    }
                );
                if should_open {
                    push_action(&q, TrayAction::Open);
                    wake_viewport(&ctx_tray, true);
                }
            }));
        }

        {
            let q = Arc::clone(&queue);
            let ctx_menu = ctx;
            let on_quit_cb = Arc::clone(&on_quit);
            MenuEvent::set_event_handler(Some(move |event: MenuEvent| {
                if let Some(action) = action_for_menu_id(event.id()) {
                    let is_quit = action == TrayAction::Quit;
                    let wake_visible = matches!(
                        action,
                        TrayAction::Open | TrayAction::SelectTab(_) | TrayAction::Quit
                    );
                    push_action(&q, action);
                    wake_viewport(&ctx_menu, wake_visible);

                    if is_quit {
                        let cb = Arc::clone(&on_quit_cb);
                        std::thread::Builder::new()
                            .name("sonar-tray-quit".into())
                            .spawn(move || {
                                // Watchdog ensures process always terminates even if COM/driver blocks.
                                std::thread::spawn(|| {
                                    std::thread::sleep(Duration::from_millis(1800));
                                    std::process::exit(0);
                                });
                                (cb)();
                                if let Some(hwnd) = find_app_hwnd() {
                                    unsafe {
                                        let _ = PostMessageW(hwnd, WM_CLOSE, WPARAM(0), LPARAM(0));
                                    }
                                }
                                std::process::exit(0);
                            })
                            .ok();
                    }
                }
            }));
        }

        Some(Self {
            _tray_icon: tray_icon,
            mute_item,
            queue,
        })
    }

    /// Drain pending tray actions queued since the last UI frame.
    pub fn poll_actions(&self) -> Vec<TrayAction> {
        let Ok(mut guard) = self.queue.lock() else {
            return Vec::new();
        };
        std::mem::take(&mut *guard)
    }

    /// Update the Master mute item label (`"Mute Master"` / `"Unmute Master"`).
    pub fn set_master_muted(&self, muted: bool) {
        self.mute_item
            .set_text(if muted { "Unmute Master" } else { "Mute Master" });
    }
}

fn push_action(queue: &Arc<Mutex<Vec<TrayAction>>>, action: TrayAction) {
    if let Ok(mut guard) = queue.lock() {
        guard.push(action);
    }
}

fn find_app_hwnd() -> Option<HWND> {
    let title = HSTRING::from("SteelSeries GG — Sonar");
    let hwnd = unsafe { FindWindowW(PCWSTR::null(), PCWSTR(title.as_ptr())) }.ok()?;
    if hwnd.0.is_null() {
        return None;
    }
    let mut pid = 0u32;
    unsafe { GetWindowThreadProcessId(hwnd, Some(&mut pid)) };
    if pid == std::process::id() {
        Some(hwnd)
    } else {
        None
    }
}

fn wake_viewport(ctx: &egui::Context, show_window: bool) {
    if show_window {
        if let Some(hwnd) = find_app_hwnd() {
            unsafe {
                let _ = ShowWindow(hwnd, SW_SHOW);
                let _ = ShowWindow(hwnd, SW_RESTORE);
                let _ = SetForegroundWindow(hwnd);
            }
        }
        ctx.send_viewport_cmd(egui::ViewportCommand::Visible(true));
        ctx.send_viewport_cmd(egui::ViewportCommand::Minimized(false));
        ctx.send_viewport_cmd(egui::ViewportCommand::Focus);
    }
    ctx.request_repaint();
}

fn action_for_menu_id(id: &MenuId) -> Option<TrayAction> {
    match id.0.as_str() {
        ID_OPEN => Some(TrayAction::Open),
        ID_MIXER => Some(TrayAction::SelectTab("mixer")),
        ID_GAME => Some(TrayAction::SelectTab("game")),
        ID_CHAT => Some(TrayAction::SelectTab("chat")),
        ID_MEDIA => Some(TrayAction::SelectTab("media")),
        ID_AUX => Some(TrayAction::SelectTab("aux")),
        ID_MIC => Some(TrayAction::SelectTab("mic")),
        ID_MUTE_MASTER => Some(TrayAction::ToggleMuteMaster),
        ID_QUIT => Some(TrayAction::Quit),
        _ => None,
    }
}

fn build_sonar_icon() -> Result<Icon, tray_icon::BadIcon> {
    let rgba = render_sonar_icon_rgba(32);
    Icon::from_rgba(rgba, 32, 32)
}

/// Render a crisp `size x size` RGBA8888 Sonar orange wave emblem (`#FC4C02`)
/// on a dark `#171F24` rounded square using 4x4 supersampling.
pub fn render_sonar_icon_rgba(size: u32) -> Vec<u8> {
    let mut out = vec![0u8; (size * size * 4) as usize];
    let s = size as f32;
    let center = s * 0.5;
    let half_box = s * 0.45; // ~14.4 px on 32x32
    let corner_r = s * 0.19; // ~6.0 px rounded corner

    // Emblem radii scaled relative to 32px
    let dot_r = s * 0.068;
    let inner_r = s * 0.175;
    let outer_r = s * 0.315;
    let half_stroke = s * 0.036;

    for y in 0..size {
        for x in 0..size {
            let mut acc_r = 0.0_f32;
            let mut acc_g = 0.0_f32;
            let mut acc_b = 0.0_f32;
            let mut acc_a = 0.0_f32;

            for sy in 0..4 {
                for sx in 0..4 {
                    let px = x as f32 + (sx as f32 + 0.5) * 0.25;
                    let py = y as f32 + (sy as f32 + 0.5) * 0.25;

                    let sdf_bg = rounded_box_sdf(px - center, py - center, half_box, corner_r);
                    if sdf_bg > 0.0 {
                        continue;
                    }

                    let (r, g, b) = if is_sonar_wave_sample(
                        px - center,
                        py - center,
                        dot_r,
                        inner_r,
                        outer_r,
                        half_stroke,
                    ) {
                        (252.0, 76.0, 2.0) // #FC4C02 Brand Orange
                    } else if sdf_bg > -1.1 {
                        (45.0, 52.0, 61.0) // #2D343D crisp border
                    } else {
                        (23.0, 31.0, 36.0) // #171F24 GG dark tile
                    };

                    acc_r += r;
                    acc_g += g;
                    acc_b += b;
                    acc_a += 255.0;
                }
            }

            let idx = ((y * size + x) * 4) as usize;
            if acc_a > 0.0 {
                let hits = acc_a / 255.0;
                out[idx] = (acc_r / hits).round().clamp(0.0, 255.0) as u8;
                out[idx + 1] = (acc_g / hits).round().clamp(0.0, 255.0) as u8;
                out[idx + 2] = (acc_b / hits).round().clamp(0.0, 255.0) as u8;
                out[idx + 3] = (acc_a / 16.0).round().clamp(0.0, 255.0) as u8;
            }
        }
    }
    out
}

fn rounded_box_sdf(dx: f32, dy: f32, half_extent: f32, radius: f32) -> f32 {
    let qx = dx.abs() - (half_extent - radius);
    let qy = dy.abs() - (half_extent - radius);
    let outside = (qx.max(0.0) * qx.max(0.0) + qy.max(0.0) * qy.max(0.0)).sqrt();
    let inside = qx.max(qy).min(0.0);
    outside + inside - radius
}

fn is_sonar_wave_sample(
    dx: f32,
    dy: f32,
    dot_r: f32,
    inner_r: f32,
    outer_r: f32,
    half_stroke: f32,
) -> bool {
    let dist = (dx * dx + dy * dy).sqrt();
    if dist <= dot_r {
        return true;
    }

    // Screen-space angle in [0, 360) degrees: 0 = right, 90 = down, 180 = left, 270 = up.
    let mut deg = dy.atan2(dx).to_degrees();
    if deg < 0.0 {
        deg += 360.0;
    }

    let on_inner = (dist - inner_r).abs() <= half_stroke
        && ((deg >= 180.0 && deg <= 270.0) || (deg >= 0.0 && deg <= 90.0));
    let on_outer = (dist - outer_r).abs() <= half_stroke
        && ((deg >= 180.0 && deg <= 292.0) || (deg >= 0.0 && deg <= 112.0));

    on_inner || on_outer
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn programmatic_icon_is_32x32_rgba_with_orange_emblem() {
        let rgba = render_sonar_icon_rgba(32);
        assert_eq!(rgba.len(), 32 * 32 * 4);

        // Center pixel must be Sonar orange (#FC4C02)
        let center_idx = ((16 * 32 + 16) * 4) as usize;
        assert_eq!(rgba[center_idx], 252);
        assert_eq!(rgba[center_idx + 1], 76);
        assert_eq!(rgba[center_idx + 2], 2);
        assert_eq!(rgba[center_idx + 3], 255);

        // Outer corner (0, 0) must be transparent outside the rounded square
        assert_eq!(rgba[3], 0);

        assert!(build_sonar_icon().is_ok());
    }

    #[test]
    fn menu_ids_map_to_expected_actions() {
        assert_eq!(
            action_for_menu_id(&MenuId::new(ID_OPEN)),
            Some(TrayAction::Open)
        );
        assert_eq!(
            action_for_menu_id(&MenuId::new(ID_GAME)),
            Some(TrayAction::SelectTab("game"))
        );
        assert_eq!(
            action_for_menu_id(&MenuId::new(ID_MUTE_MASTER)),
            Some(TrayAction::ToggleMuteMaster)
        );
        assert_eq!(
            action_for_menu_id(&MenuId::new(ID_QUIT)),
            Some(TrayAction::Quit)
        );
    }
}
