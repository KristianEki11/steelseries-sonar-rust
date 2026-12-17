//! Crisp vector icons drawn with `egui::Painter` from the `UI_SPEC.md` Section 5
//! SVG viewBox and geometry specifications, strictly centered inside `rect.center()`.
#![allow(dead_code)]

use crate::theme::{self, Role};
use egui::{pos2, vec2, Color32, Painter, Pos2, Rect, Rounding, Stroke};
use std::f32::consts::TAU;

/// Maps `(0..vw, 0..vh)` viewBox coordinates into `rect`, preserving aspect ratio
/// and centering `(vw * 0.5, vh * 0.5)` strictly on `rect.center()`.
struct Mapper {
    origin: Pos2,
    s: f32,
}

impl Mapper {
    fn new(rect: Rect, vw: f32, vh: f32) -> Self {
        let sx = rect.width() / vw;
        let sy = rect.height() / vh;
        let s = sx.min(sy).max(0.0);
        let used_w = vw * s;
        let used_h = vh * s;
        let origin = pos2(
            rect.center().x - used_w * 0.5,
            rect.center().y - used_h * 0.5,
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

/// SteelSeries emblem (`viewBox 0 0 31 30`): asymmetric offset-circle mark with
/// horizontal left stem, vertical top stem, inner ring/core, and upper-left dot.
/// Artwork bounding box `[2.55..28.45] x [2.35..27.65]` centers on `(15.5, 15.0)`.
pub fn steelseries_logo(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 31.0, 30.0);
    // Upper-left detached dot.
    painter.circle_filled(m.pt(6.55, 6.05), m.len(2.25), color);

    // Outer broken arc around (18.25, 17.45, r=10.2) with left & top stems.
    let outer = m.arc_points(18.25, 17.45, 10.2, -90.0, 180.0, 24);
    painter.add(egui::Shape::line(outer, m.stroke(2.4, color)));

    // Top vertical stem & left horizontal stem.
    painter.line_segment(
        [m.pt(18.25, 2.35), m.pt(18.25, 7.25)],
        m.stroke(2.4, color),
    );
    painter.line_segment(
        [m.pt(2.55, 17.45), m.pt(8.05, 17.45)],
        m.stroke(2.4, color),
    );

    // Inner ring and center core dot.
    painter.circle_stroke(m.pt(18.25, 17.45), m.len(5.9), m.stroke(2.2, color));
    painter.circle_filled(m.pt(18.25, 17.45), m.len(1.8), color);
}

/// GG wordmark (`viewBox 0 0 41 21`): two stylized squared-corner "G" glyphs.
/// Bounding box `[2.2..38.8] x [2.2..18.8]` centers on `(20.5, 10.5)`.
pub fn gg_wordmark(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 41.0, 21.0);
    let st = m.stroke(3.2, color);
    for dx in [0.0_f32, 21.0_f32] {
        let pts = vec![
            m.pt(dx + 17.5, 5.2),
            m.pt(dx + 15.5, 2.2),
            m.pt(dx + 4.5, 2.2),
            m.pt(dx + 2.2, 4.5),
            m.pt(dx + 2.2, 16.5),
            m.pt(dx + 4.5, 18.8),
            m.pt(dx + 15.5, 18.8),
            m.pt(dx + 17.8, 16.5),
            m.pt(dx + 17.8, 10.8),
            m.pt(dx + 10.5, 10.8),
        ];
        painter.add(egui::Shape::line(pts, st));
    }
}

/// Sonar concentric broken arcs logo (`viewBox 0 0 22 22`), centered on `(11.0, 11.0)`.
pub fn sonar_wave(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 22.0, 22.0);
    painter.circle_filled(m.pt(11.0, 11.0), m.len(1.85), color);

    let st = m.stroke(2.0, color);
    let outer_tl = m.arc_points(11.0, 11.0, 9.2, 180.0, 292.0, 18);
    painter.add(egui::Shape::line(outer_tl, st));
    let outer_br = m.arc_points(11.0, 11.0, 9.2, 0.0, 112.0, 18);
    painter.add(egui::Shape::line(outer_br, st));

    let inner_tl = m.arc_points(11.0, 11.0, 5.1, 180.0, 270.0, 12);
    painter.add(egui::Shape::line(inner_tl, st));
    let inner_br = m.arc_points(11.0, 11.0, 5.1, 0.0, 90.0, 12);
    painter.add(egui::Shape::line(inner_br, st));
}

