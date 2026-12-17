//! Custom SteelSeries GG Sonar widgets matching `app/docs/UI_SPEC.md`.
#![allow(dead_code)]

use crate::theme::{self, icons};
use egui::{
    pos2, vec2, Align, Align2, Color32, CursorIcon, Key, Order, Pos2, Rect, Response, RichText,
    Rounding, Sense, Stroke, Ui, Vec2,
};
use std::ops::RangeInclusive;

const TRACK_INSET_X: f32 = 8.0;

#[derive(Clone, Copy, Debug, Default)]
struct SliderDragState {
    active: bool,
    grabbed_thumb: bool,
    grab_offset: f32,
    moved: bool,
    press_pos: Pos2,
}

fn quantize_step_value(val: f32, min: f32, max: f32, step: f32) -> f32 {
    if step <= 0.0 {
        return val.clamp(min, max);
    }
    let steps = ((val - min) / step).round();
    (min + steps * step).clamp(min, max)
}

#[allow(clippy::too_many_arguments)]
fn handle_slider_interaction(
    ui: &Ui,
    response: &mut Response,
    thumb_rect: Rect,
    vertical: bool,
    travel_start: f32,
    travel_end: f32,
    value: &mut f32,
    min: f32,
    max: f32,
    default_reset: f32,
    quantize_step: Option<f32>,
    wheel_step: f32,
) {
    let span = (max - min).max(f32::EPSILON);
    let travel = if vertical {
        (travel_start - travel_end).max(1.0)
    } else {
        (travel_end - travel_start).max(1.0)
    };
    let coord_to_value = |coord: f32| -> f32 {
        let norm = if vertical {
            ((travel_start - coord) / travel).clamp(0.0, 1.0)
        } else {
            ((coord - travel_start) / travel).clamp(0.0, 1.0)
        };
        (min + norm * span).clamp(min, max)
    };

    let mut state: SliderDragState =
        ui.ctx().data_mut(|d| d.get_temp(response.id).unwrap_or_default());

    if response.is_pointer_button_down_on() && ui.input(|i| i.pointer.primary_pressed()) {
        if let Some(press_pos) = ui.input(|i| i.pointer.interact_pos()) {
            state.active = true;
            state.moved = false;
            state.press_pos = press_pos;
            if thumb_rect.expand(3.0).contains(press_pos) {
                state.grabbed_thumb = true;
                state.grab_offset = if vertical {
                    press_pos.y - thumb_rect.center().y
                } else {
                    press_pos.x - thumb_rect.center().x
                };
            } else {
                state.grabbed_thumb = false;
                state.grab_offset = 0.0;
            }
        }
    }

    if response.double_clicked() {
        let reset = default_reset.clamp(min, max);
        if (*value - reset).abs() > 1e-6 {
            *value = reset;
            response.mark_changed();
        }
        state = SliderDragState::default();
    } else if response.dragged() {
        if let Some(pos) = response.interact_pointer_pos() {
            if pos.distance(state.press_pos) > 0.5 || response.drag_delta().length_sq() > 0.0 {
                state.moved = true;
            }
            if state.moved {
                let coord = if vertical { pos.y } else { pos.x } - state.grab_offset;
                let next = coord_to_value(coord);
                if (*value - next).abs() > 1e-6 {
                    *value = next;
                    response.mark_changed();
                }
            }
        }
    } else if response.clicked() {
        response.request_focus();
        if !state.grabbed_thumb && !state.moved {
            if let Some(pos) = response.interact_pointer_pos() {
                let coord = if vertical { pos.y } else { pos.x };
                let mut next = coord_to_value(coord);
                if let Some(step) = quantize_step {
                    next = quantize_step_value(next, min, max, step);
                }
                if (*value - next).abs() > 1e-6 {
                    *value = next;
                    response.mark_changed();
                }
            }
        }
        state = SliderDragState::default();
    }

    if response.drag_stopped() || !ui.input(|i| i.pointer.primary_down()) {
        if state.active {
            if state.moved {
                if let Some(step) = quantize_step {
                    let q = quantize_step_value(*value, min, max, step);
                    if (*value - q).abs() > 1e-6 {
                        *value = q;
                        response.mark_changed();
                    }
                }
            }
            state = SliderDragState::default();
        }
    }

    if response.hovered() {
        let scroll_y = ui.ctx().input(|i| {
            if i.raw_scroll_delta.y.abs() > 0.1 {
                i.raw_scroll_delta.y
            } else {
                i.smooth_scroll_delta.y
            }
        });
        if scroll_y.abs() > 0.1 {
            ui.ctx().input_mut(|i| {
                i.smooth_scroll_delta.y = 0.0;
                i.raw_scroll_delta.y = 0.0;
            });
            let shift = ui.input(|i| i.modifiers.shift);
            let mult = if shift { 5.0 } else { 1.0 };
            let notches = if scroll_y.abs() >= 25.0 {
                (scroll_y / 45.0).round().clamp(-5.0, 5.0)
            } else {
                scroll_y.signum()
            };
            let mut next = (*value + notches * wheel_step * mult).clamp(min, max);
            if let Some(step) = quantize_step {
                next = quantize_step_value(next, min, max, step);
            }
            if (*value - next).abs() > 1e-6 {
                *value = next;
                response.mark_changed();
            }
        }
    }

    if response.has_focus() {
        let (inc, dec, shift) = ui.input(|i| {
            (
                i.key_pressed(Key::ArrowUp) || i.key_pressed(Key::ArrowRight),
                i.key_pressed(Key::ArrowDown) || i.key_pressed(Key::ArrowLeft),
                i.modifiers.shift,
            )
        });
        let dir = if inc && !dec {
            1.0
        } else if dec && !inc {
            -1.0
        } else {
            0.0
        };
        if dir != 0.0 {
            let mult = if shift { 5.0 } else { 1.0 };
            let mut next = (*value + dir * wheel_step * mult).clamp(min, max);
            if let Some(step) = quantize_step {
                next = quantize_step_value(next, min, max, step);
            }
            if (*value - next).abs() > 1e-6 {
                *value = next;
                response.mark_changed();
            }
        }
    }

    ui.ctx().data_mut(|d| d.insert_temp(response.id, state));
}

