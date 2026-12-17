//! Per-channel DSP configuration view (`Game`, `Chat`, `Media`, `Aux`, `Mic`).
//!
//! Matches the authentic SteelSeries Sonar channel layout across all 5 tabs:
//! 1. Pinned Top Preset & Favorites Strip:
//!    - Left `PRESET` card (`#171F24`, `44x44` `#5168F4` badge, star favorite, `...` menu w/ Reset to Default)
//!    - `56x60` Search/Browse button opening the searchable full preset library popup
//!    - Middle `FAVORITES (X/9)` strip with 9 square preset tiles (`#5168F4` + swirl + active underline / `#1B2126` empty)
//!    - Right `TEST` audio sample / mic record+play box
//! 2. Scrollable DSP Cards Body:
//!    - Full-width `EQUALIZER` card (segmented zone header + `220px` clean graph + 3-col `Bass`/`Voice`/`Treble` on render channels)
//!    - `Game`/`Media`/`Aux`: Full-width `SPATIAL AUDIO` + 2-col `VOLUME BOOST` & `SMART VOLUME`
//!    - `Chat`/`Mic`: Full-width `CLEARCAST AI NOISE CANCELLATION` + 2-col `NOISE REDUCTION` & `NOISE GATE`
//!      + Row 4 `COMPRESSOR` (and `SIDETONE` on `Mic`)

use super::eq_graph;
use crate::model::{
    BoostState, Compressor, NoiseGate, NoiseReduction, PresetData, Role, Speaker, SurroundChannels,
};
use crate::store::{Store, LOUDNESS};
use crate::theme::{self, icons, widgets};
use egui::{
    pos2, vec2, Align, Align2, Color32, CursorIcon, Id, Layout, Margin, Painter, Pos2, Rect,
    RichText, Rounding, Sense, Stroke, Ui, Vec2,
};
use std::f32::consts::TAU;
use std::ops::RangeInclusive;
use std::time::Duration;

const GRID_GAP: f32 = 16.0;
const CARD_PAD: f32 = 16.0;
const CARD_PAD_Y: f32 = 14.0;
const STRIP_HEIGHT: f32 = 60.0;

const SPATIAL_TUNING_DESC: &str = "Tune slider towards Performance to improve the senses of directionality and localization, which are ideal for competitive FPS games. Or tune it towards Immersion to improve the environmental effects for a more realistic surround experience, which are ideal for story driven games and movies. Adjust the speaker position and distance to further customize your spatial audio";

#[derive(Clone, Copy, Default, PartialEq, Eq)]
enum PresetFilterTab {
    #[default]
    All,
    Favorites,
    SteelSeries,
    Custom,
    New,
}

#[derive(Clone, Default)]
struct PresetPickerState {
    search: String,
    filter: PresetFilterTab,
    creating_new: bool,
    new_preset_name: String,
    renaming_id: Option<String>,
    rename_buf: String,
}

#[derive(Clone, Copy, Default)]
struct PresetSyncState {
    pending: bool,
    last_edit_time: f64,
    last_sent_time: f64,
}

#[derive(Clone, Copy, Default)]
struct SpatialWheelState {
    selected_idx: usize,
    dragging_idx: Option<usize>,
    grab_offset: Vec2,
}

#[derive(Clone, Copy, Default)]
struct TestPlayerState {
    active_sample: Option<u8>,
    mic_recording: bool,
    mic_playing: bool,
}

struct SpeakerSpec {
    name: &'static str,
    default_angle: f32,
    min_angle: f32,
    max_angle: f32,
}

const RADIAL_SPEAKERS: [SpeakerSpec; 7] = [
    SpeakerSpec {
        name: "Center",
        default_angle: 0.0,
        min_angle: -15.0,
        max_angle: 15.0,
    },
    SpeakerSpec {
        name: "Front Left",
        default_angle: 30.0,
        min_angle: 15.0,
        max_angle: 60.0,
    },
    SpeakerSpec {
        name: "Front Right",
        default_angle: -30.0,
        min_angle: -60.0,
        max_angle: -15.0,
    },
    SpeakerSpec {
        name: "Side Left",
        default_angle: 90.0,
        min_angle: 60.0,
        max_angle: 120.0,
    },
    SpeakerSpec {
        name: "Side Right",
        default_angle: -90.0,
        min_angle: -120.0,
        max_angle: -60.0,
    },
    SpeakerSpec {
        name: "Rear Left",
        default_angle: 150.0,
        min_angle: 120.0,
        max_angle: 180.0,
    },
    SpeakerSpec {
        name: "Rear Right",
        default_angle: -150.0,
        min_angle: -180.0,
        max_angle: -120.0,
    },
];

#[derive(Clone)]
struct PresetSummary {
    id: String,
    name: String,
    is_favorite: bool,
    favorite_position: i32,
    is_preset: bool,
    image: String,
}

fn with_alpha(c: Color32, alpha: u8) -> Color32 {
    Color32::from_rgba_unmultiplied(c.r(), c.g(), c.b(), alpha)
}

fn slider_color(active: bool) -> Color32 {
    if active {
        theme::PRIMARY_PURPLE_90
    } else {
        theme::PRIMARY_PURPLE_40
    }
}

fn format_db_value(val: f32) -> String {
    if val.abs() < 0.05 {
        "0.0 dB".to_string()
    } else if val > 0.0 {
        format!("+{:.1} dB", val)
    } else {
        format!("{:.1} dB", val)
    }
}

/// Render the complete DSP editor tab for `role`.
pub fn show(ui: &mut Ui, store: &mut Store, role: Role) {
    ui.spacing_mut().item_spacing = vec2(8.0, 8.0);

    if role == Role::Master {
        dsp_card_frame(ui, theme::SECONDARY_TROUT_40, |ui| {
            ui.label(
                RichText::new(
                    "Select a channel tab (Game, Chat, Media, Aux, or Mic) to edit EQ and DSP.",
                )
                .size(13.0)
                .color(theme::GREY_PRIMARY_70),
            );
        });
        return;
    }

    let accent = theme::role_color(role.into());
    let sync_id = Id::new(("preset_sync_state", role.device_key()));
    let browser_open_id = Id::new(("preset_browser_inline_open", role.device_key()));
    let cli_state = ui
        .ctx()
        .data(|d| d.get_temp::<String>(Id::new("cli_shot_state")));
    if cli_state.as_deref() == Some("preset-browser") {
        ui.ctx().data_mut(|d| d.insert_temp(browser_open_id, true));
    }

    // 1. Pinned Top Preset, Search, Favorites (X/9), and Test Strip.
    show_top_preset_strip(ui, store, role, accent, sync_id, browser_open_id);
    ui.add_space(10.0);

    let browser_open = ui
        .ctx()
        .data(|d| d.get_temp::<bool>(browser_open_id))
        .unwrap_or(false);
    if browser_open {
        show_inline_browse_panel(ui, store, role, accent, sync_id, browser_open_id);
        return;
    }

    // 2. Scrollable Lower DSP Body.
    let mut scroll_area = egui::ScrollArea::vertical()
        .id_salt(("channel_tab_scroll", role.device_key()))
        .auto_shrink([false, false]);
    if matches!(
        cli_state.as_deref(),
        Some("scroll-bottom") | Some("spatial-speaker") | Some("clearcast-off")
    ) {
        scroll_area = scroll_area.vertical_scroll_offset(600.0);
    }
    scroll_area.show(ui, |ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 12.0);
            let mut sidetone = store.sidetone;
            let mut audio_path = store.device_out_path.clone();
            let edited = {
                let Some(preset) = store.active_preset_mut(role) else {
                    ui.label(
                        RichText::new("No preset available for this channel.")
                            .font(theme::font_regular(13.0))
                            .color(theme::GREY_PRIMARY_70),
                    );
                    return;
                };
                let default_data = preset.default_data.clone();
                let data = &mut preset.data;
                if cli_state.as_deref() == Some("spatial-speaker") {
                    data.form_factor = "speakers".to_string();
                    data.virtual_surround = true;
                } else if cli_state.as_deref() == Some("clearcast-off") {
                    data.noise_canceling.enabled = false;
                }
                let before = data.clone();

                // Card 1: Full-width Equalizer (+ 3-column Boosts row on Game/Media/Aux).
                show_equalizer_card(ui, data, &default_data, role, accent);

                // Lower DSP cards matching the reference screenshots.
                match role {
                    Role::Game | Role::Media | Role::Aux => {
                        show_render_lower_cards(ui, data, &default_data, role);
                    }
                    Role::ChatRender => {
                        show_comms_lower_cards(ui, data, &default_data, None, None, role);
                    }
                    Role::ChatCapture => {
                        show_comms_lower_cards(
                            ui,
                            data,
                            &default_data,
                            Some(&mut sidetone),
                            Some(&mut audio_path),
                            role,
                        );
                    }
                    Role::Master => {}
                }

                *data != before
            };

            store.sidetone = sidetone;
            if audio_path != store.device_out_path {
                store.set_device_out_path(&audio_path);
            }
            flush_debounced_preset_sync(ui, store, role, sync_id, edited);
            ui.add_space(8.0);
        });
}

fn flush_debounced_preset_sync(
    ui: &Ui,
    store: &mut Store,
    role: Role,
    sync_id: Id,
    edited: bool,
) {
    let mut sync = ui
        .ctx()
        .data(|d| d.get_temp::<PresetSyncState>(sync_id))
        .unwrap_or_default();
    let now = ui.input(|i| i.time);
    let pointer_down = ui.input(|i| i.pointer.primary_down());

    if edited {
        sync.pending = true;
        sync.last_edit_time = now;
    }

    if sync.pending {
        let stream_due = now - sync.last_sent_time >= 0.09;
        if (!pointer_down && (edited || now - sync.last_edit_time >= 0.12)) || stream_due {
            sync.pending = false;
            sync.last_sent_time = now;
            store.notify_active_preset_edited(role);
        } else {
            ui.ctx().request_repaint_after(Duration::from_millis(90));
        }
    }

    ui.ctx().data_mut(|d| d.insert_temp(sync_id, sync));
}

