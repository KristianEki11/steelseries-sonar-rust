//! Authentic SteelSeries GG Sonar Settings & Device Manager screen:
//! - `SettingsSubTab::BackupDeviceSwitch`: Exact Sonar `Device Manager` (`29_settings_backup_device_switch_output.png`)
//! - `SettingsSubTab::Shortcuts` / `Overlays`: Exact 2-pane GG `SETTINGS` (`31_settings_shortcuts.png`, `32_settings_overlays.png`)

use crate::model::{FallbackDeviceItem, Role};
use crate::store::Store;
use crate::theme::{self, icons, widgets};
use egui::{
    pos2, vec2, Align, Align2, Color32, CursorIcon, Frame, Key, Layout, Margin, Rect, RichText,
    Rounding, ScrollArea, Sense, Stroke, Ui,
};

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub enum SettingsSubTab {
    #[default]
    BackupDeviceSwitch,
    Shortcuts,
    Overlays,
}

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub enum ShortcutCategory {
    #[default]
    Sonar,
    SonarForStreamers,
}

pub struct SettingsUiState {
    pub active_sub_tab: SettingsSubTab,
    pub show_capture_list: bool,
    pub selected_output_role: Role,
    pub show_all_devices: bool,
    pub dragging_device_id: Option<String>,
    pub shortcut_category: ShortcutCategory,
    pub shortcut_role_filter: Option<String>,
    pub capturing_shortcut: Option<(String, String)>,
    pub close_requested: bool,
}

impl Default for SettingsUiState {
    fn default() -> Self {
        Self {
            active_sub_tab: SettingsSubTab::BackupDeviceSwitch,
            show_capture_list: false,
            selected_output_role: Role::Game,
            show_all_devices: false,
            dragging_device_id: None,
            shortcut_category: ShortcutCategory::Sonar,
            shortcut_role_filter: None,
            capturing_shortcut: None,
            close_requested: false,
        }
    }
}

pub fn show(ui: &mut Ui, store: &mut Store, state: &mut SettingsUiState) {
    let cli_state = ui
        .ctx()
        .data(|d| d.get_temp::<String>(egui::Id::new("cli_shot_state")));
    match cli_state.as_deref() {
        Some("settings-backup-output") => {
            state.active_sub_tab = SettingsSubTab::BackupDeviceSwitch;
            state.show_capture_list = false;
        }
        Some("settings-backup-input") => {
            state.active_sub_tab = SettingsSubTab::BackupDeviceSwitch;
            state.show_capture_list = true;
        }
        Some("settings-shortcuts") => {
            state.active_sub_tab = SettingsSubTab::Shortcuts;
        }
        Some("settings-overlays") => {
            state.active_sub_tab = SettingsSubTab::Overlays;
        }
        _ => {}
    }

    match state.active_sub_tab {
        SettingsSubTab::BackupDeviceSwitch => {
            ScrollArea::vertical()
                .id_salt("sonar_device_manager_scroll")
                .auto_shrink([false, false])
                .show(ui, |ui| {
                    ui.spacing_mut().item_spacing = vec2(16.0, 14.0);
                    let full_w = (ui.available_width() - 4.0).max(600.0);
                    draw_device_manager_view(ui, store, state, full_w);
                    ui.add_space(12.0);
                });
        }
        SettingsSubTab::Shortcuts | SettingsSubTab::Overlays => {
            draw_two_pane_gg_settings(ui, store, state);
        }
    }
}

fn card_frame() -> Frame {
    Frame::none()
        .fill(theme::SECONDARY_TROUT_40)
        .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
        .rounding(Rounding::same(4.0))
        .inner_margin(Margin::same(16.0))
}

fn help_badge(ui: &mut Ui, tooltip: &str) {
    let (r, resp) = ui.allocate_exact_size(vec2(16.0, 16.0), Sense::hover());
    if ui.is_rect_visible(r) {
        let p = ui.painter();
        p.circle_stroke(
            r.center(),
            7.0,
            Stroke::new(1.0_f32, theme::GREY_PRIMARY_50),
        );
        p.text(
            r.center(),
            Align2::CENTER_CENTER,
            "?",
            theme::font_semibold(10.0),
            theme::GREY_PRIMARY_60,
        );
    }
    resp.on_hover_text(tooltip);
}

fn close_x_button(ui: &mut Ui) -> bool {
    let (xr, xresp) = ui.allocate_exact_size(vec2(32.0, 32.0), Sense::click());
    if xresp.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }
    if ui.is_rect_visible(xr) {
        let p = ui.painter();
        if xresp.hovered() {
            p.rect_filled(xr, Rounding::same(4.0), theme::SECONDARY_TROUT_30);
        }
        icons::close_x(p, xr.shrink(9.0), theme::GREY_PRIMARY_100);
    }
    xresp.clicked()
}

// =============================================================================
// 1. Sonar Device Manager (`29_settings_backup_device_switch_output.png`)
// =============================================================================