/// Settings 6-tooth cogwheel (`viewBox 0 0 24 24`), strictly centered on `(12.0, 12.0)`.
/// Crisp circular inner hole and 6 well-separated teeth at both `12x12` (`O0.L6`) and `16x16` (`SettingsOutlined`).
pub fn settings_gear(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let center = m.pt(12.0, 12.0);

    // Ring body with clear circular inner hole (inner r ≈ 4.8 in 24x24 space).
    painter.circle_stroke(center, m.len(5.9), m.stroke(2.2, color));

    // 6 symmetric tapered teeth with clear valleys between them.
    for i in 0..6 {
        let angle = (i as f32) * (TAU / 6.0) + TAU / 12.0;
        let dx = angle.cos();
        let dy = angle.sin();
        let px = -dy;
        let py = dx;
        let r_in = 6.9;
        let r_out = 10.8;
        let hw_in = 1.8;
        let hw_out = 1.15;
        let tooth = vec![
            m.pt(12.0 + dx * r_in - px * hw_in, 12.0 + dy * r_in - py * hw_in),
            m.pt(12.0 + dx * r_out - px * hw_out, 12.0 + dy * r_out - py * hw_out),
            m.pt(12.0 + dx * r_out + px * hw_out, 12.0 + dy * r_out + py * hw_out),
            m.pt(12.0 + dx * r_in + px * hw_in, 12.0 + dy * r_in + py * hw_in),
        ];
        painter.add(egui::Shape::convex_polygon(tooth, color, Stroke::NONE));
    }
}

/// Column inline-editor close `×` (`O0.w0`, `viewBox 0 0 12 12`).
pub fn column_close(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 12.0, 12.0);
    let st = m.stroke(1.7, color);
    painter.line_segment([m.pt(1.83, 1.83), m.pt(10.17, 10.17)], st);
    painter.line_segment([m.pt(10.17, 1.83), m.pt(1.83, 10.17)], st);
}

/// Dispatch channel role icon by `Role`.
pub fn role_icon(painter: &Painter, rect: Rect, role: Role, color: Color32) {
    match role {
        Role::Master => master_sliders(painter, rect, color),
        Role::Game => gamepad(painter, rect, color),
        Role::ChatRender => chat_bubble(painter, rect, color),
        Role::Media => media_play(painter, rect, color),
        Role::Aux => aux_nodes(painter, rect, color),
        Role::ChatCapture => microphone(painter, rect, color),
    }
}

/// Master: 3 vertical equalized sliders with perpendicular thumb bars (`0 0 24 24`).
/// Bounding box `[1.2..22.8] x [3.0..21.0]` centers on `(12.0, 12.0)`.
pub fn master_sliders(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(2.1, color);
    let cols = [(3.8, 10.9), (12.0, 7.4), (20.2, 16.6)];
    for (x, knob_y) in cols {
        painter.line_segment([m.pt(x, 3.0), m.pt(x, 21.0)], st);
        painter.line_segment([m.pt(x - 2.6, knob_y), m.pt(x + 2.6, knob_y)], st);
    }
}

/// Game: outlined gamepad body + left D-pad `+` + right 2 action dots (`0 0 24 24`).
/// Bounding box `[2.0..22.0] x [6.0..18.0]` centers on `(12.0, 12.0)`.
pub fn gamepad(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(1.9, color);
    let body = Rect::from_min_max(m.pt(2.0, 6.0), m.pt(22.0, 18.0));
    painter.rect_stroke(body, Rounding::same(m.len(4.5)), st);
    // Left D-pad `+` centered at (7.8, 12.0).
    painter.line_segment([m.pt(5.8, 12.0), m.pt(9.8, 12.0)], m.stroke(1.7, color));
    painter.line_segment([m.pt(7.8, 10.0), m.pt(7.8, 14.0)], m.stroke(1.7, color));
    // Right 2 action dots symmetric around y=12.0.
    painter.circle_filled(m.pt(17.2, 13.4), m.len(1.15), color);
    painter.circle_filled(m.pt(15.2, 10.6), m.len(1.15), color);
}