fn show_top_preset_strip(
    ui: &mut Ui,
    store: &mut Store,
    role: Role,
    accent: Color32,
    sync_id: Id,
    browser_open_id: Id,
) {
    let (active_id, active_name, active_fav, active_is_preset, active_image, global_enable) = {
        let p = store.active_preset_mut(role);
        match p {
            Some(preset) => (
                preset.id.clone(),
                preset.name.clone(),
                preset.is_favorite,
                preset.is_preset,
                preset.image.clone(),
                preset.data.global_enable,
            ),
            None => (
                String::new(),
                "Default".to_string(),
                false,
                true,
                "reserved".to_string(),
                true,
            ),
        }
    };

    let fav_tiles: Vec<PresetSummary> = store
        .favorite_presets_for_role(role)
        .into_iter()
        .map(|p| PresetSummary {
            id: p.id.clone(),
            name: p.name.clone(),
            is_favorite: p.is_favorite,
            favorite_position: p.favorite_position,
            is_preset: p.is_preset,
            image: p.image.clone(),
        })
        .collect();
    let total_fav_count = fav_tiles.len();

    let scroll_reserve = if ui.style().spacing.scroll.floating {
        0.0
    } else {
        let s = &ui.style().spacing.scroll;
        s.bar_width + s.bar_inner_margin + s.bar_outer_margin + 2.0
    };
    let avail_w = (ui.available_width() - scroll_reserve).max(640.0);
    let gap = 8.0_f32;
    let preset_w = (avail_w * 0.19).clamp(210.0, 260.0);
    let search_w = 56.0_f32;
    let test_w = 92.0_f32;
    let fav_w = (avail_w - preset_w - search_w - test_w - gap * 3.0).max(200.0);

    // Header labels row: PRESET (dot) | [empty] | FAVORITES (X/9) | TEST
    ui.horizontal(|ui| {
        ui.spacing_mut().item_spacing = Vec2::ZERO;

        ui.allocate_ui_with_layout(
            vec2(preset_w, 16.0),
            Layout::left_to_right(Align::Center),
            |ui| {
                ui.set_min_width(preset_w);
                ui.spacing_mut().item_spacing = vec2(5.0, 0.0);
                let (dot_rect, dot_resp) = ui.allocate_exact_size(vec2(8.0, 14.0), Sense::click());
                if ui.is_rect_visible(dot_rect) {
                    let dot_col = if global_enable {
                        theme::SUPPORT_GREEN_100
                    } else {
                        theme::GREY_PRIMARY_40
                    };
                    ui.painter().circle_filled(dot_rect.center(), 3.0, dot_col);
                }
                if dot_resp.hovered() {
                    ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                }
                if dot_resp
                    .on_hover_text(if global_enable {
                        "Channel DSP Active (click to bypass)"
                    } else {
                        "Channel DSP Bypassed (click to enable)"
                    })
                    .clicked()
                {
                    if let Some(p) = store.active_preset_mut(role) {
                        p.data.global_enable = !p.data.global_enable;
                    }
                    store.notify_active_preset_edited(role);
                }
                ui.label(
                    RichText::new("PRESET")
                        .font(theme::font_semibold(10.0))
                        .color(theme::GREY_PRIMARY_70),
                );
            },
        );
        ui.add_space(gap + search_w + gap);

        ui.allocate_ui_with_layout(
            vec2(fav_w, 16.0),
            Layout::left_to_right(Align::Center),
            |ui| {
                ui.set_min_width(fav_w);
                ui.label(
                    RichText::new(format!("FAVORITES ({}/9)", fav_tiles.len()))
                        .font(theme::font_semibold(10.0))
                        .color(theme::GREY_PRIMARY_70),
                );
            },
        );
        ui.add_space(gap);

        ui.allocate_ui_with_layout(
            vec2(test_w, 16.0),
            Layout::left_to_right(Align::Center),
            |ui| {
                ui.set_min_width(test_w);
                ui.label(
                    RichText::new("TEST")
                        .font(theme::font_semibold(10.0))
                        .color(theme::GREY_PRIMARY_70),
                );
            },
        );
    });

    ui.add_space(4.0);

    let overflow_popup_id = ui.make_persistent_id(("preset_more_popup", role.device_key()));
    let cli_state = ui
        .ctx()
        .data(|d| d.get_temp::<String>(Id::new("cli_shot_state")));
    match cli_state.as_deref() {
        Some("preset-menu") => ui.memory_mut(|m| m.open_popup(overflow_popup_id)),
        Some("card-menu") => ui.memory_mut(|m| m.open_popup(Id::new(("eq_card_menu", role.device_key())))),
        _ => {}
    }

    // Main 60px strip: Left PRESET card | Browse square | FAVORITES (9 tiles) | TEST box
    ui.horizontal_top(|ui| {
        ui.spacing_mut().item_spacing = Vec2::ZERO;

        // 1. Left PRESET Card (~60px tall, #171F24)
        let mut open_browser_from_menu = false;
        egui::Frame::none()
            .fill(theme::BLACK_SECONDARY_100)
            .rounding(Rounding::same(4.0))
            .stroke(Stroke::new(1.0_f32, theme::FORGE_BORDER))
            .inner_margin(Margin::same(8.0))
            .show(ui, |ui| {
                let inner_w = (preset_w - 18.0).max(160.0);
                let inner_h = STRIP_HEIGHT - 16.0;
                ui.set_min_width(inner_w);
                ui.allocate_ui_with_layout(
                    vec2(inner_w, inner_h),
                    Layout::left_to_right(Align::Center),
                    |ui| {
                        ui.set_min_width(inner_w);
                        ui.spacing_mut().item_spacing = vec2(10.0, 0.0);

                        // Clickable preset badge + active preset name (opens preset browser)
                        let right_actions_w = 22.0;
                        let picker_w = (inner_w - right_actions_w - 10.0).max(114.0);
                        let picker_resp = ui.allocate_ui_with_layout(
                            vec2(picker_w, 44.0),
                            Layout::left_to_right(Align::Center),
                            |ui| {
                                ui.set_min_width(picker_w);
                                ui.spacing_mut().item_spacing = vec2(10.0, 0.0);

                                // 44x44 #5168F4 blue rounded preset badge icon
                                let (badge_rect, _) =
                                    ui.allocate_exact_size(vec2(44.0, 44.0), Sense::hover());
                                if ui.is_rect_visible(badge_rect) {
                                    let p = ui.painter();
                                    p.rect_filled(
                                        badge_rect,
                                        Rounding::same(4.0),
                                        theme::PRIMARY_PURPLE_100,
                                    );
                                    let icon_r = Rect::from_center_size(
                                        badge_rect.center(),
                                        vec2(26.0, 26.0),
                                    );
                                    icons::preset_art(p, icon_r, &active_image, Color32::WHITE);
                                }

                                let name_w = (picker_w - 44.0 - 18.0).max(46.0);
                                ui.allocate_ui_with_layout(
                                    vec2(name_w, 44.0),
                                    Layout::left_to_right(Align::Center),
                                    |ui| {
                                        ui.add(
                                            egui::Label::new(
                                                RichText::new(&active_name)
                                                    .font(theme::font_regular(12.5))
                                                    .color(theme::GREY_PRIMARY_100),
                                            )
                                            .truncate()
                                            .selectable(false),
                                        );
                                        ui.add_space(4.0);
                                        let (sh_r, _) =
                                            ui.allocate_exact_size(vec2(12.0, 12.0), Sense::hover());
                                        if ui.is_rect_visible(sh_r) {
                                            paint_share_icon(
                                                ui.painter(),
                                                sh_r,
                                                theme::GREY_PRIMARY_80,
                                            );
                                        }
                                    },
                                );
                            },
                        );
                        let picker_click = ui.interact(
                            picker_resp.response.rect,
                            Id::new(("preset_card_click", role.device_key())),
                            Sense::click(),
                        );
                        if picker_click.hovered() {
                            ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                        }
                        if picker_click
                            .on_hover_text(format!("{active_name} — click to browse {} presets", role.title()))
                            .clicked()
                        {
                            let cur = ui
                                .ctx()
                                .data(|d| d.get_temp::<bool>(browser_open_id))
                                .unwrap_or(false);
                            ui.ctx().data_mut(|d| d.insert_temp(browser_open_id, !cur));
                        }

                        // Right column: Star favorite top-right + `...` overflow bottom-right
                        ui.allocate_ui_with_layout(
                            vec2(right_actions_w, 44.0),
                            Layout::top_down(Align::Center),
                            |ui| {
                                ui.spacing_mut().item_spacing = vec2(0.0, 4.0);

                                let (star_rect, star_resp) =
                                    ui.allocate_exact_size(vec2(20.0, 20.0), Sense::click());
                                if ui.is_rect_visible(star_rect) {
                                    let star_inner = Rect::from_center_size(
                                        star_rect.center(),
                                        vec2(14.0, 14.0),
                                    );
                                    let star_col = if active_fav {
                                        theme::SUPPORT_ORANGE_100
                                    } else if star_resp.hovered() {
                                        theme::GREY_PRIMARY_100
                                    } else {
                                        theme::GREY_PRIMARY_50
                                    };
                                    icons::star(ui.painter(), star_inner, star_col, active_fav);
                                }
                                if star_resp.hovered() {
                                    ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                                }
                                let at_fav_cap = !active_fav && total_fav_count >= 9;
                                let star_tip = if active_fav {
                                    "Remove from Favorites"
                                } else if at_fav_cap {
                                    "Maximum 9 favorites reached"
                                } else {
                                    "Add to Favorites"
                                };
                                if star_resp.on_hover_text(star_tip).clicked()
                                    && !active_id.is_empty()
                                    && !at_fav_cap
                                {
                                    store.toggle_favorite(&active_id);
                                }

                                let (dots_rect, dots_resp) =
                                    ui.allocate_exact_size(vec2(20.0, 18.0), Sense::click());
                                if ui.is_rect_visible(dots_rect) {
                                    let p = ui.painter();
                                    let bg = if dots_resp.hovered() {
                                        theme::SECONDARY_TROUT_30
                                    } else {
                                        theme::BLACK_PRIMARY_70
                                    };
                                    p.rect_filled(dots_rect, Rounding::same(3.0), bg);
                                    p.rect_stroke(
                                        dots_rect,
                                        Rounding::same(3.0),
                                        Stroke::new(1.0_f32, theme::FORGE_BORDER),
                                    );
                                    let c = dots_rect.center();
                                    let dot_col = if dots_resp.hovered() {
                                        theme::GREY_PRIMARY_100
                                    } else {
                                        theme::GREY_PRIMARY_70
                                    };
                                    for dx in [-4.0_f32, 0.0, 4.0] {
                                        p.circle_filled(pos2(c.x + dx, c.y), 1.2, dot_col);
                                    }
                                }
                                if dots_resp.hovered() {
                                    ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                                }
                                if dots_resp.clone().on_hover_text("Preset options").clicked() {
                                    ui.memory_mut(|m| m.toggle_popup(overflow_popup_id));
                                }

                                egui::popup::popup_below_widget(
                                    ui,
                                    overflow_popup_id,
                                    &dots_resp,
                                    egui::popup::PopupCloseBehavior::CloseOnClickOutside,
                                    |ui| {
                                        ui.set_min_width(176.0);
                                        ui.spacing_mut().item_spacing = vec2(4.0, 4.0);
                                            if active_is_preset {
                                                ui.add_enabled(
                                                    false,
                                                    egui::Button::new(
                                                        RichText::new("Modify")
                                                            .font(theme::font_regular(12.0))
                                                            .color(theme::GREY_PRIMARY_40),
                                                    )
                                                    .fill(Color32::TRANSPARENT)
                                                    .min_size(vec2(ui.available_width().max(150.0), 28.0)),
                                                );
                                            } else if popup_menu_item(ui, "Modify") {
                                                open_browser_from_menu = true;
                                                ui.memory_mut(|m| m.close_popup());
                                            }
                                            if popup_menu_item(ui, "Reset") {
                                                store.reset_active_preset_to_default(role);
                                                ui.ctx().data_mut(|d| {
                                                    d.insert_temp(sync_id, PresetSyncState::default())
                                                });
                                                ui.memory_mut(|m| m.close_popup());
                                            }
                                            if popup_menu_item(ui, "Duplicate") {
                                                let copy_name = format!("{} Copy", active_name);
                                                if let Some(new_id) =
                                                    store.create_custom_preset(role, &copy_name)
                                                {
                                                    store.select_preset(role, &new_id);
                                                }
                                                ui.memory_mut(|m| m.close_popup());
                                            }
                                            if !active_is_preset && !active_id.is_empty() {
                                                let (dr, dresp) = ui.allocate_exact_size(
                                                    vec2(ui.available_width().max(150.0), 28.0),
                                                    Sense::click(),
                                                );
                                                if dresp.hovered() {
                                                    ui.painter().rect_filled(
                                                        dr,
                                                        Rounding::same(4.0),
                                                        theme::SECONDARY_TROUT_30,
                                                    );
                                                    ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                                                }
                                                ui.painter().text(
                                                    pos2(dr.left() + 8.0, dr.center().y),
                                                    Align2::LEFT_CENTER,
                                                    "Delete",
                                                    theme::font_regular(12.0),
                                                    theme::SUPPORT_RED_100,
                                                );
                                                if dresp.clicked() {
                                                    store.delete_custom_preset(&active_id);
                                                    ui.memory_mut(|m| m.close_popup());
                                                }
                                            } else {
                                                ui.add_enabled(
                                                    false,
                                                    egui::Button::new(
                                                        RichText::new("Delete")
                                                            .font(theme::font_regular(12.0))
                                                            .color(theme::GREY_PRIMARY_40),
                                                    )
                                                    .fill(Color32::TRANSPARENT)
                                                    .min_size(vec2(ui.available_width().max(150.0), 28.0)),
                                                );
                                            }
                                            if !active_id.is_empty() && !at_fav_cap {
                                                let fav_lbl = if active_fav {
                                                    "Remove from Favorites"
                                                } else {
                                                    "Add to Favorites"
                                                };
                                                if popup_menu_item(ui, fav_lbl) {
                                                    store.toggle_favorite(&active_id);
                                                    ui.memory_mut(|m| m.close_popup());
                                                }
                                            }
                                            if popup_menu_item(ui, "Browse Presets...") {
                                                open_browser_from_menu = true;
                                                ui.memory_mut(|m| m.close_popup());
                                            }
                                            let dsp_lbl = if global_enable {
                                                "Bypass Channel DSP"
                                            } else {
                                                "Enable Channel DSP"
                                            };
                                            if popup_menu_item(ui, dsp_lbl) {
                                                if let Some(p) = store.active_preset_mut(role) {
                                                    p.data.global_enable = !p.data.global_enable;
                                                }
                                                store.notify_active_preset_edited(role);
                                                ui.memory_mut(|m| m.close_popup());
                                            }
                                    },
                                );
                            },
                        );
                    },
                );
            });

        ui.add_space(gap);

        // 2. Square Browse/Search Button (56x60px bordered dark square with centered magnifying glass)
        let browser_open = ui
            .ctx()
            .data(|d| d.get_temp::<bool>(browser_open_id))
            .unwrap_or(false);
        let (search_rect, search_resp) =
            ui.allocate_exact_size(vec2(search_w, STRIP_HEIGHT), Sense::click());
        if ui.is_rect_visible(search_rect) {
            let p = ui.painter();
            let bg = if search_resp.hovered() || browser_open {
                theme::SECONDARY_TROUT_20
            } else {
                theme::BLACK_SECONDARY_100
            };
            let border = if browser_open {
                theme::PRIMARY_PURPLE_100
            } else if search_resp.hovered() {
                theme::SECONDARY_TROUT_90
            } else {
                theme::FORGE_BORDER
            };
            p.rect_filled(search_rect, Rounding::same(4.0), bg);
            p.rect_stroke(
                search_rect,
                Rounding::same(4.0),
                Stroke::new(1.0_f32, border),
            );
            let inner_sq = search_rect.shrink(5.0);
            p.rect_filled(inner_sq, Rounding::same(3.0), theme::BLACK_PRIMARY_40);
            p.rect_stroke(
                inner_sq,
                Rounding::same(3.0),
                Stroke::new(1.0_f32, theme::FORGE_BORDER),
            );
            let icon_r = Rect::from_center_size(search_rect.center(), vec2(20.0, 20.0));
            icons::search(p, icon_r, theme::GREY_PRIMARY_100);
        }
        if search_resp.hovered() {
            ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
        }
        if search_resp
            .on_hover_text(format!("Browse {} presets", role.title()))
            .clicked()
        {
            ui.ctx()
                .data_mut(|d| d.insert_temp(browser_open_id, !browser_open));
        }
        if open_browser_from_menu {
            ui.ctx().data_mut(|d| d.insert_temp(browser_open_id, true));
        }

        ui.add_space(gap);

        // 3. Middle FAVORITES (X/9): 9 square tiles inside bordered dark tray (supports drag reorder)
        let fav_inner_w = (fav_w - 10.0).max(180.0);
        let tile_gap = 4.0_f32;
        let tile_w = ((fav_inner_w - tile_gap * 8.0) / 9.0).clamp(32.0, 56.0);
        let tile_h = STRIP_HEIGHT - 8.0; // 52px inside 60px tray
        let fav_drag_id = Id::new(("fav_drag_id", role.device_key()));
        let mut dragging_fav: Option<String> =
            ui.ctx().data(|d| d.get_temp::<Option<String>>(fav_drag_id)).flatten();
        let mut slot_rects: [Rect; 9] = [Rect::NOTHING; 9];

        egui::Frame::none()
            .fill(theme::BLACK_SECONDARY_100)
            .rounding(Rounding::same(4.0))
            .stroke(Stroke::new(1.0_f32, theme::FORGE_BORDER))
            .inner_margin(Margin::same(4.0))
            .show(ui, |ui| {
                ui.set_min_width(fav_inner_w);
                ui.allocate_ui_with_layout(
                    vec2(fav_inner_w, tile_h),
                    Layout::left_to_right(Align::Center),
                    |ui| {
                        ui.set_min_width(fav_inner_w);
                        ui.spacing_mut().item_spacing = vec2(tile_gap, 0.0);
                        for slot in 0..9 {
                            if let Some(fav) = fav_tiles.get(slot) {
                                let is_active = fav.id == active_id;
                                let is_being_dragged = dragging_fav.as_deref() == Some(fav.id.as_str());
                                let (t_rect, t_resp) = ui.allocate_exact_size(
                                    vec2(tile_w, tile_h),
                                    Sense::click_and_drag(),
                                );
                                slot_rects[slot] = t_rect;
                                if t_resp.drag_started() {
                                    dragging_fav = Some(fav.id.clone());
                                }
                                if ui.is_rect_visible(t_rect) {
                                    let p = ui.painter();
                                    let bg = if is_being_dragged {
                                        theme::PRIMARY_PURPLE_70
                                    } else if t_resp.hovered() {
                                        Color32::from_rgb(97, 118, 248)
                                    } else {
                                        theme::PRIMARY_PURPLE_100
                                    };
                                    p.rect_filled(t_rect, Rounding::same(4.0), bg);
                                    if dragging_fav.is_some()
                                        && !is_being_dragged
                                        && ui
                                            .input(|i| i.pointer.interact_pos())
                                            .is_some_and(|pt| t_rect.contains(pt))
                                    {
                                        p.rect_stroke(
                                            t_rect,
                                            Rounding::same(4.0),
                                            Stroke::new(1.5_f32, theme::GREY_SECONDARY_100),
                                        );
                                    }

                                    // Top-right preset artwork icon
                                    let swirl_r = Rect::from_center_size(
                                        pos2(t_rect.right() - 11.0, t_rect.top() + 11.0),
                                        vec2(15.0, 15.0),
                                    );
                                    icons::preset_art(
                                        p,
                                        swirl_r,
                                        &fav.image,
                                        with_alpha(theme::GREY_SECONDARY_100, 225),
                                    );

                                    // Bottom-left preset name wrapped inside tile
                                    let text_rect = Rect::from_min_max(
                                        pos2(t_rect.left() + 4.0, t_rect.top() + 16.0),
                                        pos2(t_rect.right() - 4.0, t_rect.bottom() - 5.0),
                                    );
                                    let painter_clip = p.with_clip_rect(text_rect);
                                    let galley = painter_clip.layout(
                                        fav.name.clone(),
                                        theme::font_regular(9.5),
                                        theme::GREY_SECONDARY_100,
                                        text_rect.width(),
                                    );
                                    let text_y = (text_rect.bottom() - galley.size().y)
                                        .max(text_rect.top());
                                    painter_clip.galley(
                                        pos2(text_rect.left(), text_y),
                                        galley,
                                        theme::GREY_SECONDARY_100,
                                    );

                                    // 2px channel-colored active bottom underline when selected
                                    if is_active {
                                        let bar_rect = Rect::from_min_max(
                                            pos2(t_rect.left(), t_rect.bottom() - 2.5),
                                            t_rect.max,
                                        );
                                        p.rect_filled(
                                            bar_rect,
                                            Rounding {
                                                nw: 0.0,
                                                ne: 0.0,
                                                sw: 3.0,
                                                se: 3.0,
                                            },
                                            accent,
                                        );
                                    }
                                }
                                if is_being_dragged {
                                    ui.ctx().set_cursor_icon(CursorIcon::Grabbing);
                                } else if t_resp.hovered() {
                                    ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                                }
                                if t_resp.on_hover_text(&fav.name).clicked() {
                                    store.select_preset(role, &fav.id);
                                    ui.ctx().data_mut(|d| {
                                        d.insert_temp(sync_id, PresetSyncState::default())
                                    });
                                }
                            } else {
                                // Empty favorite slot: clean dark #1B2126 bordered square
                                let (e_rect, _) = ui.allocate_exact_size(
                                    vec2(tile_w, tile_h),
                                    Sense::hover(),
                                );
                                slot_rects[slot] = e_rect;
                                if ui.is_rect_visible(e_rect) {
                                    let p = ui.painter();
                                    p.rect_filled(
                                        e_rect,
                                        Rounding::same(4.0),
                                        theme::BLACK_PRIMARY_40,
                                    );
                                    let border_col = if dragging_fav.is_some()
                                        && ui
                                            .input(|i| i.pointer.interact_pos())
                                            .is_some_and(|pt| e_rect.contains(pt))
                                    {
                                        theme::PRIMARY_PURPLE_100
                                    } else {
                                        theme::FORGE_BORDER
                                    };
                                    p.rect_stroke(
                                        e_rect,
                                        Rounding::same(4.0),
                                        Stroke::new(1.0_f32, border_col),
                                    );
                                }
                            }
                        }
                    },
                );
            });

        if !ui.input(|i| i.pointer.primary_down()) {
            if let Some(drag_id) = dragging_fav.take() {
                if let Some(ptr) = ui.input(|i| i.pointer.interact_pos()) {
                    if let Some((target_slot, _)) =
                        slot_rects.iter().enumerate().find(|(_, r)| r.contains(ptr))
                    {
                        let clamped_pos = (target_slot as i32).min((fav_tiles.len() as i32 - 1).max(0));
                        store.set_favorite_position(&drag_id, clamped_pos);
                    }
                }
            }
        }
        ui.ctx().data_mut(|d| d.insert_temp(fav_drag_id, dragging_fav));

        ui.add_space(gap);

        // 4. Right TEST compact buttons box
        show_test_buttons_box(ui, store, role, test_w);
    });
}