fn lerp_color(a: Color32, b: Color32, t: f32) -> Color32 {
    let t = t.clamp(0.0, 1.0);
    let lerp = |x: u8, y: u8| -> u8 { (x as f32 + (y as f32 - x as f32) * t).round() as u8 };
    Color32::from_rgba_unmultiplied(
        lerp(a.r(), b.r()),
        lerp(a.g(), b.g()),
        lerp(a.b(), b.b()),
        lerp(a.a(), b.a()),
    )
}

/// Vertical GG channel fader with optional live studio peak meter:
/// - `6px` dark track well ALWAYS `#232B32` (`BLACK_PRIMARY_100`) — no static thumb-colored bar
/// - Live 3-zone peak meter drawn ONLY when `!muted && peak_level > 0.002`:
///   - `0.00 .. 0.50` (`< -6 dB`): `#02DDBC` (`SUPPORT_GREEN_100`)
///   - `0.50 .. 0.71` (`-6 .. -3 dB`): `#FAA630` (`SUPPORT_ORANGE_100`)
///   - `0.71 .. 1.00` (`> -3 dB`): `#FF5359` (`SUPPORT_RED_100`)
/// - Crisp `16x22px` `#F2F4F9` rounded thumb (`rounding 2.0`, subtle `rgba(0,0,0,0.28)` shadow)
///   with centered `10x2px` `#4B60DF` horizontal notch
/// - Hover highlight, active drag tooltip (`#161A1F` bg, `#BDC6E1` text), double-click reset to `1.0`
pub fn vertical_fader_with_peak(
    ui: &mut Ui,
    value: &mut f32,
    peak_level: f32,
    muted: bool,
    height: f32,
) -> Response {
    let desired_size = vec2(28.0, height.max(48.0));
    let (rect, mut response) = ui.allocate_exact_size(desired_size, Sense::click_and_drag());

    let thumb_w = 16.0;
    let thumb_h = 22.0;
    let half_thumb = thumb_h * 0.5;
    let travel_top = rect.top() + half_thumb;
    let travel_bottom = rect.bottom() - half_thumb;
    let travel = (travel_bottom - travel_top).max(1.0);

    *value = value.clamp(0.0, 1.0);
    let initial_thumb_y = travel_bottom - *value * travel;
    let initial_thumb_rect =
        Rect::from_center_size(pos2(rect.center().x, initial_thumb_y), vec2(thumb_w, thumb_h));

    handle_slider_interaction(
        ui,
        &mut response,
        initial_thumb_rect,
        true,
        travel_bottom,
        travel_top,
        value,
        0.0,
        1.0,
        1.0,
        Some(0.01),
        0.01,
    );

    *value = value.clamp(0.0, 1.0);

    if response.dragged() {
        ui.ctx().set_cursor_icon(CursorIcon::Grabbing);
    } else if response.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }

    if ui.is_rect_visible(rect) {
        let painter = ui.painter();
        let cx = rect.center().x;

        // Always paint the 6px #232B32 track well.
        let track_rect = Rect::from_center_size(
            pos2(cx, rect.center().y),
            vec2(6.0, (rect.height() - 4.0).max(12.0)),
        );
        painter.rect_filled(track_rect, Rounding::same(2.0), theme::BLACK_PRIMARY_100);

        // Live 3-zone audio peak meter (only when unmuted and signal present).
        if !muted && peak_level > 0.002 {
            let level = peak_level.clamp(0.0, 1.0);
            let track_h = track_rect.height();
            let track_bottom = track_rect.bottom();
            let zones: [(f32, f32, Color32); 3] = [
                (0.00, 0.50, theme::SUPPORT_GREEN_100),
                (0.50, 0.71, theme::SUPPORT_ORANGE_100),
                (0.71, 1.00, theme::SUPPORT_RED_100),
            ];
            for (lo, hi, color) in zones {
                if level <= lo {
                    break;
                }
                let top_frac = level.min(hi);
                let y_bottom = track_bottom - lo * track_h;
                let y_top = (track_bottom - top_frac * track_h)
                    .min(y_bottom - 0.5)
                    .max(track_rect.top());
                let is_bottom = lo == 0.0;
                let is_top = level <= hi;
                let rounding = Rounding {
                    nw: if is_top { 2.0 } else { 0.0 },
                    ne: if is_top { 2.0 } else { 0.0 },
                    sw: if is_bottom { 2.0 } else { 0.0 },
                    se: if is_bottom { 2.0 } else { 0.0 },
                };
                painter.rect_filled(
                    Rect::from_min_max(
                        pos2(track_rect.left(), y_top),
                        pos2(track_rect.right(), y_bottom),
                    ),
                    rounding,
                    color,
                );
            }
        }

        let thumb_y = travel_bottom - *value * travel;

        // Thumb drop shadow (0px 4px 4px rgba(0,0,0,0.25)) + 16x22px #F2F4F9 body (rounding 2.0).
        let thumb_rect = Rect::from_center_size(pos2(cx, thumb_y), vec2(thumb_w, thumb_h));
        let shadow_rect = thumb_rect.translate(vec2(0.0, 2.0));
        painter.rect_filled(
            shadow_rect,
            Rounding::same(2.0),
            Color32::from_rgba_unmultiplied(0, 0, 0, 64),
        );
        painter.rect_filled(thumb_rect, Rounding::same(2.0), theme::GREY_SECONDARY_100);

        // Centered #4B60DF horizontal notch (10x2px).
        let notch_rect = Rect::from_center_size(thumb_rect.center(), vec2(10.0, 2.0));
        painter.rect_filled(notch_rect, Rounding::same(1.0), theme::PRIMARY_PURPLE_90);

        // Value tooltip (#161A1F bg, #BDC6E1 Inter 400 11px text) on thumb hover OR active drag.
        let thumb_hovered = response.hovered()
            && ui
                .input(|i| i.pointer.hover_pos())
                .map_or(false, |p| thumb_rect.expand(3.0).contains(p));
        if response.dragged() || thumb_hovered {
            let tip_painter = ui.ctx().layer_painter(egui::LayerId::new(
                Order::Tooltip,
                response.id.with("tip"),
            ));
            let label = format!("{:.0}%", (*value * 100.0).round());
            let tip_size = vec2(45.0, 20.0);
            let screen_right = ui.ctx().screen_rect().right();
            let tip_x = if thumb_rect.right() + 6.0 + tip_size.x <= screen_right - 4.0 {
                thumb_rect.right() + 6.0 + tip_size.x * 0.5
            } else {
                thumb_rect.left() - 6.0 - tip_size.x * 0.5
            };
            let tip_rect = Rect::from_center_size(pos2(tip_x, thumb_y), tip_size);
            tip_painter.rect_filled(tip_rect, Rounding::same(4.0), theme::BLACK_SECONDARY_30);
            tip_painter.rect_stroke(
                tip_rect,
                Rounding::same(4.0),
                Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60),
            );
            tip_painter.text(
                tip_rect.center(),
                Align2::CENTER_CENTER,
                label,
                theme::font_regular(11.0),
                theme::GREY_PRIMARY_90,
            );
        }
    }

    response
}