fn draw_device_manager_view(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut SettingsUiState,
    full_w: f32,
) {
    // Header Row: "Device Manager ?" | Center pills Game Chat Media Aux | Mic | Right "Give feedback [X]"
    ui.allocate_ui_with_layout(
        vec2(full_w, 36.0),
        Layout::left_to_right(Align::Center),
        |ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
            ui.label(
                RichText::new("Device Manager")
                    .font(theme::font_semibold(16.0))
                    .color(theme::GREY_PRIMARY_100),
            );
            help_badge(
                ui,
                "Manage device priority, fallback order, and excluded devices per Sonar channel.",
            );
            ui.add_space(28.0);

            for r in [
                Role::Game,
                Role::ChatRender,
                Role::Media,
                Role::Aux,
                Role::ChatCapture,
            ] {
                if r == Role::ChatCapture {
                    let (sep, _) = ui.allocate_exact_size(vec2(1.0, 18.0), Sense::hover());
                    ui.painter()
                        .rect_filled(sep, Rounding::ZERO, theme::SECONDARY_TROUT_60);
                    ui.add_space(4.0);
                }
                let is_mic = r == Role::ChatCapture;
                let sel = if is_mic {
                    state.show_capture_list
                } else {
                    !state.show_capture_list && state.selected_output_role == r
                };
                let accent = theme::role_color(r.into());
                let (pill_r, pill_resp) = ui.allocate_exact_size(vec2(76.0, 28.0), Sense::click());
                if pill_resp.hovered() {
                    ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                }
                if ui.is_rect_visible(pill_r) {
                    let p = ui.painter();
                    if sel {
                        p.rect_filled(pill_r, Rounding::same(4.0), theme::role_pill_bg(r.into()));
                        let ir = Rect::from_center_size(
                            pos2(pill_r.left() + 14.0, pill_r.center().y),
                            vec2(14.0, 14.0),
                        );
                        icons::role_icon(p, ir, r.into(), accent);
                        p.text(
                            pos2(pill_r.left() + 26.0, pill_r.center().y),
                            Align2::LEFT_CENTER,
                            r.title(),
                            theme::font_semibold(12.5),
                            accent,
                        );
                    } else {
                        if pill_resp.hovered() {
                            p.rect_filled(pill_r, Rounding::same(4.0), theme::BLACK_PRIMARY_40);
                        }
                        p.text(
                            pill_r.center(),
                            Align2::CENTER_CENTER,
                            r.title(),
                            theme::font_semibold(12.5),
                            theme::GREY_PRIMARY_70,
                        );
                    }
                }
                if pill_resp.clicked() {
                    if is_mic {
                        state.show_capture_list = true;
                    } else {
                        state.show_capture_list = false;
                        state.selected_output_role = r;
                    }
                }
            }

            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                ui.spacing_mut().item_spacing = vec2(10.0, 0.0);
                if close_x_button(ui) {
                    state.close_requested = true;
                }
                ui.label(
                    RichText::new("Give feedback")
                        .font(theme::font_regular(11.5))
                        .color(theme::PRIMARY_PURPLE_100),
                );
                ui.label(
                    RichText::new("Help us improving this feature")
                        .font(theme::font_regular(11.5))
                        .color(theme::GREY_PRIMARY_70),
                );
            });
        },
    );

    let driver_cache_id = egui::Id::new("bundled_driver_status_cache");
    let driver_status: crate::engine::paths::DriverStatus = ui.ctx().data_mut(|d| {
        let now = std::time::Instant::now();
        if let Some((ts, cached)) = d
            .get_temp::<Option<(std::time::Instant, crate::engine::paths::DriverStatus)>>(driver_cache_id)
            .flatten()
        {
            if now.duration_since(ts) < std::time::Duration::from_secs(3) {
                return cached;
            }
        }
        let fresh = crate::engine::paths::check_driver_status();
        d.insert_temp(driver_cache_id, Some((now, fresh.clone())));
        fresh
    });
    if !driver_status.vad_present || !driver_status.apo_loadable {
        Frame::none()
            .fill(theme::BLACK_PRIMARY_40)
            .rounding(Rounding::same(6.0))
            .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
            .inner_margin(Margin::symmetric(12.0, 8.0))
            .show(ui, |ui| {
                ui.set_width((full_w - 26.0).max(200.0));
                ui.horizontal(|ui| {
                    ui.label(
                        RichText::new("Bundled WHQL Sonar Virtual Audio & APO drivers are not active.")
                            .font(theme::font_regular(12.0))
                            .color(theme::GREY_PRIMARY_100),
                    );
                    ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                        let btn = egui::Button::new(
                            RichText::new("Install Bundled Drivers")
                                .font(theme::font_semibold(11.5))
                                .color(theme::GREY_SECONDARY_100),
                        )
                        .fill(theme::PRIMARY_PURPLE_100)
                        .rounding(Rounding::same(4.0))
                        .min_size(vec2(150.0, 26.0));
                        if ui.add(btn).clicked() {
                            store.install_bundled_drivers();
                            ui.ctx().data_mut(|d| {
                                d.insert_temp(
                                    driver_cache_id,
                                    None::<(std::time::Instant, crate::engine::paths::DriverStatus)>,
                                );
                            });
                        }
                    });
                });
            });
    }

    let active_role = if state.show_capture_list {
        Role::ChatCapture
    } else {
        state.selected_output_role
    };
    let role_for_api = if !state.show_capture_list && store.link_all_enabled {
        None
    } else {
        Some(active_role)
    };
    let side_w = if full_w >= 960.0 { 280.0 } else { 0.0 };
    let main_w = if side_w > 0.0 {
        (full_w - side_w - 16.0).max(460.0)
    } else {
        full_w
    };

    ui.horizontal_top(|ui| {
        ui.spacing_mut().item_spacing = vec2(16.0, 14.0);
        ui.allocate_ui_with_layout(vec2(main_w, 0.0), Layout::top_down(Align::Min), |ui| {
            // Left Main Card: <ROLE> DEVICES
            card_frame().show(ui, |ui| {
                ui.set_width((main_w - 34.0).max(240.0));
                ui.horizontal(|ui| {
                    let (ir, _) = ui.allocate_exact_size(vec2(16.0, 16.0), Sense::hover());
                    icons::role_icon(
                        ui.painter(),
                        ir,
                        active_role.into(),
                        theme::role_color(active_role.into()),
                    );
                    ui.label(
                        RichText::new(format!(
                            "{} DEVICES",
                            active_role.title().to_ascii_uppercase()
                        ))
                        .font(theme::font_semibold(13.5))
                        .color(theme::GREY_PRIMARY_100),
                    );
                    ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                        ui.spacing_mut().item_spacing = vec2(6.0, 0.0);
                        for (all_val, label) in
                            [(true, "All devices"), (false, "Only active devices")]
                        {
                            let sel = state.show_all_devices == all_val;
                            let btn = egui::Button::new(
                                RichText::new(label)
                                    .font(theme::font_regular(11.0))
                                    .color(if sel {
                                        theme::GREY_SECONDARY_100
                                    } else {
                                        theme::GREY_PRIMARY_70
                                    }),
                            )
                            .fill(if sel {
                                theme::PRIMARY_PURPLE_100
                            } else {
                                theme::BLACK_PRIMARY_40
                            })
                            .rounding(Rounding::same(3.0))
                            .min_size(vec2(104.0, 26.0));
                            if ui.add(btn).clicked() {
                                state.show_all_devices = all_val;
                            }
                        }
                        ui.label(
                            RichText::new("SHOW")
                                .font(theme::font_regular(10.5))
                                .color(theme::GREY_PRIMARY_60),
                        );
                    });
                });
                ui.add_space(10.0);

                let items = collect_fallback_items(store, active_role, state.show_all_devices);
                let current_active_id = store
                    .selected_device_id_for_role(active_role)
                    .unwrap_or_default();
                let priority_items: Vec<FallbackDeviceItem> =
                    items.iter().filter(|d| !d.is_excluded).cloned().collect();
                let excluded_items: Vec<FallbackDeviceItem> =
                    items.iter().filter(|d| d.is_excluded).cloned().collect();

                let list_w = ((ui.available_width() - 16.0) * 0.5).max(200.0);
                let list_h = 330.0_f32;
                let mut move_req: Option<(String, Option<String>)> = None;
                let mut exclude_req: Option<String> = None;
                let mut restore_req: Option<String> = None;
                let mut row_rects: Vec<(String, Rect)> = Vec::with_capacity(priority_items.len());
                let mut excluded_drop_rect = Rect::NOTHING;

                ui.horizontal_top(|ui| {
                    ui.spacing_mut().item_spacing = vec2(16.0, 8.0);

                    // Left: Priority List
                    ui.allocate_ui_with_layout(
                        vec2(list_w, list_h + 24.0),
                        Layout::top_down(Align::Min),
                        |ui| {
                            ui.horizontal(|ui| {
                                ui.label(
                                    RichText::new(if state.show_capture_list {
                                        "INPUT DEVICE PRIORITY LIST"
                                    } else {
                                        "OUTPUT DEVICE PRIORITY LIST"
                                    })
                                    .font(theme::font_semibold(10.5))
                                    .color(theme::GREY_PRIMARY_70),
                                );
                                help_badge(
                                    ui,
                                    "Drag devices to set automatic fallback priority order.",
                                );
                            });
                            Frame::none()
                                .fill(theme::BLACK_SECONDARY_100)
                                .rounding(Rounding::same(4.0))
                                .inner_margin(Margin::same(10.0))
                                .show(ui, |ui| {
                                    ui.set_width(list_w - 20.0);
                                    ui.set_min_height(list_h - 20.0);
                                    ScrollArea::vertical()
                                        .id_salt("priority_dev_scroll")
                                        .max_height(list_h - 20.0)
                                        .show(ui, |ui| {
                                            ui.spacing_mut().item_spacing = vec2(0.0, 6.0);
                                            for (idx, dev) in priority_items.iter().enumerate() {
                                                let is_cur =
                                                    dev.is_active || dev.id == current_active_id;
                                                let is_next = !is_cur && (dev.is_next || idx == 1);
                                                let is_prev =
                                                    !is_cur && !is_next && dev.is_previous;
                                                let row_bg = if is_cur {
                                                    theme::SECONDARY_TROUT_40
                                                } else {
                                                    theme::SECONDARY_TROUT_20
                                                };
                                                let dev_vol = store.physical_device_volume(&dev.id);
                                                let row_frame = Frame::none()
                                                    .fill(row_bg)
                                                    .rounding(Rounding::same(4.0))
                                                    .inner_margin(Margin::symmetric(8.0, 8.0))
                                                    .show(ui, |ui| {
                                                        ui.set_width(ui.available_width());
                                                        ui.horizontal(|ui| {
                                                            ui.spacing_mut().item_spacing =
                                                                vec2(8.0, 0.0);
                                                            let (dh_r, dh_resp) = ui
                                                                .allocate_exact_size(
                                                                    vec2(24.0, 24.0),
                                                                    Sense::drag(),
                                                                );
                                                            if ui.is_rect_visible(dh_r) {
                                                                let p = ui.painter();
                                                                p.rect_stroke(
                                                                    dh_r,
                                                                    Rounding::same(4.0),
                                                                    Stroke::new(
                                                                        1.5_f32,
                                                                        theme::SECONDARY_TROUT_60,
                                                                    ),
                                                                );
                                                                icons::drag_handle(
                                                                    p,
                                                                    dh_r.shrink(4.0),
                                                                    theme::GREY_PRIMARY_100,
                                                                );
                                                            }
                                                            if dh_resp.hovered() {
                                                                ui.ctx().set_cursor_icon(
                                                                    CursorIcon::Grab,
                                                                );
                                                            }
                                                            if dh_resp.drag_started() {
                                                                state.dragging_device_id =
                                                                    Some(dev.id.clone());
                                                            }

                                                            let name_col_w = (ui.available_width() - 56.0).max(80.0);
                                                            ui.allocate_ui_with_layout(
                                                                vec2(name_col_w, 34.0),
                                                                Layout::top_down(Align::Min),
                                                                |ui| {
                                                                    ui.set_max_width(name_col_w);
                                                                    ui.spacing_mut().item_spacing =
                                                                        vec2(4.0, 2.0);
                                                                    if is_cur || is_next || is_prev {
                                                                        ui.horizontal(|ui| {
                                                                            ui.spacing_mut()
                                                                                .item_spacing =
                                                                                vec2(5.0, 0.0);
                                                                            if is_cur {
                                                                                let (dr, _) = ui
                                                                                    .allocate_exact_size(
                                                                                        vec2(8.0, 8.0),
                                                                                        Sense::hover(),
                                                                                    );
                                                                                ui.painter()
                                                                                    .circle_filled(
                                                                                        dr.center(),
                                                                                        3.5,
                                                                                        theme::SUPPORT_GREEN_90,
                                                                                    );
                                                                                ui.label(
                                                                                    RichText::new("CURRENT DEVICE")
                                                                                        .font(theme::font_semibold(8.0))
                                                                                        .color(theme::SUPPORT_GREEN_90),
                                                                                );
                                                                            } else if is_next {
                                                                                ui.label(
                                                                                    RichText::new("NEXT DEVICE")
                                                                                        .font(theme::font_semibold(8.0))
                                                                                        .color(theme::GREY_PRIMARY_70),
                                                                                );
                                                                            } else if is_prev {
                                                                                ui.label(
                                                                                    RichText::new("PREVIOUS DEVICE")
                                                                                        .font(theme::font_semibold(8.0))
                                                                                        .color(theme::GREY_PRIMARY_60),
                                                                                );
                                                                            }
                                                                        });
                                                                    }
                                                                    ui.add(
                                                                        egui::Label::new(
                                                                            RichText::new(&dev.label)
                                                                                .font(theme::font_regular(12.0))
                                                                                .color(theme::GREY_PRIMARY_100),
                                                                        )
                                                                        .truncate(),
                                                                    );
                                                                },
                                                            );

                                                            ui.with_layout(
                                                                Layout::right_to_left(Align::Center),
                                                                |ui| {
                                                                    Frame::none()
                                                                        .fill(theme::BLACK_PRIMARY_40)
                                                                        .rounding(Rounding::same(3.0))
                                                                        .inner_margin(Margin::symmetric(6.0, 3.0))
                                                                        .show(ui, |ui| {
                                                                            ui.label(
                                                                                RichText::new(format!("{:.0}%", dev_vol * 100.0))
                                                                                    .font(theme::font_semibold(10.5))
                                                                                    .color(theme::GREY_PRIMARY_100),
                                                                            );
                                                                        });
                                                                },
                                                            );
                                                        });
                                                    });
                                                if row_frame.response.secondary_clicked() {
                                                    exclude_req = Some(dev.id.clone());
                                                }
                                                row_rects.push((dev.id.clone(), row_frame.response.rect));
                                            }
                                        });
                                });
                        },
                    );

                    // Right: Excluded Devices Drop Zone
                    ui.allocate_ui_with_layout(
                        vec2(list_w, list_h + 24.0),
                        Layout::top_down(Align::Min),
                        |ui| {
                            ui.horizontal(|ui| {
                                ui.label(
                                    RichText::new("EXCLUDED DEVICES")
                                        .font(theme::font_semibold(10.5))
                                        .color(theme::GREY_PRIMARY_70),
                                );
                                help_badge(
                                    ui,
                                    "Drag devices here to exclude them from automatic switching.",
                                );
                            });
                            let excl_frame = Frame::none()
                                .fill(theme::BLACK_SECONDARY_100)
                                .rounding(Rounding::same(4.0))
                                .stroke(Stroke::new(
                                    1.0_f32,
                                    if state.dragging_device_id.is_some() {
                                        theme::PRIMARY_PURPLE_70
                                    } else {
                                        Color32::TRANSPARENT
                                    },
                                ))
                                .inner_margin(Margin::same(10.0))
                                .show(ui, |ui| {
                                    ui.set_width(list_w - 20.0);
                                    ui.set_min_height(list_h - 20.0);
                                    ScrollArea::vertical()
                                        .id_salt("excluded_dev_scroll")
                                        .max_height(list_h - 20.0)
                                        .show(ui, |ui| {
                                            ui.spacing_mut().item_spacing = vec2(0.0, 6.0);
                                            if excluded_items.is_empty() {
                                                ui.label(
                                                    RichText::new("No device")
                                                        .font(theme::font_regular(11.5))
                                                        .color(theme::GREY_PRIMARY_40),
                                                );
                                            }
                                            for dev in &excluded_items {
                                                Frame::none()
                                                    .fill(theme::SECONDARY_TROUT_20)
                                                    .rounding(Rounding::same(4.0))
                                                    .inner_margin(Margin::symmetric(8.0, 8.0))
                                                    .show(ui, |ui| {
                                                        ui.set_width(ui.available_width());
                                                        ui.horizontal(|ui| {
                                                            ui.add(
                                                                egui::Label::new(
                                                                    RichText::new(&dev.label)
                                                                        .font(theme::font_regular(12.0))
                                                                        .color(theme::GREY_PRIMARY_70),
                                                                )
                                                                .truncate(),
                                                            );
                                                            ui.with_layout(
                                                                Layout::right_to_left(Align::Center),
                                                                |ui| {
                                                                    if ui
                                                                        .add(
                                                                            egui::Button::new(
                                                                                RichText::new("Restore")
                                                                                    .font(theme::font_regular(10.5))
                                                                                    .color(theme::GREY_PRIMARY_100),
                                                                            )
                                                                            .fill(theme::PRIMARY_PURPLE_50)
                                                                            .min_size(vec2(56.0, 22.0)),
                                                                        )
                                                                        .clicked()
                                                                    {
                                                                        restore_req =
                                                                            Some(dev.id.clone());
                                                                    }
                                                                },
                                                            );
                                                        });
                                                    });
                                            }
                                        });
                                });
                            excluded_drop_rect = excl_frame.response.rect;
                        },
                    );
                });

                if !state.show_capture_list {
                    ui.add_space(8.0);
                    let mut link_all = store.link_all_enabled;
                    ui.horizontal(|ui| {
                        ui.label(
                            RichText::new("Use the same device on all output channels")
                                .font(theme::font_regular(12.0))
                                .color(theme::GREY_PRIMARY_90),
                        );
                        help_badge(
                            ui,
                            "Links Game, Chat, Media, and Aux to a single shared output device.",
                        );
                        ui.add_space(8.0);
                        if widgets::toggle_switch(ui, &mut link_all).changed() {
                            store.set_link_all(link_all, state.selected_output_role);
                        }
                    });
                }

                if !ui.input(|i| i.pointer.primary_down()) {
                    if let Some(drag_id) = state.dragging_device_id.take() {
                        if let Some(ptr) = ui.input(|i| i.pointer.interact_pos()) {
                            if excluded_drop_rect.contains(ptr) {
                                exclude_req = Some(drag_id);
                            } else if let Some((target_id, _)) = row_rects
                                .iter()
                                .find(|(id, r)| id != &drag_id && r.contains(ptr))
                            {
                                move_req = Some((drag_id, Some(target_id.clone())));
                            }
                        }
                    }
                }
                if let Some((src, dst)) = move_req {
                    store.move_fallback_device(role_for_api, &src, dst.as_deref());
                }
                if let Some(id) = exclude_req {
                    store.set_fallback_device_excluded(role_for_api, &id, true);
                }
                if let Some(id) = restore_req {
                    store.set_fallback_device_excluded(role_for_api, &id, false);
                }
            });

            // Lower Card: BACKUP DEVICE SWITCH ?
            card_frame().show(ui, |ui| {
                ui.set_width((main_w - 34.0).max(240.0));
                ui.horizontal(|ui| {
                    ui.vertical(|ui| {
                        ui.horizontal(|ui| {
                            ui.label(
                                RichText::new("BACKUP DEVICE SWITCH")
                                    .font(theme::font_semibold(13.5))
                                    .color(theme::GREY_PRIMARY_100),
                            );
                            help_badge(
                                ui,
                                "Automatically switches to the next available device when your current device disconnects.",
                            );
                        });
                        ui.label(
                            RichText::new(
                                "Sonar will handle your devices like a pro ensuring an endless audio experience!",
                            )
                            .font(theme::font_regular(11.5))
                            .color(theme::SUPPORT_GREEN_100),
                        );
                    });
                    ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                        ui.spacing_mut().item_spacing = vec2(4.0, 0.0);
                        for (auto_val, label) in [(true, "Auto"), (false, "Manual")] {
                            let sel = store.fallback.is_enabled == auto_val;
                            let btn = egui::Button::new(
                                RichText::new(label)
                                    .font(theme::font_semibold(11.5))
                                    .color(if sel {
                                        theme::GREY_SECONDARY_100
                                    } else {
                                        theme::GREY_PRIMARY_70
                                    }),
                            )
                            .fill(if sel {
                                theme::PRIMARY_PURPLE_100
                            } else {
                                theme::BLACK_PRIMARY_40
                            })
                            .rounding(Rounding::same(3.0))
                            .min_size(vec2(64.0, 28.0));
                            if ui.add(btn).clicked() {
                                store.set_fallback_enabled(auto_val);
                            }
                        }
                    });
                });
            });
        });

        // Right column: CHANNEL FORMAT + SHORTCUTS
        if side_w > 0.0 {
            ui.allocate_ui_with_layout(vec2(side_w, 0.0), Layout::top_down(Align::Min), |ui| {
                card_frame().show(ui, |ui| {
                    ui.set_width(side_w - 34.0);
                    ui.horizontal(|ui| {
                        let (ir, _) = ui.allocate_exact_size(vec2(14.0, 14.0), Sense::hover());
                        icons::role_icon(
                            ui.painter(),
                            ir,
                            active_role.into(),
                            theme::role_color(active_role.into()),
                        );
                        ui.label(
                            RichText::new("CHANNEL FORMAT")
                                .font(theme::font_semibold(12.5))
                                .color(theme::GREY_PRIMARY_100),
                        );
                    });
                    ui.add_space(6.0);
                    ui.label(
                        RichText::new("Hi-Res 24 bit / 96 kHz")
                            .font(theme::font_regular(12.0))
                            .color(theme::GREY_PRIMARY_70),
                    );
                });
                card_frame().show(ui, |ui| {
                    ui.set_width(side_w - 34.0);
                    ui.horizontal(|ui| {
                        let (ir, _) = ui.allocate_exact_size(vec2(14.0, 14.0), Sense::hover());
                        icons::role_icon(
                            ui.painter(),
                            ir,
                            active_role.into(),
                            theme::role_color(active_role.into()),
                        );
                        ui.label(
                            RichText::new("SHORTCUTS")
                                .font(theme::font_semibold(12.5))
                                .color(theme::GREY_PRIMARY_100),
                        );
                        help_badge(ui, "Configure keyboard shortcuts in GG Settings -> Sonar.");
                    });
                    ui.add_space(8.0);
                    ui.label(
                        RichText::new("Device change")
                            .font(theme::font_regular(11.0))
                            .color(theme::GREY_PRIMARY_60),
                    );
                    for (action_key, lbl) in [
                        ("previousDevice", "PREVIOUS DEVICE"),
                        ("nextDevice", "NEXT DEVICE"),
                    ] {
                        shortcut_preview_row(ui, store, active_role, action_key, lbl);
                    }
                    ui.add_space(8.0);
                    ui.label(
                        RichText::new("Volume & Mute")
                            .font(theme::font_regular(11.0))
                            .color(theme::GREY_PRIMARY_60),
                    );
                    for (action_key, lbl) in [
                        ("volumeUp", "VOLUME UP"),
                        ("volumeDown", "VOLUME DOWN"),
                        ("mute", "MUTE"),
                    ] {
                        shortcut_preview_row(ui, store, active_role, action_key, lbl);
                    }
                });
            });
        }
    });
}