fn paint_share_icon(p: &Painter, r: Rect, col: Color32) {
    let c = r.center();
    let dx = r.width() * 0.28;
    let dy = r.height() * 0.28;
    let left = pos2(c.x - dx, c.y);
    let top_r = pos2(c.x + dx, c.y - dy);
    let bot_r = pos2(c.x + dx, c.y + dy);
    let st = Stroke::new(1.2_f32, col);
    p.line_segment([left, top_r], st);
    p.line_segment([left, bot_r], st);
    p.circle_filled(left, 1.7, col);
    p.circle_filled(top_r, 1.7, col);
    p.circle_filled(bot_r, 1.7, col);
}

fn show_inline_browse_panel(
    ui: &mut Ui,
    store: &mut Store,
    role: Role,
    accent: Color32,
    sync_id: Id,
    browser_open_id: Id,
) {
    let picker_state_id = Id::new(("preset_picker_state", role.device_key()));
    let mut picker_state = ui
        .ctx()
        .data(|d| d.get_temp::<PresetPickerState>(picker_state_id))
        .unwrap_or_default();

    let active_id = store
        .active_preset_mut(role)
        .map(|p| p.id.clone())
        .unwrap_or_default();
    let role_presets: Vec<PresetSummary> = store
        .presets_for_role(role)
        .into_iter()
        .map(|p| PresetSummary {
            id: p.id.clone(),
            name: p.name.clone(),
            is_favorite: p.is_favorite,
            favorite_position: p.favorite_position,
            is_preset: p.is_preset,
            image: p.image.clone(),
        })
        .collect();

    let all_n = role_presets.len();
    let ss_n = role_presets.iter().filter(|p| p.is_preset).count();
    let fav_n = role_presets.iter().filter(|p| p.is_favorite).count();
    let custom_n = role_presets.iter().filter(|p| !p.is_preset).count();

    dsp_card_frame(ui, theme::SECONDARY_TROUT_40, |ui| {
        ui.set_width((ui.available_width() - 4.0).max(260.0));
        ui.spacing_mut().item_spacing = vec2(8.0, 10.0);

        // Header: BROWSE [role icon] ... [32x32 X]
        ui.horizontal(|ui| {
            ui.label(
                RichText::new("BROWSE")
                    .font(theme::font_semibold(15.0))
                    .color(theme::GREY_PRIMARY_100),
            );
            let (ir, _) = ui.allocate_exact_size(vec2(18.0, 18.0), Sense::hover());
            icons::role_icon(ui.painter(), ir, role.into(), accent);

            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                let (xr, xresp) = ui.allocate_exact_size(vec2(32.0, 32.0), Sense::click());
                if xresp.hovered() {
                    ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                }
                if ui.is_rect_visible(xr) {
                    let p = ui.painter();
                    p.rect_filled(
                        xr,
                        Rounding::same(4.0),
                        if xresp.hovered() {
                            theme::SECONDARY_TROUT_30
                        } else {
                            theme::BLACK_PRIMARY_40
                        },
                    );
                    p.rect_stroke(xr, Rounding::same(4.0), Stroke::new(1.0_f32, theme::FORGE_BORDER));
                    icons::close_x(p, xr.shrink(9.0), theme::GREY_PRIMARY_100);
                }
                if xresp.clicked() {
                    ui.ctx().data_mut(|d| d.insert_temp(browser_open_id, false));
                }
            });
        });

        // Filter tabs row: All <N> | SteelSeries <N> | Favorites <N> | My presets <N> | New ... [+ Add New]
        let new_n = role_presets.iter().take(6).count();
        ui.horizontal(|ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
            for (tab, label, count) in [
                (PresetFilterTab::All, "All", all_n),
                (PresetFilterTab::SteelSeries, "SteelSeries", ss_n),
                (PresetFilterTab::Favorites, "Favorites", fav_n),
                (PresetFilterTab::Custom, "My presets", custom_n),
            ] {
                let sel = picker_state.filter == tab;
                let btn = egui::Button::new(
                    RichText::new(format!("{label}  {count}"))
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
                .rounding(Rounding::same(4.0))
                .min_size(vec2(84.0, 28.0));
                if ui.add(btn).clicked() {
                    picker_state.filter = tab;
                }
            }
            let (sep, _) = ui.allocate_exact_size(vec2(1.0, 18.0), Sense::hover());
            ui.painter()
                .rect_filled(sep, Rounding::ZERO, theme::SECONDARY_TROUT_60);
            let new_sel = picker_state.filter == PresetFilterTab::New;
            if ui
                .add(
                    egui::Button::new(
                        RichText::new(format!("New  {new_n}"))
                            .font(theme::font_semibold(11.5))
                            .color(if new_sel {
                                theme::GREY_SECONDARY_100
                            } else {
                                theme::GREY_PRIMARY_70
                            }),
                    )
                    .fill(if new_sel {
                        theme::PRIMARY_PURPLE_100
                    } else {
                        theme::BLACK_PRIMARY_40
                    })
                    .rounding(Rounding::same(4.0))
                    .min_size(vec2(64.0, 28.0)),
                )
                .clicked()
            {
                picker_state.filter = PresetFilterTab::New;
            }

            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
                if picker_state.creating_new {
                    if ui
                        .add(
                            egui::Button::new(
                                RichText::new("×")
                                    .font(theme::font_regular(12.0))
                                    .color(theme::GREY_PRIMARY_70),
                            )
                            .fill(theme::BLACK_PRIMARY_40)
                            .min_size(vec2(26.0, 28.0)),
                        )
                        .clicked()
                    {
                        picker_state.creating_new = false;
                        picker_state.new_preset_name.clear();
                    }
                    if ui
                        .add(
                            egui::Button::new(
                                RichText::new("Create")
                                    .font(theme::font_semibold(11.5))
                                    .color(theme::GREY_SECONDARY_100),
                            )
                            .fill(theme::PRIMARY_PURPLE_100)
                            .rounding(Rounding::same(4.0))
                            .min_size(vec2(64.0, 28.0)),
                        )
                        .clicked()
                    {
                        let trimmed = picker_state.new_preset_name.trim();
                        let new_name = if trimmed.is_empty() {
                            format!("{} Custom", role.title())
                        } else {
                            trimmed.to_string()
                        };
                        if let Some(new_id) = store.create_custom_preset(role, &new_name) {
                            store.select_preset(role, &new_id);
                            picker_state.new_preset_name.clear();
                            picker_state.creating_new = false;
                        }
                    }
                    ui.add(
                        egui::TextEdit::singleline(&mut picker_state.new_preset_name)
                            .desired_width(140.0)
                            .hint_text("New preset name..."),
                    );
                } else if ui
                    .add(
                        egui::Button::new(
                            RichText::new("+ Add New")
                                .font(theme::font_semibold(11.5))
                                .color(theme::GREY_SECONDARY_100),
                        )
                        .fill(theme::PRIMARY_PURPLE_100)
                        .rounding(Rounding::same(4.0))
                        .min_size(vec2(96.0, 28.0)),
                    )
                    .clicked()
                {
                    picker_state.creating_new = true;
                }
            });
        });

        // Search box row
        ui.horizontal(|ui| {
            let (sr, _) = ui.allocate_exact_size(vec2(16.0, 16.0), Sense::hover());
            icons::search(ui.painter(), sr, theme::GREY_PRIMARY_70);
            ui.add(
                egui::TextEdit::singleline(&mut picker_state.search)
                    .desired_width(260.0)
                    .hint_text("Search"),
            );
            if !picker_state.search.is_empty() && ui.small_button("×").clicked() {
                picker_state.search.clear();
            }
        });

        let q = picker_state.search.trim().to_ascii_lowercase();
        let filtered: Vec<&PresetSummary> = role_presets
            .iter()
            .enumerate()
            .filter(|(idx, p)| {
                let tab_ok = match picker_state.filter {
                    PresetFilterTab::All => true,
                    PresetFilterTab::Favorites => p.is_favorite,
                    PresetFilterTab::SteelSeries => p.is_preset,
                    PresetFilterTab::Custom => !p.is_preset,
                    PresetFilterTab::New => *idx < 6,
                };
                tab_ok && (q.is_empty() || p.name.to_ascii_lowercase().contains(&q))
            })
            .map(|(_, p)| p)
            .collect();

        // 4-column scrollable grid of preset cards
        let grid_w = ui.available_width();
        let cols = if grid_w >= 960.0 {
            4
        } else if grid_w >= 680.0 {
            3
        } else {
            2
        };
        let card_gap = 10.0_f32;
        let card_w = ((grid_w - card_gap * (cols as f32 - 1.0)) / cols as f32).max(180.0);

        egui::ScrollArea::vertical()
            .id_salt(("preset_browser_grid", role.device_key()))
            .max_height(460.0)
            .auto_shrink([false, false])
            .show(ui, |ui| {
                ui.spacing_mut().item_spacing = vec2(card_gap, 10.0);
                if filtered.is_empty() {
                    ui.label(
                        RichText::new("No matching presets.")
                            .font(theme::font_regular(12.0))
                            .color(theme::GREY_PRIMARY_70),
                    );
                }
                for row_chunk in filtered.chunks(cols) {
                    ui.horizontal(|ui| {
                        ui.spacing_mut().item_spacing = vec2(card_gap, 0.0);
                        for p in row_chunk {
                            let is_selected = p.id == active_id;
                            egui::Frame::none()
                                .fill(if is_selected {
                                    theme::PRIMARY_PURPLE_20
                                } else {
                                    theme::BLACK_SECONDARY_100
                                })
                                .stroke(Stroke::new(
                                    1.0_f32,
                                    if is_selected {
                                        theme::PRIMARY_PURPLE_100
                                    } else {
                                        theme::FORGE_BORDER
                                    },
                                ))
                                .rounding(Rounding::same(4.0))
                                .inner_margin(Margin::same(8.0))
                                .show(ui, |ui| {
                                    ui.set_width(card_w - 18.0);
                                    ui.set_min_height(44.0);
                                    ui.horizontal(|ui| {
                                        ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
                                        let (br, _) =
                                            ui.allocate_exact_size(vec2(38.0, 38.0), Sense::hover());
                                        if ui.is_rect_visible(br) {
                                            ui.painter().rect_filled(
                                                br,
                                                Rounding::same(4.0),
                                                if is_selected {
                                                    theme::PRIMARY_PURPLE_100
                                                } else {
                                                    theme::SECONDARY_TROUT_30
                                                },
                                            );
                                            icons::preset_art(
                                                ui.painter(),
                                                br.shrink(8.0),
                                                &p.image,
                                                theme::GREY_SECONDARY_100,
                                            );
                                        }

                                        if picker_state.renaming_id.as_deref() == Some(p.id.as_str())
                                        {
                                            ui.add(
                                                egui::TextEdit::singleline(&mut picker_state.rename_buf)
                                                    .desired_width((card_w - 140.0).max(70.0)),
                                            );
                                            if ui.small_button("Save").clicked() {
                                                let trimmed = picker_state.rename_buf.trim();
                                                if !trimmed.is_empty() {
                                                    store.rename_preset(&p.id, trimmed);
                                                }
                                                picker_state.renaming_id = None;
                                            }
                                        } else {
                                            let name_w = (card_w - 118.0).max(70.0);
                                            let name_resp = ui
                                                .allocate_ui_with_layout(
                                                    vec2(name_w, 34.0),
                                                    Layout::left_to_right(Align::Center),
                                                    |ui| {
                                                        ui.add(
                                                            egui::Label::new(
                                                                RichText::new(&p.name)
                                                                    .font(theme::font_regular(12.0))
                                                                    .color(theme::GREY_PRIMARY_100),
                                                            )
                                                            .truncate()
                                                            .sense(Sense::click()),
                                                        )
                                                    },
                                                )
                                                .inner;
                                            if name_resp.hovered() {
                                                ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                                            }
                                            if name_resp.clicked() {
                                                store.select_preset(role, &p.id);
                                                ui.ctx().data_mut(|d| {
                                                    d.insert_temp(sync_id, PresetSyncState::default())
                                                });
                                            }
                                        }

                                        ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                                            let (s_rect, s_resp) = ui.allocate_exact_size(
                                                vec2(18.0, 18.0),
                                                Sense::click(),
                                            );
                                            if ui.is_rect_visible(s_rect) {
                                                icons::star(
                                                    ui.painter(),
                                                    s_rect.shrink(2.0),
                                                    if p.is_favorite {
                                                        theme::SUPPORT_ORANGE_100
                                                    } else {
                                                        theme::GREY_PRIMARY_50
                                                    },
                                                    p.is_favorite,
                                                );
                                            }
                                            if s_resp.clicked() && (p.is_favorite || fav_n < 9) {
                                                store.toggle_favorite(&p.id);
                                            }
                                            if !p.is_preset {
                                                if ui.small_button("×").on_hover_text("Delete").clicked() {
                                                    store.delete_custom_preset(&p.id);
                                                }
                                                if ui.small_button("✎").on_hover_text("Rename").clicked() {
                                                    picker_state.renaming_id = Some(p.id.clone());
                                                    picker_state.rename_buf = p.name.clone();
                                                }
                                            }
                                        });
                                    });
                                });
                        }
                    });
                }
            });
    });

    ui.ctx()
        .data_mut(|d| d.insert_temp(picker_state_id, picker_state));
}

