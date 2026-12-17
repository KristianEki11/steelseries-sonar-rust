//! Classic 6-column Mixer and Streamer Dual-Mix view matching `UI_SPEC.md` and
//! `attachments/picture-1.png`.

use crate::model::{AudioDevice, ConnectionStatus, MixEndpoint, Role, RoutedApp};
use crate::store::wasapi::is_internal_audio_service;
use crate::store::{Mode, Store};
use crate::theme::{self, icons, widgets};
use crate::ui::{semibold, ActiveTab};
use egui::{
    pos2, vec2, Align, Align2, Area, Color32, CursorIcon, Frame, Id, Layout, Margin, Order,
    Painter, Pos2, Rect, RichText, Rounding, ScrollArea, Sense, Stroke, Ui, Vec2,
};

const MASTER_WIDTH: f32 = 210.0;
const CHANNEL_WIDTH: f32 = 177.0;
const COL_GAP: f32 = 3.0;
const MIC_GAP: f32 = 14.0;
const ROW_GAP: f32 = 1.0;

const HEADER_H: f32 = 39.0;
const PRESET_ROW_H: f32 = 32.0;
const DEVICE_ROW_H: f32 = 32.0;
const CHATMIX_H: f32 = 50.0;
const APPS_SECTION_H: f32 = 132.0;

#[derive(Clone)]
pub struct DraggedApp {
    pub process_id: u32,
    pub label: String,
    pub data_flow: String,
    pub source_role: Role,
    pub show_warning: bool,
    pub show_info: bool,
}

#[derive(Default)]
pub struct MixerUiState {
    pub open_preset_popup: Option<Role>,
    pub open_device_popup: Option<Role>,
    pub open_app_popup: Option<(u32, String, Role)>,
    pub editing_column: Option<Role>,
    pub disable_modal_role: Option<Role>,
    pub open_device_manager_requested: bool,
    pub preset_search: String,
    pub show_learn_more: bool,
    pub dragging_app: Option<DraggedApp>,
    apps_drop_rects: Vec<(Role, Rect)>,
    col_drop_rects: Vec<(Role, Rect)>,
}

pub fn show(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut MixerUiState,
    active_tab: &mut ActiveTab,
) -> bool {
    state.open_device_manager_requested = false;
    let media_on = store.is_channel_enabled(Role::Media);
    let aux_on = store.is_channel_enabled(Role::Aux);
    let extra_cols = usize::from(media_on) + usize::from(aux_on);

    let avail = ui.available_size();
    let total_h = (avail.y - 8.0).clamp(500.0, 598.0);
    let upper_h = total_h - COL_GAP - CHATMIX_H;
    let total_w = MASTER_WIDTH
        + COL_GAP * (3.0 + extra_cols as f32)
        + CHANNEL_WIDTH * (3.0 + extra_cols as f32)
        + MIC_GAP;

    let need_h_scroll = avail.x < total_w - 2.0;
    let need_v_scroll = avail.y < total_h + 4.0;

    let mut preset_anchor: Option<(Role, Rect)> = None;
    let mut device_anchor: Option<(Role, Rect)> = None;
    let mut app_anchor: Option<(u32, String, Role, Rect)> = None;
    state.apps_drop_rects.clear();
    state.col_drop_rects.clear();

    ScrollArea::new([need_h_scroll, need_v_scroll])
        .auto_shrink([false, true])
        .show(ui, |ui| {
            let mut grid_ctx = GridRenderCtx {
                preset_anchor: &mut preset_anchor,
                device_anchor: &mut device_anchor,
                app_anchor: &mut app_anchor,
            };

            let master_h = if store.mode == Mode::Stream {
                total_h
            } else {
                upper_h
            };

            ui.horizontal_top(|ui| {
                ui.spacing_mut().item_spacing = Vec2::ZERO;

                // Col 0: MASTER (flush with channel bottoms in Classic; flush with CHATMIX bottom in Streamer)
                draw_column(
                    ui,
                    store,
                    state,
                    active_tab,
                    Role::Master,
                    master_h,
                    upper_h,
                    &mut grid_ctx,
                );
                ui.add_space(COL_GAP);

                // Col 1 & 2 + CHATMIX stacked strictly beneath GAME & CHAT
                let mid_w = CHANNEL_WIDTH * 2.0 + COL_GAP;
                ui.allocate_ui_with_layout(
                    vec2(mid_w, total_h),
                    Layout::top_down(Align::Min),
                    |ui| {
                        ui.spacing_mut().item_spacing = Vec2::ZERO;
                        ui.horizontal_top(|ui| {
                            ui.spacing_mut().item_spacing = Vec2::ZERO;
                            draw_column(
                                ui,
                                store,
                                state,
                                active_tab,
                                Role::Game,
                                upper_h,
                                upper_h,
                                &mut grid_ctx,
                            );
                            ui.add_space(COL_GAP);
                            draw_column(
                                ui,
                                store,
                                state,
                                active_tab,
                                Role::ChatRender,
                                upper_h,
                                upper_h,
                                &mut grid_ctx,
                            );
                        });
                        ui.add_space(COL_GAP);
                        draw_chatmix_card(ui, store, mid_w, CHATMIX_H);
                    },
                );

                // Col 3: MEDIA (hidden when disabled)
                if media_on {
                    ui.add_space(COL_GAP);
                    draw_column(
                        ui,
                        store,
                        state,
                        active_tab,
                        Role::Media,
                        upper_h,
                        upper_h,
                        &mut grid_ctx,
                    );
                }

                // Col 4: AUX (hidden when disabled)
                if aux_on {
                    ui.add_space(COL_GAP);
                    draw_column(
                        ui,
                        store,
                        state,
                        active_tab,
                        Role::Aux,
                        upper_h,
                        upper_h,
                        &mut grid_ctx,
                    );
                }

                // Vertical separator gap separating output channels from MIC input
                let (sep_r, _) = ui.allocate_exact_size(vec2(MIC_GAP, upper_h), Sense::hover());
                let sep_x = sep_r.center().x;
                ui.painter().rect_filled(
                    Rect::from_min_max(
                        pos2(sep_x - 1.0, sep_r.top()),
                        pos2(sep_x + 1.0, sep_r.bottom()),
                    ),
                    Rounding::ZERO,
                    theme::SECONDARY_TROUT_40,
                );

                // Col 5: MIC
                draw_column(
                    ui,
                    store,
                    state,
                    active_tab,
                    Role::ChatCapture,
                    upper_h,
                    upper_h,
                    &mut grid_ctx,
                );
            });
        });

    // Render any open dropdowns above the grid
    if let Some((role, anchor)) = preset_anchor {
        draw_preset_popup(ui, store, state, active_tab, role, anchor);
    }
    if let Some((role, anchor)) = device_anchor {
        draw_device_popup(ui, store, state, active_tab, role, anchor);
    }
    if let Some((pid, flow, col_role, anchor)) = app_anchor {
        draw_app_reassign_popup(ui, store, state, pid, &flow, col_role, anchor);
    }

    if state.show_learn_more {
        draw_learn_more_modal(ui.ctx(), state);
    }
    if let Some(disable_role) = state.disable_modal_role {
        draw_disable_channel_modal(ui.ctx(), store, state, disable_role);
    }

    handle_app_drag_overlay_and_drop(ui, store, state);
    state.open_device_manager_requested
}

struct GridRenderCtx<'a> {
    preset_anchor: &'a mut Option<(Role, Rect)>,
    device_anchor: &'a mut Option<(Role, Rect)>,
    app_anchor: &'a mut Option<(u32, String, Role, Rect)>,
}

fn column_width(role: Role) -> f32 {
    if role == Role::Master {
        MASTER_WIDTH
    } else {
        CHANNEL_WIDTH
    }
}

#[allow(clippy::too_many_arguments)]
fn draw_column(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut MixerUiState,
    active_tab: &mut ActiveTab,
    role: Role,
    col_h: f32,
    upper_h: f32,
    ctx: &mut GridRenderCtx<'_>,
) {
    let width = column_width(role);
    let accent = theme::role_color(role.into());
    let is_master = role == Role::Master;
    let is_editing = state.editing_column == Some(role);
    let row_gap = if is_editing { 0.0 } else { ROW_GAP };

    ui.allocate_ui_with_layout(
        vec2(width, col_h),
        Layout::top_down(Align::Min),
        |ui| {
            ui.spacing_mut().item_spacing = Vec2::ZERO;

            // 1. Header row (#171F24)
            draw_header_row(ui, state, active_tab, role, width, accent, is_master, is_editing);
            if row_gap > 0.0 {
                ui.add_space(row_gap);
            }

            if is_editing {
                let editor_h = (col_h - HEADER_H).max(200.0);
                if is_master {
                    draw_master_editor_panel(ui, store, width, editor_h);
                } else {
                    draw_channel_editor_panel(ui, store, state, role, width, editor_h);
                }
                return;
            }

            // 2. Presets row (#171F24)
            draw_presets_row(ui, store, state, role, width, is_master, ctx.preset_anchor);
            ui.add_space(ROW_GAP);

            match store.mode {
                Mode::Classic => {
                    // 3. Devices row (#222931) in Classic only
                    draw_devices_row(ui, store, state, role, width, is_master, ctx.device_anchor);
                    ui.add_space(ROW_GAP);

                    // 4. Fader body (#2D343D)
                    let body_h =
                        (col_h - HEADER_H - PRESET_ROW_H - DEVICE_ROW_H - 3.0 * ROW_GAP).max(180.0);
                    draw_classic_body(
                        ui,
                        store,
                        state,
                        role,
                        width,
                        body_h,
                        ctx.app_anchor,
                    );
                }
                Mode::Stream => {
                    // Streamer Mode hides DEVICES row; MASTER body extends down to CHATMIX bottom
                    let top_rows_h = HEADER_H + PRESET_ROW_H + 2.0 * ROW_GAP;
                    let body_h = (col_h - top_rows_h).max(180.0);
                    let upper_body_h = (upper_h - top_rows_h).max(180.0);
                    draw_streamer_body(
                        ui,
                        store,
                        state,
                        role,
                        width,
                        body_h,
                        upper_body_h,
                        ctx.app_anchor,
                    );
                }
            }
        },
    );
}

#[allow(clippy::too_many_arguments)]
fn draw_header_row(
    ui: &mut Ui,
    state: &mut MixerUiState,
    active_tab: &mut ActiveTab,
    role: Role,
    width: f32,
    accent: Color32,
    is_master: bool,
    is_editing: bool,
) {
    let (rect, resp) = ui.allocate_exact_size(vec2(width, HEADER_H), Sense::click());
    let rounding = Rounding {
        nw: 4.0,
        ne: 4.0,
        sw: 0.0,
        se: 0.0,
    };
    let bg = if resp.hovered() && !is_master {
        theme::SECONDARY_TROUT_20
    } else {
        theme::BLACK_SECONDARY_100
    };
    ui.painter().rect_filled(rect, rounding, bg);

    // SwitchButton positioned right: 10px
    let gear_rect = Rect::from_center_size(
        pos2(rect.right() - 10.0 - 12.0, rect.center().y),
        vec2(24.0, 24.0),
    );
    let mut gear_clicked = false;
    ui.scope_builder(egui::UiBuilder::new().max_rect(gear_rect), |ui| {
        if widgets::switch_column_button(ui, is_editing, true)
            .on_hover_text(if is_editing {
                "Close column settings"
            } else {
                "Open column settings"
            })
            .clicked()
        {
            gear_clicked = true;
        }
    });

    // Center icon + role label inside padding: 0 44px 0 10px (never colliding with SwitchButton)
    let label_str = role.title().to_uppercase();
    let font = theme::font_semibold(16.0);
    let galley = ui
        .painter()
        .layout_no_wrap(label_str, font, accent);
    let icon_size = 18.0;
    let gap = 10.0;
    let group_w = icon_size + gap + galley.size().x;
    let content_left = rect.left() + 10.0;
    let content_right = rect.right() - 44.0;
    let start_x = ((content_left + content_right) * 0.5 - group_w * 0.5)
        .clamp(content_left, (content_right - group_w).max(content_left));

    let icon_rect = Rect::from_center_size(
        pos2(start_x + icon_size * 0.5, rect.center().y),
        vec2(icon_size, icon_size),
    );
    icons::role_icon(ui.painter(), icon_rect, role.into(), accent);
    ui.painter().galley(
        pos2(
            start_x + icon_size + gap,
            rect.center().y - galley.size().y * 0.5,
        ),
        galley,
        accent,
    );

    if gear_clicked {
        state.open_preset_popup = None;
        state.open_device_popup = None;
        state.open_app_popup = None;
        state.editing_column = if is_editing { None } else { Some(role) };
    } else if resp.clicked() && !is_master {
        *active_tab = ActiveTab::Channel(role);
    }
    if resp.hovered() && !is_master {
        ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
    }
}