fn shortcut_preview_row(
    ui: &mut Ui,
    store: &Store,
    role: Role,
    action_key: &str,
    lbl: &str,
) {
    let combo = store
        .shortcuts
        .iter()
        .find(|s| s.role == role.device_key() && s.action == action_key)
        .map(|s| s.key_combo.as_str())
        .unwrap_or("");
    ui.horizontal(|ui| {
        ui.label(
            RichText::new(lbl)
                .font(theme::font_regular(10.5))
                .color(theme::GREY_PRIMARY_80),
        );
        ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
            Frame::none()
                .fill(theme::BLACK_PRIMARY_40)
                .rounding(Rounding::same(3.0))
                .inner_margin(Margin::symmetric(8.0, 4.0))
                .show(ui, |ui| {
                    ui.set_min_width(68.0);
                    ui.label(
                        RichText::new(if combo.is_empty() { " " } else { combo })
                            .font(theme::font_regular(10.5))
                            .color(theme::GREY_PRIMARY_90),
                    );
                });
        });
    });
}

fn collect_fallback_items(
    store: &Store,
    role: Role,
    show_all: bool,
) -> Vec<FallbackDeviceItem> {
    if let Some(list) = store.fallback.lists.get(role.device_key()) {
        if !list.is_empty() {
            return list.clone();
        }
    }
    let want_capture = role == Role::ChatCapture;
    let active_id = store.selected_device_id_for_role(role).unwrap_or_default();
    store
        .audio_devices
        .iter()
        .filter(|d| {
            !d.is_vad
                && !d.id.is_empty()
                && d.data_flow.eq_ignore_ascii_case("capture") == want_capture
                && (show_all || d.state.eq_ignore_ascii_case("active"))
        })
        .map(|d| FallbackDeviceItem {
            id: d.id.clone(),
            label: d.friendly_name.clone(),
            is_active: d.id == active_id,
            is_previous: false,
            is_next: false,
            is_excluded: false,
            is_steelseries_wireless_supported: false,
            is_steelseries_wireless_connected: false,
        })
        .collect()
}