fn show_test_buttons_box(ui: &mut Ui, store: &mut Store, role: Role, box_w: f32) {
    let state_id = Id::new(("test_player_state", role.device_key()));
    let mut state = ui
        .ctx()
        .data(|d| d.get_temp::<TestPlayerState>(state_id))
        .unwrap_or_default();

    egui::Frame::none()
        .fill(theme::BLACK_SECONDARY_100)
        .rounding(Rounding::same(4.0))
        .stroke(Stroke::new(1.0_f32, theme::FORGE_BORDER))
        .inner_margin(Margin::same(4.0))
        .show(ui, |ui| {
            let inner_w = (box_w - 10.0).max(72.0);
            let inner_h = STRIP_HEIGHT - 8.0; // 52px
            ui.vertical(|ui| {
                ui.set_width(inner_w);
                ui.set_min_height(inner_h);
                ui.spacing_mut().item_spacing = vec2(4.0, 4.0);

                match role {
                Role::Game | Role::Media | Role::Aux => {
                    let btn_w = (inner_w - 4.0) * 0.5;
                    let btn_h = (inner_h - 4.0) * 0.5;
                    let samples = [
                        (0u8, "Test audio: Gaming"),
                        (1u8, "Test audio: Spatial"),
                        (2u8, "Test audio: Movie"),
                        (3u8, "Test audio: Music"),
                    ];
                    ui.horizontal(|ui| {
                        ui.spacing_mut().item_spacing = vec2(4.0, 0.0);
                        for (idx, tip) in &samples[..2] {
                            let active = state.active_sample == Some(*idx);
                            let resp = test_icon_button(ui, vec2(btn_w, btn_h), active, tip, |p, r, col| {
                                if *idx == 0 {
                                    icons::gamepad(p, r.shrink(1.0), col);
                                } else {
                                    paint_spatial_sample_icon(p, r, col);
                                }
                            });
                            if resp.clicked() {
                                state.active_sample = if active { None } else { Some(*idx) };
                                store.toggle_test_sample(role, *idx as usize);
                            }
                        }
                    });
                    ui.horizontal(|ui| {
                        ui.spacing_mut().item_spacing = vec2(4.0, 0.0);
                        for (idx, tip) in &samples[2..] {
                            let active = state.active_sample == Some(*idx);
                            let resp = test_icon_button(ui, vec2(btn_w, btn_h), active, tip, |p, r, col| {
                                if *idx == 2 {
                                    paint_movie_sample_icon(p, r, col);
                                } else {
                                    paint_music_note_icon(p, r, col);
                                }
                            });
                            if resp.clicked() {
                                state.active_sample = if active { None } else { Some(*idx) };
                                store.toggle_test_sample(role, *idx as usize);
                            }
                        }
                    });
                }
                Role::ChatRender => {
                    let btn_h = (inner_h - 4.0) * 0.5;
                    let top_active = state.active_sample == Some(0);
                    if test_icon_button(
                        ui,
                        vec2(inner_w, btn_h),
                        top_active,
                        "Test audio: Communication",
                        |p, r, col| paint_voice_sample_icon(p, r, col, false),
                    )
                    .clicked()
                    {
                        state.active_sample = if top_active { None } else { Some(0) };
                        store.toggle_test_sample(role, 0);
                    }
                    let bot_active = state.active_sample == Some(1);
                    if test_icon_button(
                        ui,
                        vec2(inner_w, btn_h),
                        bot_active,
                        "Test audio: Communication + noise",
                        |p, r, col| paint_voice_sample_icon(p, r, col, true),
                    )
                    .clicked()
                    {
                        state.active_sample = if bot_active { None } else { Some(1) };
                        store.toggle_test_sample(role, 1);
                    }
                }
                Role::ChatCapture => {
                    let btn_h = (inner_h - 4.0) * 0.5;
                    let rec_tip = if state.mic_recording {
                        "Stop recording"
                    } else {
                        "Record mic sample"
                    };
                    if test_icon_button(
                        ui,
                        vec2(inner_w, btn_h),
                        state.mic_recording,
                        rec_tip,
                        |p, r, _| {
                            if state.mic_recording {
                                p.rect_filled(
                                    Rect::from_center_size(r.center(), vec2(8.0, 8.0)),
                                    Rounding::same(1.5),
                                    theme::SUPPORT_RED_100,
                                );
                            } else {
                                p.circle_filled(r.center(), 4.2, theme::SUPPORT_RED_100);
                            }
                        },
                    )
                    .clicked()
                    {
                        state.mic_recording = !state.mic_recording;
                        if state.mic_recording {
                            state.mic_playing = false;
                            store.start_mic_record();
                        } else {
                            store.stop_mic_record();
                        }
                    }

                    let play_tip = if state.mic_playing { "Pause" } else { "Play recorded sample" };
                    if test_icon_button(
                        ui,
                        vec2(inner_w, btn_h),
                        state.mic_playing,
                        play_tip,
                        |p, r, col| {
                            let c = r.center();
                            if state.mic_playing {
                                p.rect_filled(
                                    Rect::from_center_size(pos2(c.x - 2.5, c.y), vec2(2.5, 9.0)),
                                    Rounding::same(1.0),
                                    col,
                                );
                                p.rect_filled(
                                    Rect::from_center_size(pos2(c.x + 2.5, c.y), vec2(2.5, 9.0)),
                                    Rounding::same(1.0),
                                    col,
                                );
                            } else {
                                let tri = vec![
                                    pos2(c.x - 3.5, c.y - 4.5),
                                    pos2(c.x + 4.5, c.y),
                                    pos2(c.x - 3.5, c.y + 4.5),
                                ];
                                p.add(egui::Shape::convex_polygon(tri, col, Stroke::NONE));
                            }
                        },
                    )
                    .clicked()
                    {
                        state.mic_playing = !state.mic_playing;
                        if state.mic_playing {
                            state.mic_recording = false;
                        }
                        store.toggle_test_sample(role, 0);
                    }
                }
                Role::Master => {}
                }
            });
        });

    ui.ctx().data_mut(|d| d.insert_temp(state_id, state));
}

fn test_icon_button(
    ui: &mut Ui,
    size: Vec2,
    active: bool,
    tooltip: &str,
    draw_icon: impl FnOnce(&Painter, Rect, Color32),
) -> egui::Response {
    let (rect, resp) = ui.allocate_exact_size(size, Sense::click());
    if resp.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }
    if ui.is_rect_visible(rect) {
        let p = ui.painter();
        let bg = if active {
            theme::PRIMARY_PURPLE_30
        } else if resp.hovered() {
            theme::SECONDARY_TROUT_30
        } else {
            theme::SECONDARY_TROUT_20
        };
        let border = if active {
            theme::PRIMARY_PURPLE_100
        } else if resp.hovered() {
            theme::SECONDARY_TROUT_80
        } else {
            theme::FORGE_BORDER
        };
        p.rect_filled(rect, Rounding::same(3.0), bg);
        p.rect_stroke(rect, Rounding::same(3.0), Stroke::new(1.0_f32, border));
        let icon_rect = Rect::from_center_size(rect.center(), vec2(14.0, 14.0));
        let icon_col = if active || resp.hovered() {
            theme::GREY_PRIMARY_100
        } else {
            theme::GREY_PRIMARY_80
        };
        draw_icon(p, icon_rect, icon_col);
    }
    resp.on_hover_text(tooltip)
}

fn paint_spatial_sample_icon(p: &Painter, r: Rect, col: Color32) {
    let c = r.center();
    let st = Stroke::new(1.3_f32, col);
    p.circle_filled(pos2(c.x - 1.5, c.y + 1.5), 1.6, col);
    for rad in [4.5_f32, 7.8] {
        let mut pts = Vec::with_capacity(9);
        for i in 0..=8 {
            let a = (-80.0_f32 + (i as f32 / 8.0) * 105.0).to_radians();
            pts.push(pos2(c.x - 1.5 + rad * a.cos(), c.y + 1.5 + rad * a.sin()));
        }
        p.add(egui::Shape::line(pts, st));
    }
}

fn paint_movie_sample_icon(p: &Painter, r: Rect, col: Color32) {
    let frame = Rect::from_center_size(r.center(), vec2(12.0, 9.5));
    p.rect_stroke(frame, Rounding::same(1.5), Stroke::new(1.3_f32, col));
    for dx in [-3.5, 0.0, 3.5] {
        p.line_segment(
            [pos2(r.center().x + dx, frame.top()), pos2(r.center().x + dx, frame.top() + 2.5)],
            Stroke::new(1.1_f32, col),
        );
        p.line_segment(
            [pos2(r.center().x + dx, frame.bottom() - 2.5), pos2(r.center().x + dx, frame.bottom())],
            Stroke::new(1.1_f32, col),
        );
    }
}

fn paint_music_note_icon(p: &Painter, r: Rect, col: Color32) {
    let c = r.center();
    p.circle_filled(pos2(c.x - 2.5, c.y + 3.2), 2.0, col);
    p.circle_filled(pos2(c.x + 3.0, c.y + 2.2), 2.0, col);
    let st = Stroke::new(1.4_f32, col);
    p.line_segment([pos2(c.x - 0.8, c.y + 3.0), pos2(c.x - 0.8, c.y - 3.5)], st);
    p.line_segment([pos2(c.x + 4.7, c.y + 2.0), pos2(c.x + 4.7, c.y - 4.5)], st);
    p.line_segment([pos2(c.x - 0.8, c.y - 3.5), pos2(c.x + 4.7, c.y - 4.5)], Stroke::new(2.0_f32, col));
}

fn paint_voice_sample_icon(p: &Painter, r: Rect, col: Color32, noisy: bool) {
    let c = r.center();
    p.circle_filled(pos2(c.x - 3.0, c.y - 2.0), 2.3, col);
    let arc_pts: Vec<Pos2> = (0..=8)
        .map(|i| {
            let t = i as f32 / 8.0;
            let a = std::f32::consts::PI * (1.0 + t);
            pos2(c.x - 3.0 + 4.0 * a.cos(), c.y + 4.5 + 3.5 * a.sin())
        })
        .collect();
    p.add(egui::Shape::line(arc_pts, Stroke::new(1.4_f32, col)));
    if noisy {
        let zig = vec![
            pos2(c.x + 1.5, c.y + 1.0),
            pos2(c.x + 3.0, c.y - 2.5),
            pos2(c.x + 4.5, c.y + 2.5),
            pos2(c.x + 6.0, c.y - 1.0),
        ];
        p.add(egui::Shape::line(zig, Stroke::new(1.3_f32, col)));
    } else {
        for (x_off, h) in [(2.5, 2.5), (5.0, 4.5)] {
            p.line_segment(
                [pos2(c.x + x_off, c.y - h), pos2(c.x + x_off, c.y + h)],
                Stroke::new(1.3_f32, col),
            );
        }
    }
}

// =============================================================================
// Equalizer Card & Boosts Row
// =============================================================================

fn show_equalizer_card(
    ui: &mut Ui,
    data: &mut PresetData,
    default_data: &PresetData,
    role: Role,
    accent: Color32,
) {
    let show_boosts = matches!(role, Role::Game | Role::Media | Role::Aux);
    let full_w = ui.available_width();

    dsp_card_frame(ui, theme::SECONDARY_TROUT_40, |ui| {
        ui.set_width((full_w - CARD_PAD * 2.0 - 2.0).max(260.0));

        // Header: [Toggle] EQUALIZER ?   ...   [⋮]  (NO Volume boost here!)
        let menu_id = Id::new(("eq_card_menu", role.device_key()));
        let mut eq_enabled = data.parametric_eq.enabled;
        let mut eq_action: u8 = 0; // 1 = reset, 2 = flatten
        dsp_card_header(
            ui,
            "EQUALIZER",
            Some(&mut eq_enabled),
            Some("Adjust frequency, gain and Q-factor to shape the sound with surgical precision. Add and remove up to 10 individual bands. Easily impact bass, voice and treble frequencies with built in sliders"),
            menu_id,
            |_| {},
            |ui| {
                if popup_menu_item(ui, "Reset") {
                    eq_action = 1;
                    ui.memory_mut(|m| m.close_popup());
                }
                if popup_menu_item(ui, "Flatten EQ (0 dB)") {
                    eq_action = 2;
                    ui.memory_mut(|m| m.close_popup());
                }
            },
        );
        data.parametric_eq.enabled = eq_enabled;
        if show_boosts {
            data.bass_boost.enabled = eq_enabled;
            data.voice_clarity.enabled = eq_enabled;
            data.treble_boost.enabled = eq_enabled;
        }
        match eq_action {
            1 => {
                data.parametric_eq = default_data.parametric_eq.clone();
                if show_boosts {
                    data.bass_boost = default_data.bass_boost;
                    data.voice_clarity = default_data.voice_clarity;
                    data.treble_boost = default_data.treble_boost;
                }
            }
            2 => {
                for i in 0..10 {
                    data.parametric_eq.band_mut(i).gain = 0.0;
                }
                if show_boosts {
                    for b in [&mut data.bass_boost, &mut data.voice_clarity, &mut data.treble_boost] {
                        b.enabled = eq_enabled;
                        b.value = 0.0;
                    }
                }
            }
            _ => {}
        }

        ui.add_space(4.0);

        let boost_filters = if show_boosts {
            Some(data.boost_filters())
        } else {
            None
        };
        eq_graph::show(
            ui,
            &mut data.parametric_eq,
            boost_filters.as_ref(),
            accent,
            data.global_enable,
            role.device_key(),
        );

        // Single clean horizontal 3-column Boosts row ONLY on Game, Media, Aux (NO toggles!)
        if show_boosts {
            ui.add_space(8.0);
            show_boosts_row(ui, data);
        }
    });
}