fn active_preset_info(store: &Store, role: Role) -> (String, String) {
    let ch = store.channel_role(role);
    if let Some(ref pid) = ch.preset_id {
        if let Some(p) = store.presets.iter().find(|p| &p.id == pid) {
            return (p.name.clone(), p.image.clone());
        }
    }
    if let Some(ref name) = ch.preset {
        if let Some(p) = store
            .presets_for_role(role)
            .into_iter()
            .find(|p| p.name == *name)
        {
            return (p.name.clone(), p.image.clone());
        }
        return (name.clone(), String::new());
    }
    store
        .presets_for_role(role)
        .first()
        .map(|p| (p.name.clone(), p.image.clone()))
        .unwrap_or_else(|| ("Default".to_string(), String::new()))
}

fn draw_presets_row(
    ui: &mut Ui,
    store: &Store,
    state: &mut MixerUiState,
    role: Role,
    width: f32,
    is_master: bool,
    anchor_out: &mut Option<(Role, Rect)>,
) {
    let (rect, resp) = ui.allocate_exact_size(
        vec2(width, PRESET_ROW_H),
        if is_master {
            Sense::hover()
        } else {
            Sense::click()
        },
    );

    if is_master {
        ui.painter()
            .rect_filled(rect, Rounding::ZERO, theme::BLACK_SECONDARY_100);
        ui.painter().text(
            pos2(rect.left() + 8.0, rect.center().y),
            Align2::LEFT_CENTER,
            "PRESETS",
            theme::font_light(12.0),
            theme::GREY_PRIMARY_40,
        );
        return;
    }

    let is_open = state.open_preset_popup == Some(role);
    let bg = if is_open || resp.hovered() {
        theme::SECONDARY_TROUT_20
    } else {
        theme::BLACK_SECONDARY_100
    };
    ui.painter().rect_filled(rect, Rounding::ZERO, bg);

    let (name, image_key) = active_preset_info(store, role);
    let font = theme::font_regular(12.0);
    let badge_d = 18.0;
    let badge_gap = 6.0;
    let max_content_w = (width - 20.0).max(40.0);
    let max_text_w = (max_content_w - badge_d - badge_gap).max(16.0);
    let mut galley = ui
        .painter()
        .layout_no_wrap(name.clone(), font.clone(), theme::GREY_PRIMARY_100);
    if galley.size().x > max_text_w {
        let mut truncated = name.clone();
        while !truncated.is_empty() {
            truncated.pop();
            let candidate = format!("{truncated}...");
            let g = ui
                .painter()
                .layout_no_wrap(candidate, font.clone(), theme::GREY_PRIMARY_100);
            if g.size().x <= max_text_w || truncated.is_empty() {
                galley = g;
                break;
            }
        }
    }
    let group_w = badge_d + badge_gap + galley.size().x;
    let min_x = rect.left() + 10.0;
    let max_x = (rect.right() - 10.0 - group_w).max(min_x);
    let start_x = (rect.center().x - group_w * 0.5).clamp(min_x, max_x);

    let badge_rect = Rect::from_center_size(
        pos2(start_x + badge_d * 0.5, rect.center().y),
        vec2(badge_d, badge_d),
    );
    ui.painter()
        .circle_filled(badge_rect.center(), 9.0, theme::PRIMARY_PURPLE_100);
    icons::preset_art(
        ui.painter(),
        badge_rect.shrink(3.0),
        &image_key,
        Color32::WHITE,
    );

    ui.painter().galley(
        pos2(
            start_x + badge_d + badge_gap,
            rect.center().y - galley.size().y * 0.5,
        ),
        galley,
        theme::GREY_PRIMARY_100,
    );

    if resp.hovered() {
        ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
    }
    if resp.clicked() {
        state.open_device_popup = None;
        state.open_app_popup = None;
        state.preset_search.clear();
        state.open_preset_popup = if is_open { None } else { Some(role) };
    }
    resp.on_hover_text(format!("Active preset: {name}\nClick to switch preset"));

    if state.open_preset_popup == Some(role) {
        *anchor_out = Some((role, rect));
    }
}

fn selected_device_id(store: &Store, role: Role) -> Option<String> {
    store.selected_device_id_for_role(role)
}

fn active_device_label(store: &Store, role: Role) -> String {
    if let Some(dev_id) = selected_device_id(store, role) {
        return store
            .device_label(&dev_id)
            .unwrap_or_else(|| "Connected Device".to_string());
    }
    "No device selected".to_string()
}

fn draw_devices_row(
    ui: &mut Ui,
    store: &Store,
    state: &mut MixerUiState,
    role: Role,
    width: f32,
    is_master: bool,
    anchor_out: &mut Option<(Role, Rect)>,
) {
    let (rect, resp) = ui.allocate_exact_size(
        vec2(width, DEVICE_ROW_H),
        if is_master {
            Sense::hover()
        } else {
            Sense::click()
        },
    );

    if is_master {
        ui.painter()
            .rect_filled(rect, Rounding::ZERO, theme::SECONDARY_TROUT_20);
        ui.painter().text(
            pos2(rect.left() + 8.0, rect.center().y),
            Align2::LEFT_CENTER,
            "DEVICES",
            theme::font_light(12.0),
            theme::GREY_PRIMARY_40,
        );
        if store.link_all_enabled {
            let link_rect = Rect::from_center_size(
                pos2(rect.right() - 16.0, rect.center().y),
                vec2(14.0, 14.0),
            );
            icons::link_icon(ui.painter(), link_rect, theme::PRIMARY_PURPLE_100, true);
            resp.on_hover_text("Same playback device linked across all output channels");
        }
        return;
    }

    let is_open = state.open_device_popup == Some(role);
    let bg = if is_open || resp.hovered() {
        theme::SECONDARY_TROUT_30
    } else {
        theme::SECONDARY_TROUT_20
    };
    ui.painter().rect_filled(rect, Rounding::ZERO, bg);

    let dev_name = active_device_label(store, role);
    let display_vol = store.device_volume_for_role(role);
    let pct_str = format!("{:.0}%", display_vol * 100.0);

    let icon_col = if dev_name == "No device selected" {
        theme::GREY_PRIMARY_40
    } else {
        theme::GREY_PRIMARY_70
    };
    let name_left = if role == Role::ChatCapture {
        rect.left() + 10.0
    } else {
        let icon_rect = Rect::from_center_size(
            pos2(rect.left() + 18.0, rect.center().y),
            vec2(14.0, 14.0),
        );
        icons::link_icon(ui.painter(), icon_rect, icon_col, store.link_all_enabled);
        rect.left() + 32.0
    };

    let pct_galley = ui
        .painter()
        .layout_no_wrap(pct_str.clone(), theme::font_regular(12.0), theme::GREY_PRIMARY_70);
    let pct_w = pct_galley.size().x;
    ui.painter().galley(
        pos2(
            rect.right() - 8.0 - pct_w,
            rect.center().y - pct_galley.size().y * 0.5,
        ),
        pct_galley,
        theme::GREY_PRIMARY_70,
    );

    let name_rect = Rect::from_min_max(
        pos2(name_left, rect.top()),
        pos2(rect.right() - 12.0 - pct_w, rect.bottom()),
    );
    let name_col = if dev_name == "No device selected" {
        theme::GREY_PRIMARY_40
    } else {
        theme::GREY_PRIMARY_100
    };
    ui.scope_builder(egui::UiBuilder::new().max_rect(name_rect), |ui| {
        ui.with_layout(Layout::left_to_right(Align::Center), |ui| {
            ui.add(
                egui::Label::new(
                    RichText::new(&dev_name)
                        .font(theme::font_regular(12.0))
                        .color(name_col),
                )
                .truncate()
                .selectable(false),
            );
        });
    });

    if resp.hovered() {
        ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
    }
    if resp.clicked() {
        state.open_preset_popup = None;
        state.open_app_popup = None;
        state.open_device_popup = if is_open { None } else { Some(role) };
    }
    let tip = if role == Role::ChatCapture {
        if store.mic_attached {
            format!(
                "Mic: {dev_name} (Active)\nLevel: {pct_str}\nClick to switch audio endpoint"
            )
        } else {
            format!(
                "Mic: {dev_name} — Standby (auto-activates when an app uses mic)\nLevel: {pct_str}\nClick to switch audio endpoint"
            )
        }
    } else {
        format!("Device: {dev_name}\nLevel: {pct_str}\nClick to switch audio endpoint")
    };
    resp.on_hover_text(tip);

    if state.open_device_popup == Some(role) {
        *anchor_out = Some((role, rect));
    }
}

fn body_rounding(role: Role) -> Rounding {
    if matches!(role, Role::Game | Role::ChatRender) {
        Rounding::ZERO
    } else {
        Rounding {
            nw: 0.0,
            ne: 0.0,
            sw: 4.0,
            se: 4.0,
        }
    }
}

#[allow(clippy::too_many_arguments)]
fn draw_classic_body(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut MixerUiState,
    role: Role,
    width: f32,
    body_h: f32,
    app_anchor: &mut Option<(u32, String, Role, Rect)>,
) {
    let (body_rect, _) = ui.allocate_exact_size(vec2(width, body_h), Sense::hover());
    state.col_drop_rects.push((role, body_rect));
    ui.painter()
        .rect_filled(body_rect, body_rounding(role), theme::SECONDARY_TROUT_40);

    let top_pad = 22.0;
    let gap_fader_mute = 14.0;
    let mute_h = 26.0;
    let gap_mute_apps = 12.0;
    let fader_h = (body_h - top_pad - gap_fader_mute - mute_h - gap_mute_apps - APPS_SECTION_H)
        .max(110.0);

    ui.scope_builder(egui::UiBuilder::new().max_rect(body_rect), |ui| {
        ui.spacing_mut().item_spacing = Vec2::ZERO;
        ui.with_layout(Layout::top_down(Align::Center), |ui| {
            ui.add_space(top_pad);

            let ch = store.channel_role(role).clone();
            let mut vol = ch.volume;
            let peak = store.channel_peak(role);
            let fader_resp = widgets::vertical_fader_with_peak(ui, &mut vol, peak, ch.muted, fader_h);
            if fader_resp.changed() {
                set_classic_or_linked_volume(store, role, vol);
            }
            if role == Role::Game {
                let is_fader_shot = ui
                    .ctx()
                    .data(|d| d.get_temp::<String>(Id::new("cli_shot_state")))
                    .as_deref()
                    == Some("fader-drag");
                if is_fader_shot {
                    let travel_h = (fader_h - 22.0).max(1.0);
                    let thumb_y = fader_resp.rect.top() + 11.0 + (1.0 - vol.clamp(0.0, 1.0)) * travel_h;
                    let tip_rect = Rect::from_center_size(
                        pos2(fader_resp.rect.center().x, thumb_y - 24.0),
                        vec2(48.0, 20.0),
                    );
                    ui.painter().rect_filled(
                        tip_rect,
                        Rounding::same(4.0),
                        theme::BLACK_SECONDARY_30,
                    );
                    ui.painter().text(
                        tip_rect.center(),
                        Align2::CENTER_CENTER,
                        format!("{:.0}%", vol * 100.0),
                        theme::font_regular(11.0),
                        theme::GREY_PRIMARY_90,
                    );
                }
            }

            ui.add_space(gap_fader_mute);
            let mut muted = ch.muted;
            let mute_resp = widgets::mute_button(ui, &mut muted);
            if mute_resp.changed() {
                store.toggle_mute(role);
            }
            mute_resp.on_hover_text(if muted { "Unmute" } else { "Mute" });

            ui.add_space(gap_mute_apps);
            draw_apps_box(ui, store, state, role, width, APPS_SECTION_H, app_anchor);
        });
    });
}