/// Vertical GG channel fader without static level fill (delegates to `vertical_fader_with_peak`
/// with `peak_level = 0.0`).
pub fn vertical_fader(
    ui: &mut Ui,
    value: &mut f32,
    _accent: Color32,
    muted: bool,
    height: f32,
) -> Response {
    vertical_fader_with_peak(ui, value, 0.0, muted, height)
}

/// Horizontal ChatMix balance slider (`-1.0` Game .. `0.0` Center .. `1.0` Chat):
/// - Game `#02DDBC` icon left, Chat `#2DB1FC` icon right
/// - `#232B32` 6px horizontal track, `#4B60DF` active bar from center
/// - `#F2F4F9` rectangular thumb with vertical `#4B60DF` dash
/// - Exact symmetric horizontal padding so icons, track, and thumb share one centerline
/// - Double-click resets to `0.0`
pub fn chatmix_slider(ui: &mut Ui, balance: &mut f32) -> Response {
    let width = ui.available_width().max(120.0);
    let height = 26.0;
    let (rect, mut response) = ui.allocate_exact_size(vec2(width, height), Sense::click_and_drag());

    let cy = rect.center().y;
    let icon_size = 20.0;
    let pad = 10.0;
    let thumb_w = 14.0;
    let thumb_h = 20.0;

    let left_icon_rect = Rect::from_center_size(
        pos2(rect.left() + icon_size * 0.5, cy),
        Vec2::splat(icon_size),
    );
    let right_icon_rect = Rect::from_center_size(
        pos2(rect.right() - icon_size * 0.5, cy),
        Vec2::splat(icon_size),
    );

    let track_left = left_icon_rect.right() + pad;
    let track_right = (right_icon_rect.left() - pad).max(track_left + thumb_w + 2.0);
    let travel_left = track_left + thumb_w * 0.5;
    let travel_right = (track_right - thumb_w * 0.5).max(travel_left + 1.0);
    let travel = travel_right - travel_left;

    *balance = balance.clamp(-1.0, 1.0);
    let initial_thumb_x = travel_left + (*balance + 1.0) * 0.5 * travel;
    let initial_thumb_rect =
        Rect::from_center_size(pos2(initial_thumb_x, cy), vec2(thumb_w, thumb_h));

    handle_slider_interaction(
        ui,
        &mut response,
        initial_thumb_rect,
        false,
        travel_left,
        travel_right,
        balance,
        -1.0,
        1.0,
        0.0,
        None,
        0.02,
    );

    *balance = balance.clamp(-1.0, 1.0);

    if response.dragged() {
        ui.ctx().set_cursor_icon(CursorIcon::Grabbing);
    } else if response.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }

    if ui.is_rect_visible(rect) {
        let painter = ui.painter();
        icons::gamepad(painter, left_icon_rect, theme::AQUAMARINE);
        icons::chat_bubble(painter, right_icon_rect, theme::ROYAL_BLUE);

        let track_rect = Rect::from_center_size(
            pos2((track_left + track_right) * 0.5, cy),
            vec2(track_right - track_left, 6.0),
        );
        painter.rect_filled(track_rect, Rounding::same(3.0), theme::BLACK_PRIMARY_100);

        let center_x = (travel_left + travel_right) * 0.5;
        let thumb_x = travel_left + (*balance + 1.0) * 0.5 * travel;

        // Active bar expanding symmetrically from center.
        let (fill_min_x, fill_max_x) = if thumb_x < center_x {
            (thumb_x, center_x)
        } else {
            (center_x, thumb_x)
        };
        if (fill_max_x - fill_min_x) > 1.0 {
            let active_rect = Rect::from_min_max(
                pos2(fill_min_x, cy - 3.0),
                pos2(fill_max_x, cy + 3.0),
            );
            painter.rect_filled(active_rect, Rounding::same(3.0), theme::PRIMARY_PURPLE_90);
        }

        // Thumb drop shadow (0px 4px 4px rgba(0,0,0,0.25)) + #F2F4F9 body + vertical #4B60DF dash.
        let thumb_rect = Rect::from_center_size(pos2(thumb_x, cy), vec2(thumb_w, thumb_h));
        painter.rect_filled(
            thumb_rect.translate(vec2(0.0, 2.0)),
            Rounding::same(2.0),
            Color32::from_rgba_unmultiplied(0, 0, 0, 64),
        );
        painter.rect_filled(thumb_rect, Rounding::same(2.0), theme::GREY_SECONDARY_100);
        let dash_rect = Rect::from_center_size(thumb_rect.center(), vec2(2.0, 10.0));
        painter.rect_filled(dash_rect, Rounding::same(1.0), theme::PRIMARY_PURPLE_90);

        let thumb_hovered = response.hovered()
            && ui
                .input(|i| i.pointer.hover_pos())
                .map_or(false, |p| thumb_rect.expand(3.0).contains(p));
        if response.dragged() || thumb_hovered {
            let tip_painter = ui.ctx().layer_painter(egui::LayerId::new(
                Order::Tooltip,
                response.id.with("chatmix_tip"),
            ));
            let game_pct = ((1.0 - *balance).clamp(0.0, 2.0) * 50.0).round() as i32;
            let chat_pct = ((1.0 + *balance).clamp(0.0, 2.0) * 50.0).round() as i32;
            let label = format!("{} / {}", game_pct, chat_pct);
            let tip_size = vec2(52.0, 20.0);
            let tip_y = (thumb_rect.top() - 6.0 - tip_size.y * 0.5).max(14.0);
            let tip_rect = Rect::from_center_size(pos2(thumb_x, tip_y), tip_size);
            tip_painter.rect_filled(tip_rect, Rounding::same(4.0), theme::BLACK_SECONDARY_30);
            tip_painter.rect_stroke(
                tip_rect,
                Rounding::same(4.0),
                Stroke::new(1.0_f32, theme::SECONDARY_TROUT_60),
            );
            tip_painter.text(
                tip_rect.center(),
                Align2::CENTER_CENTER,
                label,
                theme::font_regular(11.0),
                theme::GREY_PRIMARY_90,
            );
        }
    }

    response
}

