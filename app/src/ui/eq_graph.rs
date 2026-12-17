//! Interactive 10-band Parametric EQ graph and collapsible band inspector strip.
//!
//! Renders the segmented frequency-zone header bar (`SUB BASS` .. `HIGHS` + `[▼]`),
//! logarithmic `20 Hz .. 20 kHz` / `-12 dB .. +12 dB` canvas (`#1F262C`, `344px` tall),
//! selected band single-biquad curve + 5% opacity shaded fill (`bandMarkerGainColorZone`),
//! interactive horizontal Q-handles (`qHandles`), grab-offset band dragging,
//! crisp `#D0D9F6` `1.5px` composite RBJ biquad curve via `ParametricEq::response_db()`,
//! `69px` `#161A1F` hover/drag tooltips, scroll-wheel Q adjustment,
//! and an optional collapsible band parameter inspector.

use crate::model::{Filter, FilterType, ParametricEq};
use crate::theme::{self, icons};
use egui::{
    pos2, vec2, Align, Align2, Color32, CursorIcon, Id, Layout, Painter, PointerButton, Pos2,
    Rect, RichText, Rounding, Sense, Stroke, Ui, Vec2,
};

const VISIBLE_FREQ_MIN: f32 = 50.0 / 3.0; // ~16.67 Hz (matches UI_SPEC.md)
const VISIBLE_FREQ_MAX: f32 = 23_900.0; // strictly below Fs/2 = 24000 Hz
const FREQ_MIN: f32 = 20.0;
const FREQ_MAX: f32 = 20_000.0;

const VISIBLE_DB_MIN: f32 = -13.75;
const VISIBLE_DB_MAX: f32 = 13.75;
const GAIN_MIN: f32 = -12.0;
const GAIN_MAX: f32 = 12.0;

const Q_MIN: f32 = 0.1;
const Q_MAX: f32 = 10.0;
const CURVE_POINTS: usize = 160;

const FREQ_TICKS: &[(f32, &str)] = &[
    (20.0, "20Hz"),
    (50.0, "50Hz"),
    (100.0, "100Hz"),
    (200.0, "200Hz"),
    (500.0, "500Hz"),
    (1_000.0, "1kHz"),
    (2_000.0, "2kHz"),
    (5_000.0, "5kHz"),
    (10_000.0, "10kHz"),
    (20_000.0, "20kHz"),
];

const MINOR_FREQS: &[f32] = &[
    30.0, 40.0, 60.0, 70.0, 80.0, 90.0, 300.0, 400.0, 600.0, 700.0, 800.0, 900.0, 3_000.0, 4_000.0,
    6_000.0, 7_000.0, 8_000.0, 9_000.0,
];

const GAIN_TICKS: &[(f32, &str)] = &[
    (12.0, "+12 dB"),
    (6.0, "+6 dB"),
    (0.0, "0 dB"),
    (-6.0, "-6 dB"),
    (-12.0, "-12 dB"),
];

const FREQ_ZONES: &[(&str, f32, f32)] = &[
    ("SUB BASS", 20.0, 60.0),
    ("BASS", 60.0, 250.0),
    ("LOW MIDS", 250.0, 500.0),
    ("MID RANGE", 500.0, 2_000.0),
    ("UPPER MIDS", 2_000.0, 6_000.0),
    ("HIGHS", 6_000.0, 20_000.0),
];

#[derive(Clone, Copy, Default, PartialEq, Eq)]
enum EqDragMode {
    #[default]
    None,
    Band(usize),
    QLeft(usize),
    QRight(usize),
}

const LABEL_PRESETS: &[(&str, [&str; 6])] = &[
    ("Apex Legends", ["EXPLOSIONS", "LOWS", "FOOTSTEPS", "WEAPONS", "ABILITIES", "HIGHS"]),
    ("COD Warzone", ["EXPLOSIONS", "BASS", "FOOTSTEPS", "GUNFIRE", "CALLOUTS", "HIGHS"]),
    ("CS:GO", ["GRENADES", "BASS", "FOOTSTEPS", "RIFLES", "FLASH/UTILITY", "HIGHS"]),
    ("Default", ["SUB BASS", "BASS", "LOW MIDS", "MID RANGE", "UPPER MIDS", "HIGHS"]),
    ("FPS Footsteps", ["RUMBLE", "BASS", "LOW MIDS", "FOOTSTEPS", "UPPER MIDS", "HIGHS"]),
    ("Fortnite", ["EXPLOSIONS", "BASS", "FOOTSTEPS", "BUILD/EDIT", "WEAPONS", "HIGHS"]),
    ("Halo Infinite", ["EXPLOSIONS", "BASS", "FOOTSTEPS", "WEAPONS", "SHIELDS", "HIGHS"]),
    ("Rainbow Six Siege", ["BREACH", "BASS", "FOOTSTEPS", "GADGETS", "UPPER MIDS", "HIGHS"]),
    ("Splitgate", ["PORTALS", "BASS", "FOOTSTEPS", "WEAPONS", "JETPACK", "HIGHS"]),
    ("Valorant", ["ABILITIES", "BASS", "FOOTSTEPS", "WEAPONS", "UTILITY", "HIGHS"]),
];

#[derive(Clone, Copy, Default)]
struct EqGraphState {
    selected_band: Option<usize>,
    drag_mode: EqDragMode,
    grab_offset: Vec2,
    show_inspector: bool,
    label_preset_idx: Option<usize>,
}

impl EqGraphState {
    fn dragging_band(&self) -> Option<usize> {
        match self.drag_mode {
            EqDragMode::Band(idx) | EqDragMode::QLeft(idx) | EqDragMode::QRight(idx) => Some(idx),
            EqDragMode::None => None,
        }
    }
}

fn filter_uses_q(kind: FilterType) -> bool {
    !matches!(kind, FilterType::Bypass | FilterType::AllPass)
}

fn q_handle_positions(band: Filter, canvas_rect: Rect) -> (Pos2, Pos2) {
    let cy = gain_to_y(band.gain, canvas_rect);
    let q = band.q_factor.clamp(Q_MIN, Q_MAX);
    let half_oct = ((1.0 / (2.0 * q)) + (1.0 + 1.0 / (4.0 * q * q)).sqrt()).ln();
    let f_lo = (band.frequency * (-half_oct).exp()).max(VISIBLE_FREQ_MIN);
    let f_hi = (band.frequency * half_oct.exp()).min(VISIBLE_FREQ_MAX);
    (pos2(freq_to_x(f_lo, canvas_rect), cy), pos2(freq_to_x(f_hi, canvas_rect), cy))
}

fn q_from_handle_x(handle_x: f32, band_freq: f32, canvas_rect: Rect) -> f32 {
    let band_x = freq_to_x(band_freq, canvas_rect);
    let dx = (handle_x - band_x).abs().max(2.0);
    let log_span = VISIBLE_FREQ_MAX.ln() - VISIBLE_FREQ_MIN.ln();
    let half_oct = (dx / canvas_rect.width().max(1.0)) * log_span;
    let sinh_val = half_oct.sinh().max(1e-4);
    (1.0 / (2.0 * sinh_val)).clamp(Q_MIN, Q_MAX)
}

/// Enable the lowest-numbered disabled band slot (`0..10` -> Band #1 first) at
/// `(freq_hz, gain_db)` with `FilterType::PeakingEq` and `q_factor = 0.7071`.
/// Returns `None` if all 10 bands are already enabled.
pub(crate) fn activate_next_band_slot(
    eq: &mut ParametricEq,
    freq_hz: f32,
    gain_db: f32,
) -> Option<usize> {
    let idx = eq.bands().iter().position(|b| !b.enabled)?;
    let band = eq.band_mut(idx);
    band.enabled = true;
    band.frequency = freq_hz.clamp(FREQ_MIN, FREQ_MAX);
    band.gain = gain_db.clamp(GAIN_MIN, GAIN_MAX);
    band.q_factor = 0.7071;
    band.kind = FilterType::PeakingEq;
    Some(idx)
}