fn show_boosts_row(ui: &mut Ui, data: &mut PresetData) {
    let global_enable = data.global_enable;
    let avail = ui.available_width();
    let col_gap = 20.0_f32;
    if avail >= 560.0 {
        let col_w = ((avail - col_gap * 2.0) / 3.0).max(160.0);
        ui.horizontal(|ui| {
            ui.spacing_mut().item_spacing = Vec2::ZERO;
            ui.allocate_ui_with_layout(vec2(col_w, 24.0), Layout::left_to_right(Align::Center), |ui| {
                ui.set_width(col_w);
                boost_inline_column(ui, "Bass", &mut data.bass_boost, global_enable);
            });
            ui.add_space(col_gap);
            ui.allocate_ui_with_layout(vec2(col_w, 24.0), Layout::left_to_right(Align::Center), |ui| {
                ui.set_width(col_w);
                boost_inline_column(ui, "Voice", &mut data.voice_clarity, global_enable);
            });
            ui.add_space(col_gap);
            ui.allocate_ui_with_layout(vec2(col_w, 24.0), Layout::left_to_right(Align::Center), |ui| {
                ui.set_width(col_w);
                boost_inline_column(ui, "Treble", &mut data.treble_boost, global_enable);
            });
        });
    } else {
        boost_inline_column(ui, "Bass", &mut data.bass_boost, global_enable);
        ui.add_space(6.0);
        boost_inline_column(ui, "Voice", &mut data.voice_clarity, global_enable);
        ui.add_space(6.0);
        boost_inline_column(ui, "Treble", &mut data.treble_boost, global_enable);
    }
}

fn boost_inline_column(
    ui: &mut Ui,
    label: &str,
    boost: &mut BoostState,
    global_enable: bool,
) {
    let mut val = boost.value;
    let text = format_db_value(val);
    let col = slider_color(global_enable && (boost.enabled || boost.value.abs() > 0.01));
    if inline_slider_with_box(
        ui,
        Some(label),
        44.0,
        &mut val,
        -12.0..=12.0,
        col,
        true,
        75.0,
        &text,
        global_enable,
    )
    .changed()
    {
        boost.value = val.clamp(-12.0, 12.0);
        boost.enabled = boost.value.abs() > 0.01;
    }
}

// =============================================================================
// Lower DSP Cards: Game / Media / Aux
// =============================================================================

fn show_render_lower_cards(
    ui: &mut Ui,
    data: &mut PresetData,
    default_data: &PresetData,
    role: Role,
) {
    let global_enable = data.global_enable;

    // Card 2: Full-width SPATIAL AUDIO
    show_spatial_audio_card(ui, data, default_data, role, global_enable);

    // Row 3: 2-Column Equal-Width Grid -> VOLUME BOOST | SMART VOLUME
    let gain = &mut data.general_gain;
    let smart_vol = &mut data.smart_volume;
    let def_gain = default_data.general_gain;
    let def_sv = &default_data.smart_volume;

    two_col_equal_height(
        ui,
        Id::new(("render_row3_h", role.device_key())),
        0.50,
        |ui| show_volume_boost_card(ui, gain, def_gain, role, global_enable),
        Some(|ui: &mut Ui| show_smart_volume_card(ui, smart_vol, def_sv, role, global_enable)),
    );
}

fn show_spatial_audio_card(
    ui: &mut Ui,
    data: &mut PresetData,
    default_data: &PresetData,
    role: Role,
    global_enable: bool,
) {
    let full_w = ui.available_width();
    let virtual_surround = &mut data.virtual_surround;
    let channels = &mut data.virtual_surround_channels;
    let reverb_gain_db = &mut data.reverb_gain_db;
    let form_factor = &mut data.form_factor;

    dsp_card_frame(ui, theme::SECONDARY_TROUT_40, |ui| {
        ui.set_width((full_w - CARD_PAD * 2.0 - 2.0).max(260.0));

        let menu_id = Id::new(("spatial_card_menu", role.device_key()));
        let mut spatial_on = *virtual_surround;
        let current_ff = form_factor.clone();
        let mut next_ff: Option<&'static str> = None;
        let mut spatial_action: u8 = 0; // 1 = reset speakers, 2 = reset all
        dsp_card_header(
            ui,
            "SPATIAL AUDIO",
            Some(&mut spatial_on),
            Some("Make the sound come from all around you for better awareness of your surroundings. Our technology is made to provide you the best competitive/immersive audio experience. Adjust advanced settings like the speaker positions and distance for more customization."),
            menu_id,
            |ui| {
                // Segmented [HEADPHONE MODE | SPEAKER MODE] pill, right-aligned beside ⋮
                let pill_w = 236.0;
                ui.allocate_ui_with_layout(
                    vec2(pill_w, 26.0),
                    Layout::left_to_right(Align::Center),
                    |ui| {
                        ui.set_min_width(pill_w);
                        egui::Frame::none()
                            .fill(theme::BLACK_SECONDARY_100)
                            .rounding(Rounding::same(4.0))
                            .stroke(Stroke::new(1.0_f32, theme::FORGE_BORDER))
                            .inner_margin(Margin::same(2.0))
                            .show(ui, |ui| {
                                ui.with_layout(Layout::left_to_right(Align::Center), |ui| {
                                    ui.spacing_mut().item_spacing = vec2(2.0, 0.0);
                                    for (key, label) in [
                                        ("headphones", "HEADPHONE MODE"),
                                        ("speakers", "SPEAKER MODE"),
                                    ] {
                                        let selected = current_ff.eq_ignore_ascii_case(key);
                                        let btn = egui::Button::new(
                                            RichText::new(label)
                                                .font(theme::font_semibold(10.5))
                                                .color(if selected {
                                                    theme::GREY_SECONDARY_100
                                                } else {
                                                    theme::GREY_PRIMARY_70
                                                }),
                                        )
                                        .fill(if selected {
                                            theme::PRIMARY_PURPLE_100
                                        } else {
                                            Color32::TRANSPARENT
                                        })
                                        .stroke(Stroke::NONE)
                                        .rounding(Rounding::same(3.0))
                                        .min_size(vec2(114.0, 22.0));
                                        let resp = ui.add(btn);
                                        if resp.hovered() {
                                            ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                                        }
                                        if resp.clicked() {
                                            next_ff = Some(key);
                                        }
                                    }
                                });
                            });
                    },
                );
            },
            |ui| {
                if popup_menu_item(ui, "Reset Speakers") {
                    spatial_action = 1;
                    ui.memory_mut(|m| m.close_popup());
                }
                if popup_menu_item(ui, "Reset to Default") {
                    spatial_action = 2;
                    ui.memory_mut(|m| m.close_popup());
                }
            },
        );
        *virtual_surround = spatial_on;
        if let Some(ff) = next_ff {
            *form_factor = ff.to_string();
        }
        match spatial_action {
            1 => {
                *channels = SurroundChannels::default();
            }
            2 => {
                *virtual_surround = default_data.virtual_surround;
                *channels = default_data.virtual_surround_channels.clone();
                *reverb_gain_db = default_data.reverb_gain_db;
                *form_factor = default_data.form_factor.clone();
            }
            _ => {}
        }

        ui.add_space(10.0);

        let wheel_state_id = Id::new(("spatial_wheel_state", role.device_key()));
        let mut wheel_state = ui
            .ctx()
            .data(|d| d.get_temp::<SpatialWheelState>(wheel_state_id))
            .unwrap_or_default();
        if wheel_state.selected_idx >= 7 {
            wheel_state.selected_idx = 0;
        }

        let active_spatial = *virtual_surround && global_enable;
        let avail = ui.available_width();
        if avail >= 520.0 {
            let wheel_col_w = 188.0;
            let gap = 24.0;
            let right_w = (avail - wheel_col_w - gap).max(240.0);
            ui.horizontal_top(|ui| {
                ui.spacing_mut().item_spacing = Vec2::ZERO;
                ui.allocate_ui_with_layout(
                    vec2(wheel_col_w, 168.0),
                    Layout::top_down(Align::Center),
                    |ui| {
                        ui.set_width(wheel_col_w);
                        draw_speaker_wheel(ui, channels, active_spatial, &mut wheel_state);
                    },
                );
                ui.add_space(gap);
                ui.allocate_ui_with_layout(
                    vec2(right_w, 0.0),
                    Layout::top_down(Align::Min),
                    |ui| {
                        ui.set_width(right_w);
                        show_spatial_tuning_column(ui, active_spatial, channels, reverb_gain_db);
                    },
                );
            });
        } else {
            ui.vertical_centered(|ui| {
                draw_speaker_wheel(ui, channels, active_spatial, &mut wheel_state);
            });
            ui.add_space(10.0);
            show_spatial_tuning_column(ui, active_spatial, channels, reverb_gain_db);
        }

        ui.ctx()
            .data_mut(|d| d.insert_temp(wheel_state_id, wheel_state));
    });
}

fn show_spatial_tuning_column(
    ui: &mut Ui,
    active_spatial: bool,
    channels: &mut SurroundChannels,
    reverb_gain_db: &mut f32,
) {
    let s_col = slider_color(active_spatial);
    ui.spacing_mut().item_spacing = vec2(8.0, 6.0);
    ui.add_space(6.0);

    ui.label(
        RichText::new("Tuning")
            .font(theme::font_semibold(13.0))
            .color(theme::GREY_PRIMARY_100),
    );
    ui.add(
        egui::Label::new(
            RichText::new(SPATIAL_TUNING_DESC)
                .size(11.0)
                .color(theme::GREY_PRIMARY_60),
        )
        .wrap(),
    );

    ui.add_space(6.0);

    // Performance [slider] Immersion
    let left_lbl_w = 74.0;
    let right_col_w = 64.0;
    ui.allocate_ui_with_layout(
        vec2(ui.available_width(), 24.0),
        Layout::left_to_right(Align::Center),
        |ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
            ui.allocate_ui_with_layout(
                vec2(left_lbl_w, 24.0),
                Layout::left_to_right(Align::Center),
                |ui| {
                    ui.label(
                        RichText::new("Performance")
                            .size(11.5)
                            .color(theme::GREY_PRIMARY_60),
                    );
                },
            );
            let slider_w = (ui.available_width() - right_col_w - 8.0).max(80.0);
            let mut tuning_val = (*reverb_gain_db + 12.0).clamp(0.0, 12.0);
            ui.allocate_ui_with_layout(
                vec2(slider_w, 22.0),
                Layout::left_to_right(Align::Center),
                |ui| {
                    if widgets::gg_slider(ui, &mut tuning_val, 0.0..=12.0, s_col, false).changed()
                    {
                        *reverb_gain_db = (tuning_val - 12.0).clamp(-12.0, 0.0);
                    }
                },
            );
            ui.allocate_ui_with_layout(
                vec2(right_col_w, 24.0),
                Layout::left_to_right(Align::Center),
                |ui| {
                    ui.label(
                        RichText::new("Immersion")
                            .size(11.5)
                            .color(theme::GREY_PRIMARY_60),
                    );
                },
            );
        },
    );

    // Distance [slider] [ 100 ]
    let avg_gain = average_surround_gain(channels).clamp(0.0, 12.0);
    let mut distance_pct = (100.0 - 100.0 * (avg_gain / 12.0)).clamp(0.0, 100.0);
    let dist_text = format!("{distance_pct:.0}");
    if inline_slider_with_box(
        ui,
        Some("Distance"),
        left_lbl_w,
        &mut distance_pct,
        0.0..=100.0,
        s_col,
        false,
        right_col_w,
        &dist_text,
        active_spatial,
    )
    .changed()
    {
        let new_gain = (12.0 - 12.0 * distance_pct / 100.0).clamp(0.0, 12.0);
        set_all_speaker_gains(channels, new_gain);
    }
}