/// `26x26px` rounded-square mute toggle button (`1px` border `#484E5D` unmuted / `#FF5359` muted),
/// with the speaker icon mathematically centered inside `rect.center()`.
pub fn mute_button(ui: &mut Ui, muted: &mut bool) -> Response {
    let (rect, mut response) = ui.allocate_exact_size(vec2(26.0, 26.0), Sense::click());
    if response.clicked() {
        *muted = !*muted;
        response.mark_changed();
    }
    if response.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }

    if ui.is_rect_visible(rect) {
        let painter = ui.painter();
        let border_color = if *muted {
            theme::SUPPORT_RED_100
        } else if response.hovered() {
            theme::GREY_PRIMARY_100
        } else {
            theme::SECONDARY_TROUT_90
        };
        let icon_color = if *muted {
            theme::SUPPORT_RED_100
        } else {
            theme::GREY_PRIMARY_100
        };

        if *muted {
            let bg = if response.hovered() {
                theme::SECONDARY_TROUT_30
            } else {
                theme::SECONDARY_TROUT_20
            };
            painter.rect_filled(rect, Rounding::same(4.0), bg);
        } else if response.hovered() {
            painter.rect_filled(rect, Rounding::same(4.0), theme::FORGE_TRANSPARENT_ENABLED);
        }
        painter.rect_stroke(
            rect.shrink(0.5),
            Rounding::same(4.0),
            Stroke::new(1.0_f32, border_color),
        );

        let icon_rect = Rect::from_center_size(rect.center(), Vec2::splat(14.0));
        if *muted {
            icons::speaker_muted(painter, icon_rect, icon_color);
        } else {
            icons::speaker_on(painter, icon_rect, icon_color);
        }
    }

    response
}

