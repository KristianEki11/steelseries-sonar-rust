#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
//! SteelSeries GG — Sonar rebuilt in Rust (`eframe`/`egui`).
//!
//! Launches directly into the Sonar audio mixer, channel DSP/EQ editors, and
//! Sonar engine settings while hydrating presets read-only from `database.db`
//! and syncing live with `SteelSeriesSonar.exe` when running.

mod engine;
mod model;
mod shot;
mod store;
mod theme;
mod ui;

use ui::{ActiveTab, SonarApp, MIN_SIZE, WINDOW_SIZE};

fn main() -> eframe::Result<()> {
    let mut shot_path: Option<std::path::PathBuf> = None;
    let mut initial_tab = ActiveTab::Mixer;
    let mut mode_override = None;
    let mut state_override: Option<String> = None;

    let mut args = std::env::args().skip(1);
    while let Some(a) = args.next() {
        if a == "--disable-vads" {
            store::wasapi::disable_all_sonar_vads();
            return Ok(());
        } else if a == "--install-drivers" {
            if let Err(e) = engine::paths::install_bundled_drivers() {
                eprintln!("Driver installation failed: {e}");
                std::process::exit(1);
            }
            return Ok(());
        } else if a == "--screenshot" {
            shot_path = args.next().map(std::path::PathBuf::from);
        } else if let Some(rest) = a.strip_prefix("--screenshot=") {
            shot_path = Some(std::path::PathBuf::from(rest));
        } else if a == "--tab" {
            if let Some(val) = args.next() {
                let (t, m) = ActiveTab::from_cli_arg(&val);
                initial_tab = t;
                mode_override = m;
            }
        } else if let Some(rest) = a.strip_prefix("--tab=") {
            let (t, m) = ActiveTab::from_cli_arg(rest);
            initial_tab = t;
            mode_override = m;
        } else if a == "--state" {
            if let Some(val) = args.next() {
                state_override = Some(val);
            }
        } else if let Some(rest) = a.strip_prefix("--state=") {
            state_override = Some(rest.to_string());
        }
    }

    let options = eframe::NativeOptions {
        viewport: egui::ViewportBuilder::default()
            .with_inner_size(WINDOW_SIZE)
            .with_min_inner_size(MIN_SIZE)
            .with_decorations(false)
            .with_resizable(true)
            .with_title("SteelSeries GG — Sonar")
            .with_active(shot_path.is_none())
            .with_window_level(if shot_path.is_some() {
                egui::WindowLevel::AlwaysOnBottom
            } else {
                egui::WindowLevel::Normal
            })
            .with_visible(shot_path.is_none()),
        ..Default::default()
    };

    let shotter = shot_path.map(shot::Shotter::new);

    eframe::run_native(
        "SteelSeries GG — Sonar",
        options,
        Box::new(move |cc| {
            theme::configure_fonts(&cc.egui_ctx);
            theme::apply(&cc.egui_ctx);
            let is_shot = shotter.is_some();
            let tray = if !is_shot {
                crate::store::tray::SonarTray::install(cc.egui_ctx.clone())
            } else {
                None
            };
            let mut app = SonarApp::new(
                shotter,
                tray,
                initial_tab,
                mode_override,
                !is_shot,
            );
            app.store.set_repaint_ctx(cc.egui_ctx.clone());
            app.apply_cli_state(&cc.egui_ctx, state_override);
            Ok(Box::new(app))
        }),
    )
}