fn draw_speaker_wheel(
    ui: &mut Ui,
    channels: &mut SurroundChannels,
    active: bool,
    state: &mut SpatialWheelState,
) {
    let size = vec2(168.0, 168.0);
    let (rect, response) = ui.allocate_exact_size(size, Sense::click_and_drag());
    let center = rect.center();
    let r_outer = 82.0;
    let r_mid = r_outer * 0.72;
    let r_inner = r_mid * 0.62;
    let r_dead = r_outer * 0.36;
    let r_max = r_outer - 12.0;

    let speaker_pos = |sp: Speaker| -> Pos2 {
        let clamped_gain = sp.gain.clamp(0.0, 12.0);
        let rad_pct = (1.0 - clamped_gain / 12.0).clamp(0.0, 1.0);
        let r = r_dead + rad_pct * (r_max - r_dead);
        let rad = sp.position.to_radians();
        pos2(center.x - r * rad.sin(), center.y - r * rad.cos())
    };

    // 3 concentric dark rings (#1F262C 100%, #1E242A 72%, #1C2228 62%) + centered 26x22 spatial_head
    if ui.is_rect_visible(rect) {
        let p = ui.painter();
        p.circle_filled(center, r_outer, theme::BLACK_PRIMARY_70);
        p.circle_stroke(center, r_outer, Stroke::new(1.0_f32, theme::BLACK_PRIMARY_20));
        p.circle_filled(center, r_mid, theme::BLACK_PRIMARY_60);
        p.circle_stroke(center, r_mid, Stroke::new(1.0_f32, theme::FORGE_DIVIDER));
        p.circle_filled(center, r_inner, theme::BLACK_PRIMARY_50);
        p.circle_stroke(center, r_inner, Stroke::new(1.0_f32, theme::FORGE_DIVIDER));
        icons::spatial_head(p, Rect::from_center_size(center, vec2(26.0, 22.0)));
    }

    // Interaction for the 7 radial speakers
    let find_hit = |ptr: Pos2| -> Option<usize> {
        let mut best: Option<(usize, f32)> = None;
        for idx in 0..7 {
            let sp = speaker_get(channels, idx);
            let p = speaker_pos(sp);
            let d = ptr.distance(p);
            if d <= 14.0 && best.map_or(true, |(_, bd)| d < bd) {
                best = Some((idx, d));
            }
        }
        best.map(|(i, _)| i)
    };

    if response.secondary_clicked() {
        if let Some(ptr) = response
            .interact_pointer_pos()
            .or_else(|| ui.input(|i| i.pointer.interact_pos()))
        {
            if let Some(idx) = find_hit(ptr) {
                state.selected_idx = idx;
                let sp = speaker_mut(channels, idx);
                if sp.gain <= -11.9 {
                    sp.gain = 0.0;
                } else {
                    sp.gain = -12.0;
                }
            }
        }
    } else if response.double_clicked() {
        if let Some(ptr) = response.interact_pointer_pos() {
            if let Some(idx) = find_hit(ptr) {
                state.selected_idx = idx;
                let sp = speaker_mut(channels, idx);
                sp.position = RADIAL_SPEAKERS[idx].default_angle;
                sp.gain = 0.0;
            }
        }
    } else if response.is_pointer_button_down_on() && ui.input(|i| i.pointer.primary_pressed()) {
        if let Some(ptr) = response
            .interact_pointer_pos()
            .or_else(|| ui.input(|i| i.pointer.interact_pos()))
        {
            if let Some(idx) = find_hit(ptr) {
                let p = speaker_pos(speaker_get(channels, idx));
                state.selected_idx = idx;
                state.dragging_idx = Some(idx);
                state.grab_offset = ptr - p;
            }
        }
    } else if response.drag_started() && state.dragging_idx.is_none() {
        if let Some(ptr) = ui
            .input(|i| i.pointer.press_origin())
            .or_else(|| response.interact_pointer_pos())
        {
            if let Some(idx) = find_hit(ptr) {
                let p = speaker_pos(speaker_get(channels, idx));
                state.selected_idx = idx;
                state.dragging_idx = Some(idx);
                state.grab_offset = ptr - p;
            }
        }
    } else if response.clicked() {
        if let Some(ptr) = response.interact_pointer_pos() {
            if let Some(idx) = find_hit(ptr) {
                state.selected_idx = idx;
            }
        }
    }

    if response.dragged() {
        if let Some(idx) = state.dragging_idx {
            if let Some(ptr) = response.interact_pointer_pos() {
                if idx < 7 {
                    let target = ptr - state.grab_offset;
                    let dx = target.x - center.x;
                    let dy = target.y - center.y;
                    let dist = (dx * dx + dy * dy).sqrt();
                    let raw_angle = (-dx).atan2(-dy).to_degrees();
                    let clamped_angle = clamp_speaker_angle(idx, raw_angle);
                    let rad_pct = ((dist - r_dead) / (r_max - r_dead)).clamp(0.0, 1.0);
                    let next_gain = ((1.0 - rad_pct) * 12.0).clamp(0.0, 12.0);
                    let sp = speaker_mut(channels, idx);
                    sp.position = clamped_angle;
                    sp.gain = next_gain;
                }
            }
        }
    }

    if response.drag_stopped() || !ui.input(|i| i.pointer.primary_down()) {
        state.dragging_idx = None;
        state.grab_offset = Vec2::ZERO;
    }

    // Paint the 7 sleek circular speaker buttons (`18x18` SpeakerIcon) + persistent #1A1E22 tooltip
    if ui.is_rect_visible(rect) {
        let p = ui.painter();
        let hover_pos = if response.hovered() {
            ui.input(|i| i.pointer.hover_pos())
        } else {
            None
        };
        let mut hovered_idx = None;

        for idx in 0..7 {
            let sp = speaker_get(channels, idx);
            let pos = speaker_pos(sp);
            let is_sel = state.selected_idx == idx;
            let is_hov = hover_pos.is_some_and(|hp| hp.distance(pos) <= 13.0);
            if is_hov {
                hovered_idx = Some(idx);
            }
            let is_muted = sp.gain <= -11.9;
            paint_speaker_dot(p, pos, is_sel, is_hov, is_muted, active);
        }

        if state.dragging_idx.is_some() {
            ui.ctx().set_cursor_icon(CursorIcon::Grabbing);
        } else if hovered_idx.is_some() {
            ui.ctx().set_cursor_icon(CursorIcon::Grab);
        }

        let show_idx = state
            .dragging_idx
            .or(hovered_idx)
            .unwrap_or(state.selected_idx.min(6));
        if active || state.dragging_idx.is_some() || hovered_idx.is_some() {
            let sp = speaker_get(channels, show_idx);
            let pos = speaker_pos(sp);
            let title = if sp.gain <= -11.9 {
                format!("{}: {:+.0}°  •  MUTED", RADIAL_SPEAKERS[show_idx].name, sp.position)
            } else {
                format!(
                    "{}: {:+.0}°  •  {:+.1} dB",
                    RADIAL_SPEAKERS[show_idx].name, sp.position, sp.gain
                )
            };
            let tip_y = if pos.y - 26.0 < rect.top() + 2.0 {
                pos.y + 20.0
            } else {
                pos.y - 22.0
            };
            let tip_rect = Rect::from_center_size(
                pos2(pos.x.clamp(rect.left() + 62.0, rect.right() - 62.0), tip_y),
                vec2(150.0, 20.0),
            );
            let tip_p = ui.ctx().layer_painter(egui::LayerId::new(
                egui::Order::Tooltip,
                Id::new(("speaker_wheel_tip", show_idx)),
            ));
            tip_p.rect_filled(tip_rect, Rounding::same(4.0), theme::GREY_SECONDARY_2);
            tip_p.rect_stroke(
                tip_rect,
                Rounding::same(4.0),
                Stroke::new(1.0_f32, theme::PRIMARY_PURPLE_100),
            );
            tip_p.text(
                tip_rect.center(),
                Align2::CENTER_CENTER,
                title,
                theme::font_regular(10.0),
                theme::GREY_PRIMARY_90,
            );
        }
    }
}

fn paint_speaker_dot(
    p: &Painter,
    pos: Pos2,
    selected: bool,
    hovered: bool,
    muted: bool,
    active: bool,
) {
    let r = if hovered || selected { 9.5 } else { 9.0 };
    if hovered || selected {
        p.circle_filled(pos, r + 3.5, with_alpha(theme::PRIMARY_PURPLE_100, 51));
    }

    let col = if muted {
        theme::SUPPORT_RED_100
    } else if hovered || selected {
        theme::PRIMARY_PURPLE_100
    } else if active {
        theme::GREY_PRIMARY_100
    } else {
        theme::GREY_PRIMARY_40
    };

    p.circle_filled(pos, r, theme::GREY_SECONDARY_2);
    icons::spatial_speaker(p, Rect::from_center_size(pos, vec2(18.0, 18.0)), col, muted);
}

fn show_volume_boost_card(
    ui: &mut Ui,
    general_gain: &mut f32,
    default_gain: f32,
    role: Role,
    global_enable: bool,
) {
    let menu_id = Id::new(("vol_boost_menu", role.device_key()));
    dsp_card_header(
        ui,
        "VOLUME BOOST",
        None,
        Some("Increasing this value will boost the volume before processing"),
        menu_id,
        |_| {},
        |ui| {
            if popup_menu_item(ui, "Reset to Default") {
                *general_gain = default_gain;
                ui.memory_mut(|m| m.close_popup());
            }
        },
    );

    ui.add_space(12.0);
    let text = format_db_value(*general_gain);
    let _ = inline_slider_with_box(
        ui,
        Some("Gain"),
        44.0,
        general_gain,
        -12.0..=12.0,
        slider_color(global_enable),
        true,
        64.0,
        &text,
        global_enable,
    );
}

fn show_smart_volume_card(
    ui: &mut Ui,
    sv: &mut crate::model::SmartVolume,
    default_sv: &crate::model::SmartVolume,
    role: Role,
    global_enable: bool,
) {
    let active = global_enable && sv.enabled;
    let menu_id = Id::new(("smart_vol_menu", role.device_key()));
    let mut sv_enabled = sv.enabled;
    let current_loud = normalize_loudness(&sv.loudness);
    let mut next_loud: Option<&'static str> = None;
    let mut sv_reset = false;
    dsp_card_header(
        ui,
        "SMART VOLUME",
        Some(&mut sv_enabled),
        Some("Automatically keeps the volume in a range so that it never gets too loud or inaudible. Adjust the level slider to set the impact of the effect"),
        menu_id,
        |_| {},
        |ui| {
            ui.label(
                RichText::new("LOUDNESS PROFILE")
                    .font(theme::font_semibold(10.0))
                    .color(theme::GREY_PRIMARY_50),
            );
            for key in LOUDNESS {
                let lbl = match key {
                    "soft" => "Soft",
                    "balanced" => "Balanced",
                    _ => "Extreme",
                };
                let prefix = if current_loud == key { "● " } else { "○ " };
                if popup_menu_item(ui, &format!("{prefix}{lbl}")) {
                    next_loud = Some(key);
                    ui.memory_mut(|m| m.close_popup());
                }
            }
            ui.separator();
            if popup_menu_item(ui, "Reset to Default") {
                sv_reset = true;
                ui.memory_mut(|m| m.close_popup());
            }
        },
    );
    sv.enabled = sv_enabled;
    if let Some(l) = next_loud {
        sv.loudness = l.to_string();
    }
    if sv_reset {
        *sv = default_sv.clone();
    }

    ui.add_space(12.0);
    let text = format!("{:.2}", sv.volume_level);
    inline_slider_with_box(
        ui,
        Some("Level"),
        44.0,
        &mut sv.volume_level,
        0.0..=1.0,
        slider_color(active),
        false,
        58.0,
        &text,
        active,
    );
}

// =============================================================================
// Lower DSP Cards: Chat & Mic
// =============================================================================

fn show_comms_lower_cards(
    ui: &mut Ui,
    data: &mut PresetData,
    default_data: &PresetData,
    mut sidetone: Option<&mut f32>,
    mut audio_path: Option<&mut String>,
    role: Role,
) {
    let global_enable = data.global_enable;
    let is_mic = role == Role::ChatCapture;

    // Row 2: Full-width CLEARCAST AI NOISE CANCELLATION
    show_clearcast_card(ui, data, default_data, role, is_mic, global_enable);

    // Row 3: 2-Column Grid -> NOISE REDUCTION | NOISE GATE
    let clearcast_active = data.noise_canceling.enabled;
    let nr_bg = &mut data.noise_reduction;
    let nr_imp = &mut data.impact_noise_reduction;
    let def_nr_bg = default_data.noise_reduction;
    let def_nr_imp = default_data.impact_noise_reduction;

    let gate = &mut data.noise_gate;
    let auto_gate = &mut data.automatic_noise_gate;
    let def_gate = default_data.noise_gate;
    let def_auto_gate = default_data.automatic_noise_gate;

    two_col_equal_height(
        ui,
        Id::new(("comms_row3_h", role.device_key())),
        0.50,
        |ui| {
            show_noise_reduction_card(
                ui,
                nr_bg,
                nr_imp,
                def_nr_bg,
                def_nr_imp,
                clearcast_active,
                global_enable,
                role,
            )
        },
        Some(|ui: &mut Ui| {
            show_noise_gate_card(
                ui,
                gate,
                auto_gate,
                def_gate,
                def_auto_gate,
                global_enable,
                role,
            )
        }),
    );

    // Row 4: 2-Column Grid -> VOLUME BOOST | COMPRESSOR
    let gen_gain = &mut data.general_gain;
    let def_gen_gain = default_data.general_gain;
    let comp = &mut data.volume_stabilizer;
    let def_comp = default_data.volume_stabilizer;

    two_col_equal_height(
        ui,
        Id::new(("comms_row4_h", role.device_key())),
        0.50,
        |ui| show_volume_boost_card(ui, gen_gain, def_gen_gain, role, global_enable),
        Some(|ui: &mut Ui| show_compressor_card(ui, comp, def_comp, global_enable, role)),
    );

    // Row 5 (Mic only): ECHO CANCELLATION | SIDETONE & AUDIO PORT
    if is_mic {
        let aec = &mut data.acoustic_echo_canceling;
        let def_aec = default_data.acoustic_echo_canceling;
        two_col_equal_height(
            ui,
            Id::new(("comms_row5_h", role.device_key())),
            0.50,
            |ui| show_echo_cancellation_card(ui, aec, def_aec, global_enable, role),
            sidetone.as_mut().map(|st_val| {
                |ui: &mut Ui| {
                    show_sidetone_card(ui, st_val, audio_path.as_deref_mut(), global_enable, role)
                }
            }),
        );
    } else {
        // ChatRender: SMART VOLUME
        let smart_vol = &mut data.smart_volume;
        let def_sv = &default_data.smart_volume;
        two_col_equal_height(
            ui,
            Id::new(("comms_row5_h", role.device_key())),
            0.50,
            |ui| show_smart_volume_card(ui, smart_vol, def_sv, role, global_enable),
            None::<fn(&mut Ui)>,
        );
    }
}