/// Disable band slot `idx` (`enabled = false`, `gain = 0.0`) so it leaves the active curve cleanly.
pub(crate) fn disable_band_slot(eq: &mut ParametricEq, idx: usize) {
    if idx < 10 {
        let band = eq.band_mut(idx);
        band.enabled = false;
        band.gain = 0.0;
    }
}

fn first_enabled_band(eq: &ParametricEq) -> Option<usize> {
    eq.bands().iter().position(|b| b.enabled)
}

fn next_default_frequency(eq: &ParametricEq) -> f32 {
    const CANDIDATES: [f32; 10] = [
        1000.0, 250.0, 4000.0, 100.0, 8000.0, 500.0, 2000.0, 60.0, 12000.0, 16000.0,
    ];
    let bands = eq.bands();
    for &f in &CANDIDATES {
        let occupied = bands
            .iter()
            .any(|b| b.enabled && ((b.frequency / f).ln().abs() < 0.22));
        if !occupied {
            return f;
        }
    }
    1000.0
}

fn freq_to_norm(freq_hz: f32) -> f32 {
    let min_ln = VISIBLE_FREQ_MIN.ln();
    let max_ln = VISIBLE_FREQ_MAX.ln();
    ((freq_hz.clamp(VISIBLE_FREQ_MIN, VISIBLE_FREQ_MAX).ln() - min_ln) / (max_ln - min_ln))
        .clamp(0.0, 1.0)
}

fn norm_to_freq(t: f32) -> f32 {
    let min_ln = VISIBLE_FREQ_MIN.ln();
    let max_ln = VISIBLE_FREQ_MAX.ln();
    (min_ln + t.clamp(0.0, 1.0) * (max_ln - min_ln))
        .exp()
        .clamp(FREQ_MIN, FREQ_MAX)
}

fn gain_to_norm(db: f32) -> f32 {
    (db - VISIBLE_DB_MIN) / (VISIBLE_DB_MAX - VISIBLE_DB_MIN)
}

fn freq_to_x(freq_hz: f32, rect: Rect) -> f32 {
    rect.left() + freq_to_norm(freq_hz) * rect.width()
}

fn x_to_freq(x: f32, rect: Rect) -> f32 {
    let t = (x - rect.left()) / rect.width().max(1.0);
    norm_to_freq(t)
}

fn gain_to_y(db: f32, rect: Rect) -> f32 {
    rect.bottom() - gain_to_norm(db) * rect.height()
}

fn y_to_gain(y: f32, rect: Rect) -> f32 {
    let norm = (rect.bottom() - y) / rect.height().max(1.0);
    (VISIBLE_DB_MIN + norm * (VISIBLE_DB_MAX - VISIBLE_DB_MIN)).clamp(GAIN_MIN, GAIN_MAX)
}

fn format_freq(freq_hz: f32) -> String {
    if freq_hz >= 1_000.0 {
        format!("{:.2} kHz", freq_hz / 1_000.0)
    } else {
        format!("{:.0} Hz", freq_hz)
    }
}

fn with_alpha(c: Color32, alpha: u8) -> Color32 {
    Color32::from_rgba_unmultiplied(c.r(), c.g(), c.b(), alpha)
}