// =============================================================================
// 2. 2-Pane GG Settings (`31_settings_shortcuts.png`, `32_settings_overlays.png`)
// =============================================================================

fn draw_two_pane_gg_settings(ui: &mut Ui, store: &mut Store, state: &mut SettingsUiState) {
    let total_rect = ui.available_rect_before_wrap();
    let sidebar_w = 250.0_f32;
    let content_w = (total_rect.width() - sidebar_w).max(400.0);

    ui.horizontal_top(|ui| {
        ui.spacing_mut().item_spacing = egui::Vec2::ZERO;

        // Left 250px #171F24 Sidebar
        let (side_rect, _) = ui.allocate_exact_size(vec2(sidebar_w, total_rect.height()), Sense::hover());
        if ui.is_rect_visible(side_rect) {
            ui.painter()
                .rect_filled(side_rect, Rounding::ZERO, theme::BLACK_SECONDARY_100);
        }
        let mut side_ui = ui.new_child(
            egui::UiBuilder::new()
                .max_rect(side_rect.shrink2(vec2(16.0, 20.0)))
                .layout(Layout::top_down(Align::Min)),
        );
        side_ui.spacing_mut().item_spacing = vec2(0.0, 6.0);
        side_ui.label(
            RichText::new("SETTINGS")
                .font(theme::font_semibold(14.0))
                .color(theme::GREY_PRIMARY_100),
        );
        side_ui.add_space(18.0);
        side_ui.label(
            RichText::new("SONAR")
                .font(theme::font_semibold(11.0))
                .color(theme::GREY_PRIMARY_60),
        );
        side_ui.add_space(4.0);

        for (tab, label) in [
            (SettingsSubTab::Shortcuts, "Shortcuts"),
            (SettingsSubTab::Overlays, "Overlays"),
        ] {
            let active = state.active_sub_tab == tab;
            let (r, resp) = side_ui.allocate_exact_size(vec2(sidebar_w - 32.0, 36.0), Sense::click());
            if resp.hovered() {
                side_ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
            }
            if resp.clicked() {
                state.active_sub_tab = tab;
                state.capturing_shortcut = None;
            }
            if side_ui.is_rect_visible(r) {
                let p = side_ui.painter();
                if active {
                    p.rect_filled(r, Rounding::same(4.0), theme::SECONDARY_TROUT_40);
                    let bar = Rect::from_min_max(r.min, pos2(r.left() + 4.0, r.bottom()));
                    p.rect_filled(bar, Rounding::same(1.0), theme::BRAND_ORANGE);
                } else if resp.hovered() {
                    p.rect_filled(r, Rounding::same(4.0), theme::BLACK_PRIMARY_40);
                }
                p.text(
                    pos2(r.left() + 14.0, r.center().y),
                    Align2::LEFT_CENTER,
                    label,
                    theme::font_regular(13.0),
                    if active {
                        theme::GREY_PRIMARY_100
                    } else {
                        theme::GREY_PRIMARY_70
                    },
                );
            }
        }

        // Right #232B32 Content Pane
        let (right_rect, _) =
            ui.allocate_exact_size(vec2(content_w, total_rect.height()), Sense::hover());
        if ui.is_rect_visible(right_rect) {
            ui.painter()
                .rect_filled(right_rect, Rounding::ZERO, theme::BLACK_PRIMARY_100);
        }
        let mut right_ui = ui.new_child(
            egui::UiBuilder::new()
                .max_rect(right_rect.shrink2(vec2(32.0, 16.0)))
                .layout(Layout::top_down(Align::Min)),
        );
        right_ui.spacing_mut().item_spacing = vec2(8.0, 12.0);

        // Top-right close X + divider
        right_ui.horizontal(|ui| {
            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                if close_x_button(ui) {
                    state.close_requested = true;
                }
            });
        });
        let (div_r, _) =
            right_ui.allocate_exact_size(vec2(right_ui.available_width(), 1.0), Sense::hover());
        right_ui
            .painter()
            .rect_filled(div_r, Rounding::ZERO, theme::SECONDARY_TROUT_60);

        ScrollArea::vertical()
            .id_salt("gg_settings_right_scroll")
            .auto_shrink([false, false])
            .show(&mut right_ui, |ui| {
                ui.spacing_mut().item_spacing = vec2(8.0, 12.0);
                match state.active_sub_tab {
                    SettingsSubTab::Shortcuts => draw_shortcuts_content(ui, store, state),
                    SettingsSubTab::Overlays => draw_overlays_content(ui, store),
                    SettingsSubTab::BackupDeviceSwitch => {}
                }
            });
    });
}