/// Chat: speech bubble with tail + 5 symmetric vertical EQ bars (`0 0 24 24`).
/// Bounding box `[3.0..21.0] x [3.0..21.0]` centers on `(12.0, 12.0)`.
pub fn chat_bubble(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(1.9, color);
    let bubble = vec![
        m.pt(3.0, 3.0),
        m.pt(21.0, 3.0),
        m.pt(21.0, 17.0),
        m.pt(7.0, 17.0),
        m.pt(3.0, 21.0),
    ];
    painter.add(egui::Shape::closed_line(bubble, st));

    // 5 symmetric vertical EQ bars centered inside the bubble body (y=10.0, x=12.0).
    let bars = [
        (7.2, 8.5, 11.5),
        (9.6, 6.8, 13.2),
        (12.0, 5.4, 14.6),
        (14.4, 6.8, 13.2),
        (16.8, 8.5, 11.5),
    ];
    let bar_st = m.stroke(1.6, color);
    for (x, y0, y1) in bars {
        painter.line_segment([m.pt(x, y0), m.pt(x, y1)], bar_st);
    }
}

/// Media: outlined rounded rectangle + optically centered Play triangle (`0 0 21 16`).
/// Box `[1.0..20.0] x [1.0..15.0]` centers on `(10.5, 8.0)`.
pub fn media_play(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 21.0, 16.0);
    let box_rect = Rect::from_min_max(m.pt(1.0, 1.0), m.pt(20.0, 15.0));
    painter.rect_stroke(box_rect, Rounding::same(m.len(3.0)), m.stroke(1.9, color));
    // Triangle centroid at (8.5 + (14.5 - 8.5)/3 = 10.5, 8.0) matches box_rect.center().
    let tri = vec![m.pt(8.5, 4.7), m.pt(14.5, 8.0), m.pt(8.5, 11.3)];
    painter.add(egui::Shape::convex_polygon(tri, color, Stroke::NONE));
}

/// Aux: top triangle, bottom-left rounded square, bottom-right circle (`0 0 20 20`).
/// Bounding box `[1.0..19.0] x [0.8..19.2]` centers strictly on `(10.0, 10.0)`.
pub fn aux_nodes(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 20.0, 20.0);
    // Top centered filled triangle (apex at x=10.0).
    let tri = vec![m.pt(10.0, 0.8), m.pt(14.6, 8.8), m.pt(5.4, 8.8)];
    painter.add(egui::Shape::convex_polygon(tri, color, Stroke::NONE));
    // Bottom-left filled rounded square.
    let sq = Rect::from_min_max(m.pt(1.0, 11.4), m.pt(8.6, 19.0));
    painter.rect_filled(sq, Rounding::same(m.len(1.2)), color);
    // Bottom-right filled circle.
    painter.circle_filled(m.pt(15.0, 15.2), m.len(4.0), color);
}

/// Mic: capsule + U-cradle arc + stand stem (`0 0 24 24`).
/// Bounding box `[6.5..17.5] x [3.0..21.0]` centers on `(12.0, 12.0)`.
pub fn microphone(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(1.9, color);
    let cap = Rect::from_min_max(m.pt(9.0, 3.0), m.pt(15.0, 14.0));
    painter.rect_stroke(cap, Rounding::same(m.len(3.0)), st);
    let cradle = m.arc_points(12.0, 11.5, 5.5, 0.0, 180.0, 16);
    painter.add(egui::Shape::line(cradle, st));
    painter.line_segment([m.pt(12.0, 17.0), m.pt(12.0, 21.0)], st);
    painter.line_segment([m.pt(8.5, 21.0), m.pt(15.5, 21.0)], st);
}

/// Unmuted speaker trapezoid + single curved wave arc (`0 0 11 12`).
/// Bounding box `[0.9..10.1] x [1.5..10.5]` centers on `(5.5, 6.0)`.
pub fn speaker_on(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 11.0, 12.0);
    let st = m.stroke(1.3, color);
    let trap = vec![
        m.pt(0.9, 4.0),
        m.pt(3.3, 4.0),
        m.pt(6.6, 1.5),
        m.pt(6.6, 10.5),
        m.pt(3.3, 8.0),
        m.pt(0.9, 8.0),
    ];
    painter.add(egui::Shape::closed_line(trap, st));
    let wave = m.arc_points(6.9, 6.0, 3.2, -55.0, 55.0, 10);
    painter.add(egui::Shape::line(wave, st));
}

/// Muted speaker trapezoid + diagonal X cross (`0 0 15 12`).
/// Bounding box `[0.9..14.1] x [1.5..10.5]` centers on `(7.5, 6.0)`.
pub fn speaker_muted(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 15.0, 12.0);
    let st = m.stroke(1.3, color);
    let trap = vec![
        m.pt(0.9, 4.0),
        m.pt(3.3, 4.0),
        m.pt(6.6, 1.5),
        m.pt(6.6, 10.5),
        m.pt(3.3, 8.0),
        m.pt(0.9, 8.0),
    ];
    painter.add(egui::Shape::closed_line(trap, st));
    painter.line_segment([m.pt(9.3, 3.6), m.pt(14.1, 8.4)], st);
    painter.line_segment([m.pt(14.1, 3.6), m.pt(9.3, 8.4)], st);
}