/// Render the segmented zone header, interactive 10-band EQ canvas (`220px`),
/// and optional collapsible band parameter strip (`[▼]`, collapsed by default).
/// Returns `true` if any filter property changed during this frame.
pub fn show(
    ui: &mut Ui,
    eq: &mut ParametricEq,
    boosts: Option<&[crate::model::Filter; 3]>,
    _accent: Color32,
    global_enabled: bool,
    id_salt: &str,
) -> bool {
    let mut changed = false;
    let state_id = Id::new(("eq_graph_state", id_salt));
    let mut state = ui
        .ctx()
        .data(|d| d.get_temp::<EqGraphState>(state_id))
        .unwrap_or_default();
    let cli_state = ui
        .ctx()
        .data(|d| d.get_temp::<String>(Id::new("cli_shot_state")));
    let label_popup_id = ui.make_persistent_id(("eq_label_preset_popup", id_salt));
    if cli_state.as_deref() == Some("eq-expanded") {
        ui.memory_mut(|m| m.open_popup(label_popup_id));
    }
    let force_hover_band0 = matches!(
        cli_state.as_deref(),
        Some("band-hover") | Some("eq-hover") | Some("eq-band-hover")
    );
    if state
        .selected_band
        .is_some_and(|idx| idx >= 10 || !eq.bands()[idx].enabled)
    {
        state.selected_band = None;
    }

    ui.spacing_mut().item_spacing = vec2(0.0, 4.0);
    let active_dsp = global_enabled && eq.enabled;
    let y_axis_w = 46.0;
    let axis_gap = 6.0;
    let total_w = ui.available_width().max(320.0);
    let graph_w = (total_w - y_axis_w - axis_gap).max(200.0);
    let win_h = ui.ctx().screen_rect().height();
    let canvas_h = if win_h > 0.0 && win_h < 720.0 {
        (344.0 * (win_h / 720.0)).clamp(220.0, 344.0)
    } else {
        344.0
    };

    // 1. Segmented Frequency-Zone Header Bar (`SUB BASS | BASS | ... | HIGHS | [▼]`).
    ui.horizontal(|ui| {
        ui.spacing_mut().item_spacing = Vec2::ZERO;
        ui.add_space(y_axis_w + axis_gap);
        let (row_rect, _) = ui.allocate_exact_size(vec2(graph_w, 22.0), Sense::hover());

        let chev_w = 24.0;
        let chev_gap = 4.0;
        let chev_rect = Rect::from_min_max(
            pos2((row_rect.right() - chev_w).max(row_rect.left()), row_rect.top()),
            row_rect.max,
        );
        let zones_right_limit = (chev_rect.left() - chev_gap).max(row_rect.left() + 60.0);

        let zone_labels = state
            .label_preset_idx
            .and_then(|i| LABEL_PRESETS.get(i))
            .map(|(_, l)| *l)
            .unwrap_or(LABEL_PRESETS[3].1);

        if ui.is_rect_visible(row_rect) {
            let p = ui.painter();
            for (i, &(_default_label, f0, f1)) in FREQ_ZONES.iter().enumerate() {
                let label = zone_labels[i];
                let x0 = if i == 0 {
                    row_rect.left()
                } else {
                    freq_to_x(f0, row_rect) + 1.5
                };
                let x1 = if i + 1 == FREQ_ZONES.len() {
                    zones_right_limit
                } else {
                    (freq_to_x(f1, row_rect) - 1.5).min(zones_right_limit)
                };
                if x1 > x0 + 8.0 {
                    let pill_rect =
                        Rect::from_min_max(pos2(x0, row_rect.top()), pos2(x1, row_rect.bottom()));
                    p.rect_filled(pill_rect, Rounding::same(3.0), theme::BLACK_PRIMARY_40);
                    p.rect_stroke(
                        pill_rect,
                        Rounding::same(3.0),
                        Stroke::new(1.0_f32, theme::BLACK_PRIMARY_10),
                    );
                    p.text(
                        pill_rect.center(),
                        Align2::CENTER_CENTER,
                        label,
                        theme::font_semibold(10.0),
                        theme::GREY_PRIMARY_60,
                    );
                }
            }
        }

        // `[▼]` Label Preset dropdown button (`18_game_eq_expanded_table.png`).
        let chev_id = ui.id().with(("eq_inspector_toggle", id_salt));
        let chev_resp = ui.interact(chev_rect, chev_id, Sense::click());
        let popup_open = ui.memory(|m| m.is_popup_open(label_popup_id));
        if chev_resp.hovered() {
            ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
        }
        if ui.is_rect_visible(chev_rect) {
            let p = ui.painter();
            let fill = if chev_resp.hovered() || popup_open {
                theme::SECONDARY_TROUT_30
            } else {
                theme::BLACK_PRIMARY_40
            };
            let stroke_col = if popup_open {
                theme::PRIMARY_PURPLE_100
            } else if chev_resp.hovered() {
                theme::SECONDARY_TROUT_70
            } else {
                theme::BLACK_PRIMARY_10
            };
            p.rect_filled(chev_rect, Rounding::same(3.0), fill);
            p.rect_stroke(
                chev_rect,
                Rounding::same(3.0),
                Stroke::new(1.0_f32, stroke_col),
            );

            let c = chev_rect.center();
            let icon_col = if popup_open || chev_resp.hovered() {
                theme::GREY_PRIMARY_100
            } else {
                theme::GREY_PRIMARY_70
            };
            let tri = if popup_open {
                vec![
                    pos2(c.x, c.y - 2.5),
                    pos2(c.x + 3.8, c.y + 2.5),
                    pos2(c.x - 3.8, c.y + 2.5),
                ]
            } else {
                vec![
                    pos2(c.x - 3.8, c.y - 2.0),
                    pos2(c.x + 3.8, c.y - 2.0),
                    pos2(c.x, c.y + 3.0),
                ]
            };
            p.add(egui::Shape::convex_polygon(tri, icon_col, Stroke::NONE));
        }
        if chev_resp
            .clone()
            .on_hover_text("Select frequency label preset")
            .clicked()
        {
            ui.memory_mut(|m| m.toggle_popup(label_popup_id));
        }

        egui::popup::popup_below_widget(
            ui,
            label_popup_id,
            &chev_resp,
            egui::popup::PopupCloseBehavior::CloseOnClickOutside,
            |ui| {
                ui.set_min_width(176.0);
                ui.spacing_mut().item_spacing = vec2(2.0, 2.0);
                let cur_idx = state.label_preset_idx.unwrap_or(3);
                for (idx, (name, _)) in LABEL_PRESETS.iter().enumerate() {
                    let is_sel = cur_idx == idx;
                    let (r, resp) = ui.allocate_exact_size(vec2(168.0, 28.0), Sense::click());
                    if resp.hovered() || is_sel {
                        ui.painter().rect_filled(
                            r,
                            Rounding::same(3.0),
                            if is_sel {
                                theme::SECONDARY_TROUT_40
                            } else {
                                theme::SECONDARY_TROUT_30
                            },
                        );
                    }
                    if resp.hovered() {
                        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                    }
                    ui.painter().text(
                        pos2(r.left() + 10.0, r.center().y),
                        Align2::LEFT_CENTER,
                        *name,
                        theme::font_regular(12.0),
                        theme::GREY_PRIMARY_100,
                    );
                    if resp.clicked() {
                        state.label_preset_idx = Some(idx);
                        ui.memory_mut(|m| m.close_popup());
                    }
                }
            },
        );
    });

    // 2. Main Graph Row: Y-axis labels on left + 344px interactive canvas on right.
    ui.horizontal_top(|ui| {
        ui.spacing_mut().item_spacing = Vec2::ZERO;
        let (y_rect, _) = ui.allocate_exact_size(vec2(y_axis_w, canvas_h), Sense::hover());
        ui.add_space(axis_gap);
        let (canvas_rect, response) =
            ui.allocate_exact_size(vec2(graph_w, canvas_h), Sense::click_and_drag());

        if ui.is_rect_visible(y_rect) {
            let p = ui.painter();
            for &(db, label) in GAIN_TICKS {
                let y = gain_to_y(db, canvas_rect);
                let color = if db.abs() < f32::EPSILON {
                    theme::GREY_PRIMARY_60
                } else {
                    theme::GREY_PRIMARY_40
                };
                p.text(
                    pos2(y_rect.right() - 4.0, y),
                    Align2::RIGHT_CENTER,
                    label,
                    theme::font_regular(11.0),
                    color,
                );
            }
        }

        changed |= handle_canvas_interaction(ui, eq, &response, canvas_rect, &mut state);

        if ui.is_rect_visible(canvas_rect) {
            paint_canvas(
                ui,
                eq,
                boosts,
                canvas_rect,
                active_dsp,
                &state,
                response.hovered(),
                force_hover_band0,
            );
        }
    });

    // 3. Bottom X-axis frequency labels.
    ui.horizontal(|ui| {
        ui.spacing_mut().item_spacing = Vec2::ZERO;
        ui.add_space(y_axis_w + axis_gap);
        let (x_rect, _) = ui.allocate_exact_size(vec2(graph_w, 16.0), Sense::hover());
        if ui.is_rect_visible(x_rect) {
            let p = ui.painter();
            for &(freq, label) in FREQ_TICKS {
                let x = freq_to_x(freq, x_rect);
                p.text(
                    pos2(x, x_rect.center().y),
                    Align2::CENTER_CENTER,
                    label,
                    theme::font_regular(11.0),
                    theme::GREY_PRIMARY_40,
                );
            }
        }
    });

    // 4. Optional collapsible band-detail inspector (collapsed by default).
    if state.show_inspector {
        ui.add_space(4.0);
        changed |= show_band_strip(ui, eq, &mut state.selected_band);
    }

    ui.ctx().data_mut(|d| d.insert_temp(state_id, state));
    changed
}