fn draw_shortcuts_content(ui: &mut Ui, store: &mut Store, state: &mut SettingsUiState) {
    if let Some((ref cap_role, ref cap_action)) = state.capturing_shortcut.clone() {
        if let Some(combo) = poll_pressed_key_combo(ui) {
            if combo == "Escape" {
                state.capturing_shortcut = None;
            } else {
                store.set_shortcut(cap_role, cap_action, &combo);
                state.capturing_shortcut = None;
            }
        }
    }

    ui.label(
        RichText::new("SONAR SHORTCUTS")
            .font(theme::font_semibold(15.0))
            .color(theme::GREY_PRIMARY_100),
    );
    ui.label(
        RichText::new("Define your keybinds for Sonar. Shortcuts can use modifiers like Ctrl, Shift, Alt or a single key press. If Moments is on please be mindful not to set the same shortcuts.")
            .font(theme::font_regular(12.0))
            .color(theme::GREY_PRIMARY_70),
    );

    // [Sonar] | Sonar for Streamers
    ui.horizontal(|ui| {
        ui.spacing_mut().item_spacing = vec2(12.0, 0.0);
        for (cat, label) in [
            (ShortcutCategory::Sonar, "Sonar"),
            (ShortcutCategory::SonarForStreamers, "Sonar for Streamers"),
        ] {
            let sel = state.shortcut_category == cat;
            let btn = egui::Button::new(
                RichText::new(label)
                    .font(theme::font_semibold(12.0))
                    .color(if sel {
                        theme::GREY_SECONDARY_100
                    } else {
                        theme::GREY_PRIMARY_70
                    }),
            )
            .fill(if sel {
                theme::PRIMARY_PURPLE_100
            } else {
                Color32::TRANSPARENT
            })
            .rounding(Rounding::same(4.0))
            .min_size(vec2(64.0, 28.0));
            if ui.add(btn).clicked() {
                state.shortcut_category = cat;
            }
        }
    });

    // [All] | Master | Game Chat Media Aux | Mic
    ui.horizontal(|ui| {
        ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
        let filters: &[(Option<&str>, &str)] = &[
            (None, "All"),
            (Some("master"), "Master"),
            (Some("game"), "Game"),
            (Some("chatRender"), "Chat"),
            (Some("media"), "Media"),
            (Some("aux"), "Aux"),
            (Some("chatCapture"), "Mic"),
        ];
        for &(key, label) in filters {
            let sel = state.shortcut_role_filter.as_deref() == key;
            let btn = egui::Button::new(
                RichText::new(label)
                    .font(theme::font_semibold(11.5))
                    .color(if sel {
                        theme::GREY_SECONDARY_100
                    } else {
                        theme::GREY_PRIMARY_70
                    }),
            )
            .fill(if sel {
                theme::PRIMARY_PURPLE_100
            } else {
                Color32::TRANSPARENT
            })
            .rounding(Rounding::same(4.0))
            .min_size(vec2(48.0, 26.0));
            if ui.add(btn).clicked() {
                state.shortcut_role_filter = key.map(str::to_string);
            }
        }
    });

    ui.label(
        RichText::new("Device change")
            .font(theme::font_regular(12.0))
            .color(theme::GREY_PRIMARY_70),
    );
    let dev_roles: &[(&str, &str)] = &[
        ("game", "Game"),
        ("chatRender", "Chat"),
        ("media", "Media"),
        ("aux", "Aux"),
        ("chatCapture", "Mic"),
    ];
    for &(rk, rl) in dev_roles {
        if state
            .shortcut_role_filter
            .as_deref()
            .is_some_and(|f| f != rk)
        {
            continue;
        }
        for (ak, al) in [
            ("previousDevice", "Previous device"),
            ("nextDevice", "Next device"),
        ] {
            draw_shortcut_row(ui, store, state, rk, &format!("{rl} - {al}"), ak);
        }
    }

    ui.add_space(6.0);
    ui.label(
        RichText::new("Volume & mute")
            .font(theme::font_regular(12.0))
            .color(theme::GREY_PRIMARY_70),
    );
    let vol_roles: &[(&str, &str)] = &[
        ("master", "Master"),
        ("game", "Game"),
        ("chatRender", "Chat"),
        ("media", "Media"),
        ("aux", "Aux"),
        ("chatCapture", "Mic"),
    ];
    for &(rk, rl) in vol_roles {
        if state
            .shortcut_role_filter
            .as_deref()
            .is_some_and(|f| f != rk)
        {
            continue;
        }
        for (ak, al) in [
            ("volumeUp", "Volume Up"),
            ("volumeDown", "Volume Down"),
            ("mute", "Mute / Unmute"),
        ] {
            draw_shortcut_row(ui, store, state, rk, &format!("{rl} - {al}"), ak);
        }
    }
}