/// Preset badge: solid `#5168F4` circle with crisp white Sonar swirl inside (`01_mixer_classic_idle.png`).
pub fn preset_badge(painter: &Painter, rect: Rect, _color: Color32) {
    let r = rect.width().min(rect.height()) * 0.5;
    painter.circle_filled(rect.center(), r, theme::PRIMARY_PURPLE_100);
    let inner = rect.shrink((r * 0.36).max(2.0));
    sonar_wave(painter, inner, Color32::WHITE);
}

/// Output device icon: headphones headband + earcups (`0 0 24 24`).
/// Bounding box `[3.0..21.0] x [4.5..19.5]` centers on `(12.0, 12.0)`.
pub fn device_output(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(1.9, color);
    let band = m.arc_points(12.0, 12.5, 8.0, 180.0, 360.0, 18);
    painter.add(egui::Shape::line(band, st));
    let left_cup = Rect::from_min_max(m.pt(3.0, 12.5), m.pt(7.2, 19.5));
    let right_cup = Rect::from_min_max(m.pt(16.8, 12.5), m.pt(21.0, 19.5));
    painter.rect_stroke(left_cup, Rounding::same(m.len(1.8)), st);
    painter.rect_stroke(right_cup, Rounding::same(m.len(1.8)), st);
}

/// Input device icon: microphone (`0 0 24 24`).
pub fn device_mic(painter: &Painter, rect: Rect, color: Color32) {
    microphone(painter, rect, color);
}

/// Hamburger menu (`[≡]`): three 18x2 horizontal bars (`0 0 24 24`), centered on `(12.0, 12.0)`.
pub fn hamburger_menu(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(2.0, color);
    for y in [6.5, 12.0, 17.5] {
        painter.line_segment([m.pt(3.5, y), m.pt(20.5, y)], st);
    }
}

/// 5-point star (`0 0 20 20`), filled or outlined, vertically bounding-box centered on `(10.0, 10.0)`.
pub fn star(painter: &Painter, rect: Rect, color: Color32, filled: bool) {
    let m = Mapper::new(rect, 20.0, 20.0);
    // A 5-point star spans [-r, +r*sin(54°)] vertically; +0.783 centers its bounding box on y=10.0.
    let cy = 10.783_f32;
    let mut pts = Vec::with_capacity(10);
    for i in 0..10 {
        let r = if i % 2 == 0 { 8.2 } else { 3.5 };
        let angle = -90.0_f32.to_radians() + (i as f32) * (TAU / 10.0);
        pts.push(m.pt(10.0 + r * angle.cos(), cy + r * angle.sin()));
    }
    if filled {
        let center = m.pt(10.0, cy);
        for i in 0..10 {
            let a = pts[i];
            let b = pts[(i + 1) % 10];
            painter.add(egui::Shape::convex_polygon(
                vec![center, a, b],
                color,
                Stroke::NONE,
            ));
        }
    } else {
        painter.add(egui::Shape::closed_line(pts, m.stroke(1.7, color)));
    }
}

/// Magnifying glass search icon (`0 0 24 24`), bounding box `[4.0..20.0] x [4.0..20.0]` centered on `(12.0, 12.0)`.
pub fn search(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(2.0, color);
    painter.circle_stroke(m.pt(10.0, 10.0), m.len(6.0), st);
    let edge = 10.0 + 6.0 * std::f32::consts::FRAC_1_SQRT_2;
    painter.line_segment([m.pt(edge, edge), m.pt(20.0, 20.0)], st);
}

/// Downward chevron (`0 0 19 11`), bounding box `[2.0..17.0] x [2.25..8.75]` centered on `(9.5, 5.5)`.
pub fn chevron_down(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 19.0, 11.0);
    let pts = vec![m.pt(2.0, 2.25), m.pt(9.5, 8.75), m.pt(17.0, 2.25)];
    painter.add(egui::Shape::line(pts, m.stroke(2.0, color)));
}

/// Window minimize bar (`0 0 17 3`), centered on `(8.5, 1.5)`.
pub fn window_minimize(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 17.0, 3.0);
    let bar = Rect::from_min_max(m.pt(0.5, 0.5), m.pt(16.5, 2.5));
    painter.rect_filled(bar, Rounding::same(m.len(1.0)), color);
}