fn set_classic_or_linked_volume(store: &mut Store, role: Role, vol: f32) {
    store.set_volume(role, vol);
    if role != Role::Master && role != Role::ChatCapture && store.channel_role(role).linked {
        for other in [Role::Game, Role::ChatRender, Role::Media, Role::Aux] {
            if other != role && store.channel_role(other).linked {
                store.set_volume(other, vol);
            }
        }
    }
}

fn streamer_endpoints(store: &Store, role: Role) -> (MixEndpoint, MixEndpoint) {
    if let Some(m) = store.mix_states.get(role.api_role()) {
        (m.monitoring, m.streaming)
    } else {
        let ch = store.channel_role(role);
        let ep = MixEndpoint {
            volume: ch.volume,
            muted: ch.muted,
        };
        (ep, ep)
    }
}

#[allow(clippy::too_many_arguments)]
fn draw_streamer_body(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut MixerUiState,
    role: Role,
    width: f32,
    body_h: f32,
    upper_body_h: f32,
    app_anchor: &mut Option<(u32, String, Role, Rect)>,
) {
    let (body_rect, _) = ui.allocate_exact_size(vec2(width, body_h), Sense::hover());
    state.col_drop_rects.push((role, body_rect));
    ui.painter()
        .rect_filled(body_rect, body_rounding(role), theme::SECONDARY_TROUT_40);

    let is_master = role == Role::Master;
    let top_pad = 14.0;
    let icon_strip_h = 34.0;
    let gap_strip_fader = 6.0;
    let gap_fader_mute = 14.0;
    let mute_h = 26.0;
    let gap_mute_apps = 12.0;
    let fader_h = (upper_body_h
        - top_pad
        - icon_strip_h
        - gap_strip_fader
        - gap_fader_mute
        - mute_h
        - gap_mute_apps
        - APPS_SECTION_H)
        .max(96.0);
    let sub_col_h = icon_strip_h + gap_strip_fader + fader_h + gap_fader_mute + mute_h;

    let p_on = is_master || store.is_role_in_stream_mix("monitoring", role);
    let s_on = is_master || store.is_role_in_stream_mix("streaming", role);
    let (personal_ep, stream_ep) = streamer_endpoints(store, role);

    let pad_x = if is_master { 10.0 } else { 8.0 };
    let inner_gap = if is_master { 10.0 } else { 8.0 };
    let strip_w = width - pad_x * 2.0;
    let sub_w = (strip_w - inner_gap) * 0.5;

    ui.scope_builder(egui::UiBuilder::new().max_rect(body_rect), |ui| {
        ui.spacing_mut().item_spacing = Vec2::ZERO;
        ui.with_layout(Layout::top_down(Align::Center), |ui| {
            ui.add_space(top_pad);

            ui.allocate_ui_with_layout(
                vec2(strip_w, sub_col_h),
                Layout::left_to_right(Align::Min),
                |ui| {
                    ui.spacing_mut().item_spacing = vec2(inner_gap, 0.0);

                    // Left sub-column: Personal Mix (Headphone icon + 10x10 dot + fader + Mute)
                    ui.allocate_ui_with_layout(
                        vec2(sub_w, sub_col_h),
                        Layout::top_down(Align::Center),
                        |ui| {
                            ui.spacing_mut().item_spacing = Vec2::ZERO;
                            draw_streamer_mix_header(
                                ui,
                                sub_w,
                                icon_strip_h,
                                is_master,
                                true,
                                p_on,
                                || {
                                    store.set_role_in_stream_mix("monitoring", role, !p_on);
                                },
                            );

                            ui.add_space(gap_strip_fader);
                            let mut pv = personal_ep.volume;
                            let p_peak = if p_on {
                                store.channel_peak(role)
                            } else {
                                0.0
                            };
                            let f_resp = widgets::vertical_fader_with_peak(
                                ui,
                                &mut pv,
                                p_peak,
                                personal_ep.muted,
                                fader_h,
                            );
                            if f_resp.changed() {
                                store.set_streamer_volume("monitoring", role, pv);
                            }

                            ui.add_space(gap_fader_mute);
                            let mut pm = personal_ep.muted;
                            let m_resp = widgets::mute_button(ui, &mut pm);
                            if m_resp.changed() {
                                store.set_streamer_mute("monitoring", role, pm);
                            }
                            m_resp.on_hover_text(if pm { "Unmute Personal" } else { "Mute Personal" });
                        },
                    );

                    // Right sub-column: Stream Mix (Broadcast icon + 10x10 dot + fader + Mute [+ Ear on Master])
                    ui.allocate_ui_with_layout(
                        vec2(sub_w, sub_col_h),
                        Layout::top_down(Align::Center),
                        |ui| {
                            ui.spacing_mut().item_spacing = Vec2::ZERO;
                            draw_streamer_mix_header(
                                ui,
                                sub_w,
                                icon_strip_h,
                                is_master,
                                false,
                                s_on,
                                || {
                                    store.set_role_in_stream_mix("streaming", role, !s_on);
                                },
                            );

                            ui.add_space(gap_strip_fader);
                            let mut sv = stream_ep.volume;
                            let s_peak = if s_on {
                                store.channel_peak(role)
                            } else {
                                0.0
                            };
                            let f_resp = widgets::vertical_fader_with_peak(
                                ui,
                                &mut sv,
                                s_peak,
                                stream_ep.muted,
                                fader_h,
                            );
                            if f_resp.changed() {
                                store.set_streamer_volume("streaming", role, sv);
                            }

                            ui.add_space(gap_fader_mute);
                            if is_master {
                                ui.allocate_ui_with_layout(
                                    vec2(56.0, mute_h),
                                    Layout::left_to_right(Align::Center),
                                    |ui| {
                                        ui.spacing_mut().item_spacing = vec2(4.0, 0.0);
                                        draw_stream_mute_btn(ui, store, role, stream_ep.muted);
                                        draw_ear_monitoring_btn(ui, store);
                                    },
                                );
                            } else {
                                draw_stream_mute_btn(ui, store, role, stream_ep.muted);
                            }
                        },
                    );
                },
            );

            ui.add_space(gap_mute_apps);
            draw_apps_box(ui, store, state, role, width, APPS_SECTION_H, app_anchor);
        });
    });
}

fn draw_streamer_mix_header(
    ui: &mut Ui,
    sub_w: f32,
    strip_h: f32,
    is_master: bool,
    is_personal: bool,
    enabled: bool,
    on_toggle: impl FnOnce(),
) {
    let sense = if is_master { Sense::hover() } else { Sense::click() };
    let (r_btn, resp) = ui.allocate_exact_size(vec2(sub_w, strip_h), sense);

    if !is_master && resp.hovered() {
        ui.painter().rect_filled(
            r_btn,
            Rounding::same(4.0),
            theme::FORGE_TRANSPARENT_ENABLED,
        );
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }

    let icon_col = if is_master || enabled {
        theme::GREY_PRIMARY_100
    } else {
        theme::GREY_PRIMARY_40
    };
    let icon_y = if is_master {
        r_btn.center().y
    } else {
        r_btn.top() + 10.0
    };
    let icon_rect = Rect::from_center_size(pos2(r_btn.center().x, icon_y), vec2(20.0, 20.0));

    if is_personal {
        icons::personal_headphones(ui.painter(), icon_rect, icon_col, is_master || enabled);
    } else {
        icons::stream_waves(ui.painter(), icon_rect, icon_col, is_master || enabled);
    }

    if !is_master {
        let dot_col = if enabled {
            theme::SUPPORT_GREEN_100
        } else {
            theme::GREY_PRIMARY_40
        };
        ui.painter()
            .circle_filled(pos2(r_btn.center().x, r_btn.top() + 27.0), 5.0, dot_col);
        if resp.clicked() {
            on_toggle();
        }
    }

    let tip = match (is_master, is_personal, enabled) {
        (true, true, _) => "Personal Mix master level",
        (true, false, _) => "Stream Mix master level",
        (false, true, true) => "Included in Personal Mix (click to toggle)",
        (false, true, false) => "Excluded from Personal Mix (click to toggle)",
        (false, false, true) => "Included in Stream Mix (click to toggle)",
        (false, false, false) => "Excluded from Stream Mix (click to toggle)",
    };
    resp.on_hover_text(tip);
}

fn draw_stream_mute_btn(ui: &mut Ui, store: &mut Store, role: Role, muted: bool) {
    let mut sm = muted;
    let m_resp = widgets::mute_button(ui, &mut sm);
    if m_resp.changed() {
        store.set_streamer_mute("streaming", role, sm);
    }
    m_resp.on_hover_text(if sm { "Unmute Stream" } else { "Mute Stream" });
}

fn draw_ear_monitoring_btn(ui: &mut Ui, store: &mut Store) {
    let locked = store.stream_monitoring_locked;
    let (rect, resp) = ui.allocate_exact_size(
        vec2(26.0, 26.0),
        if locked { Sense::hover() } else { Sense::click() },
    );
    if !locked && resp.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }

    let enabled = store.stream_monitoring_enabled;
    let border_col = if locked {
        theme::GREY_PRIMARY_40
    } else if enabled {
        theme::SUPPORT_GREEN_100
    } else if resp.hovered() {
        theme::GREY_PRIMARY_100
    } else {
        theme::SECONDARY_TROUT_90
    };
    let icon_col = if locked {
        theme::GREY_PRIMARY_40
    } else if enabled {
        theme::SUPPORT_GREEN_100
    } else {
        theme::GREY_PRIMARY_100
    };

    if !locked && resp.hovered() {
        ui.painter()
            .rect_filled(rect, Rounding::same(4.0), theme::FORGE_TRANSPARENT_ENABLED);
    }
    ui.painter().rect_stroke(
        rect.shrink(0.5),
        Rounding::same(4.0),
        Stroke::new(1.0_f32, border_col),
    );
    draw_ear_icon(
        ui.painter(),
        Rect::from_center_size(rect.center(), vec2(14.0, 14.0)),
        icon_col,
    );

    if !locked && resp.clicked() {
        store.set_stream_monitoring(!enabled);
    }
    let tip = if locked {
        "Stream monitoring is unavailable because Personal and Stream use the same output device"
    } else {
        "Listen to what your audience hears"
    };
    resp.on_hover_text(tip);
}