/// Smooth animated GG pill toggle (`SmallToggleButton`, `122.js:27658-27705`):
/// `36x20px` track (`#4E5363` off -> `#5168F4` on), `16x16px` `#F2F4F9` pill thumb
/// that widens horizontally to `21x16px` while pressed, anchored cleanly inside the `2px` inset.
pub fn toggle_switch(ui: &mut Ui, on: &mut bool) -> Response {
    let (rect, mut response) = ui.allocate_exact_size(vec2(36.0, 20.0), Sense::click());
    if response.clicked() {
        *on = !*on;
        response.mark_changed();
    }
    if response.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }

    if ui.is_rect_visible(rect) {
        let t = ui.ctx().animate_bool_with_time(response.id, *on, 0.14);
        let press_t = ui.ctx().animate_bool_with_time(
            response.id.with("press"),
            response.is_pointer_button_down_on(),
            0.10,
        );
        let painter = ui.painter();
        let track_color = lerp_color(theme::SECONDARY_TROUT_100, theme::PRIMARY_PURPLE_100, t);
        painter.rect_filled(rect, Rounding::same(10.0), track_color);

        let thumb_w = egui::lerp(16.0..=21.0, press_t);
        let thumb_h = 16.0;
        let left_cx = rect.left() + 2.0 + thumb_w * 0.5;
        let right_cx = rect.right() - 2.0 - thumb_w * 0.5;
        let thumb_x = egui::lerp(left_cx..=right_cx, t);
        let thumb_rect = Rect::from_center_size(pos2(thumb_x, rect.center().y), vec2(thumb_w, thumb_h));
        painter.rect_filled(thumb_rect, Rounding::same(8.0), theme::GREY_SECONDARY_100);
    }

    response
}