fn draw_shortcut_row(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut SettingsUiState,
    role_key: &str,
    row_title: &str,
    action_key: &str,
) {
    let current_combo = store
        .shortcuts
        .iter()
        .find(|s| s.role == role_key && s.action == action_key)
        .map(|s| s.key_combo.clone())
        .unwrap_or_default();
    let is_listening = state
        .capturing_shortcut
        .as_ref()
        .is_some_and(|(r, a)| r == role_key && a == action_key);

    Frame::none()
        .fill(theme::BLACK_SECONDARY_100)
        .rounding(Rounding::same(4.0))
        .inner_margin(Margin::symmetric(14.0, 10.0))
        .show(ui, |ui| {
            ui.set_width((ui.available_width() - 4.0).max(260.0));
            ui.horizontal(|ui| {
                ui.label(
                    RichText::new(row_title)
                        .font(theme::font_regular(12.5))
                        .color(theme::GREY_PRIMARY_100),
                );
                ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                    let cap_label = if is_listening {
                        "Press keys... (Esc)".to_string()
                    } else if current_combo.is_empty() {
                        "Assign Key".to_string()
                    } else {
                        current_combo.clone()
                    };
                    let btn = egui::Button::new(
                        RichText::new(cap_label)
                            .font(theme::font_regular(11.5))
                            .color(if is_listening {
                                theme::GREY_SECONDARY_100
                            } else {
                                theme::GREY_PRIMARY_90
                            }),
                    )
                    .fill(if is_listening {
                        theme::PRIMARY_PURPLE_100
                    } else {
                        theme::BLACK_PRIMARY_40
                    })
                    .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
                    .rounding(Rounding::same(4.0))
                    .min_size(vec2(106.0, 28.0));
                    if ui.add(btn).clicked() {
                        state.capturing_shortcut = if is_listening {
                            None
                        } else {
                            Some((role_key.to_string(), action_key.to_string()))
                        };
                    }
                    if !current_combo.is_empty()
                        && ui
                            .add(
                                egui::Button::new(
                                    RichText::new("Clear")
                                        .font(theme::font_regular(10.5))
                                        .color(theme::GREY_PRIMARY_60),
                                )
                                .fill(theme::SECONDARY_TROUT_20)
                                .min_size(vec2(48.0, 26.0)),
                            )
                            .clicked()
                    {
                        store.set_shortcut(role_key, action_key, "");
                    }
                });
            });
        });
}