fn apps_for_column<'a>(store: &'a Store, col_role: Role) -> Vec<&'a RoutedApp> {
    if col_role == Role::ChatCapture {
        return store
            .routed_apps
            .iter()
            .filter(|app| {
                !is_internal_audio_service(
                    app.process_id,
                    app.is_system_sound,
                    &app.process_name,
                    &app.display_name,
                ) && !app.state.eq_ignore_ascii_case("expired")
                    && Role::from_device_key(&app.role) == Some(Role::ChatCapture)
            })
            .collect();
    }

    // Deduplicate render apps by normalized label so one real application
    // appears only once in its highest-priority column:
    // 1. active + routed to channel, 2. active + unrouted (Master),
    // 3. inactive + routed, 4. inactive + unrouted.
    let mut best_by_label: std::collections::HashMap<String, (u8, Role, &'a RoutedApp)> =
        std::collections::HashMap::new();

    for app in &store.routed_apps {
        if is_internal_audio_service(
            app.process_id,
            app.is_system_sound,
            &app.process_name,
            &app.display_name,
        ) || app.state.eq_ignore_ascii_case("expired")
        {
            continue;
        }
        let is_render = app.data_flow.is_empty() || app.data_flow.eq_ignore_ascii_case("render");
        if !is_render {
            continue;
        }

        let mapped = Role::from_device_key(&app.role);
        let (target_col, is_routed) = match mapped {
            Some(r @ (Role::Game | Role::ChatRender | Role::Media | Role::Aux)) => (r, true),
            Some(Role::ChatCapture) => continue,
            _ => (Role::Master, false),
        };
        let is_active = app.state.eq_ignore_ascii_case("active");
        let rank = match (is_active, is_routed) {
            (true, true) => 4,
            (true, false) => 3,
            (false, true) => 2,
            (false, false) => 1,
        };
        let label = format_app_pill_label(app);
        match best_by_label.get(&label) {
            Some((cur_rank, _, _)) if *cur_rank >= rank => {}
            _ => {
                best_by_label.insert(label, (rank, target_col, app));
            }
        }
    }

    let mut out: Vec<&'a RoutedApp> = best_by_label
        .into_values()
        .filter(|(_, target, _)| *target == col_role)
        .map(|(_, _, app)| app)
        .collect();
    out.sort_by_key(|a| (format_app_pill_label(a), a.process_id));
    out
}

fn format_app_pill_label(app: &RoutedApp) -> String {
    let raw = if !app.display_name.trim().is_empty() {
        app.display_name.trim()
    } else if !app.process_name.trim().is_empty() {
        app.process_name.trim()
    } else {
        return format!("PID {}", app.process_id);
    };

    let mut cleaned = raw.trim();
    if cleaned.len() >= 8 && cleaned[..8].eq_ignore_ascii_case("mozilla ") {
        cleaned = cleaned[8..].trim();
    }
    if cleaned.len() >= 4 && cleaned[cleaned.len() - 4..].eq_ignore_ascii_case(".exe") {
        cleaned = cleaned[..cleaned.len() - 4].trim();
    }
    if cleaned.is_empty() {
        format!("PID {}", app.process_id)
    } else {
        cleaned.to_uppercase()
    }
}

fn draw_apps_box(
    ui: &mut Ui,
    store: &Store,
    state: &mut MixerUiState,
    role: Role,
    width: f32,
    section_h: f32,
    app_anchor: &mut Option<(u32, String, Role, Rect)>,
) {
    let is_master = role == Role::Master;
    let inner_w = width - 16.0;

    // Header line ("Apps to be routed" + "Learn More" on Master, "Apps" on channels)
    let (hdr_rect, _) = ui.allocate_exact_size(vec2(inner_w, 18.0), Sense::hover());
    ui.painter().text(
        pos2(hdr_rect.left() + 2.0, hdr_rect.center().y),
        Align2::LEFT_CENTER,
        if is_master {
            "Apps to be routed"
        } else {
            "Apps"
        },
        theme::font_light(12.0),
        theme::GREY_PRIMARY_70,
    );

    if is_master {
        let lm_galley = ui.painter().layout_no_wrap(
            "Learn More".to_string(),
            theme::font_light(11.0),
            theme::GREY_PRIMARY_40,
        );
        let lm_rect = Rect::from_min_max(
            pos2(hdr_rect.right() - lm_galley.size().x - 6.0, hdr_rect.top()),
            hdr_rect.max,
        );
        let lm_resp = ui.interact(lm_rect, ui.id().with("learn_more"), Sense::click());
        let lm_col = if lm_resp.hovered() {
            theme::GREY_PRIMARY_100
        } else {
            theme::GREY_PRIMARY_40
        };
        ui.painter().text(
            pos2(hdr_rect.right() - 2.0, hdr_rect.center().y),
            Align2::RIGHT_CENTER,
            "Learn More",
            theme::font_light(11.0),
            lm_col,
        );
        if lm_resp.hovered() {
            ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
        }
        if lm_resp.clicked() {
            state.show_learn_more = true;
        }
    }

    ui.add_space(5.0);

    // Inner cutout well (#232B32)
    let box_h = (section_h - 18.0 - 5.0 - 8.0).max(52.0);
    let (box_rect, _) = ui.allocate_exact_size(vec2(inner_w, box_h), Sense::hover());
    state.apps_drop_rects.push((role, box_rect));
    ui.painter()
        .rect_filled(box_rect, Rounding::same(4.0), theme::BLACK_PRIMARY_100);

    if let Some(ref drag) = state.dragging_app {
        let is_capture = drag.data_flow.eq_ignore_ascii_case("capture");
        let valid_target = if is_capture {
            role == Role::ChatCapture
        } else {
            role != Role::ChatCapture
        };
        if valid_target && role != drag.source_role {
            let ptr_in = ui
                .input(|i| i.pointer.hover_pos())
                .is_some_and(|p| box_rect.contains(p));
            let col_accent = theme::role_color(role.into());
            if ptr_in {
                ui.painter().rect_filled(
                    box_rect,
                    Rounding::same(4.0),
                    Color32::from_rgba_unmultiplied(
                        col_accent.r(),
                        col_accent.g(),
                        col_accent.b(),
                        28,
                    ),
                );
                ui.painter().rect_stroke(
                    box_rect.shrink(0.5),
                    Rounding::same(4.0),
                    Stroke::new(1.5_f32, col_accent),
                );
            } else {
                ui.painter().rect_stroke(
                    box_rect.shrink(0.5),
                    Rounding::same(4.0),
                    Stroke::new(1.0_f32, theme::SECONDARY_TROUT_80),
                );
            }
        }
    }

    let apps = apps_for_column(store, role);
    if apps.is_empty() {
        return;
    }

    let pill_fill = theme::role_color(role.into());
    let ink = theme::BLACK_SECONDARY_100;

    ui.scope_builder(egui::UiBuilder::new().max_rect(box_rect.shrink(6.0)), |ui| {
        ScrollArea::vertical()
            .id_salt(("apps_list", role.device_key()))
            .auto_shrink([false, false])
            .show(ui, |ui| {
                ui.horizontal_wrapped(|ui| {
                    ui.spacing_mut().item_spacing = vec2(4.0, 4.0);
                    let max_pill_w = ui.available_width().max(40.0);

                    for app in apps {
                        let short_label = format_app_pill_label(app);
                        let app_title = if !app.display_name.is_empty() {
                            app.display_name.as_str()
                        } else if !app.process_name.is_empty() {
                            app.process_name.as_str()
                        } else {
                            short_label.as_str()
                        };
                        let show_warning = app.routing_error_detected;
                        let show_info = app.is_routing_error_prone && !app.routing_error_detected;
                        let tip = if show_warning {
                            format!(
                                "{app_title} didn't allow Sonar to change the audio settings. Adjust the audio settings directly within {app_title}\nDrag to another channel or click to route"
                            )
                        } else if show_info {
                            format!(
                                "{app_title} might not allow Sonar to change the audio settings. If needed, adjust the audio settings directly within {app_title}\nDrag to another channel or click to route"
                            )
                        } else {
                            format!(
                                "{app_title} (PID {})\nDrag to another channel or click to route",
                                app.process_id
                            )
                        };

                        let pad_x = 7.0;
                        let pad_y = 3.0;
                        let icon_s = 10.0;
                        let icon_gap = 4.0;
                        let status_s = 11.0;
                        let status_gap = 4.0;
                        let extra_right = if show_warning || show_info {
                            status_gap + status_s
                        } else {
                            0.0
                        };
                        let max_text_w =
                            (max_pill_w - pad_x * 2.0 - icon_s - icon_gap - extra_right).max(16.0);
                        let font = theme::font_semibold(10.0);
                        let mut galley = ui
                            .painter()
                            .layout_no_wrap(short_label.clone(), font.clone(), ink);
                        if galley.size().x > max_text_w {
                            let mut trimmed = short_label.clone();
                            while !trimmed.is_empty() {
                                trimmed.pop();
                                let cand = format!("{trimmed}...");
                                let g = ui
                                    .painter()
                                    .layout_no_wrap(cand, font.clone(), ink);
                                if g.size().x <= max_text_w || trimmed.is_empty() {
                                    galley = g;
                                    break;
                                }
                            }
                        }

                        let inner_group_w = icon_s + icon_gap + galley.size().x + extra_right;
                        let pill_w = (pad_x * 2.0 + inner_group_w).min(max_pill_w);
                        let pill_h = (galley.size().y.max(icon_s) + pad_y * 2.0).max(19.0);

                        let (pill_rect, pill_resp) =
                            ui.allocate_exact_size(vec2(pill_w, pill_h), Sense::click_and_drag());
                        let is_open = state
                            .open_app_popup
                            .as_ref()
                            .is_some_and(|(pid, _, r)| *pid == app.process_id && *r == role);
                        let is_being_dragged = state
                            .dragging_app
                            .as_ref()
                            .is_some_and(|d| d.process_id == app.process_id && d.source_role == role);

                        let fill_col = if is_being_dragged {
                            Color32::from_rgba_unmultiplied(
                                pill_fill.r(),
                                pill_fill.g(),
                                pill_fill.b(),
                                90,
                            )
                        } else {
                            pill_fill
                        };
                        ui.painter()
                            .rect_filled(pill_rect, Rounding::same(3.0), fill_col);
                        if (is_open || pill_resp.hovered()) && !is_being_dragged {
                            ui.painter().rect_stroke(
                                pill_rect.shrink(0.5),
                                Rounding::same(3.0),
                                Stroke::new(
                                    1.0_f32,
                                    Color32::from_rgba_unmultiplied(255, 255, 255, 190),
                                ),
                            );
                        }

                        let group_start_x =
                            (pill_rect.center().x - inner_group_w * 0.5).max(pill_rect.left() + pad_x);
                        let icon_rect = Rect::from_center_size(
                            pos2(group_start_x + icon_s * 0.5, pill_rect.center().y),
                            vec2(icon_s, icon_s),
                        );
                        if role == Role::ChatCapture || app.data_flow.eq_ignore_ascii_case("capture")
                        {
                            icons::device_mic(ui.painter(), icon_rect, ink);
                        } else {
                            draw_mini_headphone_icon(ui.painter(), icon_rect, ink);
                        }

                        let text_x = group_start_x + icon_s + icon_gap;
                        let text_rect = Rect::from_min_max(
                            pos2(text_x, pill_rect.top()),
                            pos2(
                                (pill_rect.right() - pad_x - extra_right).max(text_x + 4.0),
                                pill_rect.bottom(),
                            ),
                        );
                        ui.painter().with_clip_rect(text_rect).galley(
                            pos2(
                                text_rect.left(),
                                pill_rect.center().y - galley.size().y * 0.5,
                            ),
                            galley,
                            ink,
                        );

                        if show_warning || show_info {
                            let st_cx = text_x
                                + text_rect.width().min(inner_group_w - icon_s - icon_gap - extra_right)
                                + status_gap
                                + status_s * 0.5;
                            let st_rect = Rect::from_center_size(
                                pos2(st_cx, pill_rect.center().y),
                                vec2(status_s, status_s),
                            );
                            if show_warning {
                                draw_routing_warning_icon(ui.painter(), st_rect);
                            } else {
                                draw_routing_info_icon(ui.painter(), st_rect);
                            }
                        }

                        let flow = if app.data_flow.is_empty() {
                            "render".to_string()
                        } else {
                            app.data_flow.clone()
                        };

                        if pill_resp.drag_started() {
                            state.open_preset_popup = None;
                            state.open_device_popup = None;
                            state.open_app_popup = None;
                            state.dragging_app = Some(DraggedApp {
                                process_id: app.process_id,
                                label: short_label.clone(),
                                data_flow: flow.clone(),
                                source_role: role,
                                show_warning,
                                show_info,
                            });
                        } else if pill_resp.hovered() && state.dragging_app.is_none() {
                            ui.ctx().set_cursor_icon(CursorIcon::Grab);
                        }

                        if pill_resp.clicked() && state.dragging_app.is_none() {
                            state.open_preset_popup = None;
                            state.open_device_popup = None;
                            state.open_app_popup = if is_open {
                                None
                            } else {
                                Some((app.process_id, flow.clone(), role))
                            };
                        }
                        pill_resp.on_hover_text(tip);

                        if is_open {
                            *app_anchor = Some((app.process_id, flow, role, pill_rect));
                        }
                    }
                });
            });
    });
}