/// Computes `(track_left, track_right)` inset horizontally by `8.0` px (`thumb_half_w`)
/// so the horizontal slider thumb never clips or hugs the edge of any container card.
fn gg_slider_track_bounds(rect: Rect) -> (f32, f32) {
    let left = rect.left() + TRACK_INSET_X;
    let right = (rect.right() - TRACK_INSET_X).max(left + 1.0);
    (left, right)
}

/// Sleek GG horizontal slider for Boosts / Spatial / ClearCast / Smart Volume / Sidetone.
/// - Track and thumb travel inset horizontally by `8.0px` on both sides
/// - `6px` `#1B2126` (`BLACK_PRIMARY_40`) track well with `accent` active fill
/// - `12x18px` `#F2F4F9` rounded pill thumb with centered `2x10px` `#4B60DF` notch
pub fn gg_slider(
    ui: &mut Ui,
    value: &mut f32,
    range: RangeInclusive<f32>,
    accent: Color32,
    center_zero: bool,
) -> Response {
    let width = ui.available_width().max(80.0);
    let (rect, mut response) = ui.allocate_exact_size(vec2(width, 22.0), Sense::click_and_drag());

    let min = *range.start();
    let max = *range.end();
    let span = (max - min).max(f32::EPSILON);

    let thumb_w = 12.0;
    let thumb_h = 18.0;
    let (track_left, track_right) = gg_slider_track_bounds(rect);
    let travel = (track_right - track_left).max(1.0);

    *value = value.clamp(min, max);
    let default_reset = if center_zero && min <= 0.0 && max >= 0.0 {
        0.0
    } else {
        min
    };
    let wheel_step = if span >= 10.0 { 0.5 } else { 0.01 * span };
    let initial_norm = ((*value - min) / span).clamp(0.0, 1.0);
    let initial_thumb_x = track_left + initial_norm * travel;
    let initial_thumb_rect = Rect::from_center_size(
        pos2(initial_thumb_x, rect.center().y),
        vec2(thumb_w, thumb_h),
    );

    handle_slider_interaction(
        ui,
        &mut response,
        initial_thumb_rect,
        false,
        track_left,
        track_right,
        value,
        min,
        max,
        default_reset,
        None,
        wheel_step,
    );

    *value = value.clamp(min, max);

    if response.dragged() {
        ui.ctx().set_cursor_icon(CursorIcon::Grabbing);
    } else if response.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }

    if ui.is_rect_visible(rect) {
        let painter = ui.painter();
        let cy = rect.center().y;
        let track_rect = Rect::from_min_max(
            pos2(track_left, cy - 3.0),
            pos2(track_right, cy + 3.0),
        );
        painter.rect_filled(track_rect, Rounding::same(3.0), theme::BLACK_PRIMARY_40);

        let norm = ((*value - min) / span).clamp(0.0, 1.0);
        let thumb_x = track_left + norm * travel;

        let anchor_x = if center_zero && min <= 0.0 && max >= 0.0 {
            let zero_norm = ((0.0 - min) / span).clamp(0.0, 1.0);
            track_left + zero_norm * travel
        } else {
            track_left
        };

        let (fill_l, fill_r) = if thumb_x < anchor_x {
            (thumb_x, anchor_x)
        } else {
            (anchor_x, thumb_x)
        };
        if (fill_r - fill_l) > 1.0 {
            let fill_rect = Rect::from_min_max(pos2(fill_l, cy - 3.0), pos2(fill_r, cy + 3.0));
            painter.rect_filled(fill_rect, Rounding::same(3.0), accent);
        }

        let thumb_rect = Rect::from_center_size(pos2(thumb_x, cy), vec2(thumb_w, thumb_h));
        painter.rect_filled(
            thumb_rect.translate(vec2(0.0, 2.0)),
            Rounding::same(3.0),
            Color32::from_rgba_unmultiplied(0, 0, 0, 64),
        );
        painter.rect_filled(thumb_rect, Rounding::same(3.0), theme::GREY_SECONDARY_100);
        let dash = Rect::from_center_size(thumb_rect.center(), vec2(2.0, 10.0));
        painter.rect_filled(dash, Rounding::same(1.0), theme::PRIMARY_PURPLE_90);
    }

    response
}