fn show_clearcast_card(
    ui: &mut Ui,
    data: &mut PresetData,
    default_data: &PresetData,
    role: Role,
    is_mic: bool,
    global_enable: bool,
) {
    let full_w = ui.available_width();
    let cc = &mut data.noise_canceling;
    let aec = &mut data.acoustic_echo_canceling;
    let active = global_enable && cc.enabled;
    let tooltip = if is_mic {
        "Make your own voice crystal clear by removing any non-vocal sounds and echo with ClearCast AI powered noise cancelling, updated with the new de-reverb feature."
    } else {
        "Make your teammates voice crystal clear by removing any non-vocal sounds and echo with ClearCast AI powered noise cancelling, updated with the new de-reverb feature."
    };

    dsp_card_frame(ui, theme::SECONDARY_TROUT_40, |ui| {
        ui.set_width((full_w - CARD_PAD * 2.0 - 2.0).max(260.0));

        let menu_id = Id::new(("clearcast_card_menu", role.device_key()));
        let mut cc_enabled = cc.enabled;
        let mut toggle_aec = false;
        let mut cc_reset = false;
        let aec_now = *aec;
        dsp_card_header(
            ui,
            "CLEARCAST AI NOISE CANCELLATION",
            Some(&mut cc_enabled),
            Some(tooltip),
            menu_id,
            |_| {},
            |ui| {
                if is_mic {
                    let aec_lbl = if aec_now {
                        "Echo Cancellation: ON"
                    } else {
                        "Echo Cancellation: OFF"
                    };
                    if popup_menu_item(ui, aec_lbl) {
                        toggle_aec = true;
                        ui.memory_mut(|m| m.close_popup());
                    }
                    ui.separator();
                }
                if popup_menu_item(ui, "Reset to Default") {
                    cc_reset = true;
                    ui.memory_mut(|m| m.close_popup());
                }
            },
        );
        cc.enabled = cc_enabled;
        if toggle_aec {
            *aec = !*aec;
        }
        if cc_reset {
            *cc = default_data.noise_canceling;
            if is_mic {
                *aec = default_data.acoustic_echo_canceling;
            }
        }

        ui.add_space(12.0);

        let avail = ui.available_width();
        let wave_w = 180.0_f32;
        let wave_h = 44.0_f32;
        let time = ui.input(|i| i.time);
        if active {
            ui.ctx().request_repaint_after(Duration::from_millis(33));
        }
        if avail >= 420.0 {
            ui.allocate_ui_with_layout(
                vec2(avail, wave_h),
                Layout::left_to_right(Align::Center),
                |ui| {
                    ui.spacing_mut().item_spacing = vec2(12.0, 0.0);
                    let (wave_rect, _) =
                        ui.allocate_exact_size(vec2(wave_w, wave_h), Sense::hover());
                    if ui.is_rect_visible(wave_rect) {
                        paint_clearcast_waveform(ui.painter(), wave_rect, active, time);
                    }
                    ui.add_space(6.0);
                    ui.label(
                        RichText::new("Min")
                            .size(11.5)
                            .color(theme::GREY_PRIMARY_60),
                    );
                    let slider_w = (ui.available_width() - 42.0).max(80.0);
                    ui.allocate_ui_with_layout(
                        vec2(slider_w, 22.0),
                        Layout::left_to_right(Align::Center),
                        |ui| {
                            widgets::gg_slider(
                                ui,
                                &mut cc.value,
                                0.0..=1.0,
                                slider_color(active),
                                false,
                            );
                        },
                    );
                    ui.label(
                        RichText::new("Max")
                            .size(11.5)
                            .color(theme::GREY_PRIMARY_60),
                    );
                },
            );
        } else {
            let (wave_rect, _) = ui.allocate_exact_size(vec2(wave_w, wave_h), Sense::hover());
            if ui.is_rect_visible(wave_rect) {
                paint_clearcast_waveform(ui.painter(), wave_rect, active, time);
            }
            ui.add_space(6.0);
            ui.horizontal(|ui| {
                ui.label(
                    RichText::new("Min")
                        .size(11.5)
                        .color(theme::GREY_PRIMARY_60),
                );
                let slider_w = (ui.available_width() - 42.0).max(80.0);
                ui.allocate_ui_with_layout(
                    vec2(slider_w, 22.0),
                    Layout::left_to_right(Align::Center),
                    |ui| {
                        widgets::gg_slider(
                            ui,
                            &mut cc.value,
                            0.0..=1.0,
                            slider_color(active),
                            false,
                        );
                    },
                );
                ui.label(
                    RichText::new("Max")
                        .size(11.5)
                        .color(theme::GREY_PRIMARY_60),
                );
            });
        }
    });
}

fn paint_clearcast_waveform(painter: &Painter, rect: Rect, active: bool, time: f64) {
    let cy = rect.center().y;
    let samples = 96usize;
    let phase = if active { (time * 3.2) as f32 } else { 0.0 };

    let voice_env = |t: f32| -> f32 {
        let edge = (t * std::f32::consts::PI).sin().powf(0.45);
        let b1 = (-((t - 0.16) / 0.09).powi(2)).exp() * 0.42;
        let b2 = (-((t - 0.36) / 0.08).powi(2)).exp() * 0.56;
        let b3 = (-((t - 0.54) / 0.075).powi(2)).exp() * 0.96;
        let b4 = (-((t - 0.72) / 0.08).powi(2)).exp() * 0.50;
        let b5 = (-((t - 0.88) / 0.07).powi(2)).exp() * 0.30;
        edge * (0.08 + b1 + b2 + b3 + b4 + b5).min(1.0)
    };

    if !active {
        // Subtle red background noise waveform when ClearCast AI is OFF (matches Chat ref)
        let mut noise_pts = Vec::with_capacity(samples);
        let mut fill_mesh = egui::Mesh::default();
        let noise_fill = with_alpha(theme::SUPPORT_RED_100, 42);
        let noise_stroke = with_alpha(theme::SUPPORT_RED_100, 175);

        for i in 0..samples {
            let t = i as f32 / (samples - 1) as f32;
            let x = rect.left() + t * rect.width();
            let env = (t * std::f32::consts::PI).sin().powf(0.45);
            let lobe = ((t * TAU * 4.2 + 0.3).sin().powi(2) * 0.55
                + (t * TAU * 8.5 + 1.4).sin().powi(2) * 0.45)
                * env;
            let y = cy - lobe * (rect.height() * 0.34);
            noise_pts.push(pos2(x, y));
        }

        for w in noise_pts.windows(2) {
            let base = fill_mesh.vertices.len() as u32;
            fill_mesh.colored_vertex(w[0], noise_fill);
            fill_mesh.colored_vertex(pos2(w[0].x, cy), noise_fill);
            fill_mesh.colored_vertex(w[1], noise_fill);
            fill_mesh.colored_vertex(pos2(w[1].x, cy), noise_fill);
            fill_mesh.add_triangle(base, base + 1, base + 2);
            fill_mesh.add_triangle(base + 1, base + 3, base + 2);
        }
        if !fill_mesh.is_empty() {
            painter.add(egui::Shape::mesh(fill_mesh));
        }
        painter.add(egui::Shape::line(
            noise_pts,
            Stroke::new(1.2_f32, noise_stroke),
        ));
    }

    // Smooth modulated voice waveform (grey when OFF, bright #02DDBC teal when ON)
    let mut voice_pts = Vec::with_capacity(samples);
    for i in 0..samples {
        let t = i as f32 / (samples - 1) as f32;
        let x = rect.left() + t * rect.width();
        let amp = voice_env(t) * (rect.height() * 0.44);
        let y = cy - amp * (t * TAU * 7.5 - phase).sin();
        voice_pts.push(pos2(x, y));
    }
    let voice_col = if active {
        theme::SUPPORT_GREEN_100
    } else {
        theme::GREY_PRIMARY_50
    };
    painter.add(egui::Shape::line(
        voice_pts,
        Stroke::new(1.6_f32, voice_col),
    ));
}

#[allow(clippy::too_many_arguments)]
fn show_noise_reduction_card(
    ui: &mut Ui,
    bg: &mut NoiseReduction,
    impact: &mut NoiseReduction,
    def_bg: NoiseReduction,
    def_impact: NoiseReduction,
    clearcast_active: bool,
    global_enable: bool,
    role: Role,
) {
    let menu_id = Id::new(("noise_reduction_menu", role.device_key()));
    dsp_card_header(
        ui,
        "NOISE REDUCTION",
        None,
        Some("Background reduces static noise like the one coming from your PC fans; Impact reduces keystroke-like/click noise."),
        menu_id,
        |_| {},
        |ui| {
            if popup_menu_item(ui, "Reset to Default") {
                *bg = def_bg;
                *impact = def_impact;
                ui.memory_mut(|m| m.close_popup());
            }
        },
    );

    if clearcast_active {
        ui.add_space(2.0);
        ui.label(
            RichText::new("Disabled while ClearCast AI noise cancellation is active")
                .size(11.0)
                .color(theme::GREY_PRIMARY_60),
        );
        ui.add_space(6.0);
    } else {
        ui.add_space(10.0);
    }

    ui.add_enabled_ui(!clearcast_active, |ui| {
        noise_reduction_row(
            ui,
            "Background",
            bg,
            global_enable && !clearcast_active,
        );
        ui.add_space(8.0);
        noise_reduction_row(
            ui,
            "Impact",
            impact,
            global_enable && !clearcast_active,
        );
    });
}

fn noise_reduction_row(
    ui: &mut Ui,
    label: &str,
    state: &mut NoiseReduction,
    dsp_enabled: bool,
) {
    let active = dsp_enabled && state.enabled;
    let box_w = 56.0;
    let label_w = 78.0;
    ui.allocate_ui_with_layout(
        vec2(ui.available_width(), 24.0),
        Layout::left_to_right(Align::Center),
        |ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
            widgets::toggle_switch(ui, &mut state.enabled);
            ui.allocate_ui_with_layout(
                vec2(label_w, 24.0),
                Layout::left_to_right(Align::Center),
                |ui| {
                    ui.label(
                        RichText::new(label)
                            .size(11.5)
                            .color(if dsp_enabled {
                                theme::GREY_PRIMARY_70
                            } else {
                                theme::GREY_PRIMARY_40
                            }),
                    );
                },
            );
            let slider_w = (ui.available_width() - box_w - 8.0).max(60.0);
            ui.allocate_ui_with_layout(
                vec2(slider_w, 22.0),
                Layout::left_to_right(Align::Center),
                |ui| {
                    widgets::gg_slider(
                        ui,
                        &mut state.value,
                        0.0..=1.0,
                        slider_color(active),
                        false,
                    );
                },
            );
            value_box(ui, box_w, &format!("{:.2}", state.value), active);
        },
    );
}

fn show_noise_gate_card(
    ui: &mut Ui,
    gate: &mut NoiseGate,
    auto_gate: &mut NoiseGate,
    def_gate: NoiseGate,
    def_auto_gate: NoiseGate,
    global_enable: bool,
    role: Role,
) {
    let active = global_enable && gate.enabled;
    let menu_id = Id::new(("noise_gate_menu", role.device_key()));
    let mut gate_enabled = gate.enabled;
    let mut gate_reset = false;
    dsp_card_header(
        ui,
        "NOISE GATE",
        Some(&mut gate_enabled),
        Some("Completely cut off the sound when its volume is below the threshold."),
        menu_id,
        |_| {},
        |ui| {
            if popup_menu_item(ui, "Reset to Default") {
                gate_reset = true;
                ui.memory_mut(|m| m.close_popup());
            }
        },
    );
    gate.enabled = gate_enabled;
    if gate_reset {
        *gate = def_gate;
        *auto_gate = def_auto_gate;
    }

    ui.add_space(10.0);
    let slider_active = active && !auto_gate.enabled;
    let text = format!("{:.1} dB", gate.value);
    ui.add_enabled_ui(!auto_gate.enabled, |ui| {
        inline_slider_with_box(
            ui,
            Some("Threshold"),
            66.0,
            &mut gate.value,
            -60.0..=-10.0,
            slider_color(slider_active),
            false,
            68.0,
            &text,
            active,
        );
    });

    ui.add_space(10.0);
    forge_checkbox(
        ui,
        &mut auto_gate.enabled,
        "Automatically compute the threshold for the noise gate effect.",
    );
}

fn show_compressor_card(
    ui: &mut Ui,
    comp: &mut Compressor,
    def_comp: Compressor,
    global_enable: bool,
    role: Role,
) {
    let active = global_enable && comp.enabled;
    let menu_id = Id::new(("compressor_menu", role.device_key()));
    let mut comp_enabled = comp.enabled;
    let mut comp_reset = false;
    dsp_card_header(
        ui,
        "COMPRESSOR",
        Some(&mut comp_enabled),
        Some("Automatically keeps the voice in a range so that it never gets too loud or inaudible. Adjust the levels slider to set the impact of the effect"),
        menu_id,
        |_| {},
        |ui| {
            if popup_menu_item(ui, "Reset to Default") {
                comp_reset = true;
                ui.memory_mut(|m| m.close_popup());
            }
        },
    );
    comp.enabled = comp_enabled;
    if comp_reset {
        *comp = def_comp;
    }

    ui.add_space(12.0);
    let text = format!("{:.2}", comp.value);
    inline_slider_with_box(
        ui,
        Some("Level"),
        44.0,
        &mut comp.value,
        0.0..=1.0,
        slider_color(active),
        false,
        56.0,
        &text,
        active,
    );
}

fn show_echo_cancellation_card(
    ui: &mut Ui,
    aec: &mut bool,
    def_aec: bool,
    global_enable: bool,
    role: Role,
) {
    let menu_id = Id::new(("aec_menu", role.device_key()));
    let mut aec_on = *aec;
    let mut aec_reset = false;
    dsp_card_header(
        ui,
        "ECHO CANCELLATION",
        Some(&mut aec_on),
        Some("Removes acoustic echo from your microphone feed so teammates do not hear themselves."),
        menu_id,
        |_| {},
        |ui| {
            if popup_menu_item(ui, "Reset to Default") {
                aec_reset = true;
                ui.memory_mut(|m| m.close_popup());
            }
        },
    );
    *aec = aec_on;
    if aec_reset {
        *aec = def_aec;
    }

    ui.add_space(12.0);
    let active = global_enable && *aec;
    ui.label(
        RichText::new(if active {
            "Acoustic Echo Cancellation is active"
        } else {
            "Acoustic Echo Cancellation is off"
        })
        .font(theme::font_regular(11.5))
        .color(if active {
            theme::SUPPORT_GREEN_100
        } else {
            theme::GREY_PRIMARY_60
        }),
    );
}

fn show_sidetone_card(
    ui: &mut Ui,
    sidetone: &mut f32,
    audio_path: Option<&mut String>,
    global_enable: bool,
    role: Role,
) {
    let menu_id = Id::new(("sidetone_menu", role.device_key()));
    dsp_card_header(
        ui,
        "SIDETONE & AUDIO PORT",
        None,
        Some("Monitor your microphone feed directly in your headset and select the output audio port."),
        menu_id,
        |_| {},
        |ui| {
            if popup_menu_item(ui, "Reset to Default") {
                *sidetone = 0.0;
                ui.memory_mut(|m| m.close_popup());
            }
        },
    );

    ui.add_space(10.0);
    let text = format!("{:.0}%", *sidetone * 100.0);
    inline_slider_with_box(
        ui,
        Some("Level"),
        44.0,
        sidetone,
        0.0..=1.0,
        slider_color(global_enable),
        false,
        56.0,
        &text,
        global_enable,
    );

    if let Some(path) = audio_path {
        ui.add_space(8.0);
        ui.horizontal(|ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
            ui.label(
                RichText::new("Audio Port")
                    .font(theme::font_regular(11.5))
                    .color(theme::GREY_PRIMARY_70),
            );
            for (val, label) in [("HeadphoneOut", "Headphone out"), ("LineOut", "Line out")] {
                let sel = path.eq_ignore_ascii_case(val);
                let btn = egui::Button::new(
                    RichText::new(label)
                        .font(theme::font_semibold(10.5))
                        .color(if sel {
                            theme::GREY_SECONDARY_100
                        } else {
                            theme::GREY_PRIMARY_70
                        }),
                )
                .fill(if sel {
                    theme::PRIMARY_PURPLE_100
                } else {
                    theme::SECONDARY_TROUT_20
                })
                .rounding(Rounding::same(3.0))
                .min_size(vec2(104.0, 22.0));
                if ui.add(btn).clicked() {
                    *path = val.to_string();
                }
            }
        });
    }
}

// =============================================================================
// Shared UI Helpers
// =============================================================================