fn draw_routing_info_icon(painter: &Painter, rect: Rect) {
    let c = rect.center();
    let r = (rect.width().min(rect.height()) * 0.48).max(4.5);
    painter.circle_filled(c, r, theme::SECONDARY_TROUT_20);
    painter.circle_filled(pos2(c.x, c.y - r * 0.42), 0.95, Color32::WHITE);
    painter.line_segment(
        [pos2(c.x, c.y - r * 0.1), pos2(c.x, c.y + r * 0.48)],
        Stroke::new(1.3_f32, Color32::WHITE),
    );
}

fn draw_routing_warning_icon(painter: &Painter, rect: Rect) {
    let c = rect.center();
    let r = (rect.width().min(rect.height()) * 0.48).max(4.5);
    let tri = vec![
        pos2(c.x, c.y - r),
        pos2(c.x + r, c.y + r * 0.85),
        pos2(c.x - r, c.y + r * 0.85),
    ];
    painter.add(egui::Shape::convex_polygon(
        tri,
        theme::SUPPORT_ORANGE_100,
        Stroke::new(0.8_f32, theme::BLACK_SECONDARY_100),
    ));
    painter.line_segment(
        [pos2(c.x, c.y - r * 0.38), pos2(c.x, c.y + r * 0.2)],
        Stroke::new(1.3_f32, theme::BLACK_SECONDARY_100),
    );
    painter.circle_filled(pos2(c.x, c.y + r * 0.52), 0.85, theme::BLACK_SECONDARY_100);
}

fn handle_app_drag_overlay_and_drop(
    ui: &Ui,
    store: &mut Store,
    state: &mut MixerUiState,
) {
    let Some(drag) = state.dragging_app.clone() else {
        return;
    };

    ui.ctx().set_cursor_icon(CursorIcon::Grabbing);
    let ptr_pos = ui.input(|i| i.pointer.hover_pos().or_else(|| i.pointer.interact_pos()));

    if let Some(pos) = ptr_pos {
        Area::new(Id::new("mixer_app_drag_ghost"))
            .order(Order::Tooltip)
            .interactable(false)
            .fixed_pos(pos + vec2(10.0, -10.0))
            .show(ui.ctx(), |ui| {
                let col = theme::role_color(drag.source_role.into());
                Frame::none()
                    .fill(col)
                    .rounding(Rounding::same(3.0))
                    .stroke(Stroke::new(1.0_f32, Color32::WHITE))
                    .inner_margin(Margin::symmetric(8.0, 3.0))
                    .show(ui, |ui| {
                        ui.label(
                            RichText::new(&drag.label)
                                .size(9.5)
                                .color(theme::BLACK_SECONDARY_100),
                        );
                    });
            });
    }

    if !ui.input(|i| i.pointer.primary_down()) {
        state.dragging_app = None;
        if let Some(pos) = ptr_pos {
            let is_capture = drag.data_flow.eq_ignore_ascii_case("capture");
            let target = state
                .apps_drop_rects
                .iter()
                .chain(state.col_drop_rects.iter())
                .find(|(role, rect)| {
                    let valid = if is_capture {
                        *role == Role::ChatCapture
                    } else {
                        *role != Role::ChatCapture
                    };
                    valid && *role != drag.source_role && rect.contains(pos)
                })
                .map(|(role, _)| *role);

            if let Some(target_role) = target {
                store.assign_app_to_role(drag.process_id, &drag.data_flow, target_role);
            }
        }
    }
}

fn draw_chatmix_card(ui: &mut Ui, store: &mut Store, width: f32, height: f32) {
    let (rect, _) = ui.allocate_exact_size(vec2(width, height), Sense::hover());
    ui.painter().rect_filled(
        rect,
        Rounding {
            nw: 0.0,
            ne: 0.0,
            sw: 8.0,
            se: 8.0,
        },
        theme::SECONDARY_TROUT_40,
    );

    ui.painter().text(
        pos2(rect.center().x, rect.top() + 12.0),
        Align2::CENTER_CENTER,
        "CHATMIX",
        theme::font_semibold(10.0),
        theme::GREY_PRIMARY_100,
    );

    let is_disabled = store.connection_status == ConnectionStatus::Connected
        && !store.chatmix_state.is_empty()
        && store.chatmix_state != "enabled";
    let slider_rect = Rect::from_center_size(
        pos2(rect.center().x, rect.top() + 33.0),
        vec2((width - 30.0).max(120.0), 26.0),
    );
    ui.scope_builder(egui::UiBuilder::new().max_rect(slider_rect), |ui| {
        let mut bal = store.chatmix;
        let resp = ui
            .add_enabled_ui(!is_disabled, |ui| widgets::chatmix_slider(ui, &mut bal))
            .inner;
        if resp.changed() && !is_disabled {
            store.set_chatmix(bal);
        }
        let tip = if is_disabled {
            match store.chatmix_state.as_str() {
                "differentDeviceSelected" => {
                    "Please select same playback device for Game and Chat to use ChatMix"
                }
                "noDeviceSelected" => "Please select a playback device to use ChatMix",
                "finiteWheel" => "Please use your hardware dial to control ChatMix",
                _ => "ChatMix balance between Game and Chat",
            }
        } else {
            "ChatMix balance between Game and Chat (double-click to center)"
        };
        resp.on_hover_text(tip);
    });
}

struct IconMapper {
    origin: Pos2,
    s: f32,
}

impl IconMapper {
    fn new(rect: Rect, vw: f32, vh: f32) -> Self {
        let sx = rect.width() / vw;
        let sy = rect.height() / vh;
        let s = sx.min(sy).max(0.0);
        let origin = pos2(
            rect.center().x - vw * s * 0.5,
            rect.center().y - vh * s * 0.5,
        );
        Self { origin, s }
    }

    fn pt(&self, x: f32, y: f32) -> Pos2 {
        pos2(self.origin.x + x * self.s, self.origin.y + y * self.s)
    }

    fn len(&self, v: f32) -> f32 {
        v * self.s
    }

    fn stroke(&self, w: f32, color: Color32) -> Stroke {
        Stroke::new((w * self.s).max(1.0), color)
    }

    fn arc_points(
        &self,
        cx: f32,
        cy: f32,
        r: f32,
        start_deg: f32,
        end_deg: f32,
        steps: usize,
    ) -> Vec<Pos2> {
        let mut pts = Vec::with_capacity(steps + 1);
        for i in 0..=steps {
            let t = i as f32 / steps as f32;
            let rad = (start_deg + (end_deg - start_deg) * t).to_radians();
            pts.push(self.pt(cx + r * rad.cos(), cy + r * rad.sin()));
        }
        pts
    }
}

fn draw_ear_icon(painter: &Painter, rect: Rect, color: Color32) {
    let m = IconMapper::new(rect, 24.0, 24.0);
    let st = m.stroke(2.0, color);
    let outer = vec![
        m.pt(6.2, 9.2),
        m.pt(7.2, 5.2),
        m.pt(11.8, 3.2),
        m.pt(16.6, 5.0),
        m.pt(18.0, 9.6),
        m.pt(16.4, 13.8),
        m.pt(13.6, 16.8),
        m.pt(12.4, 20.0),
        m.pt(9.4, 20.8),
        m.pt(7.2, 19.0),
    ];
    painter.add(egui::Shape::line(outer, st));
    let inner = vec![
        m.pt(9.6, 9.8),
        m.pt(10.8, 7.2),
        m.pt(13.6, 7.4),
        m.pt(14.5, 10.0),
        m.pt(13.0, 12.4),
        m.pt(11.2, 13.4),
        m.pt(11.8, 15.6),
    ];
    painter.add(egui::Shape::line(inner, m.stroke(1.7, color)));
}

fn draw_mini_headphone_icon(painter: &Painter, rect: Rect, color: Color32) {
    let m = IconMapper::new(rect, 12.0, 12.0);
    let band = m.arc_points(6.0, 6.2, 4.3, 180.0, 360.0, 12);
    painter.add(egui::Shape::line(band, m.stroke(1.4, color)));
    let left_cup = Rect::from_min_max(m.pt(1.2, 6.0), m.pt(3.6, 10.2));
    let right_cup = Rect::from_min_max(m.pt(8.4, 6.0), m.pt(10.8, 10.2));
    painter.rect_filled(left_cup, Rounding::same(m.len(1.0)), color);
    painter.rect_filled(right_cup, Rounding::same(m.len(1.0)), color);
}

fn draw_preset_popup(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut MixerUiState,
    active_tab: &mut ActiveTab,
    role: Role,
    anchor: Rect,
) {
    let ctx = ui.ctx().clone();
    let popup_id = Id::new(("mixer_preset_popup", role.device_key()));
    let area_pos = pos2(
        anchor.left().min(ctx.screen_rect().right() - 248.0),
        (anchor.bottom() + 4.0).min(ctx.screen_rect().bottom() - 320.0),
    );

    let active_id = store.channel_role(role).preset_id.clone();
    let (active_name, _) = active_preset_info(store, role);

    // Collect favorites in exact Store::favorite_presets_for_role order; fall back to top presets
    let mut presets: Vec<(String, String, String)> = store
        .favorite_presets_for_role(role)
        .into_iter()
        .map(|p| (p.id.clone(), p.name.clone(), p.image.clone()))
        .collect();
    if presets.is_empty() {
        presets = store
            .presets_for_role(role)
            .into_iter()
            .take(6)
            .map(|p| (p.id.clone(), p.name.clone(), p.image.clone()))
            .collect();
    }

    let resp = Area::new(popup_id)
        .order(Order::Foreground)
        .fixed_pos(area_pos)
        .show(&ctx, |ui| {
            Frame::none()
                .fill(theme::SECONDARY_TROUT_20)
                .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
                .rounding(Rounding::same(6.0))
                .inner_margin(Margin::same(10.0))
                .show(ui, |ui| {
                    ui.set_width(196.0);
                    ui.spacing_mut().item_spacing = vec2(6.0, 6.0);

                    ui.label(
                        RichText::new("Favorites")
                            .font(theme::font_regular(12.0))
                            .color(theme::GREY_PRIMARY_70),
                    );

                    ScrollArea::vertical()
                        .id_salt(("preset_drop_scroll", role.device_key()))
                        .max_height(210.0)
                        .show(ui, |ui| {
                            ui.spacing_mut().item_spacing = vec2(4.0, 3.0);
                            for (pid, pname, pimg) in presets {
                                let selected = active_id
                                    .as_deref()
                                    .is_some_and(|id| id == pid)
                                    || active_name == pname;
                                let row_w = ui.available_width();
                                let (row_r, row_resp) =
                                    ui.allocate_exact_size(vec2(row_w, 26.0), Sense::click());
                                if selected || row_resp.hovered() {
                                    ui.painter().rect_filled(
                                        row_r,
                                        Rounding::same(4.0),
                                        theme::SECONDARY_TROUT_40,
                                    );
                                }
                                let badge_c = pos2(row_r.left() + 14.0, row_r.center().y);
                                ui.painter().circle_filled(
                                    badge_c,
                                    8.0,
                                    theme::PRIMARY_PURPLE_100,
                                );
                                icons::preset_art(
                                    ui.painter(),
                                    Rect::from_center_size(badge_c, vec2(11.0, 11.0)),
                                    &pimg,
                                    Color32::WHITE,
                                );
                                let t_rect = Rect::from_min_max(
                                    pos2(row_r.left() + 28.0, row_r.top()),
                                    pos2(row_r.right() - 6.0, row_r.bottom()),
                                );
                                ui.scope_builder(egui::UiBuilder::new().max_rect(t_rect), |ui| {
                                    ui.with_layout(Layout::left_to_right(Align::Center), |ui| {
                                        ui.add(
                                            egui::Label::new(
                                                RichText::new(&pname)
                                                    .font(theme::font_regular(12.0))
                                                    .color(if selected {
                                                        Color32::WHITE
                                                    } else {
                                                        theme::GREY_PRIMARY_100
                                                    }),
                                            )
                                            .truncate()
                                            .selectable(false),
                                        );
                                    });
                                });
                                if row_resp.hovered() {
                                    ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
                                }
                                if row_resp.clicked() {
                                    store.select_preset(role, &pid);
                                    state.open_preset_popup = None;
                                }
                            }
                        });

                    let (browse_r, browse_resp) = ui.allocate_exact_size(
                        vec2(ui.available_width(), 30.0),
                        Sense::click(),
                    );
                    ui.painter().rect_filled(
                        browse_r,
                        Rounding::same(4.0),
                        if browse_resp.hovered() {
                            theme::PRIMARY_PURPLE_90
                        } else {
                            theme::PRIMARY_PURPLE_100
                        },
                    );
                    ui.painter().text(
                        browse_r.center(),
                        Align2::CENTER_CENTER,
                        "Browse",
                        theme::font_semibold(12.0),
                        Color32::WHITE,
                    );
                    if browse_resp.hovered() {
                        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                    }
                    if browse_resp.clicked() {
                        state.open_preset_popup = None;
                        ui.ctx().data_mut(|d| {
                            d.insert_temp(Id::new("cli_shot_state"), "preset-browser".to_string())
                        });
                        *active_tab = ActiveTab::Channel(role);
                    }
                });
        })
        .response;

    close_on_outside_click(&ctx, resp.rect, anchor, || {
        state.open_preset_popup = None;
    });
}