/// Uniform labeled horizontal slider row for Volume Boost, Macro Boosts, Tuning, Distance,
/// ClearCast, Smart Volume, and Sidetone.
pub fn labeled_slider_row(
    ui: &mut Ui,
    label: &str,
    value: &mut f32,
    range: RangeInclusive<f32>,
    accent: Color32,
    center_zero: bool,
    value_text: &str,
) -> Response {
    ui.vertical(|ui| {
        ui.spacing_mut().item_spacing = vec2(0.0, 3.0);
        ui.horizontal(|ui| {
            ui.label(
                RichText::new(label)
                    .font(theme::font_regular(12.0))
                    .color(theme::GREY_PRIMARY_70),
            );
            if !value_text.is_empty() {
                ui.with_layout(egui::Layout::right_to_left(Align::Center), |ui| {
                    ui.label(
                        RichText::new(value_text)
                            .font(theme::font_medium(11.5))
                            .color(theme::GREY_PRIMARY_100),
                    );
                });
            }
        });
        gg_slider(ui, value, range, accent, center_zero)
    })
    .inner
}

/// `24x24` circular button (`#293239` bg) with a `12x12` settings gear icon centered inside `rect.center()`.
pub fn switch_gear_button(ui: &mut Ui) -> Response {
    switch_column_button(ui, false, true)
}