fn handle_canvas_interaction(
    ui: &mut Ui,
    eq: &mut ParametricEq,
    response: &egui::Response,
    canvas_rect: Rect,
    state: &mut EqGraphState,
) -> bool {
    let mut changed = false;

    let find_nearest_band = |eq_ref: &ParametricEq, pos: Pos2, max_dist: f32| -> Option<usize> {
        let bands = eq_ref.bands();
        let mut best: Option<(usize, f32)> = None;
        for (idx, b) in bands.iter().enumerate() {
            if !b.enabled {
                continue;
            }
            let node_pos = pos2(
                freq_to_x(b.frequency, canvas_rect),
                gain_to_y(b.gain, canvas_rect),
            );
            let dist = pos.distance(node_pos);
            if dist <= max_dist && best.map_or(true, |(_, d)| dist < d) {
                best = Some((idx, dist));
            }
        }
        best.map(|(idx, _)| idx)
    };

    let hit_q_handle = |eq_ref: &ParametricEq, sel: Option<usize>, pos: Pos2| -> Option<(EqDragMode, Pos2)> {
        let idx = sel.filter(|&i| i < 10 && eq_ref.bands()[i].enabled)?;
        let b = eq_ref.bands()[idx];
        if !filter_uses_q(b.kind) {
            return None;
        }
        let (p_lo, p_hi) = q_handle_positions(b, canvas_rect);
        let d_lo = pos.distance(p_lo);
        let d_hi = pos.distance(p_hi);
        if d_lo <= 10.0 && d_lo <= d_hi {
            Some((EqDragMode::QLeft(idx), p_lo))
        } else if d_hi <= 10.0 {
            Some((EqDragMode::QRight(idx), p_hi))
        } else {
            None
        }
    };

    // Right-click an enabled node to disable/remove it cleanly.
    if response.secondary_clicked() {
        if let Some(pos) = response
            .interact_pointer_pos()
            .or_else(|| ui.input(|i| i.pointer.interact_pos()))
        {
            if let Some(idx) = find_nearest_band(eq, pos, 18.0) {
                disable_band_slot(eq, idx);
                if state.dragging_band() == Some(idx) {
                    state.drag_mode = EqDragMode::None;
                }
                if state.selected_band == Some(idx) {
                    state.selected_band = first_enabled_band(eq);
                }
                changed = true;
            }
        }
    }

    // Double-click an existing enabled node resets its gain to 0.0 dB;
    // double-click empty canvas activates a new band at that position.
    if response.double_clicked_by(PointerButton::Primary) {
        if let Some(pos) = response.interact_pointer_pos() {
            if let Some(idx) = find_nearest_band(eq, pos, 16.0) {
                state.selected_band = Some(idx);
                eq.band_mut(idx).gain = 0.0;
                changed = true;
            } else if let Some(free_idx) = activate_next_band_slot(
                eq,
                x_to_freq(pos.x, canvas_rect),
                y_to_gain(pos.y, canvas_rect),
            ) {
                state.selected_band = Some(free_idx);
                changed = true;
            }
        }
    } else if response.is_pointer_button_down_on() && ui.input(|i| i.pointer.primary_pressed()) {
        // Primary press: grab Q-handle or existing node with exact pointer grab-offset (never jumps!).
        if let Some(pos) = response
            .interact_pointer_pos()
            .or_else(|| ui.input(|i| i.pointer.interact_pos()))
        {
            if let Some((q_mode, h_pos)) = hit_q_handle(eq, state.selected_band, pos) {
                state.drag_mode = q_mode;
                state.grab_offset = pos - h_pos;
            } else if let Some(idx) = find_nearest_band(eq, pos, 16.0) {
                let b = eq.bands()[idx];
                let node_pos = pos2(
                    freq_to_x(b.frequency, canvas_rect),
                    gain_to_y(b.gain, canvas_rect),
                );
                state.selected_band = Some(idx);
                state.drag_mode = EqDragMode::Band(idx);
                state.grab_offset = pos - node_pos;
            }
        }
    } else if response.drag_started_by(PointerButton::Primary) && state.drag_mode == EqDragMode::None {
        if let Some(pos) = ui
            .input(|i| i.pointer.press_origin())
            .or_else(|| response.interact_pointer_pos())
        {
            if let Some((q_mode, h_pos)) = hit_q_handle(eq, state.selected_band, pos) {
                state.drag_mode = q_mode;
                state.grab_offset = pos - h_pos;
            } else if let Some(idx) = find_nearest_band(eq, pos, 16.0) {
                let b = eq.bands()[idx];
                let node_pos = pos2(
                    freq_to_x(b.frequency, canvas_rect),
                    gain_to_y(b.gain, canvas_rect),
                );
                state.selected_band = Some(idx);
                state.drag_mode = EqDragMode::Band(idx);
                state.grab_offset = pos - node_pos;
            } else if let Some(free_idx) = activate_next_band_slot(
                eq,
                x_to_freq(pos.x, canvas_rect),
                y_to_gain(pos.y, canvas_rect),
            ) {
                state.selected_band = Some(free_idx);
                state.drag_mode = EqDragMode::Band(free_idx);
                state.grab_offset = Vec2::ZERO;
                changed = true;
            }
        }
    } else if response.clicked_by(PointerButton::Primary) {
        if let Some(pos) = response.interact_pointer_pos() {
            if let Some(idx) = find_nearest_band(eq, pos, 16.0) {
                state.selected_band = Some(idx);
            }
        }
    }

    if response.dragged_by(PointerButton::Primary) {
        if let Some(pos) = response.interact_pointer_pos() {
            let target_pos = pos - state.grab_offset;
            match state.drag_mode {
                EqDragMode::Band(idx) => {
                    let next_freq = x_to_freq(target_pos.x, canvas_rect);
                    let next_gain = y_to_gain(target_pos.y, canvas_rect);
                    let band = eq.band_mut(idx);
                    if (band.frequency - next_freq).abs() > 1e-3
                        || (band.gain - next_gain).abs() > 1e-3
                    {
                        band.frequency = next_freq;
                        band.gain = next_gain;
                        changed = true;
                    }
                }
                EqDragMode::QLeft(idx) | EqDragMode::QRight(idx) => {
                    let band = eq.band_mut(idx);
                    let next_q = q_from_handle_x(target_pos.x, band.frequency, canvas_rect);
                    if (band.q_factor - next_q).abs() > 1e-4 {
                        band.q_factor = next_q;
                        changed = true;
                    }
                }
                EqDragMode::None => {}
            }
        }
    }

    if response.drag_stopped() || !ui.input(|i| i.pointer.primary_down()) {
        state.drag_mode = EqDragMode::None;
        state.grab_offset = Vec2::ZERO;
    }

    // Scroll wheel over canvas adjusts Q-factor (0.1..=10.0) on hovered or selected enabled band.
    if response.hovered() {
        let scroll_y = ui.ctx().input(|i| i.smooth_scroll_delta.y);
        if scroll_y.abs() > 0.1 {
            let target_idx = ui
                .input(|i| i.pointer.hover_pos())
                .and_then(|pos| find_nearest_band(eq, pos, 26.0))
                .or_else(|| {
                    state
                        .selected_band
                        .filter(|&i| i < 10 && eq.bands()[i].enabled)
                });

            if let Some(idx) = target_idx {
                if filter_uses_q(eq.bands()[idx].kind) {
                    ui.ctx().input_mut(|i| {
                        i.smooth_scroll_delta.y = 0.0;
                        i.raw_scroll_delta.y = 0.0;
                    });
                    state.selected_band = Some(idx);
                    let band = eq.band_mut(idx);
                    let factor = (1.0 + (scroll_y / 120.0) * 0.12).clamp(0.5, 2.0);
                    let next_q = (band.q_factor * factor).clamp(Q_MIN, Q_MAX);
                    if (band.q_factor - next_q).abs() > 1e-4 {
                        band.q_factor = next_q;
                        changed = true;
                    }
                }
            }
        }
    }

    changed
}