fn draw_device_popup(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut MixerUiState,
    active_tab: &mut ActiveTab,
    role: Role,
    anchor: Rect,
) {
    let ctx = ui.ctx().clone();
    let popup_id = Id::new(("mixer_device_popup", role.device_key()));
    let area_pos = pos2(
        anchor.left().min(ctx.screen_rect().right() - 270.0),
        (anchor.bottom() + 4.0).min(ctx.screen_rect().bottom() - 300.0),
    );

    let want_flow = if role == Role::ChatCapture {
        "capture"
    } else {
        "render"
    };
    let current_id = selected_device_id(store, role).unwrap_or_default();

    let devices = physical_devices_for_flow(store, want_flow);

    let resp = Area::new(popup_id)
        .order(Order::Foreground)
        .fixed_pos(area_pos)
        .show(&ctx, |ui| {
            Frame::none()
                .fill(theme::SECONDARY_TROUT_20)
                .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
                .rounding(Rounding::same(6.0))
                .inner_margin(Margin::same(10.0))
                .show(ui, |ui| {
                    ui.set_width(210.0);
                    ui.spacing_mut().item_spacing = vec2(6.0, 6.0);

                    let hdr = if role == Role::ChatCapture {
                        "MIC INPUT".to_string()
                    } else {
                        format!("{} OUTPUT", role.title().to_uppercase())
                    };
                    ui.label(
                        RichText::new(hdr)
                            .font(theme::font_semibold(10.5))
                            .color(theme::GREY_PRIMARY_70),
                    );

                    if devices.is_empty() {
                        ui.label(
                            RichText::new("No device")
                                .font(theme::font_regular(11.5))
                                .color(theme::GREY_PRIMARY_40),
                        );
                    } else {
                        ScrollArea::vertical()
                            .id_salt(("dev_drop_scroll", role.device_key()))
                            .max_height(170.0)
                            .show(ui, |ui| {
                                ui.spacing_mut().item_spacing = vec2(4.0, 3.0);
                                for dev in devices {
                                    let selected = dev.id.eq_ignore_ascii_case(&current_id);
                                    let active = dev.state.eq_ignore_ascii_case("active");
                                    let row_w = ui.available_width();
                                    let (row_r, row_resp) = ui
                                        .allocate_exact_size(vec2(row_w, 26.0), Sense::click());
                                    if selected || row_resp.hovered() {
                                        ui.painter().rect_filled(
                                            row_r,
                                            Rounding::same(4.0),
                                            theme::SECONDARY_TROUT_40,
                                        );
                                    }
                                    icons::drag_handle(
                                        ui.painter(),
                                        Rect::from_center_size(
                                            pos2(row_r.left() + 10.0, row_r.center().y),
                                            vec2(10.0, 12.0),
                                        ),
                                        theme::GREY_PRIMARY_70,
                                    );
                                    let t_rect = Rect::from_min_max(
                                        pos2(row_r.left() + 20.0, row_r.top()),
                                        pos2(row_r.right() - 6.0, row_r.bottom()),
                                    );
                                    ui.scope_builder(
                                        egui::UiBuilder::new().max_rect(t_rect),
                                        |ui| {
                                            ui.with_layout(
                                                Layout::left_to_right(Align::Center),
                                                |ui| {
                                                    ui.add(
                                                        egui::Label::new(
                                                            RichText::new(&dev.friendly_name)
                                                                .font(theme::font_regular(11.5))
                                                                .color(if selected {
                                                                    Color32::WHITE
                                                                } else if active {
                                                                    theme::GREY_PRIMARY_100
                                                                } else {
                                                                    theme::GREY_PRIMARY_40
                                                                }),
                                                        )
                                                        .truncate()
                                                        .selectable(false),
                                                    );
                                                },
                                            );
                                        },
                                    );
                                    if row_resp.hovered() {
                                        ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
                                    }
                                    if row_resp.clicked() {
                                        if role != Role::ChatCapture && store.link_all_enabled {
                                            for r in [
                                                Role::Game,
                                                Role::ChatRender,
                                                Role::Media,
                                                Role::Aux,
                                            ] {
                                                store.set_device(r, &dev.id);
                                            }
                                        } else {
                                            store.set_device(role, &dev.id);
                                        }
                                        state.open_device_popup = None;
                                    }
                                }
                            });
                    }

                    ui.label(
                        RichText::new("EXCLUDED DEVICES")
                            .font(theme::font_semibold(10.5))
                            .color(theme::GREY_PRIMARY_70),
                    );
                    let excluded_names: Vec<String> = store
                        .fallback
                        .lists
                        .get(role.api_role())
                        .map(|list| {
                            list.iter()
                                .filter(|d| d.is_excluded)
                                .map(|d| d.label.clone())
                                .collect()
                        })
                        .unwrap_or_default();
                    let (ex_r, _) = ui.allocate_exact_size(
                        vec2(ui.available_width(), 28.0),
                        Sense::hover(),
                    );
                    ui.painter().rect_filled(
                        ex_r,
                        Rounding::same(4.0),
                        theme::BLACK_PRIMARY_70,
                    );
                    ui.painter().text(
                        ex_r.center(),
                        Align2::CENTER_CENTER,
                        if excluded_names.is_empty() {
                            "No device".to_string()
                        } else {
                            excluded_names.join(", ")
                        },
                        theme::font_regular(11.0),
                        theme::GREY_PRIMARY_40,
                    );

                    if ui
                        .add(
                            egui::Button::new(
                                RichText::new("Device Manager")
                                    .font(theme::font_semibold(12.0))
                                    .color(Color32::WHITE),
                            )
                            .fill(theme::PRIMARY_PURPLE_100)
                            .rounding(4.0)
                            .min_size(vec2(ui.available_width(), 32.0)),
                        )
                        .clicked()
                    {
                        state.open_device_popup = None;
                        state.open_device_manager_requested = true;
                        *active_tab = ActiveTab::Settings;
                    }
                });
        })
        .response;

    close_on_outside_click(&ctx, resp.rect, anchor, || {
        state.open_device_popup = None;
    });
}

fn draw_app_reassign_popup(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut MixerUiState,
    process_id: u32,
    data_flow: &str,
    col_role: Role,
    anchor: Rect,
) {
    let ctx = ui.ctx().clone();
    let popup_id = Id::new(("mixer_app_popup", process_id));
    let area_pos = pos2(
        anchor.left().min(ctx.screen_rect().right() - 190.0),
        (anchor.bottom() + 4.0).min(ctx.screen_rect().bottom() - 160.0),
    );

    let resp = Area::new(popup_id)
        .order(Order::Foreground)
        .fixed_pos(area_pos)
        .show(&ctx, |ui| {
            Frame::none()
                .fill(theme::SECONDARY_TROUT_20)
                .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
                .rounding(Rounding::same(6.0))
                .inner_margin(Margin::same(8.0))
                .show(ui, |ui| {
                    ui.set_width(172.0);
                    ui.spacing_mut().item_spacing = vec2(4.0, 3.0);

                    if data_flow.eq_ignore_ascii_case("capture") {
                        ui.label(
                            RichText::new("Capture input app")
                                .font(semibold(11.0))
                                .color(theme::role_color(Role::ChatCapture.into())),
                        );
                        ui.label(
                            RichText::new("Input sessions stay routed to Mic.")
                                .font(theme::font_regular(11.0))
                                .color(theme::GREY_PRIMARY_70),
                        );
                    } else {
                        ui.label(
                            RichText::new("Route app to channel")
                                .font(semibold(11.0))
                                .color(theme::GREY_PRIMARY_70),
                        );
                        for target in [Role::Game, Role::ChatRender, Role::Media, Role::Aux] {
                            let is_current = target == col_role;
                            let col = theme::role_color(target.into());
                            let (r, b_resp) = ui.allocate_exact_size(
                                vec2(ui.available_width(), 24.0),
                                Sense::click(),
                            );
                            if is_current || b_resp.hovered() {
                                ui.painter().rect_filled(
                                    r,
                                    Rounding::same(4.0),
                                    if is_current {
                                        theme::role_pill_bg(target.into())
                                    } else {
                                        theme::SECONDARY_TROUT_40
                                    },
                                );
                            }
                            icons::role_icon(
                                ui.painter(),
                                Rect::from_center_size(
                                    pos2(r.left() + 14.0, r.center().y),
                                    vec2(14.0, 14.0),
                                ),
                                target.into(),
                                col,
                            );
                            ui.painter().text(
                                pos2(r.left() + 28.0, r.center().y),
                                Align2::LEFT_CENTER,
                                target.title(),
                                semibold(11.5),
                                col,
                            );
                            if b_resp.hovered() {
                                ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
                            }
                            if b_resp.clicked() {
                                store.assign_app_to_role(process_id, data_flow, target);
                                state.open_app_popup = None;
                            }
                        }
                    }
                });
        })
        .response;

    close_on_outside_click(&ctx, resp.rect, anchor, || {
        state.open_app_popup = None;
    });
}

fn close_on_outside_click(
    ctx: &egui::Context,
    popup_rect: Rect,
    anchor_rect: Rect,
    close: impl FnOnce(),
) {
    let clicked_outside = ctx.input(|i| {
        if i.key_pressed(egui::Key::Escape) {
            return true;
        }
        if i.pointer.any_pressed() {
            if let Some(pos) = i.pointer.interact_pos() {
                return !popup_rect.contains(pos) && !anchor_rect.contains(pos);
            }
        }
        false
    });
    if clicked_outside {
        close();
    }
}