#[allow(clippy::too_many_arguments)]
fn dsp_card_header(
    ui: &mut Ui,
    title: &str,
    toggle: Option<&mut bool>,
    help_tooltip: Option<&str>,
    menu_popup_id: Id,
    right_extra: impl FnOnce(&mut Ui),
    menu_contents: impl FnOnce(&mut Ui),
) {
    ui.allocate_ui_with_layout(
        vec2(ui.available_width(), 28.0),
        Layout::left_to_right(Align::Center),
        |ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
            if let Some(on) = toggle {
                widgets::toggle_switch(ui, on);
            }
            ui.label(
                RichText::new(title)
                    .font(theme::font_semibold(13.5))
                    .color(theme::GREY_PRIMARY_100),
            );
            if let Some(tip) = help_tooltip {
                let (q_rect, q_resp) = ui.allocate_exact_size(vec2(16.0, 18.0), Sense::hover());
                if ui.is_rect_visible(q_rect) {
                    let col = if q_resp.hovered() {
                        theme::GREY_PRIMARY_100
                    } else {
                        theme::GREY_PRIMARY_50
                    };
                    ui.painter().text(
                        q_rect.center(),
                        Align2::CENTER_CENTER,
                        "?",
                        theme::font_semibold(11.5),
                        col,
                    );
                }
                q_resp.on_hover_text(tip);
            }

            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
                three_dot_menu_button(ui, menu_popup_id, menu_contents);
                right_extra(ui);
            });
        },
    );
}

fn three_dot_menu_button(
    ui: &mut Ui,
    popup_id: Id,
    menu_contents: impl FnOnce(&mut Ui),
) {
    let (rect, resp) = ui.allocate_exact_size(vec2(26.0, 26.0), Sense::click());
    if resp.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }
    if ui.is_rect_visible(rect) {
        let p = ui.painter();
        let is_open = ui.memory(|m| m.is_popup_open(popup_id));
        let bg = if resp.hovered() || is_open {
            theme::SECONDARY_TROUT_30
        } else {
            theme::SECONDARY_TROUT_20
        };
        let border = if is_open {
            theme::PRIMARY_PURPLE_100
        } else if resp.hovered() {
            theme::SECONDARY_TROUT_80
        } else {
            theme::FORGE_BORDER
        };
        p.rect_filled(rect, Rounding::same(4.0), bg);
        p.rect_stroke(rect, Rounding::same(4.0), Stroke::new(1.0_f32, border));

        let c = rect.center();
        let dot_col = if resp.hovered() || is_open {
            theme::GREY_PRIMARY_100
        } else {
            theme::GREY_PRIMARY_80
        };
        for dy in [-4.5_f32, 0.0, 4.5] {
            p.circle_filled(pos2(c.x, c.y + dy), 1.35, dot_col);
        }
    }
    if resp.clicked() {
        ui.memory_mut(|m| m.toggle_popup(popup_id));
    }
    egui::popup::popup_below_widget(
        ui,
        popup_id,
        &resp,
        egui::popup::PopupCloseBehavior::CloseOnClickOutside,
        |ui| {
            ui.set_min_width(172.0);
            ui.spacing_mut().item_spacing = vec2(4.0, 4.0);
            menu_contents(ui);
        },
    );
}

fn popup_menu_item(ui: &mut Ui, label: &str) -> bool {
    let (r, resp) = ui.allocate_exact_size(vec2(ui.available_width().max(150.0), 28.0), Sense::click());
    if resp.hovered() {
        ui.painter()
            .rect_filled(r, Rounding::same(4.0), theme::SECONDARY_TROUT_30);
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }
    ui.painter().text(
        pos2(r.left() + 8.0, r.center().y),
        Align2::LEFT_CENTER,
        label,
        theme::font_regular(12.0),
        theme::GREY_PRIMARY_100,
    );
    resp.clicked()
}

#[allow(clippy::too_many_arguments)]
fn inline_slider_with_box(
    ui: &mut Ui,
    label: Option<&str>,
    label_w: f32,
    value: &mut f32,
    range: RangeInclusive<f32>,
    slider_col: Color32,
    center_zero: bool,
    box_w: f32,
    value_text: &str,
    active: bool,
) -> egui::Response {
    let mut resp_out: Option<egui::Response> = None;
    ui.allocate_ui_with_layout(
        vec2(ui.available_width(), 24.0),
        Layout::left_to_right(Align::Center),
        |ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
            if let Some(lbl) = label {
                ui.allocate_ui_with_layout(
                    vec2(label_w, 24.0),
                    Layout::left_to_right(Align::Center),
                    |ui| {
                        ui.label(
                            RichText::new(lbl)
                                .size(11.5)
                                .color(if active {
                                    theme::GREY_PRIMARY_70
                                } else {
                                    theme::GREY_PRIMARY_50
                                }),
                        );
                    },
                );
            }
            let slider_w = (ui.available_width() - box_w - 8.0).max(60.0);
            ui.allocate_ui_with_layout(
                vec2(slider_w, 22.0),
                Layout::left_to_right(Align::Center),
                |ui| {
                    resp_out = Some(widgets::gg_slider(
                        ui,
                        value,
                        range,
                        slider_col,
                        center_zero,
                    ));
                },
            );
            value_box(ui, box_w, value_text, active);
        },
    );
    resp_out.expect("slider allocated")
}

fn value_box(ui: &mut Ui, width: f32, text: &str, active: bool) {
    let (rect, _) = ui.allocate_exact_size(vec2(width, 24.0), Sense::hover());
    if ui.is_rect_visible(rect) {
        let p = ui.painter();
        p.rect_filled(rect, Rounding::same(3.0), theme::BLACK_PRIMARY_40);
        p.rect_stroke(
            rect,
            Rounding::same(3.0),
            Stroke::new(1.0_f32, theme::FORGE_BORDER),
        );
        p.text(
            rect.center(),
            Align2::CENTER_CENTER,
            text,
            theme::font_regular(11.5),
            if active {
                theme::GREY_PRIMARY_80
            } else {
                theme::GREY_PRIMARY_40
            },
        );
    }
}

fn forge_checkbox(ui: &mut Ui, checked: &mut bool, label: &str) {
    ui.allocate_ui_with_layout(
        vec2(ui.available_width(), 22.0),
        Layout::left_to_right(Align::Center),
        |ui| {
            ui.spacing_mut().item_spacing = vec2(8.0, 0.0);
            let (box_rect, box_resp) = ui.allocate_exact_size(vec2(16.0, 16.0), Sense::click());
            if box_resp.hovered() {
                ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
            }
            if box_resp.clicked() {
                *checked = !*checked;
            }
            if ui.is_rect_visible(box_rect) {
                let p = ui.painter();
                if *checked {
                    p.rect_filled(box_rect, Rounding::same(2.0), theme::PRIMARY_PURPLE_100);
                    p.add(egui::Shape::line(
                        vec![
                            pos2(box_rect.left() + 3.5, box_rect.center().y + 0.5),
                            pos2(box_rect.center().x - 0.8, box_rect.bottom() - 4.0),
                            pos2(box_rect.right() - 3.2, box_rect.top() + 4.0),
                        ],
                        Stroke::new(1.8_f32, theme::GREY_SECONDARY_100),
                    ));
                } else {
                    let fill = if box_resp.hovered() {
                        theme::SECONDARY_TROUT_30
                    } else {
                        theme::BLACK_SECONDARY_100
                    };
                    let stroke_col = if box_resp.hovered() {
                        theme::GREY_PRIMARY_100
                    } else {
                        theme::SECONDARY_TROUT_100
                    };
                    p.rect_filled(box_rect, Rounding::same(2.0), fill);
                    p.rect_stroke(
                        box_rect.shrink(0.5),
                        Rounding::same(2.0),
                        Stroke::new(1.2_f32, stroke_col),
                    );
                }
            }

            let text_resp = ui.add(
                egui::Label::new(
                    RichText::new(label)
                        .size(11.5)
                        .color(theme::GREY_PRIMARY_60),
                )
                .sense(Sense::click()),
            );
            if text_resp.hovered() {
                ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
            }
            if text_resp.clicked() {
                *checked = !*checked;
            }
        },
    );
}

fn two_col_equal_height(
    ui: &mut Ui,
    row_id: Id,
    left_ratio: f32,
    left: impl FnOnce(&mut Ui),
    right: Option<impl FnOnce(&mut Ui)>,
) {
    let avail = ui.available_width();
    if avail >= 740.0 {
        let left_w = ((avail - GRID_GAP) * left_ratio).max(260.0);
        let right_w = (avail - GRID_GAP - left_w).max(260.0);
        let target_h = ui
            .ctx()
            .data(|d| d.get_temp::<f32>(row_id))
            .unwrap_or(0.0);
        let mut h_left = 0.0_f32;
        let mut h_right = 0.0_f32;

        ui.horizontal_top(|ui| {
            ui.spacing_mut().item_spacing = Vec2::ZERO;
            h_left = draw_equal_height_card(ui, left_w, target_h, left);
            if let Some(right_fn) = right {
                ui.add_space(GRID_GAP);
                h_right = draw_equal_height_card(ui, right_w, target_h, right_fn);
            }
        });

        let next_target = h_left.max(h_right);
        ui.ctx().data_mut(|d| d.insert_temp(row_id, next_target));
    } else {
        let full_w = avail.max(260.0);
        draw_equal_height_card(ui, full_w, 0.0, left);
        if let Some(right_fn) = right {
            ui.add_space(GRID_GAP);
            draw_equal_height_card(ui, full_w, 0.0, right_fn);
        }
    }
}

fn draw_equal_height_card(
    ui: &mut Ui,
    col_w: f32,
    target_inner_h: f32,
    body: impl FnOnce(&mut Ui),
) -> f32 {
    let inner_w = (col_w - CARD_PAD * 2.0 - 2.0).max(160.0);
    let mut natural_h = 0.0_f32;
    ui.allocate_ui_with_layout(
        vec2(col_w, 0.0),
        Layout::top_down(Align::Min),
        |ui| {
            dsp_card_frame(ui, theme::SECONDARY_TROUT_40, |ui| {
                ui.set_width(inner_w);
                let resp = ui.vertical(|ui| {
                    ui.set_width(inner_w);
                    body(ui);
                });
                natural_h = resp.response.rect.height();
                if target_inner_h > natural_h + 0.5 {
                    ui.add_space(target_inner_h - natural_h);
                }
            });
        },
    );
    natural_h
}

fn dsp_card_frame<R>(ui: &mut Ui, fill: Color32, add_contents: impl FnOnce(&mut Ui) -> R) -> R {
    theme::card_frame()
        .fill(fill)
        .inner_margin(Margin::symmetric(CARD_PAD, CARD_PAD_Y))
        .show(ui, add_contents)
        .inner
}

fn normalize_loudness(raw: &str) -> &'static str {
    match raw.to_ascii_lowercase().as_str() {
        "quiet" | "soft" => "soft",
        "loud" | "extreme" => "extreme",
        _ => "balanced",
    }
}

fn speaker_get(ch: &SurroundChannels, idx: usize) -> Speaker {
    match idx {
        0 => ch.center,
        1 => ch.front_left,
        2 => ch.front_right,
        3 => ch.side_left,
        4 => ch.side_right,
        5 => ch.rear_left,
        _ => ch.rear_right,
    }
}

fn speaker_mut(ch: &mut SurroundChannels, idx: usize) -> &mut Speaker {
    match idx {
        0 => &mut ch.center,
        1 => &mut ch.front_left,
        2 => &mut ch.front_right,
        3 => &mut ch.side_left,
        4 => &mut ch.side_right,
        5 => &mut ch.rear_left,
        _ => &mut ch.rear_right,
    }
}

fn clamp_speaker_angle(idx: usize, angle: f32) -> f32 {
    let spec = &RADIAL_SPEAKERS[idx];
    if idx == 5 {
        if angle < -90.0 {
            180.0
        } else if angle < 0.0 {
            120.0
        } else {
            angle.clamp(spec.min_angle, spec.max_angle)
        }
    } else if idx == 6 {
        if angle > 90.0 {
            -180.0
        } else if angle > 0.0 {
            -120.0
        } else {
            angle.clamp(spec.min_angle, spec.max_angle)
        }
    } else {
        angle.clamp(spec.min_angle, spec.max_angle)
    }
}

fn average_surround_gain(ch: &SurroundChannels) -> f32 {
    let sum = ch.center.gain
        + ch.front_left.gain
        + ch.front_right.gain
        + ch.side_left.gain
        + ch.side_right.gain
        + ch.rear_left.gain
        + ch.rear_right.gain
        + ch.sub_woofer.gain;
    sum / 8.0
}

fn set_all_speaker_gains(ch: &mut SurroundChannels, gain: f32) {
    ch.center.gain = gain;
    ch.front_left.gain = gain;
    ch.front_right.gain = gain;
    ch.side_left.gain = gain;
    ch.side_right.gain = gain;
    ch.rear_left.gain = gain;
    ch.rear_right.gain = gain;
    ch.sub_woofer.gain = gain;
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::Preset;

    #[test]
    fn speaker_angle_clamping_handles_rear_wraparound() {
        assert_eq!(clamp_speaker_angle(0, 40.0), 15.0);
        assert_eq!(clamp_speaker_angle(0, -40.0), -15.0);
        assert_eq!(clamp_speaker_angle(1, 35.0), 35.0);
        assert_eq!(clamp_speaker_angle(5, -175.0), 180.0);
        assert_eq!(clamp_speaker_angle(5, -45.0), 120.0);
        assert_eq!(clamp_speaker_angle(6, 175.0), -180.0);
        assert_eq!(clamp_speaker_angle(6, 45.0), -120.0);
    }

    #[test]
    fn loudness_and_surround_helpers_work() {
        assert_eq!(normalize_loudness("quiet"), "soft");
        assert_eq!(normalize_loudness("loud"), "extreme");
        assert_eq!(normalize_loudness("balanced"), "balanced");

        let mut sc = SurroundChannels::default();
        assert!((average_surround_gain(&sc) - 0.0).abs() < 1e-5);
        set_all_speaker_gains(&mut sc, 3.6);
        assert!((average_surround_gain(&sc) - 3.6).abs() < 1e-5);
    }

    #[test]
    fn format_db_value_formats_zero_and_signed() {
        assert_eq!(format_db_value(0.0), "0.0 dB");
        assert_eq!(format_db_value(0.02), "0.0 dB");
        assert_eq!(format_db_value(3.5), "+3.5 dB");
        assert_eq!(format_db_value(-4.2), "-4.2 dB");
    }

    #[test]
    fn channel_tabs_render_headless_without_panic() {
        let ctx = egui::Context::default();
        theme::configure_fonts(&ctx);
        theme::apply(&ctx);
        let mut store = Store::default();
        store.presets.push(Preset {
            id: "chat-test".into(),
            name: "Chat Test".into(),
            virtual_audio_device: "chatRender".into(),
            ..Preset::default()
        });
        store.presets.push(Preset {
            id: "mic-test".into(),
            name: "Mic Test".into(),
            virtual_audio_device: "chatCapture".into(),
            ..Preset::default()
        });
        let _ = ctx.run(Default::default(), |ctx| {
            egui::CentralPanel::default().show(ctx, |ui| {
                for role in Role::CHANNELS {
                    show(ui, &mut store, role);
                }
            });
        });
    }
}