/// Window maximize hollow rounded square (`Xn.PY`, `0 0 18 17`), centered on `(9.0, 8.5)`.
pub fn window_maximize(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 18.0, 17.0);
    let sq = Rect::from_min_max(m.pt(1.5, 1.5), m.pt(16.5, 15.5));
    painter.rect_stroke(sq, Rounding::same(m.len(2.5)), m.stroke(2.0, color));
}

/// Window restore / unmaximize overlapping squares (`Xn.u2`, `0 0 20 21`), centered on `(10.0, 10.5)`.
pub fn window_restore(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 20.0, 21.0);
    let st = m.stroke(2.0, color);
    let front = Rect::from_min_max(m.pt(1.5, 6.5), m.pt(14.0, 19.0));
    painter.rect_stroke(front, Rounding::same(m.len(2.2)), st);
    // Back L-shaped square offset top-right.
    let back = vec![
        m.pt(6.0, 6.5),
        m.pt(6.0, 2.0),
        m.pt(18.5, 2.0),
        m.pt(18.5, 14.5),
        m.pt(14.0, 14.5),
    ];
    painter.add(egui::Shape::line(back, st));
}

/// Window close diagonal cross (`0 0 16 15`), centered on `(8.0, 7.5)`.
pub fn window_close(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 16.0, 15.0);
    let st = m.stroke(2.0, color);
    painter.line_segment([m.pt(2.0, 1.5), m.pt(14.0, 13.5)], st);
    painter.line_segment([m.pt(14.0, 1.5), m.pt(2.0, 13.5)], st);
}

/// Top-down listener head silhouette (`#868FA2`) with curved headband & left/right earcups (`#D0D9F6`)
/// centered on `center` for Spatial Audio's center listener diagram.
pub fn headset_top_down(painter: &Painter, center: Pos2, radius: f32) {
    let r = radius.max(4.0);
    let head_r = r * 0.68;
    let head_col = theme::GREY_PRIMARY_60; // #868FA2
    let headset_col = theme::GREY_PRIMARY_100; // #D0D9F6

    // Subtle forward nose cue pointing north (0° front center) + circular head silhouette.
    painter.circle_filled(
        pos2(center.x, center.y - head_r * 0.94),
        (r * 0.13).max(1.2),
        head_col,
    );
    painter.circle_filled(center, head_r, head_col);
    painter.circle_stroke(
        center,
        head_r,
        Stroke::new(0.75_f32, Color32::from_rgba_unmultiplied(208, 217, 246, 70)),
    );

    // Left & right earcups hugging the head silhouette.
    let cup_w = (r * 0.30).max(2.4);
    let cup_h = (r * 0.70).max(5.0);
    let cup_offset_x = head_r + cup_w * 0.34;
    let cup_rounding = Rounding::same(cup_w * 0.48);

    let left_cup = Rect::from_center_size(
        pos2(center.x - cup_offset_x, center.y),
        vec2(cup_w, cup_h),
    );
    let right_cup = Rect::from_center_size(
        pos2(center.x + cup_offset_x, center.y),
        vec2(cup_w, cup_h),
    );
    painter.rect_filled(left_cup, cup_rounding, headset_col);
    painter.rect_filled(right_cup, cup_rounding, headset_col);

    // Crisp curved headband arching smoothly between left and right earcups.
    let steps = 16;
    let mut band_pts = Vec::with_capacity(steps + 1);
    for i in 0..=steps {
        let t = (i as f32 / steps as f32) * 2.0 - 1.0; // -1.0 .. 1.0
        let x = center.x + t * cup_offset_x;
        let y = center.y - (r * 0.24) * (1.0 - t * t);
        band_pts.push(pos2(x, y));
    }
    painter.add(egui::Shape::line(
        band_pts,
        Stroke::new((r * 0.16).max(1.6), headset_col),
    ));
}

/// Crisp `+` icon (`0 0 12 12`), centered on `rect.center()`, for adding dynamic EQ bands.
pub fn plus(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 12.0, 12.0);
    let st = m.stroke(1.8, color);
    painter.line_segment([m.pt(6.0, 2.0), m.pt(6.0, 10.0)], st);
    painter.line_segment([m.pt(2.0, 6.0), m.pt(10.0, 6.0)], st);
}

/// Crisp `×` close/remove icon (`0 0 12 12`), centered on `rect.center()`, for removing EQ bands.
pub fn close_x(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 12.0, 12.0);
    let st = m.stroke(1.7, color);
    painter.line_segment([m.pt(2.2, 2.2), m.pt(9.8, 9.8)], st);
    painter.line_segment([m.pt(9.8, 2.2), m.pt(2.2, 9.8)], st);
}