fn draw_learn_more_modal(ctx: &egui::Context, state: &mut MixerUiState) {
    egui::Window::new("Assign your apps like a pro")
        .title_bar(false)
        .collapsible(false)
        .resizable(false)
        .anchor(Align2::CENTER_CENTER, Vec2::ZERO)
        .frame(
            Frame::window(&ctx.style())
                .fill(theme::SECONDARY_TROUT_20)
                .stroke(Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60))
                .rounding(Rounding::same(6.0))
                .inner_margin(Margin::same(24.0)),
        )
        .show(ctx, |ui| {
            ui.set_width(440.0);
            ui.spacing_mut().item_spacing = vec2(8.0, 12.0);
            ui.vertical_centered(|ui| {
                ui.label(
                    RichText::new("Assign your apps like a pro")
                        .font(theme::font_semibold(16.0))
                        .color(theme::GREY_PRIMARY_100),
                );
            });
            ui.label(
                RichText::new("To route audio, simply drag & drop apps in the App section.")
                    .font(theme::font_regular(12.5))
                    .color(theme::GREY_PRIMARY_100),
            );
            ui.label(
                RichText::new(
                    "Some apps like Discord and Teams require audio routing in their sound settings, select a Sonar Virtual Audio Device as an output.",
                )
                .font(theme::font_regular(12.5))
                .color(theme::GREY_PRIMARY_100),
            );
            ui.label(
                RichText::new(
                    "With these apps, the app's tag may revert to its initial position when you try to drag it.",
                )
                .font(theme::font_regular(12.5))
                .color(theme::GREY_PRIMARY_100),
            );
            ui.label(
                RichText::new("For more information, please visit our FAQ page.")
                    .font(theme::font_regular(12.5))
                    .color(theme::GREY_PRIMARY_100),
            );
            ui.add_space(4.0);
            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                if ui
                    .add(
                        egui::Button::new(
                            RichText::new("I got it")
                                .font(theme::font_semibold(12.0))
                                .color(Color32::WHITE),
                        )
                        .fill(theme::PRIMARY_PURPLE_100)
                        .rounding(4.0)
                        .min_size(vec2(104.0, 34.0)),
                    )
                    .clicked()
                {
                    state.show_learn_more = false;
                }
            });
        });
}

fn device_volume_by_id(store: &Store, device_id: &str) -> f32 {
    store.physical_device_volume(device_id)
}

fn physical_devices_for_flow(store: &Store, want_flow: &str) -> Vec<AudioDevice> {
    store.physical_devices_for_flow(want_flow)
}

fn truncate_label(s: &str, max_chars: usize) -> String {
    if s.chars().count() <= max_chars {
        s.to_string()
    } else {
        let mut out: String = s.chars().take(max_chars.saturating_sub(3)).collect();
        out.push_str("...");
        out
    }
}

fn draw_master_editor_panel(
    ui: &mut Ui,
    store: &mut Store,
    width: f32,
    editor_h: f32,
) {
    let (rect, _) = ui.allocate_exact_size(vec2(width, editor_h), Sense::hover());
    ui.painter().rect_filled(
        rect,
        Rounding {
            nw: 0.0,
            ne: 0.0,
            sw: 4.0,
            se: 4.0,
        },
        theme::BLACK_SECONDARY_100,
    );

    let accent = theme::role_color(Role::Master.into());
    let inner_w = (width - 20.0).max(80.0);
    ui.scope_builder(egui::UiBuilder::new().max_rect(rect.shrink(10.0)), |ui| {
        ScrollArea::vertical()
            .id_salt("master_inline_editor_scroll")
            .auto_shrink([false, false])
            .show(ui, |ui| {
                ui.set_width(inner_w);
                ui.set_max_width(inner_w);
                ui.spacing_mut().item_spacing = vec2(0.0, 10.0);

                if store.mode == Mode::Stream {
                    // Stream mode Personal / Stream / Mic endpoint pickers (ref 13_mixer_streamer_inline_editors.png)
                    let render_devs = physical_devices_for_flow(store, "render");
                    let capture_devs = physical_devices_for_flow(store, "capture");
                    ui.label(
                        RichText::new("DEVICES")
                            .font(theme::font_light(11.0))
                            .color(theme::GREY_PRIMARY_70),
                    );
                    for (stream_id, title, devs) in [
                        ("monitoring", "PERSONAL MIX", &render_devs),
                        ("streaming", "STREAM MIX", &render_devs),
                        ("mic", "MIC INPUT", &capture_devs),
                    ] {
                        let cur_id = store
                            .stream_redirections
                            .get(stream_id)
                            .cloned()
                            .unwrap_or_default();
                        let cur_name = devs
                            .iter()
                            .find(|d| d.id.eq_ignore_ascii_case(&cur_id))
                            .map(|d| d.friendly_name.clone())
                            .or_else(|| store.device_label(&cur_id))
                            .unwrap_or_else(|| "Select device".to_string());
                        let short_name = truncate_label(&cur_name, 18);
                        ui.label(
                            RichText::new(title)
                                .font(theme::font_regular(10.5))
                                .color(theme::GREY_PRIMARY_70),
                        );
                        egui::ComboBox::from_id_salt(("master_stream_dev", stream_id))
                            .width(inner_w)
                            .selected_text(
                                RichText::new(&short_name)
                                    .font(theme::font_regular(11.0))
                                    .color(theme::GREY_PRIMARY_100),
                            )
                            .show_ui(ui, |ui| {
                                for dev in devs {
                                    if ui
                                        .selectable_label(
                                            dev.id.eq_ignore_ascii_case(&cur_id),
                                            &dev.friendly_name,
                                        )
                                        .clicked()
                                    {
                                        store.set_stream_redirection_device(stream_id, &dev.id);
                                    }
                                }
                            });
                        if !cur_id.is_empty() {
                            let mut dv = device_volume_by_id(store, &cur_id);
                            if widgets::gg_slider(ui, &mut dv, 0.0..=1.0, accent, false).changed() {
                                store.set_physical_device_volume(&cur_id, dv);
                            }
                        }
                    }

                    // Audio Port selector (HeadphoneOut / LineOut)
                    if !store.device_out_path.is_empty() {
                        ui.label(
                            RichText::new("AUDIO PORT")
                                .font(theme::font_light(11.0))
                                .color(theme::GREY_PRIMARY_70),
                        );
                        let cur_port = store.device_out_path.clone();
                        for (id, label) in
                            [("HeadphoneOut", "Headphone out"), ("LineOut", "Line out")]
                        {
                            if ui.radio(cur_port == id, label).clicked() {
                                store.set_device_out_path(id);
                            }
                        }
                    }
                }

                draw_editor_shortcuts(ui, store, Role::Master, inner_w);
            });
    });
}

fn draw_channel_editor_panel(
    ui: &mut Ui,
    store: &mut Store,
    state: &mut MixerUiState,
    role: Role,
    width: f32,
    editor_h: f32,
) {
    let (rect, _) = ui.allocate_exact_size(vec2(width, editor_h), Sense::hover());
    ui.painter()
        .rect_filled(rect, body_rounding(role), theme::BLACK_SECONDARY_100);

    let accent = theme::role_color(role.into());
    let want_flow = if role == Role::ChatCapture {
        "capture"
    } else {
        "render"
    };
    let devices = physical_devices_for_flow(store, want_flow);
    let cur_dev_id = selected_device_id(store, role).unwrap_or_default();
    let cur_dev = devices
        .iter()
        .find(|d| d.id.eq_ignore_ascii_case(&cur_dev_id));
    let cur_dev_name = cur_dev
        .map(|d| d.friendly_name.clone())
        .or_else(|| store.device_label(&cur_dev_id))
        .unwrap_or_else(|| "No device selected".to_string());

    let inner_w = (width - 20.0).max(80.0);
    let short_dev_name = truncate_label(&cur_dev_name, 15);
    ui.scope_builder(egui::UiBuilder::new().max_rect(rect.shrink(10.0)), |ui| {
        ScrollArea::vertical()
            .id_salt(("channel_inline_editor_scroll", role.device_key()))
            .auto_shrink([false, false])
            .show(ui, |ui| {
                ui.set_width(inner_w);
                ui.set_max_width(inner_w);
                ui.spacing_mut().item_spacing = vec2(0.0, 10.0);

                ui.label(
                    RichText::new("DEVICE")
                        .font(theme::font_light(11.0))
                        .color(theme::GREY_PRIMARY_70),
                );
                egui::ComboBox::from_id_salt(("editor_dev_combo", role.device_key()))
                    .width(inner_w)
                    .selected_text(
                        RichText::new(&short_dev_name)
                            .font(theme::font_regular(11.5))
                            .color(theme::GREY_PRIMARY_100),
                    )
                    .show_ui(ui, |ui| {
                        for dev in &devices {
                            if ui
                                .selectable_label(
                                    dev.id.eq_ignore_ascii_case(&cur_dev_id),
                                    &dev.friendly_name,
                                )
                                .clicked()
                            {
                                if role != Role::ChatCapture && store.link_all_enabled {
                                    for r in [Role::Game, Role::ChatRender, Role::Media, Role::Aux]
                                    {
                                        store.set_device(r, &dev.id);
                                    }
                                } else {
                                    store.set_device(role, &dev.id);
                                }
                            }
                        }
                    });

                if !cur_dev_id.is_empty() {
                    let mut dev_vol = store.device_volume_for_role(role);
                    ui.horizontal(|ui| {
                        ui.label(
                            RichText::new("Device volume")
                                .font(theme::font_regular(11.0))
                                .color(theme::GREY_PRIMARY_70),
                        );
                        ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                            ui.label(
                                RichText::new(format!("{:.0}%", dev_vol * 100.0))
                                    .font(theme::font_regular(11.0))
                                    .color(theme::GREY_PRIMARY_100),
                            );
                        });
                    });
                    if widgets::gg_slider(ui, &mut dev_vol, 0.0..=1.0, accent, false).changed() {
                        store.set_physical_device_volume(&cur_dev_id, dev_vol);
                    }
                }

                if store.mode == Mode::Stream {
                    ui.label(
                        RichText::new("ADD TO")
                            .font(theme::font_light(11.0))
                            .color(theme::GREY_PRIMARY_70),
                    );
                    let mut in_personal = store.is_role_in_stream_mix("monitoring", role);
                    if ui
                        .checkbox(
                            &mut in_personal,
                            RichText::new("Add to personal mix")
                                .font(theme::font_regular(11.5))
                                .color(theme::GREY_PRIMARY_100),
                        )
                        .changed()
                    {
                        store.set_role_in_stream_mix("monitoring", role, in_personal);
                    }
                    let mut in_stream = store.is_role_in_stream_mix("streaming", role);
                    if ui
                        .checkbox(
                            &mut in_stream,
                            RichText::new("Add to stream mix")
                                .font(theme::font_regular(11.5))
                                .color(theme::GREY_PRIMARY_100),
                        )
                        .changed()
                    {
                        store.set_role_in_stream_mix("streaming", role, in_stream);
                    }
                }

                // Channel format info
                let channels = cur_dev.map(|d| d.channels).unwrap_or(2).max(1);
                ui.label(
                    RichText::new("CHANNEL FORMAT")
                        .font(theme::font_light(11.0))
                        .color(theme::GREY_PRIMARY_70),
                );
                ui.label(
                    RichText::new(format!("24 bit / 48 kHz ({channels} ch)"))
                        .font(theme::font_regular(11.5))
                        .color(theme::GREY_PRIMARY_100),
                );

                // Audio Port when present
                if !store.device_out_path.is_empty() {
                    ui.label(
                        RichText::new("AUDIO PORT")
                            .font(theme::font_light(11.0))
                            .color(theme::GREY_PRIMARY_70),
                    );
                    let port_label = if store.device_out_path == "LineOut" {
                        "Line out"
                    } else {
                        "Headphone out"
                    };
                    ui.label(
                        RichText::new(port_label)
                            .font(theme::font_regular(11.5))
                            .color(theme::GREY_PRIMARY_100),
                    );
                }

                draw_editor_shortcuts(ui, store, role, inner_w);

                // Disable button for Media / Aux
                if matches!(role, Role::Media | Role::Aux) {
                    ui.add_space(10.0);
                    if ui
                        .add(
                            egui::Button::new(
                                RichText::new("Disable channel")
                                    .font(theme::font_semibold(12.0))
                                    .color(Color32::WHITE),
                            )
                            .fill(theme::SUPPORT_RED_90)
                            .rounding(4.0)
                            .min_size(vec2(inner_w, 32.0)),
                        )
                        .clicked()
                    {
                        state.disable_modal_role = Some(role);
                    }
                }
            });
    });
}

