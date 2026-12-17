//! Top-level GG Sonar shell: 32px TitleBar, 72px SideNav rail, SubNav tabs,
//! `[≡]` Streamer Mode overflow menu, footer diagnostics modal, and view routing.

pub mod channel_tab;
pub mod eq_graph;
pub mod mixer;
pub mod settings;

use crate::model::Role;
use crate::store::tray::{SonarTray, TrayAction};
use crate::store::{Mode, Store};
use crate::theme::{self, icons, widgets};
use egui::{
    pos2, vec2, Align, Align2, Area, Color32, FontId, Frame, Id, Layout, Margin, Order, Rect,
    RichText, Rounding, Sense, Stroke, Ui, Vec2,
};
use std::time::Duration;

/// Default window inner size matching `1520 x 900`.
pub const WINDOW_SIZE: [f32; 2] = [1520.0, 900.0];
/// Minimum window inner size matching `[1022.0, 620.0]`.
pub const MIN_SIZE: [f32; 2] = [1022.0, 620.0];

/// Inter 600 SemiBold font helper.
pub fn semibold(size: f32) -> FontId {
    theme::font_semibold(size)
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ActiveTab {
    Mixer,
    Channel(Role),
    Settings,
}

impl ActiveTab {
    /// Parse `--tab <mixer|game|chat|media|aux|mic|streamer|settings>`.
    pub fn from_cli_arg(raw: &str) -> (Self, Option<Mode>) {
        match raw.trim().to_ascii_lowercase().as_str() {
            "mixer" | "classic" => (ActiveTab::Mixer, Some(Mode::Classic)),
            "streamer" | "stream" => (ActiveTab::Mixer, Some(Mode::Stream)),
            "game" => (ActiveTab::Channel(Role::Game), None),
            "chat" | "chatrender" => (ActiveTab::Channel(Role::ChatRender), None),
            "media" => (ActiveTab::Channel(Role::Media), None),
            "aux" => (ActiveTab::Channel(Role::Aux), None),
            "mic" | "chatcapture" => (ActiveTab::Channel(Role::ChatCapture), None),
            "settings" => (ActiveTab::Settings, None),
            _ => (ActiveTab::Mixer, None),
        }
    }
}

pub struct SonarApp {
    pub store: Store,
    pub shot: Option<crate::shot::Shotter>,
    pub tray: Option<SonarTray>,
    pub quitting: bool,
    pub active_tab: ActiveTab,
    pub last_sonar_tab: ActiveTab,
    pub mixer_state: mixer::MixerUiState,
    pub settings_state: settings::SettingsUiState,
    pub show_overflow_menu: bool,
    pub show_streamer_tutorial: bool,
    pub show_faq_modal: bool,
    pub sonar_enabled: bool,
    window_visible: bool,
    last_tray_master_muted: Option<bool>,
    mode_lock_for_shot: Option<Mode>,
}

impl SonarApp {
    pub fn new(
        shot: Option<crate::shot::Shotter>,
        tray: Option<SonarTray>,
        initial_tab: ActiveTab,
        mode_override: Option<Mode>,
        allow_embedded_host: bool,
    ) -> Self {
        let mut store = Store::load_with_options(allow_embedded_host && !cfg!(test));
        let is_shot = shot.is_some();

        if let Some(m) = mode_override {
            if is_shot {
                store.mode = m;
            } else {
                store.set_mode(m);
            }
        }

        let last_sonar_tab = match initial_tab {
            ActiveTab::Settings => ActiveTab::Mixer,
            other => other,
        };

        let master_muted = store.master.muted;
        if let Some(ref t) = tray {
            t.set_master_muted(master_muted);
        }

        Self {
            store,
            shot,
            tray,
            quitting: false,
            active_tab: initial_tab,
            last_sonar_tab,
            mixer_state: mixer::MixerUiState::default(),
            settings_state: settings::SettingsUiState::default(),
            show_overflow_menu: false,
            show_streamer_tutorial: false,
            show_faq_modal: false,
            sonar_enabled: true,
            window_visible: !is_shot,
            last_tray_master_muted: Some(master_muted),
            mode_lock_for_shot: if is_shot { mode_override } else { None },
        }
    }

    pub fn apply_cli_state(&mut self, ctx: &egui::Context, state: Option<String>) {
        let Some(raw) = state else {
            return;
        };
        let norm = raw.trim().to_ascii_lowercase();
        if norm.is_empty() {
            return;
        }
        ctx.data_mut(|d| d.insert_temp(Id::new("cli_shot_state"), norm.clone()));
        match norm.as_str() {
            "overflow-menu" => self.show_overflow_menu = true,
            "preset-popup" => self.mixer_state.open_preset_popup = Some(Role::Game),
            "device-popup" => self.mixer_state.open_device_popup = Some(Role::Game),
            "inline-editor-master" => self.mixer_state.editing_column = Some(Role::Master),
            "inline-editor-game" => self.mixer_state.editing_column = Some(Role::Game),
            "disable-modal" => {
                self.mixer_state.editing_column = Some(Role::Media);
                self.mixer_state.disable_modal_role = Some(Role::Media);
            }
            "learn-more-modal" => self.mixer_state.show_learn_more = true,
            "streamer-tutorial" => {
                self.store.mode = Mode::Stream;
                self.mode_lock_for_shot = Some(Mode::Stream);
                self.show_streamer_tutorial = true;
            }
            "sonar-off" => self.sonar_enabled = false,
            "settings-backup-output" => {
                self.settings_state.active_sub_tab = settings::SettingsSubTab::BackupDeviceSwitch;
                self.settings_state.show_capture_list = false;
                self.set_tab(ActiveTab::Settings);
            }
            "settings-backup-input" => {
                self.settings_state.active_sub_tab = settings::SettingsSubTab::BackupDeviceSwitch;
                self.settings_state.show_capture_list = true;
                self.set_tab(ActiveTab::Settings);
            }
            "settings-shortcuts" => {
                self.settings_state.active_sub_tab = settings::SettingsSubTab::Shortcuts;
                self.set_tab(ActiveTab::Settings);
            }
            "settings-overlays" => {
                self.settings_state.active_sub_tab = settings::SettingsSubTab::Overlays;
                self.set_tab(ActiveTab::Settings);
            }
            _ => {}
        }
    }

    fn set_tab(&mut self, tab: ActiveTab) {
        self.active_tab = tab;
        if tab != ActiveTab::Settings {
            self.last_sonar_tab = tab;
        }
        self.mixer_state.open_preset_popup = None;
        self.mixer_state.open_device_popup = None;
        self.mixer_state.open_app_popup = None;
    }

    fn apply_tray_actions(&mut self, ctx: &egui::Context, actions: &[TrayAction]) {
        for &action in actions {
            match action {
                TrayAction::Open => {
                    self.window_visible = true;
                    ctx.send_viewport_cmd(egui::ViewportCommand::Visible(true));
                    ctx.send_viewport_cmd(egui::ViewportCommand::Minimized(false));
                    ctx.send_viewport_cmd(egui::ViewportCommand::Focus);
                }
                TrayAction::SelectTab(name) => {
                    self.window_visible = true;
                    let target = match name {
                        "mixer" => ActiveTab::Mixer,
                        "game" => ActiveTab::Channel(Role::Game),
                        "chat" => ActiveTab::Channel(Role::ChatRender),
                        "media" => ActiveTab::Channel(Role::Media),
                        "aux" => ActiveTab::Channel(Role::Aux),
                        "mic" => ActiveTab::Channel(Role::ChatCapture),
                        "settings" => ActiveTab::Settings,
                        _ => ActiveTab::from_cli_arg(name).0,
                    };
                    self.set_tab(target);
                    ctx.send_viewport_cmd(egui::ViewportCommand::Visible(true));
                    ctx.send_viewport_cmd(egui::ViewportCommand::Minimized(false));
                    ctx.send_viewport_cmd(egui::ViewportCommand::Focus);
                }
                TrayAction::ToggleMuteMaster => {
                    self.store.toggle_mute(Role::Master);
                }
                TrayAction::Quit => {
                    self.quitting = true;
                    self.tray = None;
                    self.store.save();
                    self.store.shutdown();
                    ctx.send_viewport_cmd(egui::ViewportCommand::Visible(true));
                    ctx.send_viewport_cmd(egui::ViewportCommand::Close);
                }
            }
        }
    }

    fn draw_titlebar(&mut self, ctx: &egui::Context) {
        let is_maximized = ctx.input(|i| i.viewport().maximized.unwrap_or(false));
        egui::TopBottomPanel::top("gg_titlebar")
            .exact_height(32.0)
            .frame(
                Frame::none()
                    .fill(theme::BLACK_SECONDARY_30)
                    .inner_margin(Margin {
                        left: 15.0,
                        right: 0.0,
                        top: 0.0,
                        bottom: 0.0,
                    }),
            )
            .show(ctx, |ui| {
                let panel_rect = ui.max_rect();
                let btn_w = 48.0_f32;
                let controls_w = btn_w * 3.0;
                let drag_rect = Rect::from_min_max(
                    panel_rect.min,
                    pos2((panel_rect.right() - controls_w).max(panel_rect.left()), panel_rect.bottom()),
                );
                let drag_resp = ui.interact(
                    drag_rect,
                    Id::new("gg_titlebar_drag"),
                    Sense::click_and_drag(),
                );
                if drag_resp.drag_started_by(egui::PointerButton::Primary) {
                    ctx.send_viewport_cmd(egui::ViewportCommand::StartDrag);
                }
                if drag_resp.double_clicked() {
                    ctx.send_viewport_cmd(egui::ViewportCommand::Maximized(!is_maximized));
                }

                ui.horizontal_centered(|ui| {
                    ui.spacing_mut().item_spacing = Vec2::ZERO;

                    // Left: SteelSeries logo + #FC4C02 vertical divider + GG wordmark
                    let (logo_r, _) =
                        ui.allocate_exact_size(vec2(12.4, 12.0), Sense::hover());
                    icons::steelseries_logo(ui.painter(), logo_r, theme::GREY_SECONDARY_90);

                    ui.add_space(8.0);
                    let (div_r, _) =
                        ui.allocate_exact_size(vec2(1.0, 16.0), Sense::hover());
                    ui.painter()
                        .rect_filled(div_r, Rounding::ZERO, theme::BRAND_ORANGE);
                    ui.add_space(8.0);

                    let (gg_r, _) =
                        ui.allocate_exact_size(vec2(23.4, 12.0), Sense::hover());
                    icons::gg_wordmark(ui.painter(), gg_r, theme::GREY_SECONDARY_90);

                    // Right: Integrated Windows-style window controls (Minimize, Maximize/Restore, Close)
                    ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                        // Close (X)
                        let (close_r, close_resp) =
                            ui.allocate_exact_size(vec2(btn_w, 32.0), Sense::click());
                        if close_resp.hovered() {
                            ui.painter().rect_filled(
                                close_r,
                                Rounding::ZERO,
                                theme::SUPPORT_RED_90,
                            );
                        }
                        let close_col = if close_resp.hovered() {
                            theme::GREY_SECONDARY_90
                        } else {
                            theme::GREY_PRIMARY_40
                        };
                        icons::window_close(
                            ui.painter(),
                            Rect::from_center_size(close_r.center(), vec2(12.0, 12.0)),
                            close_col,
                        );
                        if close_resp.clicked() {
                            ctx.send_viewport_cmd(egui::ViewportCommand::Close);
                        }

                        // Maximize / Restore
                        let (max_r, max_resp) =
                            ui.allocate_exact_size(vec2(btn_w, 32.0), Sense::click());
                        if max_resp.hovered() {
                            ui.painter().rect_filled(
                                max_r,
                                Rounding::ZERO,
                                theme::PRIMARY_PURPLE_100,
                            );
                        }
                        let max_col = if max_resp.hovered() {
                            theme::GREY_SECONDARY_80
                        } else {
                            theme::GREY_PRIMARY_40
                        };
                        let max_icon_rect =
                            Rect::from_center_size(max_r.center(), vec2(14.0, 14.0));
                        if is_maximized {
                            icons::window_restore(ui.painter(), max_icon_rect, max_col);
                        } else {
                            icons::window_maximize(ui.painter(), max_icon_rect, max_col);
                        }
                        if max_resp.clicked() {
                            ctx.send_viewport_cmd(egui::ViewportCommand::Maximized(!is_maximized));
                        }

                        // Minimize (-)
                        let (min_r, min_resp) =
                            ui.allocate_exact_size(vec2(btn_w, 32.0), Sense::click());
                        if min_resp.hovered() {
                            ui.painter().rect_filled(
                                min_r,
                                Rounding::ZERO,
                                theme::PRIMARY_PURPLE_100,
                            );
                        }
                        let min_col = if min_resp.hovered() {
                            theme::GREY_SECONDARY_80
                        } else {
                            theme::GREY_PRIMARY_40
                        };
                        icons::window_minimize(
                            ui.painter(),
                            Rect::from_center_size(min_r.center(), vec2(14.0, 3.0)),
                            min_col,
                        );
                        if min_resp.clicked() {
                            ctx.send_viewport_cmd(egui::ViewportCommand::Minimized(true));
                        }
                    });
                });
            });
    }

    fn handle_borderless_resize(&self, ctx: &egui::Context) {
        if self.shot.is_some() {
            return;
        }
        let is_maximized = ctx.input(|i| i.viewport().maximized.unwrap_or(false));
        if is_maximized {
            return;
        }
        let screen = ctx.screen_rect();
        let Some(pos) = ctx.input(|i| i.pointer.hover_pos()) else {
            return;
        };
        let border = 5.0_f32;
        let left = (pos.x - screen.left()).abs() <= border;
        let right = (screen.right() - pos.x).abs() <= border;
        let top = (pos.y - screen.top()).abs() <= border;
        let bottom = (screen.bottom() - pos.y).abs() <= border;

        let dir = match (left, right, top, bottom) {
            (true, false, true, false) => Some(egui::ResizeDirection::NorthWest),
            (false, true, true, false) => Some(egui::ResizeDirection::NorthEast),
            (true, false, false, true) => Some(egui::ResizeDirection::SouthWest),
            (false, true, false, true) => Some(egui::ResizeDirection::SouthEast),
            (true, false, false, false) => Some(egui::ResizeDirection::West),
            (false, true, false, false) => Some(egui::ResizeDirection::East),
            (false, false, true, false) => Some(egui::ResizeDirection::North),
            (false, false, false, true) => Some(egui::ResizeDirection::South),
            _ => None,
        };

        if let Some(dir) = dir {
            let icon = match dir {
                egui::ResizeDirection::North | egui::ResizeDirection::South => {
                    egui::CursorIcon::ResizeVertical
                }
                egui::ResizeDirection::East | egui::ResizeDirection::West => {
                    egui::CursorIcon::ResizeHorizontal
                }
                egui::ResizeDirection::NorthWest | egui::ResizeDirection::SouthEast => {
                    egui::CursorIcon::ResizeNwSe
                }
                egui::ResizeDirection::NorthEast | egui::ResizeDirection::SouthWest => {
                    egui::CursorIcon::ResizeNeSw
                }
            };
            ctx.set_cursor_icon(icon);
            if ctx.input(|i| i.pointer.primary_pressed()) {
                ctx.send_viewport_cmd(egui::ViewportCommand::BeginResize(dir));
            }
        }
    }

    fn draw_sidenav(&mut self, ctx: &egui::Context) {
        egui::SidePanel::left("gg_sidenav")
            .exact_width(80.0)
            .resizable(false)
            .frame(
                Frame::none()
                    .fill(theme::BLACK_SECONDARY_100)
                    .inner_margin(Margin {
                        left: 4.0,
                        right: 4.0,
                        top: 4.0,
                        bottom: 12.0,
                    }),
            )
            .show(ctx, |ui| {
                ui.spacing_mut().item_spacing = vec2(0.0, 4.0);

                // Top: ONLY Sonar nav item (72x72)
                let in_device_manager = self.active_tab == ActiveTab::Settings
                    && self.settings_state.active_sub_tab
                        == settings::SettingsSubTab::BackupDeviceSwitch;
                let sonar_active = self.active_tab != ActiveTab::Settings || in_device_manager;
                let (sonar_rect, sonar_resp) =
                    ui.allocate_exact_size(vec2(72.0, 72.0), Sense::click());

                if sonar_active {
                    ui.painter().rect_filled(
                        sonar_rect,
                        Rounding::same(4.0),
                        theme::FORGE_TRANSPARENT_ENABLED,
                    );
                    let bar_rect = Rect::from_min_max(
                        sonar_rect.min,
                        pos2(sonar_rect.left() + 4.0, sonar_rect.bottom()),
                    );
                    ui.painter().rect_filled(
                        bar_rect,
                        Rounding {
                            nw: 4.0,
                            ne: 0.0,
                            sw: 4.0,
                            se: 0.0,
                        },
                        theme::BRAND_ORANGE,
                    );
                } else if sonar_resp.hovered() {
                    ui.painter().rect_filled(
                        sonar_rect,
                        Rounding::same(4.0),
                        theme::FORGE_TRANSPARENT_ENABLED,
                    );
                }

                let item_col = if sonar_active {
                    theme::GREY_PRIMARY_100
                } else {
                    theme::GREY_PRIMARY_70
                };
                let label_galley = ui.painter().layout_no_wrap(
                    "Sonar".to_string(),
                    theme::font_regular(10.0),
                    item_col,
                );
                let icon_size = 22.0;
                let icon_label_gap = 6.0;
                let group_h = icon_size + icon_label_gap + label_galley.size().y;
                let group_top = sonar_rect.center().y - group_h * 0.5;
                let icon_rect = Rect::from_center_size(
                    pos2(sonar_rect.center().x, group_top + icon_size * 0.5),
                    vec2(icon_size, icon_size),
                );
                icons::sonar_wave(ui.painter(), icon_rect, item_col);
                ui.painter().galley(
                    pos2(
                        sonar_rect.center().x - label_galley.size().x * 0.5,
                        group_top + icon_size + icon_label_gap,
                    ),
                    label_galley,
                    item_col,
                );

                if sonar_resp.hovered() {
                    ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
                }
                if sonar_resp.clicked() {
                    let target = if self.last_sonar_tab == ActiveTab::Settings {
                        ActiveTab::Mixer
                    } else {
                        self.last_sonar_tab
                    };
                    self.set_tab(target);
                }

                // Bottom: ONLY Settings gear button
                ui.with_layout(Layout::bottom_up(Align::Center), |ui| {
                    let settings_active =
                        self.active_tab == ActiveTab::Settings && !in_device_manager;
                    let (set_rect, set_resp) =
                        ui.allocate_exact_size(vec2(40.0, 40.0), Sense::click());

                    if settings_active {
                        ui.painter().rect_filled(
                            set_rect,
                            Rounding::same(4.0),
                            theme::BLACK_PRIMARY_100,
                        );
                        let bar = Rect::from_min_max(
                            set_rect.min,
                            pos2(set_rect.left() + 3.0, set_rect.bottom()),
                        );
                        ui.painter().rect_filled(
                            bar,
                            Rounding {
                                nw: 4.0,
                                ne: 0.0,
                                sw: 4.0,
                                se: 0.0,
                            },
                            theme::BRAND_ORANGE,
                        );
                    } else if set_resp.hovered() {
                        ui.painter().rect_filled(
                            set_rect,
                            Rounding::same(4.0),
                            theme::FORGE_TRANSPARENT_ENABLED,
                        );
                    }

                    let gear_col = if settings_active {
                        theme::GREY_PRIMARY_100
                    } else {
                        theme::GREY_PRIMARY_70
                    };
                    icons::settings_gear(
                        ui.painter(),
                        Rect::from_center_size(set_rect.center(), vec2(16.0, 16.0)),
                        gear_col,
                    );

                    if set_resp.hovered() {
                        ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
                    }
                    if set_resp.clicked() {
                        if settings_active && self.settings_state.active_sub_tab != settings::SettingsSubTab::BackupDeviceSwitch {
                            self.set_tab(self.last_sonar_tab);
                        } else {
                            self.settings_state.active_sub_tab = settings::SettingsSubTab::Shortcuts;
                            self.set_tab(ActiveTab::Settings);
                        }
                    }
                    set_resp.on_hover_text("Sonar Settings");
                });
            });
    }

    fn draw_subapp_header(&mut self, ui: &mut Ui) {
        ui.label(
            RichText::new("Sonar")
                .font(semibold(18.0))
                .color(theme::GREY_PRIMARY_70),
        );

        ui.add_space(24.0);
        let (div_r, _) = ui.allocate_exact_size(vec2(ui.available_width(), 2.0), Sense::hover());
        ui.painter()
            .rect_filled(div_r, Rounding::ZERO, theme::SECONDARY_TROUT_40);
        ui.add_space(16.0);
    }

    fn draw_subnav(&mut self, ui: &mut Ui) -> Option<Rect> {
        let mut menu_anchor: Option<Rect> = None;

        ui.allocate_ui_with_layout(
            vec2(ui.available_width(), 32.0),
            Layout::left_to_right(Align::Center),
            |ui| {
                ui.spacing_mut().item_spacing = Vec2::ZERO;

                // Mixer tab pill
                self.draw_nav_pill(
                    ui,
                    "Mixer",
                    ActiveTab::Mixer,
                    theme::PRIMARY_PURPLE_100,
                    theme::PRIMARY_PURPLE_50,
                    true,
                );

                ui.add_space(24.0);
                // 2x16px #434956 vertical divider
                let (div_r, _) = ui.allocate_exact_size(vec2(2.0, 16.0), Sense::hover());
                ui.painter()
                    .rect_filled(div_r, Rounding::ZERO, theme::SECONDARY_TROUT_80);
                ui.add_space(24.0);

                // Game, Chat, Media, Aux, Mic
                let channels = [
                    Role::Game,
                    Role::ChatRender,
                    Role::Media,
                    Role::Aux,
                    Role::ChatCapture,
                ];
                for (i, role) in channels.iter().copied().enumerate() {
                    if i > 0 {
                        ui.add_space(24.0);
                    }
                    let enabled = self.store.is_channel_enabled(role);
                    self.draw_nav_pill(
                        ui,
                        role.title(),
                        ActiveTab::Channel(role),
                        theme::role_color(role.into()),
                        theme::role_pill_bg(role.into()),
                        enabled,
                    );
                }

                // Right side: [≡] Streamer Mode menu button
                ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                    let (btn_rect, btn_resp) =
                        ui.allocate_exact_size(vec2(32.0, 32.0), Sense::click());
                    let bg = if self.show_overflow_menu || btn_resp.hovered() {
                        theme::FORGE_TRANSPARENT_ENABLED
                    } else {
                        Color32::TRANSPARENT
                    };
                    ui.painter()
                        .rect_filled(btn_rect, Rounding::same(4.0), bg);
                    ui.painter().rect_stroke(
                        btn_rect.shrink(0.5),
                        Rounding::same(4.0),
                        Stroke::new(1.0_f32, theme::FORGE_TRANSPARENT_BORDER),
                    );
                    icons::hamburger_menu(
                        ui.painter(),
                        Rect::from_center_size(btn_rect.center(), vec2(18.0, 18.0)),
                        theme::GREY_PRIMARY_100,
                    );
                    if btn_resp.hovered() {
                        ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
                    }
                    if btn_resp.clicked() {
                        self.show_overflow_menu = !self.show_overflow_menu;
                    }
                    btn_resp.on_hover_text("Sonar mode & options");
                    if self.show_overflow_menu {
                        menu_anchor = Some(btn_rect);
                    }
                });
            },
        );

        menu_anchor
    }

    fn draw_nav_pill(
        &mut self,
        ui: &mut Ui,
        label: &str,
        target: ActiveTab,
        active_fg: Color32,
        active_bg: Color32,
        channel_enabled: bool,
    ) {
        let selected = self.active_tab == target;
        let font = theme::font_semibold(16.0);
        let text_col = if !channel_enabled {
            theme::GREY_PRIMARY_40
        } else if selected {
            active_fg
        } else {
            theme::GREY_PRIMARY_100
        };
        let galley = ui
            .painter()
            .layout_no_wrap(label.to_string(), font, text_col);
        let pill_size = vec2(galley.size().x + 16.0, 32.0);
        let (rect, resp) = ui.allocate_exact_size(pill_size, Sense::click());

        if !channel_enabled {
            if resp.hovered() {
                ui.painter().rect_filled(
                    rect,
                    Rounding::same(4.0),
                    theme::FORGE_TRANSPARENT_ENABLED,
                );
            }
            ui.painter().rect_stroke(
                rect.shrink(1.0),
                Rounding::same(4.0),
                Stroke::new(2.0_f32, theme::SECONDARY_TROUT_60),
            );
        } else if selected {
            ui.painter()
                .rect_filled(rect, Rounding::same(4.0), active_bg);
        } else if resp.hovered() {
            ui.painter().rect_filled(
                rect,
                Rounding::same(4.0),
                theme::FORGE_TRANSPARENT_ENABLED,
            );
        }

        ui.painter().galley(
            pos2(
                rect.center().x - galley.size().x * 0.5,
                rect.center().y - galley.size().y * 0.5,
            ),
            galley,
            text_col,
        );

        if resp.hovered() {
            ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
        }
        if resp.clicked() {
            if !channel_enabled {
                if let ActiveTab::Channel(role) = target {
                    self.store.set_channel_enabled(role, true);
                }
            }
            self.set_tab(target);
        } else if !channel_enabled {
            resp.on_hover_text(format!("Click to enable {label} channel"));
        }
    }

    fn draw_overflow_menu(&mut self, ctx: &egui::Context, anchor: Rect) {
        let pos = pos2(
            (anchor.right() - 256.0).max(8.0),
            anchor.bottom() + 6.0,
        );

        let resp = Area::new(Id::new("subnav_overflow_menu"))
            .order(Order::Foreground)
            .fixed_pos(pos)
            .show(ctx, |ui| {
                Frame::none()
                    .fill(theme::SECONDARY_TROUT_20)
                    .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
                    .rounding(Rounding::same(4.0))
                    .inner_margin(Margin::same(8.0))
                    .show(ui, |ui| {
                        ui.set_width(240.0);
                        ui.spacing_mut().item_spacing = vec2(6.0, 4.0);

                        // 1. Streamer mode toggle
                        let mut is_stream = self.store.mode == Mode::Stream;
                        let row_w = ui.available_width();
                        let (r, row_resp) =
                            ui.allocate_exact_size(vec2(row_w, 34.0), Sense::click());
                        if row_resp.hovered() {
                            ui.painter().rect_filled(
                                r,
                                Rounding::same(4.0),
                                theme::SECONDARY_TROUT_30,
                            );
                        }
                        ui.scope_builder(egui::UiBuilder::new().max_rect(r.shrink2(vec2(8.0, 0.0))), |ui| {
                            ui.horizontal_centered(|ui| {
                                ui.label(
                                    RichText::new("Streamer mode")
                                        .font(theme::font_regular(14.0))
                                        .color(theme::GREY_PRIMARY_100),
                                );
                                ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                                    if widgets::toggle_switch(ui, &mut is_stream).changed() {
                                        self.store.set_mode(if is_stream {
                                            Mode::Stream
                                        } else {
                                            Mode::Classic
                                        });
                                    }
                                });
                            });
                        });
                        if row_resp.clicked() {
                            self.store.set_mode(if is_stream {
                                Mode::Classic
                            } else {
                                Mode::Stream
                            });
                        }

                        // Divider between Streamer mode and menu items
                        let (div_r, _) = ui.allocate_exact_size(
                            vec2(ui.available_width(), 1.0),
                            Sense::hover(),
                        );
                        ui.painter()
                            .rect_filled(div_r, Rounding::ZERO, theme::SECONDARY_TROUT_40);

                        // 2. Settings (opens Device Manager inside Sonar)
                        if menu_item(ui, "Settings") {
                            self.show_overflow_menu = false;
                            self.settings_state.active_sub_tab =
                                settings::SettingsSubTab::BackupDeviceSwitch;
                            self.set_tab(ActiveTab::Settings);
                        }

                        // 3. Tutorial Streamer Mode (visible in Streamer mode)
                        if self.store.mode == Mode::Stream
                            && menu_item(ui, "Tutorial Streamer Mode")
                        {
                            self.show_overflow_menu = false;
                            self.show_streamer_tutorial = true;
                        }

                        // 4. FAQ
                        if menu_item(ui, "FAQ") {
                            self.show_overflow_menu = false;
                            self.show_faq_modal = true;
                        }

                        // 5. Turn off / Turn on Sonar
                        let toggle_label = if self.sonar_enabled {
                            "Turn off Sonar"
                        } else {
                            "Turn on Sonar"
                        };
                        if menu_item(ui, toggle_label) {
                            self.sonar_enabled = !self.sonar_enabled;
                            self.store.set_engine_enabled(self.sonar_enabled);
                            self.show_overflow_menu = false;
                        }
                    });
            })
            .response;

        let close = ctx.input(|i| {
            i.key_pressed(egui::Key::Escape)
                || (i.pointer.any_pressed()
                    && i.pointer
                        .interact_pos()
                        .is_some_and(|p| !resp.rect.contains(p) && !anchor.contains(p)))
        });
        if close {
            self.show_overflow_menu = false;
        }
    }

    fn draw_streamer_tutorial_modal(&mut self, ctx: &egui::Context) {
        egui::Window::new("Streamer Mode Guide")
            .collapsible(false)
            .resizable(false)
            .anchor(Align2::CENTER_CENTER, Vec2::ZERO)
            .frame(
                Frame::window(&ctx.style())
                    .fill(theme::SECONDARY_TROUT_20)
                    .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
                    .rounding(Rounding::same(6.0))
                    .inner_margin(Margin::same(20.0)),
            )
            .show(ctx, |ui| {
                ui.set_width(420.0);
                ui.spacing_mut().item_spacing = vec2(8.0, 10.0);
                ui.label(
                    RichText::new(
                        "Streamer Mode gives every Sonar channel separate Personal Mix (monitoring) and Stream Mix faders.",
                    )
                    .font(theme::font_regular(13.0))
                    .color(theme::GREY_PRIMARY_100),
                );
                ui.label(
                    RichText::new(
                        "Click the Personal or Stream indicators above each pair of faders to include or exclude a channel from that mix, and use Monitor stream on Master to preview your broadcast mix.",
                    )
                    .font(theme::font_regular(12.0))
                    .color(theme::GREY_PRIMARY_70),
                );
                ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                    if ui
                        .add(
                            egui::Button::new(
                                RichText::new("GOT IT")
                                    .font(semibold(11.5))
                                    .color(Color32::WHITE),
                            )
                            .fill(theme::PRIMARY_PURPLE_90)
                            .rounding(4.0)
                            .min_size(vec2(88.0, 32.0)),
                        )
                        .clicked()
                    {
                        self.show_streamer_tutorial = false;
                    }
                });
            });
    }
    fn draw_faq_modal(&mut self, ctx: &egui::Context) {
        egui::Window::new("Sonar Help & FAQ")
            .collapsible(false)
            .resizable(false)
            .anchor(Align2::CENTER_CENTER, Vec2::ZERO)
            .frame(
                Frame::window(&ctx.style())
                    .fill(theme::SECONDARY_TROUT_20)
                    .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
                    .rounding(Rounding::same(6.0))
                    .inner_margin(Margin::same(20.0)),
            )
            .show(ctx, |ui| {
                ui.set_width(440.0);
                ui.spacing_mut().item_spacing = vec2(8.0, 10.0);
                ui.label(
                    RichText::new("SteelSeries GG — Sonar Diagnostics & Help")
                        .font(theme::font_semibold(14.0))
                        .color(theme::GREY_PRIMARY_100),
                );
                ui.label(
                    RichText::new(
                        "• Ensure SteelSeries Sonar virtual audio devices are enabled in Windows Sound settings.\n\
                         • Drag any active app pill in the Mixer to route it to Game, Chat, Media, or Aux.\n\
                         • Use Device Manager in Settings to configure Backup Device Switch priority order.",
                    )
                    .font(theme::font_regular(12.0))
                    .color(theme::GREY_PRIMARY_70),
                );
                ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                    if ui
                        .add(
                            egui::Button::new(
                                RichText::new("CLOSE")
                                    .font(theme::font_semibold(12.0))
                                    .color(Color32::WHITE),
                            )
                            .fill(theme::PRIMARY_PURPLE_90)
                            .rounding(4.0)
                            .min_size(vec2(88.0, 32.0)),
                        )
                        .clicked()
                    {
                        self.show_faq_modal = false;
                    }
                });
            });
    }

    fn draw_footer(&mut self, ui: &mut Ui) {
        ui.add_space(30.0);
        ui.horizontal(|ui| {
            ui.spacing_mut().item_spacing = vec2(6.0, 0.0);
            ui.label(
                RichText::new("Having any issues?")
                    .font(theme::font_regular(12.0))
                    .color(theme::GREY_PRIMARY_100),
            );
            let help_resp = ui.add(
                egui::Label::new(
                    RichText::new("Get help")
                        .font(theme::font_regular(12.0))
                        .color(theme::SUPPORT_BLUE_90),
                )
                .sense(Sense::click()),
            );
            if help_resp.hovered() {
                ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
            }
            if help_resp.clicked() {
                self.show_faq_modal = true;
            }
        });
        ui.add_space(10.0);
    }
}