/// Chain link icon (`0 0 24 24`) for Link All / Device Linking (`linked = true/false`).
pub fn link_icon(painter: &Painter, rect: Rect, color: Color32, linked: bool) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(2.0, color);
    // Two diagonal rounded-end links along -45° axis.
    let top_right = m.arc_points(15.2, 8.8, 3.6, -135.0, 45.0, 10);
    painter.add(egui::Shape::line(top_right, st));
    painter.line_segment([m.pt(12.6, 6.2), m.pt(10.8, 8.0)], st);
    painter.line_segment([m.pt(17.8, 11.4), m.pt(16.0, 13.2)], st);

    let bot_left = m.arc_points(8.8, 15.2, 3.6, 45.0, 225.0, 10);
    painter.add(egui::Shape::line(bot_left, st));
    painter.line_segment([m.pt(6.2, 12.6), m.pt(8.0, 10.8)], st);
    painter.line_segment([m.pt(11.4, 17.8), m.pt(13.2, 16.0)], st);

    if linked {
        painter.line_segment([m.pt(9.6, 14.4), m.pt(14.4, 9.6)], st);
    } else {
        // Subtle break slash across the center when unlinked.
        painter.line_segment([m.pt(6.0, 6.0), m.pt(9.2, 9.2)], m.stroke(1.6, color));
        painter.line_segment([m.pt(14.8, 14.8), m.pt(18.0, 18.0)], m.stroke(1.6, color));
    }
}

/// 6-dot 2x3 drag grip handle (`0 0 12 16`), centered on `(6.0, 8.0)`.
pub fn drag_handle(painter: &Painter, rect: Rect, color: Color32) {
    let m = Mapper::new(rect, 12.0, 16.0);
    let r = m.len(1.15);
    for y in [3.5, 8.0, 12.5] {
        painter.circle_filled(m.pt(3.8, y), r, color);
        painter.circle_filled(m.pt(8.2, y), r, color);
    }
}

/// Personal headphones icon (`rJ` / `cJ`, `0 0 24 24`) for Streamer mode routing.
pub fn personal_headphones(painter: &Painter, rect: Rect, color: Color32, enabled: bool) {
    let m = Mapper::new(rect, 24.0, 24.0);
    let st = m.stroke(1.9, color);
    let band = m.arc_points(12.0, 12.5, 8.0, 180.0, 360.0, 18);
    painter.add(egui::Shape::line(band, st));
    let left_cup = Rect::from_min_max(m.pt(3.0, 12.5), m.pt(7.5, 19.8));
    let right_cup = Rect::from_min_max(m.pt(16.5, 12.5), m.pt(21.0, 19.8));
    painter.rect_stroke(left_cup, Rounding::same(m.len(2.0)), st);
    painter.rect_stroke(right_cup, Rounding::same(m.len(2.0)), st);
    if !enabled {
        painter.line_segment([m.pt(3.0, 3.0), m.pt(21.0, 21.0)], m.stroke(2.0, color));
    }
}

/// Stream broadcast waves icon (`uJ` / `pJ`, `0 0 24 24`) for Streamer mode routing.
pub fn stream_waves(painter: &Painter, rect: Rect, color: Color32, enabled: bool) {
    let m = Mapper::new(rect, 24.0, 24.0);
    painter.circle_filled(m.pt(12.0, 12.0), m.len(2.5), color);
    let st = m.stroke(1.8, color);
    for r in [5.8, 9.6] {
        painter.add(egui::Shape::line(m.arc_points(12.0, 12.0, r, 135.0, 225.0, 10), st));
        painter.add(egui::Shape::line(m.arc_points(12.0, 12.0, r, -45.0, 45.0, 10), st));
    }
    if !enabled {
        painter.line_segment([m.pt(3.0, 3.0), m.pt(21.0, 21.0)], m.stroke(2.0, color));
    }
}