fn draw_editor_shortcuts(ui: &mut Ui, store: &Store, role: Role, inner_w: f32) {
    ui.horizontal(|ui| {
        ui.label(
            RichText::new("SHORTCUTS")
                .font(theme::font_light(11.0))
                .color(theme::GREY_PRIMARY_70),
        );
        ui.label(
            RichText::new("(i)")
                .font(theme::font_regular(10.5))
                .color(theme::GREY_PRIMARY_40),
        )
        .on_hover_text("Configure keyboard shortcuts in Sonar Settings > Shortcuts");
    });

    let avail_w = inner_w.max(86.0);
    let half_w = ((avail_w - 6.0) * 0.5).max(40.0);
    let find_combo = |action: &str| -> String {
        store
            .shortcuts
            .iter()
            .find(|s| s.role.eq_ignore_ascii_case(role.api_role()) && s.action == action)
            .map(|s| s.key_combo.clone())
            .filter(|c| !c.is_empty())
            .unwrap_or_else(|| "—".to_string())
    };
    let draw_box = |ui: &mut Ui, label: &str, combo: &str, w: f32| {
        ui.vertical(|ui| {
            ui.set_width(w);
            ui.set_max_width(w);
            ui.spacing_mut().item_spacing = vec2(0.0, 2.0);
            ui.label(
                RichText::new(label)
                    .font(theme::font_regular(10.0))
                    .color(theme::GREY_PRIMARY_70),
            );
            let (r, _) = ui.allocate_exact_size(vec2(w, 24.0), Sense::hover());
            ui.painter()
                .rect_filled(r, Rounding::same(4.0), theme::SECONDARY_TROUT_20);
            ui.painter().text(
                r.center(),
                Align2::CENTER_CENTER,
                combo,
                theme::font_regular(10.5),
                theme::GREY_PRIMARY_70,
            );
        });
    };

    if store.mode == Mode::Stream {
        ui.horizontal(|ui| {
            ui.set_width(avail_w);
            ui.set_max_width(avail_w);
            ui.spacing_mut().item_spacing = vec2(6.0, 0.0);
            ui.vertical(|ui| {
                ui.set_width(half_w);
                ui.set_max_width(half_w);
                ui.label(
                    RichText::new("Personal")
                        .font(theme::font_regular(10.5))
                        .color(theme::GREY_PRIMARY_70),
                );
                draw_box(ui, "Vol -", &find_combo("Personal Volume Down"), half_w);
                draw_box(ui, "Vol +", &find_combo("Personal Volume Up"), half_w);
                draw_box(ui, "Mute", &find_combo("Personal Mute"), half_w);
            });
            ui.vertical(|ui| {
                ui.set_width(half_w);
                ui.set_max_width(half_w);
                ui.label(
                    RichText::new("Stream")
                        .font(theme::font_regular(10.5))
                        .color(theme::GREY_PRIMARY_70),
                );
                draw_box(ui, "Vol -", &find_combo("Stream Volume Down"), half_w);
                draw_box(ui, "Vol +", &find_combo("Stream Volume Up"), half_w);
                draw_box(ui, "Mute", &find_combo("Stream Mute"), half_w);
            });
        });
    } else {
        if role != Role::Master {
            ui.horizontal(|ui| {
                ui.spacing_mut().item_spacing = vec2(6.0, 0.0);
                draw_box(ui, "Prev dev", &find_combo("Previous device"), half_w);
                draw_box(ui, "Next dev", &find_combo("Next device"), half_w);
            });
        }
        ui.horizontal(|ui| {
            ui.spacing_mut().item_spacing = vec2(6.0, 0.0);
            draw_box(ui, "Vol -", &find_combo("Volume Down"), half_w);
            draw_box(ui, "Vol +", &find_combo("Volume Up"), half_w);
        });
        draw_box(ui, "Mute", &find_combo("Mute"), avail_w);
    }
}

fn draw_disable_channel_modal(
    ctx: &egui::Context,
    store: &mut Store,
    state: &mut MixerUiState,
    role: Role,
) {
    egui::Window::new("WARNING")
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
                RichText::new("Disabling an audio channel will trigger the following events:")
                    .font(theme::font_regular(13.0))
                    .color(theme::GREY_PRIMARY_100),
            );
            for bullet in [
                "-Applications will be rerouted to the default channel.",
                "-The channel won't be available for backup device switch.",
                "-Shortcuts will be deactivated.",
                "-It will not be possible to import presets to this channel.",
            ] {
                ui.label(
                    RichText::new(bullet)
                        .font(theme::font_regular(12.0))
                        .color(theme::GREY_PRIMARY_70),
                );
            }
            ui.add_space(6.0);
            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                if ui
                    .add(
                        egui::Button::new(
                            RichText::new("Disable")
                                .font(theme::font_semibold(12.0))
                                .color(Color32::WHITE),
                        )
                        .fill(theme::SUPPORT_RED_90)
                        .rounding(4.0)
                        .min_size(vec2(88.0, 32.0)),
                    )
                    .clicked()
                {
                    store.set_channel_enabled(role, false);
                    state.editing_column = None;
                    state.disable_modal_role = None;
                }
                if ui
                    .add(
                        egui::Button::new(
                            RichText::new("Cancel")
                                .font(theme::font_semibold(12.0))
                                .color(theme::GREY_PRIMARY_100),
                        )
                        .fill(theme::SECONDARY_TROUT_40)
                        .rounding(4.0)
                        .min_size(vec2(88.0, 32.0)),
                    )
                    .clicked()
                {
                    state.disable_modal_role = None;
                }
            });
        });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn device_lookup_uses_redirections_and_wasapi_default_fallback() {
        let mut store = Store::default();
        store.connection_status = ConnectionStatus::Standalone;
        store.audio_devices = vec![
            AudioDevice {
                friendly_name: "Speakers (Realtek(R) Audio)".into(),
                id: "dev-spk".into(),
                data_flow: "render".into(),
                default_role: "multimedia".into(),
                state: "active".into(),
                is_vad: false,
                ..Default::default()
            },
            AudioDevice {
                friendly_name: "Microphone Array (Realtek)".into(),
                id: "dev-mic".into(),
                data_flow: "capture".into(),
                default_role: "multimedia".into(),
                state: "active".into(),
                is_vad: false,
                ..Default::default()
            },
        ];

        assert_eq!(active_device_label(&store, Role::Game), "Speakers (Realtek(R) Audio)");
        assert_eq!(active_device_label(&store, Role::ChatCapture), "Microphone Array (Realtek)");

        store.set_device(Role::ChatRender, "dev-spk");
        assert_eq!(active_device_label(&store, Role::ChatRender), "Speakers (Realtek(R) Audio)");
    }

    #[test]
    fn apps_for_column_routes_unassigned_to_master_and_assigned_to_channel() {
        let mut store = Store::default();
        store.routed_apps = vec![
            RoutedApp {
                id: "1".into(),
                process_name: "chrome.exe".into(),
                process_id: 1001,
                state: "active".into(),
                display_name: "Google Chrome".into(),
                data_flow: "render".into(),
                ..Default::default()
            },
            RoutedApp {
                id: "2".into(),
                process_name: "discord.exe".into(),
                process_id: 2002,
                state: "active".into(),
                display_name: "Discord".into(),
                role: "chatRender".into(),
                data_flow: "render".into(),
                ..Default::default()
            },
        ];

        assert_eq!(apps_for_column(&store, Role::Master).len(), 1);
        assert_eq!(apps_for_column(&store, Role::Master)[0].process_id, 1001);
        assert_eq!(apps_for_column(&store, Role::ChatRender).len(), 1);
        assert_eq!(apps_for_column(&store, Role::ChatRender)[0].process_id, 2002);
        assert!(apps_for_column(&store, Role::Game).is_empty());
    }

    #[test]
    fn app_pill_label_strips_mozilla_and_exe_and_uppercases() {
        let firefox = RoutedApp {
            process_name: "firefox.exe".into(),
            display_name: "Mozilla Firefox".into(),
            process_id: 1234,
            ..Default::default()
        };
        assert_eq!(format_app_pill_label(&firefox), "FIREFOX");

        let exe_only = RoutedApp {
            process_name: "discord.exe".into(),
            display_name: String::new(),
            process_id: 5678,
            ..Default::default()
        };
        assert_eq!(format_app_pill_label(&exe_only), "DISCORD");
    }

    #[test]
    fn apps_for_column_excludes_windows_service_noise_and_routes_mic_capture() {
        let mut store = Store::default();
        store.routed_apps = vec![
            RoutedApp {
                process_name: "audiodg.exe".into(),
                display_name: "audiodg".into(),
                process_id: 111,
                data_flow: "render".into(),
                ..Default::default()
            },
            RoutedApp {
                process_name: "System Sounds".into(),
                display_name: "System Sounds".into(),
                process_id: 0,
                is_system_sound: true,
                data_flow: "render".into(),
                ..Default::default()
            },
            RoutedApp {
                process_name: "firefox.exe".into(),
                display_name: "Mozilla Firefox".into(),
                process_id: 222,
                role: "media".into(),
                data_flow: "render".into(),
                ..Default::default()
            },
            RoutedApp {
                process_name: "discord.exe".into(),
                display_name: "Discord".into(),
                process_id: 333,
                role: "chatCapture".into(),
                data_flow: "capture".into(),
                ..Default::default()
            },
        ];

        assert!(apps_for_column(&store, Role::Master).is_empty());
        assert_eq!(apps_for_column(&store, Role::Media).len(), 1);
        assert_eq!(apps_for_column(&store, Role::ChatCapture).len(), 1);
    }

    #[test]
    fn mixer_renders_classic_and_streamer_with_apps_without_panic() {
        let ctx = egui::Context::default();
        theme::configure_fonts(&ctx);
        theme::apply(&ctx);
        let mut store = Store::default();
        store.routed_apps = vec![RoutedApp {
            process_name: "firefox.exe".into(),
            display_name: "Mozilla Firefox".into(),
            process_id: 4040,
            role: "media".into(),
            data_flow: "render".into(),
            state: "active".into(),
            ..Default::default()
        }];
        let mut state = MixerUiState::default();
        let mut tab = ActiveTab::Mixer;

        for mode in [Mode::Classic, Mode::Stream] {
            store.mode = mode;
            let _ = ctx.run(Default::default(), |ctx| {
                egui::CentralPanel::default().show(ctx, |ui| {
                    show(ui, &mut store, &mut state, &mut tab);
                });
            });
        }
    }

    #[test]
    fn mixer_renders_inline_editors_and_hidden_disabled_channels() {
        let ctx = egui::Context::default();
        theme::configure_fonts(&ctx);
        theme::apply(&ctx);
        let mut store = Store::default();
        store.set_channel_enabled(Role::Media, false);
        let mut state = MixerUiState::default();
        let mut tab = ActiveTab::Mixer;

        for role in [Role::Master, Role::Game, Role::Aux] {
            state.editing_column = Some(role);
            for mode in [Mode::Classic, Mode::Stream] {
                store.mode = mode;
                let _ = ctx.run(Default::default(), |ctx| {
                    egui::CentralPanel::default().show(ctx, |ui| {
                        show(ui, &mut store, &mut state, &mut tab);
                    });
                });
            }
        }
    }
}
