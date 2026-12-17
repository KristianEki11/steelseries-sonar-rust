#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
//! SteelSeries GG — Sonar rebuilt in Rust (`eframe`/`egui`).
//!
//! Launches directly into the Sonar audio mixer, channel DSP/EQ editors, and
//! built-in native COM/WASAPI/SQLite audio engine.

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

    let mut viewport = egui::ViewportBuilder::default()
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
        .with_visible(shot_path.is_none());

    if let Some(icon) = load_window_icon() {
        viewport = viewport.with_icon(std::sync::Arc::new(icon));
    }

    let options = eframe::NativeOptions {
        viewport,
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
            let mut app = SonarApp::new(
                shotter,
                None,
                initial_tab,
                mode_override,
                !is_shot,
            );
            if !is_shot {
                let quit_hook = app.store.build_quit_hook();
                app.tray = crate::store::tray::SonarTray::install(cc.egui_ctx.clone(), quit_hook);
            }
            app.store.set_repaint_ctx(cc.egui_ctx.clone());
            app.apply_cli_state(&cc.egui_ctx, state_override);
            Ok(Box::new(app))
        }),
    )
}

fn load_window_icon() -> Option<egui::IconData> {
    let bytes = include_bytes!("../assets/sonar_negative_64.png");
    let img = image::load_from_memory(bytes).ok()?.into_rgba8();
    let (width, height) = img.dimensions();
    Some(egui::IconData {
        rgba: img.into_raw(),
        width,
        height,
    })
}