fn draw_overlays_content(ui: &mut Ui, store: &mut Store) {
    ui.label(
        RichText::new("OVERLAYS")
            .font(theme::font_semibold(15.0))
            .color(theme::GREY_PRIMARY_100),
    );
    ui.label(
        RichText::new("Turn on & off overlays to notify you that Sonar is working in the background.")
            .font(theme::font_regular(12.0))
            .color(theme::GREY_PRIMARY_70),
    );

    let mut disp = store.overlays.is_enabled;
    setting_toggle_row(
        ui,
        "Display overlays",
        Some("Sonar will display an animation to let you know that an event has taken place."),
        &mut disp,
    );
    if disp != store.overlays.is_enabled {
        store.set_overlays_enabled(disp);
    }

    let mut hw_trig = store.overlays.is_hardware_triggered_enabled;
    setting_toggle_row(
        ui,
        "Display hardware triggered overlays",
        Some("Turn on & off hardware triggered overlays (Alias - Alias pro)"),
        &mut hw_trig,
    );
    if hw_trig != store.overlays.is_hardware_triggered_enabled {
        store.set_overlays_hardware_triggered(hw_trig);
    }

    let mut vol = store.overlays.volume;
    if overlay_checkbox(ui, &mut vol, "Volume") {
        store.set_overlay_kind_enabled("volume", vol);
    }
    let mut mute = store.overlays.mute;
    if overlay_checkbox(ui, &mut mute, "Mute / Unmute") {
        store.set_overlay_kind_enabled("mute", mute);
    }
    let mut multi = store.overlays.multiple_actions;
    if overlay_checkbox(ui, &mut multi, "Multiple actions") {
        store.set_overlay_kind_enabled("multipleActions", multi);
    }
    let mut dev_chg = store.overlays.device_change;
    if overlay_checkbox(ui, &mut dev_chg, "Device change") {
        store.set_overlay_kind_enabled("deviceChange", dev_chg);
    }

    ui.add_space(6.0);
    ui.label(
        RichText::new("Overlay position")
            .font(theme::font_regular(11.0))
            .color(theme::GREY_PRIMARY_60),
    );
    let positions = [
        ("TopLeft", "Top Left"),
        ("TopRight", "Top Right (Default)"),
        ("CenterLeft", "Center Left"),
        ("CenterRight", "Center Right"),
        ("BottomLeft", "Bottom Left"),
        ("BottomRight", "Bottom Right"),
    ];
    let current_label = positions
        .iter()
        .find(|(k, _)| k.eq_ignore_ascii_case(&store.overlays.position))
        .map(|(_, l)| *l)
        .unwrap_or("Top Right (Default)");

    let pos_popup_id = ui.make_persistent_id("overlay_pos_popup");
    let (box_r, box_resp) =
        ui.allocate_exact_size(vec2(ui.available_width().min(720.0), 80.0), Sense::click());
    if box_resp.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }
    if ui.is_rect_visible(box_r) {
        let p = ui.painter();
        p.rect_filled(box_r, Rounding::same(4.0), theme::BLACK_PRIMARY_40);
        p.rect_stroke(
            box_r,
            Rounding::same(4.0),
            Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60),
        );
        // Mini monitor preview
        let mon_r = Rect::from_min_size(pos2(box_r.left() + 16.0, box_r.top() + 14.0), vec2(74.0, 52.0));
        p.rect_filled(mon_r, Rounding::same(3.0), theme::BLACK_SECONDARY_100);
        p.rect_stroke(mon_r, Rounding::same(3.0), Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60));
        let pill_x = if store.overlays.position.contains("Left") {
            mon_r.left() + 6.0
        } else {
            mon_r.right() - 24.0
        };
        let pill_y = if store.overlays.position.contains("Bottom") {
            mon_r.bottom() - 12.0
        } else if store.overlays.position.contains("Center") {
            mon_r.center().y - 3.0
        } else {
            mon_r.top() + 10.0
        };
        p.rect_filled(
            Rect::from_min_size(pos2(pill_x, pill_y), vec2(18.0, 5.0)),
            Rounding::same(2.0),
            theme::PRIMARY_PURPLE_100,
        );
        p.text(
            pos2(mon_r.right() + 16.0, box_r.center().y),
            Align2::LEFT_CENTER,
            current_label,
            theme::font_regular(13.0),
            theme::GREY_PRIMARY_100,
        );
        icons::chevron_down(
            p,
            Rect::from_center_size(pos2(box_r.right() - 20.0, box_r.center().y), vec2(10.0, 10.0)),
            theme::GREY_PRIMARY_70,
        );
    }
    if box_resp.clicked() {
        ui.memory_mut(|m| m.toggle_popup(pos_popup_id));
    }
    egui::popup::popup_below_widget(
        ui,
        pos_popup_id,
        &box_resp,
        egui::popup::PopupCloseBehavior::CloseOnClickOutside,
        |ui| {
            ui.set_min_width(220.0);
            for (k, l) in positions {
                if ui.selectable_label(store.overlays.position.eq_ignore_ascii_case(k), l).clicked() {
                    store.set_overlay_position(k);
                    ui.memory_mut(|m| m.close_popup());
                }
            }
        },
    );
}