/// Spatial Audio `HeadIcon` (`0 0 26 22`), matching `index.js:43531-43595`.
pub fn spatial_head(painter: &Painter, rect: Rect) {
    let m = Mapper::new(rect, 26.0, 22.0);
    let light = theme::GREY_PRIMARY_100; // #D0D9F6
    let shadow = theme::GREY_PRIMARY_60; // #868FA2
    painter.circle_filled(m.pt(13.0, 11.2), m.len(8.8), shadow);
    painter.circle_filled(m.pt(13.0, 10.6), m.len(7.6), light);
    // Top forward dot.
    painter.circle_filled(m.pt(13.0, 1.4), m.len(1.1), light);
    // Headband crossbar + left/right earcups.
    painter.rect_filled(
        Rect::from_min_max(m.pt(1.5, 9.6), m.pt(24.5, 11.6)),
        Rounding::same(m.len(1.0)),
        light,
    );
    painter.rect_filled(
        Rect::from_min_max(m.pt(1.5, 7.0), m.pt(5.0, 14.8)),
        Rounding::same(m.len(1.6)),
        light,
    );
    painter.rect_filled(
        Rect::from_min_max(m.pt(21.0, 7.0), m.pt(24.5, 14.8)),
        Rounding::same(m.len(1.6)),
        light,
    );
}

/// Spatial Audio `SpeakerIcon` (`0 0 18 18`), matching `index.js:43295-43330`.
pub fn spatial_speaker(painter: &Painter, rect: Rect, color: Color32, muted: bool) {
    let m = Mapper::new(rect, 18.0, 18.0);
    painter.circle_stroke(m.pt(9.0, 9.0), m.len(8.2), m.stroke(1.2, color));
    let cone = vec![
        m.pt(12.6, 5.2),
        m.pt(9.6, 7.2),
        m.pt(7.8, 7.2),
        m.pt(7.8, 10.8),
        m.pt(9.6, 10.8),
        m.pt(12.6, 12.8),
    ];
    painter.add(egui::Shape::closed_line(cone, m.stroke(1.3, color)));
    if muted {
        let xs = m.stroke(1.4, theme::SUPPORT_RED_100);
        painter.line_segment([m.pt(3.4, 7.2), m.pt(6.6, 10.8)], xs);
        painter.line_segment([m.pt(6.6, 7.2), m.pt(3.4, 10.8)], xs);
    } else {
        let wave = m.arc_points(7.4, 9.0, 2.4, 130.0, 230.0, 8);
        painter.add(egui::Shape::line(wave, m.stroke(1.3, color)));
    }
}

/// Built-in preset artwork (`0 0 32 32`): `1.svg`..`5.svg` and `reserved` concentric arcs
/// from `index.js:35120-35219` (`UI_SPEC.md` §5.3).
pub fn preset_art(painter: &Painter, rect: Rect, image_key: &str, color: Color32) {
    let key = image_key.trim().trim_end_matches(".svg");
    let m = Mapper::new(rect, 32.0, 32.0);
    let st = m.stroke(2.0, color);

    match key {
        "1" => {
            // Crosshair target: outer ring + inner circle + 4 cardinal ticks.
            painter.circle_stroke(m.pt(16.0, 16.0), m.len(9.5), st);
            painter.circle_stroke(m.pt(16.0, 16.0), m.len(3.5), st);
            painter.line_segment([m.pt(16.0, 3.0), m.pt(16.0, 8.5)], st);
            painter.line_segment([m.pt(16.0, 23.5), m.pt(16.0, 29.0)], st);
            painter.line_segment([m.pt(3.0, 16.0), m.pt(8.5, 16.0)], st);
            painter.line_segment([m.pt(23.5, 16.0), m.pt(29.0, 16.0)], st);
        }
        "2" => {
            // Diagonal angled emblem + upper-left circle (6.67, 6.67).
            painter.circle_filled(m.pt(6.67, 6.67), m.len(2.8), color);
            let blade = vec![
                m.pt(11.0, 11.0),
                m.pt(27.0, 23.5),
                m.pt(23.5, 27.0),
                m.pt(11.0, 11.0),
            ];
            painter.add(egui::Shape::convex_polygon(blade, color, Stroke::NONE));
            painter.line_segment([m.pt(7.5, 24.5), m.pt(24.5, 7.5)], m.stroke(2.4, color));
        }
        "3" => {
            // Stepped geometric flag / racing trapezoid silhouette.
            let body = vec![
                m.pt(6.0, 7.0),
                m.pt(25.0, 7.0),
                m.pt(21.0, 17.0),
                m.pt(6.0, 17.0),
            ];
            painter.add(egui::Shape::convex_polygon(body, color, Stroke::NONE));
            painter.line_segment([m.pt(6.0, 6.0), m.pt(6.0, 27.0)], m.stroke(2.6, color));
        }
        "4" => {
            // Symmetric 3-peak crown above horizontal platform + plinth.
            let crown = vec![
                m.pt(5.0, 20.0),
                m.pt(5.0, 9.5),
                m.pt(11.0, 15.0),
                m.pt(16.0, 7.0),
                m.pt(21.0, 15.0),
                m.pt(27.0, 9.5),
                m.pt(27.0, 20.0),
            ];
            painter.add(egui::Shape::closed_line(crown, st));
            painter.rect_filled(
                Rect::from_min_max(m.pt(6.0, 22.5), m.pt(26.0, 25.5)),
                Rounding::same(m.len(1.0)),
                color,
            );
        }
        "5" => {
            // Rounded dome mask with 2 circular eyes, nose triangle, and slotted base.
            let dome = Rect::from_min_max(m.pt(6.0, 5.5), m.pt(26.0, 23.0));
            painter.rect_stroke(dome, Rounding::same(m.len(8.5)), st);
            painter.circle_filled(m.pt(11.33, 14.67), m.len(2.1), color);
            painter.circle_filled(m.pt(20.67, 14.67), m.len(2.1), color);
            let nose = vec![m.pt(16.0, 16.0), m.pt(18.0, 20.0), m.pt(14.0, 20.0)];
            painter.add(egui::Shape::convex_polygon(nose, color, Stroke::NONE));
            painter.rect_filled(
                Rect::from_min_max(m.pt(10.0, 23.5), m.pt(22.0, 27.0)),
                Rounding::same(m.len(1.0)),
                color,
            );
        }
        _ => {
            // "reserved" / custom: 4 concentric broken arcs + center dot (16, 16).
            sonar_wave(painter, rect, color);
        }
    }
}