/// `24x24` circular column `SwitchButton`: renders `12x12` 6-tooth cogwheel (`O0.L6`) when closed,
/// or `12x12` crisp `×` (`O0.w0`) when `editor_open` is `true`, dimmed when `!enabled`.
pub fn switch_column_button(ui: &mut Ui, editor_open: bool, enabled: bool) -> Response {
    let (rect, response) = ui.allocate_exact_size(vec2(24.0, 24.0), Sense::click());
    if response.hovered() {
        ui.ctx().set_cursor_icon(CursorIcon::PointingHand);
    }
    if ui.is_rect_visible(rect) {
        let painter = ui.painter();
        let bg = if editor_open {
            if response.hovered() {
                theme::SECONDARY_TROUT_70
            } else {
                theme::SECONDARY_TROUT_50
            }
        } else if response.hovered() {
            theme::SECONDARY_TROUT_40
        } else {
            theme::GREY_PRIMARY_10
        };
        painter.circle_filled(rect.center(), 12.0, bg);
        let icon_color = if enabled {
            theme::GREY_PRIMARY_100
        } else {
            theme::GREY_PRIMARY_40
        };
        let icon_rect = Rect::from_center_size(rect.center(), Vec2::splat(12.0));
        if editor_open {
            icons::column_close(painter, icon_rect, icon_color);
        } else {
            icons::settings_gear(painter, icon_rect, icon_color);
        }
    }
    response
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn gg_slider_inset_keeps_thumb_inside_rect() {
        let rect = Rect::from_min_size(pos2(10.0, 20.0), vec2(200.0, 22.0));
        let (tl, tr) = gg_slider_track_bounds(rect);
        assert_eq!(tl, 18.0);
        assert_eq!(tr, 202.0);
        let thumb_half_w = 6.0;
        assert!(tl - thumb_half_w >= rect.left() + 2.0);
        assert!(tr + thumb_half_w <= rect.right() - 2.0);
    }

    #[test]
    fn peak_meter_color_zones_match_ui_spec() {
        assert_eq!(theme::peak_meter_color(0.25), theme::SUPPORT_GREEN_100);
        assert_eq!(theme::peak_meter_color(0.50), theme::SUPPORT_ORANGE_100);
        assert_eq!(theme::peak_meter_color(0.71), theme::SUPPORT_ORANGE_100);
        assert_eq!(theme::peak_meter_color(0.72), theme::SUPPORT_RED_100);
    }

    #[test]
    fn widgets_render_headless_without_panic() {
        let ctx = egui::Context::default();
        theme::configure_fonts(&ctx);
        theme::apply(&ctx);
        let _ = ctx.run(Default::default(), |ctx| {
            egui::CentralPanel::default().show(ctx, |ui| {
                let mut fader = 0.75;
                vertical_fader(ui, &mut fader, theme::SUPPORT_GREEN_100, false, 160.0);
                vertical_fader_with_peak(ui, &mut fader, 0.85, false, 160.0);
                vertical_fader_with_peak(ui, &mut fader, 0.85, true, 160.0);

                let mut chatmix = 0.25;
                chatmix_slider(ui, &mut chatmix);

                let mut muted = false;
                mute_button(ui, &mut muted);
                muted = true;
                mute_button(ui, &mut muted);

                let mut toggle = true;
                toggle_switch(ui, &mut toggle);

                let mut boost = 3.5;
                labeled_slider_row(
                    ui,
                    "Bass",
                    &mut boost,
                    -12.0..=12.0,
                    theme::PRIMARY_PURPLE_90,
                    true,
                    "+3.5 dB",
                );

                switch_gear_button(ui);
                switch_column_button(ui, true, true);
                switch_column_button(ui, false, false);
            });
        });
    }

    #[test]
    fn quantize_step_rounds_to_nearest_percent() {
        assert!((quantize_step_value(0.504, 0.0, 1.0, 0.01) - 0.50).abs() < 1e-6);
        assert!((quantize_step_value(0.506, 0.0, 1.0, 0.01) - 0.51).abs() < 1e-6);
        assert!((quantize_step_value(1.2, 0.0, 1.0, 0.01) - 1.0).abs() < 1e-6);
    }

    #[test]
    fn vertical_fader_grab_offset_does_not_jump_on_thumb_press() {
        let ctx = egui::Context::default();
        theme::configure_fonts(&ctx);
        theme::apply(&ctx);
        let mut fader = 0.50_f32;
        let mut fader_rect = Rect::NOTHING;

        // First frame to lay out the fader.
        let _ = ctx.run(Default::default(), |ctx| {
            egui::CentralPanel::default().show(ctx, |ui| {
                fader_rect = vertical_fader_with_peak(ui, &mut fader, 0.0, false, 160.0).rect;
            });
        });

        // Press slightly above thumb center (inside thumb_rect.expand(3.0)).
        let thumb_center_y = fader_rect.center().y;
        let press_pos = pos2(fader_rect.center().x, thumb_center_y - 6.0);
        let input = egui::RawInput {
            events: vec![
                egui::Event::PointerMoved(press_pos),
                egui::Event::PointerButton {
                    pos: press_pos,
                    button: egui::PointerButton::Primary,
                    pressed: true,
                    modifiers: Default::default(),
                },
            ],
            ..Default::default()
        };
        let _ = ctx.run(input, |ctx| {
            egui::CentralPanel::default().show(ctx, |ui| {
                vertical_fader_with_peak(ui, &mut fader, 0.0, false, 160.0);
            });
        });
        assert!((fader - 0.50).abs() < 1e-5, "fader jumped on thumb press: {fader}");
    }
}