fn menu_item(ui: &mut Ui, label: &str) -> bool {
    let (r, resp) = ui.allocate_exact_size(vec2(ui.available_width(), 32.0), Sense::click());
    if resp.hovered() {
        ui.painter()
            .rect_filled(r, Rounding::same(4.0), theme::SECONDARY_TROUT_30);
        ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
    }
    ui.painter().text(
        pos2(r.left() + 10.0, r.center().y),
        Align2::LEFT_CENTER,
        label,
        theme::font_regular(14.0),
        theme::GREY_PRIMARY_100,
    );
    resp.clicked()
}

impl eframe::App for SonarApp {
    fn on_exit(&mut self, _gl: Option<&eframe::glow::Context>) {
        self.tray = None;
        if self.shot.is_none() {
            self.store.save();
            self.store.shutdown();
        }
    }

    fn update(&mut self, ctx: &egui::Context, _frame: &mut eframe::Frame) {
        self.store.poll_api_events();

        let tray_actions = self
            .tray
            .as_ref()
            .map(|t| t.poll_actions())
            .unwrap_or_default();
        if !tray_actions.is_empty() {
            self.apply_tray_actions(ctx, &tray_actions);
        }

        if let Some(ref tray) = self.tray {
            if self.last_tray_master_muted != Some(self.store.master.muted) {
                tray.set_master_muted(self.store.master.muted);
                self.last_tray_master_muted = Some(self.store.master.muted);
            }
        }

        if ctx.input(|i| i.viewport().close_requested())
            && self.shot.is_none()
            && self.tray.is_some()
            && !self.quitting
        {
            self.window_visible = false;
            self.store.save();
            ctx.send_viewport_cmd(egui::ViewportCommand::CancelClose);
            ctx.send_viewport_cmd(egui::ViewportCommand::Visible(false));
        }

        if let Some(locked_mode) = self.mode_lock_for_shot {
            self.store.mode = locked_mode;
        }

        let dt = ctx.input(|i| i.stable_dt);
        let meters_animating = self.store.tick_visual_meters(dt);

        let minimized = ctx.input(|i| i.viewport().minimized.unwrap_or(false));
        let is_visible = self.window_visible && !minimized;
        if self.shot.is_none() {
            if is_visible {
                if meters_animating {
                    ctx.request_repaint();
                } else {
                    ctx.request_repaint_after(Duration::from_millis(33));
                }
            } else {
                ctx.request_repaint_after(Duration::from_millis(500));
            }
        }

        let is_full_gg_settings = self.active_tab == ActiveTab::Settings
            && self.settings_state.active_sub_tab != settings::SettingsSubTab::BackupDeviceSwitch;

        self.handle_borderless_resize(ctx);
        self.draw_titlebar(ctx);
        if !is_full_gg_settings {
            self.draw_sidenav(ctx);
        }

        let mut overflow_anchor: Option<Rect> = None;

        let central_margin = if is_full_gg_settings {
            Margin::same(0.0)
        } else {
            Margin {
                left: 24.0,
                right: 24.0,
                top: 20.0,
                bottom: 12.0,
            }
        };

        egui::CentralPanel::default()
            .frame(
                Frame::none()
                    .fill(theme::BLACK_PRIMARY_100)
                    .inner_margin(central_margin),
            )
            .show(ctx, |ui| {
                ui.spacing_mut().item_spacing = Vec2::ZERO;

                if !is_full_gg_settings {
                    self.draw_subapp_header(ui);
                }

                if self.active_tab != ActiveTab::Settings {
                    overflow_anchor = self.draw_subnav(ui);
                    ui.add_space(18.0);
                }

                let footer_reserve = if self.active_tab != ActiveTab::Settings {
                    58.0
                } else {
                    0.0
                };
                let content_h = (ui.available_height() - footer_reserve).max(200.0);
                let content_w = ui.available_width();

                ui.allocate_ui_with_layout(
                    vec2(content_w, content_h),
                    Layout::top_down(Align::Min),
                    |ui| {
                        ui.set_min_height(content_h);
                        if !self.sonar_enabled && self.active_tab != ActiveTab::Settings {
                            ui.centered_and_justified(|ui| {
                                Frame::none()
                                    .fill(theme::SECONDARY_TROUT_40)
                                    .rounding(Rounding::same(6.0))
                                    .inner_margin(Margin::same(28.0))
                                    .show(ui, |ui| {
                                        ui.set_max_width(420.0);
                                        ui.spacing_mut().item_spacing = vec2(8.0, 12.0);
                                        ui.vertical_centered(|ui| {
                                            ui.label(
                                                RichText::new("Sonar is turned off")
                                                    .font(theme::font_semibold(18.0))
                                                    .color(theme::GREY_PRIMARY_100),
                                            );
                                            ui.label(
                                                RichText::new(
                                                    "Turn Sonar back on to resume channel mixing, EQ presets, and spatial audio.",
                                                )
                                                .font(theme::font_regular(12.0))
                                                .color(theme::GREY_PRIMARY_70),
                                            );
                                            ui.add_space(4.0);
                                            if ui
                                                .add(
                                                    egui::Button::new(
                                                        RichText::new("TURN ON SONAR")
                                                            .font(theme::font_semibold(12.0))
                                                            .color(Color32::WHITE),
                                                    )
                                                    .fill(theme::PRIMARY_PURPLE_90)
                                                    .rounding(4.0)
                                                    .min_size(vec2(148.0, 36.0)),
                                                )
                                                .clicked()
                                            {
                                                self.sonar_enabled = true;
                                                self.store.set_engine_enabled(true);
                                            }
                                        });
                                    });
                            });
                            return;
                        }

                        match self.active_tab {
                            ActiveTab::Mixer => {
                                let mut next_tab = self.active_tab;
                                let open_dm = mixer::show(
                                    ui,
                                    &mut self.store,
                                    &mut self.mixer_state,
                                    &mut next_tab,
                                );
                                if open_dm {
                                    self.settings_state.active_sub_tab =
                                        settings::SettingsSubTab::BackupDeviceSwitch;
                                    self.set_tab(ActiveTab::Settings);
                                } else if next_tab != self.active_tab {
                                    self.set_tab(next_tab);
                                }
                            }
                            ActiveTab::Channel(role) => {
                                channel_tab::show(ui, &mut self.store, role);
                            }
                            ActiveTab::Settings => {
                                settings::show(ui, &mut self.store, &mut self.settings_state);
                                if self.settings_state.close_requested {
                                    self.settings_state.close_requested = false;
                                    self.set_tab(self.last_sonar_tab);
                                }
                            }
                        }
                    },
                );

                if self.active_tab != ActiveTab::Settings {
                    self.draw_footer(ui);
                }
            });

        if let Some(anchor) = overflow_anchor {
            self.draw_overflow_menu(ctx, anchor);
        }
        if self.show_streamer_tutorial {
            self.draw_streamer_tutorial_modal(ctx);
        }
        if self.show_faq_modal {
            self.draw_faq_modal(ctx);
        }

        if let Some(shot) = &mut self.shot {
            shot.frame(ctx);
            ctx.request_repaint();
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::ConnectionStatus;

    #[test]
    fn tray_actions_preserve_stream_mode_and_switch_tabs() {
        let ctx = egui::Context::default();
        let mut app = SonarApp::new(None, None, ActiveTab::Channel(Role::Game), Some(Mode::Stream), false);
        assert_eq!(app.store.mode, Mode::Stream);

        app.apply_tray_actions(&ctx, &[TrayAction::SelectTab("mixer")]);
        assert_eq!(app.active_tab, ActiveTab::Mixer);
        assert_eq!(app.store.mode, Mode::Stream);

        app.apply_tray_actions(&ctx, &[TrayAction::SelectTab("mic")]);
        assert_eq!(app.active_tab, ActiveTab::Channel(Role::ChatCapture));

        let was_muted = app.store.master.muted;
        app.apply_tray_actions(&ctx, &[TrayAction::ToggleMuteMaster]);
        assert_ne!(app.store.master.muted, was_muted);

        app.apply_tray_actions(&ctx, &[TrayAction::Quit]);
        assert!(app.quitting);
    }

    #[test]
    fn engine_always_uses_sonar_apo_never_windows_mixer() {
        let mut app = SonarApp::new(None, None, ActiveTab::Mixer, None, false);
        app.store.wasapi_active = true;

        app.store.connection_status = ConnectionStatus::Connecting;
        assert!(!app.store.is_windows_mixer_active());

        app.store.connection_status = ConnectionStatus::Standalone;
        assert!(!app.store.is_windows_mixer_active());

        app.store.connection_status = ConnectionStatus::Connected;
        assert!(!app.store.is_windows_mixer_active());
    }
}