fn paint_canvas(
    ui: &Ui,
    eq: &ParametricEq,
    boosts: Option<&[crate::model::Filter; 3]>,
    canvas_rect: Rect,
    active_dsp: bool,
    state: &EqGraphState,
    canvas_hovered: bool,
    force_hover_band0: bool,
) {
    let bg_painter = ui.painter();
    bg_painter.rect_filled(canvas_rect, Rounding::same(4.0), theme::BLACK_PRIMARY_70);

    let painter = ui.painter_at(canvas_rect);

    // Subtle vertical minor + major log grid lines (`#293239` @ 30%).
    let grid_30 = with_alpha(theme::GREY_PRIMARY_10, 77);
    let minor_stroke = Stroke::new(1.0_f32, grid_30);
    let major_stroke = Stroke::new(1.0_f32, grid_30);
    for &freq in MINOR_FREQS {
        let x = freq_to_x(freq, canvas_rect);
        painter.line_segment(
            [pos2(x, canvas_rect.top()), pos2(x, canvas_rect.bottom())],
            minor_stroke,
        );
    }
    for &(freq, _) in FREQ_TICKS {
        let x = freq_to_x(freq, canvas_rect);
        painter.line_segment(
            [pos2(x, canvas_rect.top()), pos2(x, canvas_rect.bottom())],
            major_stroke,
        );
    }

    // Horizontal gain grid lines (+12, +6, 0, -6, -12 dB).
    for &(db, _) in GAIN_TICKS {
        let y = gain_to_y(db, canvas_rect);
        let stroke = if db.abs() < f32::EPSILON {
            Stroke::new(1.0_f32, with_alpha(theme::GREY_PRIMARY_20, 140))
        } else {
            major_stroke
        };
        painter.line_segment(
            [pos2(canvas_rect.left(), y), pos2(canvas_rect.right(), y)],
            stroke,
        );
    }

    let bands = eq.bands();
    let active_sel = state.selected_band.filter(|&i| i < 10 && bands[i].enabled);
    let dragging_band = state.dragging_band();

    // Determine hovered node or Q-handle before drawing so hover/drag effects align cleanly.
    let hover_pos = if canvas_hovered {
        ui.input(|i| i.pointer.hover_pos())
    } else {
        None
    };
    let mut hovered_band: Option<usize> = None;
    for (idx, b) in bands.iter().enumerate() {
        if !b.enabled {
            continue;
        }
        let center = pos2(
            freq_to_x(b.frequency, canvas_rect),
            gain_to_y(b.gain, canvas_rect),
        );
        if hover_pos.is_some_and(|p| p.distance(center) <= 13.0) {
            hovered_band = Some(idx);
        }
    }

    if force_hover_band0 && hovered_band.is_none() && bands[0].enabled {
        hovered_band = Some(0);
    }

    let mut hovered_q_side: Option<bool> = None; // Some(false) = left, Some(true) = right
    if let Some(sel_idx) = active_sel {
        let b = bands[sel_idx];
        if filter_uses_q(b.kind) {
            let (p_lo, p_hi) = q_handle_positions(b, canvas_rect);
            if let Some(hp) = hover_pos {
                if hp.distance(p_lo) <= 10.0 {
                    hovered_q_side = Some(false);
                } else if hp.distance(p_hi) <= 10.0 {
                    hovered_q_side = Some(true);
                }
            }
        }
    }

    // Selected/hovered band individual single-biquad curve + 5% opacity shaded fill (`bandMarkerGainColorZone`)
    // underneath the `#D0D9F6` composite curve — ONLY shown on hover, drag, or expanded inspector (`16` vs `17`).
    let focus_band_idx = dragging_band.or(hovered_band).or_else(|| {
        if state.show_inspector {
            active_sel
        } else {
            None
        }
    });
    if let Some(idx) = focus_band_idx {
        let band = bands[idx];
        if band.enabled {
            let band_color = theme::BAND_COLORS[idx];
            let single_pts = sample_curve(
                |f| {
                    if active_dsp {
                        band.response_db(f)
                    } else {
                        0.0
                    }
                },
                canvas_rect,
            );
            let y_zero = gain_to_y(0.0, canvas_rect);
            let fill_alpha = if active_dsp { 13 } else { 6 }; // ~5% opacity
            let fill_color = with_alpha(band_color, fill_alpha);
            let mut mesh = egui::Mesh::default();
            for w in single_pts.windows(2) {
                let base = mesh.vertices.len() as u32;
                mesh.colored_vertex(w[0], fill_color);
                mesh.colored_vertex(pos2(w[0].x, y_zero), fill_color);
                mesh.colored_vertex(w[1], fill_color);
                mesh.colored_vertex(pos2(w[1].x, y_zero), fill_color);
                mesh.add_triangle(base, base + 1, base + 2);
                mesh.add_triangle(base + 1, base + 3, base + 2);
            }
            if !mesh.is_empty() {
                painter.add(egui::Shape::mesh(mesh));
            }
            let line_alpha = if active_dsp { 195 } else { 75 };
            painter.add(egui::Shape::line(
                single_pts,
                Stroke::new(1.25_f32, with_alpha(band_color, line_alpha)),
            ));
        }
    }

    // Interactive Q-handles (`qHandles`) only on hover, drag, or expanded inspector (`16` vs `17`).
    if let Some(idx) = focus_band_idx {
        if bands[idx].enabled && filter_uses_q(bands[idx].kind) {
            paint_q_handles(
                &painter,
                canvas_rect,
                bands[idx],
                theme::BAND_COLORS[idx],
                active_dsp,
                hovered_q_side,
                state.drag_mode,
            );
        }
    }

    // 160-point composite RBJ biquad curve: crisp thin `#D0D9F6` `1.5px` line.
    let summed_pts = sample_curve(
        |f| {
            if active_dsp {
                let boost_db: f32 = boosts
                    .map(|bs| bs.iter().map(|b| b.response_db(f)).sum())
                    .unwrap_or(0.0);
                eq.response_db(f) + boost_db
            } else {
                0.0
            }
        },
        canvas_rect,
    );
    let curve_color = if active_dsp {
        theme::GREY_PRIMARY_100
    } else {
        with_alpha(theme::GREY_PRIMARY_100, 85)
    };
    painter.add(egui::Shape::line(
        summed_pts,
        Stroke::new(1.5_f32, curve_color),
    ));

    // Small crisp solid colored dots (`radius 5.0px`) for enabled bands.
    for (idx, b) in bands.iter().enumerate() {
        if !b.enabled {
            continue;
        }
        let center = pos2(
            freq_to_x(b.frequency, canvas_rect),
            gain_to_y(b.gain, canvas_rect),
        );
        let is_dragged = dragging_band == Some(idx);
        let is_hovered = hovered_band == Some(idx);
        let is_selected = active_sel == Some(idx);

        let base_color = theme::BAND_COLORS[idx];
        let color = if active_dsp {
            base_color
        } else {
            with_alpha(base_color, 110)
        };
        let radius = if is_dragged || is_hovered {
            6.5
        } else if is_selected {
            5.6
        } else {
            4.8
        };

        if is_dragged || is_hovered || is_selected {
            painter.circle_filled(center, radius + 4.5, with_alpha(base_color, 44));
            painter.circle_stroke(
                center,
                radius + 1.2,
                Stroke::new(1.2_f32, theme::GREY_SECONDARY_100),
            );
        }
        painter.circle_filled(center, radius, color);
    }

    // Active drag or node hover tooltip + pointer cursor hint.
    let has_free_slot = bands.iter().any(|b| !b.enabled);
    match state.drag_mode {
        EqDragMode::Band(_) => ui.ctx().set_cursor_icon(CursorIcon::Grabbing),
        EqDragMode::QLeft(_) | EqDragMode::QRight(_) => {
            ui.ctx().set_cursor_icon(CursorIcon::ResizeHorizontal)
        }
        EqDragMode::None => {
            if hovered_q_side.is_some() {
                ui.ctx().set_cursor_icon(CursorIcon::ResizeHorizontal);
            } else if hovered_band.is_some() {
                ui.ctx().set_cursor_icon(CursorIcon::Grab);
            } else if canvas_hovered && has_free_slot {
                ui.ctx().set_cursor_icon(CursorIcon::Crosshair);
            }
        }
    }
    if let Some(idx) = dragging_band.or(hovered_band) {
        let b = bands[idx];
        if b.enabled {
            paint_node_tooltip(ui, canvas_rect, idx, b);
        }
    }

    if !active_dsp {
        painter.text(
            pos2(canvas_rect.right() - 10.0, canvas_rect.top() + 8.0),
            Align2::RIGHT_TOP,
            if eq.enabled { "BYPASSED" } else { "EQ OFF" },
            theme::font_semibold(10.0),
            theme::GREY_PRIMARY_50,
        );
    }

    bg_painter.rect_stroke(
        canvas_rect,
        Rounding::same(4.0),
        Stroke::new(1.0_f32, theme::BLACK_PRIMARY_10),
    );
}