/// Helper to allocate a square/sized icon widget and paint into it.
pub fn paint_icon(
    ui: &mut egui::Ui,
    size: egui::Vec2,
    draw: impl FnOnce(&Painter, Rect),
) -> egui::Response {
    let (rect, response) = ui.allocate_exact_size(size, egui::Sense::hover());
    if ui.is_rect_visible(rect) {
        draw(ui.painter(), rect);
    }
    response
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn mapper_maps_viewbox_center_to_rect_center() {
        let rect = Rect::from_center_size(pos2(103.5, 47.25), vec2(18.0, 14.0));
        for (vw, vh) in [(24.0, 24.0), (31.0, 30.0), (21.0, 16.0), (11.0, 12.0), (19.0, 11.0)] {
            let m = Mapper::new(rect, vw, vh);
            let mapped_center = m.pt(vw * 0.5, vh * 0.5);
            assert!((mapped_center.x - rect.center().x).abs() < 1e-4);
            assert!((mapped_center.y - rect.center().y).abs() < 1e-4);
        }
    }

    #[test]
    fn all_icons_render_headless_without_panic() {
        let ctx = egui::Context::default();
        let _ = ctx.run(Default::default(), |ctx| {
            egui::CentralPanel::default().show(ctx, |ui| {
                let p = ui.painter();
                let rect = Rect::from_center_size(pos2(50.0, 50.0), vec2(20.0, 20.0));
                let col = theme::GREY_PRIMARY_100;
                steelseries_logo(p, rect, col);
                gg_wordmark(p, rect, col);
                sonar_wave(p, rect, col);
                settings_gear(p, rect, col);
                for role in Role::COLUMNS {
                    role_icon(p, rect, role, col);
                }
                speaker_on(p, rect, col);
                speaker_muted(p, rect, col);
                preset_badge(p, rect, col);
                device_output(p, rect, col);
                device_mic(p, rect, col);
                hamburger_menu(p, rect, col);
                star(p, rect, col, false);
                star(p, rect, col, true);
                search(p, rect, col);
                chevron_down(p, rect, col);
                window_minimize(p, rect, col);
                window_maximize(p, rect, col);
                window_restore(p, rect, col);
                window_close(p, rect, col);
                column_close(p, rect, col);
                link_icon(p, rect, col, true);
                link_icon(p, rect, col, false);
                drag_handle(p, rect, col);
                personal_headphones(p, rect, col, true);
                personal_headphones(p, rect, col, false);
                stream_waves(p, rect, col, true);
                stream_waves(p, rect, col, false);
                spatial_head(p, rect);
                spatial_speaker(p, rect, col, false);
                spatial_speaker(p, rect, col, true);
                for key in ["1.svg", "2.svg", "3.svg", "4.svg", "5.svg", "reserved"] {
                    preset_art(p, rect, key, col);
                }
                headset_top_down(p, rect.center(), 13.0);
                plus(p, rect, col);
                close_x(p, rect, col);
            });
        });
    }
}