fn overlay_checkbox(ui: &mut Ui, checked: &mut bool, label: &str) -> bool {
    let mut changed = false;
    ui.horizontal(|ui| {
        ui.spacing_mut().item_spacing = vec2(10.0, 0.0);
        let (r, resp) = ui.allocate_exact_size(vec2(16.0, 16.0), Sense::click());
        if resp.hovered() {
            ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
        }
        if resp.clicked() {
            *checked = !*checked;
            changed = true;
        }
        if ui.is_rect_visible(r) {
            let p = ui.painter();
            if *checked {
                p.rect_filled(r, Rounding::same(2.0), theme::PRIMARY_PURPLE_100);
                p.add(egui::Shape::line(
                    vec![
                        pos2(r.left() + 3.5, r.center().y + 0.5),
                        pos2(r.center().x - 0.8, r.bottom() - 4.0),
                        pos2(r.right() - 3.2, r.top() + 4.0),
                    ],
                    Stroke::new(1.8_f32, theme::GREY_SECONDARY_100),
                ));
            } else {
                p.rect_stroke(
                    r,
                    Rounding::same(2.0),
                    Stroke::new(1.2_f32, theme::GREY_PRIMARY_100),
                );
            }
        }
        let lresp = ui.add(
            egui::Label::new(
                RichText::new(label)
                    .font(theme::font_regular(12.5))
                    .color(theme::GREY_PRIMARY_100),
            )
            .sense(Sense::click()),
        );
        if lresp.clicked() {
            *checked = !*checked;
            changed = true;
        }
    });
    changed
}

fn setting_toggle_row(ui: &mut Ui, title: &str, subtitle: Option<&str>, value: &mut bool) {
    ui.horizontal(|ui| {
        ui.vertical(|ui| {
            ui.label(
                RichText::new(title)
                    .font(theme::font_regular(13.0))
                    .color(theme::GREY_PRIMARY_100),
            );
            if let Some(sub) = subtitle {
                ui.label(
                    RichText::new(sub)
                        .font(theme::font_regular(11.5))
                        .color(theme::GREY_PRIMARY_60),
                );
            }
        });
        ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
            widgets::toggle_switch(ui, value);
        });
    });
}

fn poll_pressed_key_combo(ui: &Ui) -> Option<String> {
    const CANDIDATES: &[(Key, &str)] = &[
        (Key::Escape, "Escape"),
        (Key::F1, "F1"),
        (Key::F2, "F2"),
        (Key::F3, "F3"),
        (Key::F4, "F4"),
        (Key::F5, "F5"),
        (Key::F6, "F6"),
        (Key::F7, "F7"),
        (Key::F8, "F8"),
        (Key::F9, "F9"),
        (Key::F10, "F10"),
        (Key::F11, "F11"),
        (Key::F12, "F12"),
        (Key::A, "A"),
        (Key::B, "B"),
        (Key::C, "C"),
        (Key::D, "D"),
        (Key::E, "E"),
        (Key::F, "F"),
        (Key::G, "G"),
        (Key::H, "H"),
        (Key::I, "I"),
        (Key::J, "J"),
        (Key::K, "K"),
        (Key::L, "L"),
        (Key::M, "M"),
        (Key::N, "N"),
        (Key::O, "O"),
        (Key::P, "P"),
        (Key::Q, "Q"),
        (Key::R, "R"),
        (Key::S, "S"),
        (Key::T, "T"),
        (Key::U, "U"),
        (Key::V, "V"),
        (Key::W, "W"),
        (Key::X, "X"),
        (Key::Y, "Y"),
        (Key::Z, "Z"),
    ];

    ui.input(|i| {
        for &(key, name) in CANDIDATES {
            if i.key_pressed(key) {
                if key == Key::Escape {
                    return Some("Escape".to_string());
                }
                let mut parts = Vec::new();
                if i.modifiers.ctrl {
                    parts.push("Ctrl");
                }
                if i.modifiers.alt {
                    parts.push("Alt");
                }
                if i.modifiers.shift {
                    parts.push("Shift");
                }
                parts.push(name);
                return Some(parts.join("+"));
            }
        }
        None
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::{AudioDevice, ConnectionStatus};

    #[test]
    fn settings_renders_all_subtabs_and_syncs_physical_devices() {
        let ctx = egui::Context::default();
        theme::configure_fonts(&ctx);
        theme::apply(&ctx);
        let mut store = Store::default();
        store.connection_status = ConnectionStatus::Standalone;
        store.wasapi_active = true;
        store.wasapi_device_count = 2;
        store.audio_devices = vec![
            AudioDevice {
                friendly_name: "Speakers (Realtek(R) Audio)".into(),
                id: "out-1".into(),
                data_flow: "render".into(),
                state: "active".into(),
                is_vad: false,
                ..Default::default()
            },
            AudioDevice {
                friendly_name: "Microphone Array (Realtek)".into(),
                id: "in-1".into(),
                data_flow: "capture".into(),
                state: "active".into(),
                is_vad: false,
                ..Default::default()
            },
            AudioDevice {
                friendly_name: "SteelSeries Sonar - Gaming".into(),
                id: "vad-1".into(),
                data_flow: "render".into(),
                state: "active".into(),
                is_vad: true,
                ..Default::default()
            },
        ];

        let mut state = SettingsUiState::default();
        for tab in [
            SettingsSubTab::BackupDeviceSwitch,
            SettingsSubTab::Shortcuts,
            SettingsSubTab::Overlays,
        ] {
            state.active_sub_tab = tab;
            let _ = ctx.run(Default::default(), |ctx| {
                egui::CentralPanel::default().show(ctx, |ui| {
                    show(ui, &mut store, &mut state);
                });
            });
        }

        let out_items = collect_fallback_items(&store, Role::Game, false);
        assert_eq!(out_items.len(), 1);
        assert_eq!(out_items[0].id, "out-1");

        let in_items = collect_fallback_items(&store, Role::ChatCapture, false);
        assert_eq!(in_items.len(), 1);
        assert_eq!(in_items[0].id, "in-1");
    }
}