fn sample_curve(eval_db: impl Fn(f32) -> f32, canvas_rect: Rect) -> Vec<Pos2> {
    let mut pts = Vec::with_capacity(CURVE_POINTS);
    let min_ln = VISIBLE_FREQ_MIN.ln();
    let max_ln = VISIBLE_FREQ_MAX.ln();
    for i in 0..CURVE_POINTS {
        let t = i as f32 / (CURVE_POINTS - 1) as f32;
        let freq = (min_ln + t * (max_ln - min_ln)).exp();
        let db = eval_db(freq);
        let x = canvas_rect.left() + t * canvas_rect.width();
        let y = gain_to_y(db, canvas_rect);
        pts.push(pos2(x, y));
    }
    pts
}

fn paint_q_handles(
    painter: &Painter,
    canvas_rect: Rect,
    band: Filter,
    color: Color32,
    active_dsp: bool,
    hovered_q_side: Option<bool>,
    drag_mode: EqDragMode,
) {
    let (p_lo, p_hi) = q_handle_positions(band, canvas_rect);
    let cy = p_lo.y;

    let line_c = with_alpha(color, if active_dsp { 145 } else { 65 });
    painter.line_segment(
        [pos2(p_lo.x, cy), pos2(p_hi.x, cy)],
        Stroke::new(2.0_f32, line_c),
    );

    let left_active = hovered_q_side == Some(false) || matches!(drag_mode, EqDragMode::QLeft(_));
    let right_active = hovered_q_side == Some(true) || matches!(drag_mode, EqDragMode::QRight(_));

    for (pt, is_act) in [(p_lo, left_active), (p_hi, right_active)] {
        let r = if is_act { 4.5 } else { 3.6 };
        let fill = if active_dsp {
            if is_act {
                theme::GREY_SECONDARY_100
            } else {
                color
            }
        } else {
            with_alpha(color, 100)
        };
        painter.circle_filled(pt, r, fill);
        painter.circle_stroke(pt, r, Stroke::new(1.0_f32, color));
    }
}

fn paint_node_tooltip(ui: &Ui, canvas_rect: Rect, idx: usize, band: Filter) {
    let tip_painter = ui.ctx().layer_painter(egui::LayerId::new(
        egui::Order::Tooltip,
        Id::new(("eq_node_tip", idx)),
    ));
    let nx = freq_to_x(band.frequency, canvas_rect);
    let ny = gain_to_y(band.gain, canvas_rect);
    let tip_size = vec2(214.0, 69.0);
    let above = ny - 16.0 - tip_size.y >= canvas_rect.top();
    let tip_y = if above {
        ny - 14.0 - tip_size.y * 0.5
    } else {
        ny + 14.0 + tip_size.y * 0.5
    };
    let tip_x = nx.clamp(
        canvas_rect.left() + tip_size.x * 0.5 + 4.0,
        canvas_rect.right() - tip_size.x * 0.5 - 4.0,
    );
    let tip_rect = Rect::from_center_size(pos2(tip_x, tip_y), tip_size);
    tip_painter.rect_filled(tip_rect, Rounding::same(4.0), theme::BLACK_SECONDARY_30);
    tip_painter.rect_stroke(
        tip_rect,
        Rounding::same(4.0),
        Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60),
    );

    // Row 1: [colored dot] Enabled (left) | [filter curve icon] Title-Case Filter Type (right)
    let dot_pos = pos2(tip_rect.left() + 14.0, tip_rect.top() + 15.0);
    tip_painter.circle_filled(dot_pos, 4.5, theme::BAND_COLORS[idx]);
    tip_painter.text(
        pos2(tip_rect.left() + 24.0, tip_rect.top() + 15.0),
        Align2::LEFT_CENTER,
        if band.enabled { "Enabled" } else { "Disabled" },
        theme::font_regular(11.0),
        theme::GREY_PRIMARY_90,
    );
    let kind_label = match band.kind {
        FilterType::PeakingEq => "Peaking EQ",
        FilterType::LowShelving => "Low Shelving",
        FilterType::HighShelving => "High Shelving",
        FilterType::HighPass => "High Pass",
        FilterType::LowPass => "Low Pass",
        FilterType::NotchFilter => "Notch",
        FilterType::AllPass => "All Pass",
        FilterType::BandPassPeak0dB => "Band Pass 0dB",
        FilterType::BandPassPeakQ => "Band Pass Q",
        FilterType::Bypass => "Bypass",
    };
    let label_galley = tip_painter.layout_no_wrap(
        kind_label.to_string(),
        theme::font_regular(10.5),
        theme::GREY_PRIMARY_90,
    );
    let label_w = label_galley.size().x;
    let icon_right = tip_rect.right() - 10.0 - label_w - 5.0;
    let iy = tip_rect.top() + 17.5;
    let curve_pts = vec![
        pos2(icon_right - 14.0, iy),
        pos2(icon_right - 10.5, iy - 1.0),
        pos2(icon_right - 7.0, iy - 6.0),
        pos2(icon_right - 3.5, iy - 1.0),
        pos2(icon_right, iy),
    ];
    tip_painter.add(egui::Shape::line(
        curve_pts,
        Stroke::new(1.2_f32, theme::GREY_PRIMARY_80),
    ));
    tip_painter.galley(
        pos2(tip_rect.right() - 10.0 - label_w, tip_rect.top() + 15.0 - label_galley.size().y * 0.5),
        label_galley,
        theme::GREY_PRIMARY_90,
    );

    // Row 2: 3 columns -> Gain | Freq | Q
    let col_w = (tip_rect.width() - 20.0) / 3.0;
    let cols = [
        (format!("{:.1} dB", band.gain), "Gain"),
        (format_freq(band.frequency), "Freq"),
        (format!("{:.3}", band.q_factor), "Q"),
    ];
    for (ci, (val_str, lbl)) in cols.iter().enumerate() {
        let cx = tip_rect.left() + 10.0 + col_w * (ci as f32 + 0.5);
        let pill = Rect::from_center_size(pos2(cx, tip_rect.top() + 38.0), vec2(col_w - 6.0, 20.0));
        tip_painter.rect_filled(pill, Rounding::same(3.0), theme::BLACK_PRIMARY_40);
        tip_painter.text(
            pill.center(),
            Align2::CENTER_CENTER,
            val_str,
            theme::font_regular(10.5),
            theme::GREY_PRIMARY_90,
        );
        tip_painter.text(
            pos2(cx, tip_rect.top() + 57.0),
            Align2::CENTER_CENTER,
            lbl,
            theme::font_regular(10.0),
            theme::GREY_PRIMARY_60,
        );
    }
}

fn show_band_strip(
    ui: &mut Ui,
    eq: &mut ParametricEq,
    selected_band: &mut Option<usize>,
) -> bool {
    let mut changed = false;
    let bands = eq.bands();
    let enabled_indices: Vec<usize> = (0..10).filter(|&i| bands[i].enabled).collect();
    if selected_band.is_none_or(|idx| idx >= 10 || !bands[idx].enabled) {
        *selected_band = enabled_indices.first().copied();
    }

    egui::Frame::none()
        .fill(theme::BLACK_SECONDARY_100)
        .rounding(Rounding::same(4.0))
        .stroke(Stroke::new(1.0_f32, theme::FORGE_BORDER))
        .inner_margin(egui::Margin::symmetric(12.0, 6.0))
        .show(ui, |ui| {
            ui.spacing_mut().item_spacing = vec2(6.0, 4.0);
            let min_single_row_w = 600.0 + (enabled_indices.len() as f32) * 32.0;
            let single_row = ui.available_width() >= min_single_row_w;

            let mut add_clicked = false;
            let mut remove_idx: Option<usize> = None;

            let draw_band_pills = |ui: &mut Ui,
                                   selected_band: &mut Option<usize>,
                                   add_clicked: &mut bool,
                                   remove_idx: &mut Option<usize>| {
                ui.label(
                    RichText::new("Bands")
                        .font(theme::font_regular(11.5))
                        .color(theme::GREY_PRIMARY_70),
                );
                for &i in &enabled_indices {
                    let color = theme::BAND_COLORS[i];
                    let is_sel = *selected_band == Some(i);
                    let fill = if is_sel {
                        with_alpha(color, 44)
                    } else {
                        theme::SECONDARY_TROUT_20
                    };
                    let stroke = if is_sel {
                        Stroke::new(1.5_f32, color)
                    } else {
                        Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60)
                    };
                    let btn = egui::Button::new(
                        RichText::new(format!("{}", i + 1))
                            .font(theme::font_semibold(11.0))
                            .color(theme::GREY_PRIMARY_100),
                    )
                    .fill(fill)
                    .stroke(stroke)
                    .rounding(Rounding::same(4.0))
                    .min_size(vec2(26.0, 24.0));
                    let resp = ui.add(btn);
                    ui.painter().circle_filled(
                        pos2(resp.rect.right() - 4.5, resp.rect.top() + 4.5),
                        2.0,
                        color,
                    );
                    if resp.hovered() {
                        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                    }
                    if resp.clicked() {
                        *selected_band = Some(i);
                    }
                    if resp.secondary_clicked() {
                        *remove_idx = Some(i);
                    }
                }

                if enabled_indices.len() < 10 {
                    let add_label = if enabled_indices.is_empty() {
                        "Add Band"
                    } else {
                        "Add"
                    };
                    let add_w = if enabled_indices.is_empty() { 82.0 } else { 52.0 };
                    let (add_rect, add_resp) =
                        ui.allocate_exact_size(vec2(add_w, 24.0), Sense::click());
                    if ui.is_rect_visible(add_rect) {
                        let p = ui.painter();
                        let bg = if add_resp.hovered() {
                            theme::SECONDARY_TROUT_30
                        } else {
                            theme::SECONDARY_TROUT_20
                        };
                        let border = if add_resp.hovered() {
                            theme::GREY_PRIMARY_70
                        } else {
                            theme::SECONDARY_TROUT_60
                        };
                        p.rect_filled(add_rect, Rounding::same(4.0), bg);
                        p.rect_stroke(add_rect, Rounding::same(4.0), Stroke::new(1.0_f32, border));

                        let icon_r = Rect::from_center_size(
                            pos2(add_rect.left() + 12.0, add_rect.center().y),
                            vec2(10.0, 10.0),
                        );
                        icons::plus(p, icon_r, theme::GREY_PRIMARY_100);
                        p.text(
                            pos2(add_rect.left() + 21.0, add_rect.center().y),
                            Align2::LEFT_CENTER,
                            add_label,
                            theme::font_semibold(11.0),
                            theme::GREY_PRIMARY_100,
                        );
                    }
                    if add_resp.hovered() {
                        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                    }
                    if add_resp
                        .on_hover_text("Add next available EQ band")
                        .clicked()
                    {
                        *add_clicked = true;
                    }
                }
            };

            let draw_inspector = |ui: &mut Ui,
                                  eq: &mut ParametricEq,
                                  idx: usize,
                                  changed: &mut bool,
                                  remove_idx: &mut Option<usize>| {
                let band_color = theme::BAND_COLORS[idx];
                let band = eq.band_mut(idx);

                ui.label(
                    RichText::new(format!("Band #{}", idx + 1))
                        .font(theme::font_semibold(12.0))
                        .color(band_color),
                );

                let prev_en = band.enabled;
                if ui
                    .checkbox(
                        &mut band.enabled,
                        RichText::new("Enabled")
                            .font(theme::font_regular(11.0))
                            .color(theme::GREY_PRIMARY_80),
                    )
                    .changed()
                    && band.enabled != prev_en
                {
                    *changed = true;
                }

                ui.add_space(4.0);
                ui.label(
                    RichText::new("Freq")
                        .font(theme::font_regular(11.5))
                        .color(theme::GREY_PRIMARY_70),
                );
                let freq_speed = (band.frequency * 0.015).max(1.0);
                if ui
                    .add(
                        egui::DragValue::new(&mut band.frequency)
                            .range(FREQ_MIN..=FREQ_MAX)
                            .speed(freq_speed)
                            .max_decimals(0)
                            .suffix(" Hz"),
                    )
                    .changed()
                {
                    *changed = true;
                }

                ui.add_space(4.0);
                ui.label(
                    RichText::new("Gain")
                        .font(theme::font_regular(11.5))
                        .color(theme::GREY_PRIMARY_70),
                );
                if ui
                    .add(
                        egui::DragValue::new(&mut band.gain)
                            .range(GAIN_MIN..=GAIN_MAX)
                            .speed(0.1)
                            .fixed_decimals(1)
                            .suffix(" dB"),
                    )
                    .changed()
                {
                    *changed = true;
                }

                ui.add_space(4.0);
                ui.label(
                    RichText::new("Q")
                        .font(theme::font_regular(11.5))
                        .color(theme::GREY_PRIMARY_70),
                );
                if ui
                    .add(
                        egui::DragValue::new(&mut band.q_factor)
                            .range(Q_MIN..=Q_MAX)
                            .speed(0.02)
                            .fixed_decimals(2),
                    )
                    .changed()
                {
                    *changed = true;
                }

                ui.add_space(4.0);
                ui.label(
                    RichText::new("Filter")
                        .font(theme::font_regular(11.5))
                        .color(theme::GREY_PRIMARY_70),
                );
                let prev_kind = band.kind;
                egui::ComboBox::from_id_salt(("eq_filter_type", idx))
                    .selected_text(RichText::new(band.kind.label()).font(theme::font_regular(11.0)))
                    .width(136.0)
                    .show_ui(ui, |ui| {
                        for t in FilterType::ALL_10 {
                            ui.selectable_value(&mut band.kind, t, t.label());
                        }
                    });
                if band.kind != prev_kind {
                    *changed = true;
                }

                ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                    let (rm_rect, rm_resp) =
                        ui.allocate_exact_size(vec2(74.0, 24.0), Sense::click());
                    if ui.is_rect_visible(rm_rect) {
                        let p = ui.painter();
                        let bg = if rm_resp.hovered() {
                            theme::SUPPORT_RED_20
                        } else {
                            theme::SECONDARY_TROUT_20
                        };
                        let border = if rm_resp.hovered() {
                            theme::SUPPORT_RED_100
                        } else {
                            theme::SECONDARY_TROUT_60
                        };
                        let fg = if rm_resp.hovered() {
                            theme::SUPPORT_RED_100
                        } else {
                            theme::GREY_PRIMARY_70
                        };
                        p.rect_filled(rm_rect, Rounding::same(4.0), bg);
                        p.rect_stroke(rm_rect, Rounding::same(4.0), Stroke::new(1.0_f32, border));
                        let x_rect = Rect::from_center_size(
                            pos2(rm_rect.left() + 12.0, rm_rect.center().y),
                            vec2(9.0, 9.0),
                        );
                        icons::close_x(p, x_rect, fg);
                        p.text(
                            pos2(rm_rect.left() + 21.0, rm_rect.center().y),
                            Align2::LEFT_CENTER,
                            "Remove",
                            theme::font_semibold(11.0),
                            fg,
                        );
                    }
                    if rm_resp.hovered() {
                        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
                    }
                    if rm_resp
                        .on_hover_text("Remove selected EQ band (or right-click node)")
                        .clicked()
                    {
                        *remove_idx = Some(idx);
                    }
                });
            };

            if single_row {
                ui.allocate_ui_with_layout(
                    vec2(ui.available_width(), 24.0),
                    Layout::left_to_right(Align::Center),
                    |ui| {
                        draw_band_pills(ui, selected_band, &mut add_clicked, &mut remove_idx);
                        if let Some(idx) = *selected_band {
                            ui.add_space(6.0);
                            let (sep_r, _) =
                                ui.allocate_exact_size(vec2(1.0, 18.0), Sense::hover());
                            ui.painter()
                                .rect_filled(sep_r, Rounding::ZERO, theme::SECONDARY_TROUT_80);
                            ui.add_space(6.0);
                            draw_inspector(ui, eq, idx, &mut changed, &mut remove_idx);
                        } else {
                            ui.add_space(8.0);
                            ui.label(
                                RichText::new(
                                    "Double-click or drag anywhere on the EQ graph to add a band.",
                                )
                                .font(theme::font_regular(11.5))
                                .color(theme::GREY_PRIMARY_40),
                            );
                        }
                    },
                );
            } else {
                ui.horizontal_wrapped(|ui| {
                    draw_band_pills(ui, selected_band, &mut add_clicked, &mut remove_idx);
                });
                if let Some(idx) = *selected_band {
                    ui.add_space(2.0);
                    ui.horizontal(|ui| {
                        draw_inspector(ui, eq, idx, &mut changed, &mut remove_idx);
                    });
                } else {
                    ui.add_space(2.0);
                    ui.label(
                        RichText::new("Double-click or drag anywhere on the EQ graph to add a band.")
                            .font(theme::font_regular(11.5))
                            .color(theme::GREY_PRIMARY_40),
                    );
                }
            }

            if add_clicked {
                let default_f = next_default_frequency(eq);
                if let Some(new_idx) = activate_next_band_slot(eq, default_f, 0.0) {
                    *selected_band = Some(new_idx);
                    changed = true;
                }
            }
            if let Some(rm) = remove_idx {
                disable_band_slot(eq, rm);
                if *selected_band == Some(rm) {
                    *selected_band = first_enabled_band(eq);
                }
                changed = true;
            }
        });

    changed
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn log_freq_and_gain_roundtrip() {
        let rect = Rect::from_min_max(pos2(10.0, 20.0), pos2(610.0, 270.0));
        for &freq in &[20.0_f32, 80.0, 500.0, 1000.0, 6000.0, 20000.0] {
            let x = freq_to_x(freq, rect);
            let back = x_to_freq(x, rect);
            assert!(
                (back - freq).abs() / freq < 1e-4,
                "Freq roundtrip mismatch for {freq}: got {back}"
            );
        }

        for &db in &[-12.0_f32, -6.0, 0.0, 6.0, 12.0] {
            let y = gain_to_y(db, rect);
            let back = y_to_gain(y, rect);
            assert!(
                (back - db).abs() < 1e-4,
                "Gain roundtrip mismatch for {db}: got {back}"
            );
        }
    }

    #[test]
    fn sample_curve_has_160_points_and_tracks_peaking_eq() {
        let rect = Rect::from_min_max(pos2(0.0, 0.0), pos2(500.0, 250.0));
        let mut eq = ParametricEq::default();
        for i in 0..10 {
            eq.band_mut(i).enabled = false;
        }
        let b = eq.band_mut(2);
        b.enabled = true;
        b.frequency = 1000.0;
        b.gain = 6.0;
        b.q_factor = 1.414;
        b.kind = FilterType::PeakingEq;

        let pts = sample_curve(|f| eq.response_db(f), rect);
        assert_eq!(pts.len(), 160);
        let y_zero = gain_to_y(0.0, rect);
        let y_plus6 = gain_to_y(6.0, rect);
        // Peak point (near 1 kHz) should be very close to +6 dB (lower y than 0 dB).
        let min_y = pts.iter().map(|p| p.y).fold(f32::INFINITY, f32::min);
        assert!(min_y < y_zero);
        assert!((min_y - y_plus6).abs() < 2.0);
    }

    #[test]
    fn format_freq_switches_to_khz_at_1000() {
        assert_eq!(format_freq(85.0), "85 Hz");
        assert_eq!(format_freq(1000.0), "1.00 kHz");
        assert_eq!(format_freq(12500.0), "12.50 kHz");
    }

    #[test]
    fn activate_next_band_slot_enables_lowest_disabled_slot_and_disable_clears_it() {
        let mut eq = ParametricEq::default();
        for i in 0..10 {
            eq.band_mut(i).enabled = false;
            eq.band_mut(i).gain = 0.0;
        }

        // Activating the first available slot on an all-disabled ParametricEq enables filter1 (Band #1).
        let first = activate_next_band_slot(&mut eq, 10_000.0, 4.5);
        assert_eq!(first, Some(0));
        assert!(eq.filter1.enabled);
        assert!((eq.filter1.frequency - 10_000.0).abs() < 1e-3);
        assert!((eq.filter1.gain - 4.5).abs() < 1e-4);
        assert_eq!(eq.filter1.kind, FilterType::PeakingEq);
        assert!((eq.filter1.q_factor - 0.7071).abs() < 1e-4);

        // Next activation enables filter2 (Band #2).
        let second = activate_next_band_slot(&mut eq, 250.0, -3.0);
        assert_eq!(second, Some(1));
        assert!(eq.filter2.enabled);

        // Disabling Band #1 clears filter1.enabled and resets gain to 0.0.
        disable_band_slot(&mut eq, 0);
        assert!(!eq.filter1.enabled);
        assert!((eq.filter1.gain - 0.0).abs() < 1e-5);
        assert!(eq.filter2.enabled);

        // Re-activating now reuses the lowest-numbered disabled slot (Band #1 / index 0).
        let reused = activate_next_band_slot(&mut eq, 1_500.0, 2.0);
        assert_eq!(reused, Some(0));
        assert!(eq.filter1.enabled);
    }

    #[test]
    fn q_handle_positions_roundtrip_with_q_from_handle_x() {
        let rect = Rect::from_min_max(pos2(20.0, 10.0), pos2(820.0, 354.0));
        for &q in &[0.3_f32, 0.7071, 1.4, 3.0, 6.5] {
            let mut b = Filter::new(1000.0, true);
            b.q_factor = q;
            let (p_lo, p_hi) = q_handle_positions(b, rect);
            assert!(p_lo.x < p_hi.x);
            let q_back_hi = q_from_handle_x(p_hi.x, b.frequency, rect);
            let q_back_lo = q_from_handle_x(p_lo.x, b.frequency, rect);
            assert!(
                (q_back_hi - q).abs() < 0.05,
                "Q hi roundtrip mismatch for {q}: got {q_back_hi}"
            );
            assert!(
                (q_back_lo - q).abs() < 0.05,
                "Q lo roundtrip mismatch for {q}: got {q_back_lo}"
            );
        }
        assert!(filter_uses_q(FilterType::PeakingEq));
        assert!(!filter_uses_q(FilterType::Bypass));
        assert!(!filter_uses_q(FilterType::AllPass));
    }

    #[test]
    fn eq_graph_renders_headless_collapsed_by_default() {
        let ctx = egui::Context::default();
        theme::configure_fonts(&ctx);
        theme::apply(&ctx);
        let mut eq = ParametricEq::default();
        let _ = ctx.run(Default::default(), |ctx| {
            egui::CentralPanel::default().show(ctx, |ui| {
                let _ = show(ui, &mut eq, None, theme::SUPPORT_GREEN_100, true, "test_eq");
            });
        });
        let state = ctx
            .data(|d| d.get_temp::<EqGraphState>(Id::new(("eq_graph_state", "test_eq"))))
            .unwrap_or_default();
        assert!(!state.show_inspector);
    }
}
