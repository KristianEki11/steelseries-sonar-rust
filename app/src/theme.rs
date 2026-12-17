//! Colours, typography, and role tokens from the verified Sonar UI specification
//! (`app/docs/UI_SPEC.md`, derived from the shipped GG renderer bundles).
#![allow(dead_code)]

#[path = "icons.rs"]
pub mod icons;
#[path = "widgets.rs"]
pub mod widgets;

use egui::{Color32, FontData, FontDefinitions, FontFamily, FontId};

/// Parse `#RRGGBB` into an opaque colour.
pub const fn hex(v: u32) -> Color32 {
    Color32::from_rgb((v >> 16) as u8, (v >> 8) as u8, v as u8)
}

// --- Brand & Accent ---
pub const BRAND_ORANGE: Color32 = hex(0xFC4C02);

// --- Black Primary Ramp ---
pub const BLACK_PRIMARY_100: Color32 = hex(0x232B32);
pub const BLACK_PRIMARY_90: Color32 = hex(0x222930);
pub const BLACK_PRIMARY_80: Color32 = hex(0x20282E);
pub const BLACK_PRIMARY_70: Color32 = hex(0x1F262C);
pub const BLACK_PRIMARY_60: Color32 = hex(0x1E242A);
pub const BLACK_PRIMARY_50: Color32 = hex(0x1C2228);
pub const BLACK_PRIMARY_40: Color32 = hex(0x1B2126);
pub const BLACK_PRIMARY_30: Color32 = hex(0x1A1F24);
pub const BLACK_PRIMARY_20: Color32 = hex(0x191D22);
pub const BLACK_PRIMARY_10: Color32 = hex(0x171C20);
pub const BLACK_PRIMARY_5: Color32 = hex(0x171B1F);
pub const BLACK_PRIMARY_2: Color32 = hex(0x161A1E);

// --- Black Secondary Ramp ---
pub const BLACK_SECONDARY_100: Color32 = hex(0x171F24);
pub const BLACK_SECONDARY_90: Color32 = hex(0x171E23);
pub const BLACK_SECONDARY_80: Color32 = hex(0x171D22);
pub const BLACK_SECONDARY_70: Color32 = hex(0x171D22);
pub const BLACK_SECONDARY_60: Color32 = hex(0x161C21);
pub const BLACK_SECONDARY_50: Color32 = hex(0x161C20);
pub const BLACK_SECONDARY_40: Color32 = hex(0x161B1F);
pub const BLACK_SECONDARY_30: Color32 = hex(0x161A1F);

// --- Secondary Trout Ramp ---
pub const SECONDARY_TROUT_100: Color32 = hex(0x4E5363);
pub const SECONDARY_TROUT_90: Color32 = hex(0x484E5D);
pub const SECONDARY_TROUT_80: Color32 = hex(0x434956);
pub const SECONDARY_TROUT_70: Color32 = hex(0x3E4350);
pub const SECONDARY_TROUT_60: Color32 = hex(0x383E4A);
pub const SECONDARY_TROUT_50: Color32 = hex(0x323943);
pub const SECONDARY_TROUT_40: Color32 = hex(0x2D343D);
pub const SECONDARY_TROUT_30: Color32 = hex(0x272F37);
pub const SECONDARY_TROUT_20: Color32 = hex(0x222931);
pub const SECONDARY_TROUT_10: Color32 = hex(0x1D242A);
pub const SECONDARY_TROUT_5: Color32 = hex(0x1A2227);
pub const SECONDARY_TROUT_2: Color32 = hex(0x182025);

// --- Grey Primary Ramp ---
pub const GREY_PRIMARY_100: Color32 = hex(0xD0D9F6);
pub const GREY_PRIMARY_90: Color32 = hex(0xBDC6E1);
pub const GREY_PRIMARY_80: Color32 = hex(0xABB4CC);
pub const GREY_PRIMARY_70: Color32 = hex(0x98A1B7);
pub const GREY_PRIMARY_60: Color32 = hex(0x868FA2);
pub const GREY_PRIMARY_50: Color32 = hex(0x737C8D);
pub const GREY_PRIMARY_40: Color32 = hex(0x616978);
pub const GREY_PRIMARY_30: Color32 = hex(0x4E5763);
pub const GREY_PRIMARY_20: Color32 = hex(0x3C444E);
pub const GREY_PRIMARY_10: Color32 = hex(0x293239);
pub const GREY_PRIMARY_5: Color32 = hex(0x20282E);
pub const GREY_PRIMARY_2: Color32 = hex(0x1B2328);

// --- Grey Secondary Ramp ---
pub const GREY_SECONDARY_100: Color32 = hex(0xF2F4F9);
pub const GREY_SECONDARY_90: Color32 = hex(0xDCDEE3);
pub const GREY_SECONDARY_80: Color32 = hex(0xC6C8CD);
pub const GREY_SECONDARY_70: Color32 = hex(0xB0B3B7);
pub const GREY_SECONDARY_60: Color32 = hex(0x9A9DA1);
pub const GREY_SECONDARY_50: Color32 = hex(0x84878B);
pub const GREY_SECONDARY_40: Color32 = hex(0x6E7176);
pub const GREY_SECONDARY_30: Color32 = hex(0x585B60);
pub const GREY_SECONDARY_20: Color32 = hex(0x42464A);
pub const GREY_SECONDARY_10: Color32 = hex(0x2C3034);
pub const GREY_SECONDARY_5: Color32 = hex(0x212529);
pub const GREY_SECONDARY_2: Color32 = hex(0x1A1E22);

// --- Primary Purple Ramp (Master) ---
pub const PRIMARY_PURPLE_100: Color32 = hex(0x5168F4);
pub const PRIMARY_PURPLE_90: Color32 = hex(0x4B60DF);
pub const PRIMARY_PURPLE_80: Color32 = hex(0x4558C9);
pub const PRIMARY_PURPLE_70: Color32 = hex(0x3F51B4);
pub const PRIMARY_PURPLE_60: Color32 = hex(0x39499E);
pub const PRIMARY_PURPLE_50: Color32 = hex(0x334189);
pub const PRIMARY_PURPLE_40: Color32 = hex(0x2E3974);
pub const PRIMARY_PURPLE_30: Color32 = hex(0x28315E);
pub const PRIMARY_PURPLE_20: Color32 = hex(0x222A49);
pub const PRIMARY_PURPLE_10: Color32 = hex(0x1C2233);
pub const PRIMARY_PURPLE_5: Color32 = hex(0x191E29);
pub const PRIMARY_PURPLE_2: Color32 = hex(0x171C22);

// --- Support Green Ramp (Game) ---
pub const SUPPORT_GREEN_100: Color32 = hex(0x02DDBC);
pub const SUPPORT_GREEN_90: Color32 = hex(0x04C9AC);
pub const SUPPORT_GREEN_80: Color32 = hex(0x06B69C);
pub const SUPPORT_GREEN_70: Color32 = hex(0x08A28C);
pub const SUPPORT_GREEN_60: Color32 = hex(0x0A8F7D);
pub const SUPPORT_GREEN_50: Color32 = hex(0x0C7B6D);
pub const SUPPORT_GREEN_40: Color32 = hex(0x0E685D);
pub const SUPPORT_GREEN_30: Color32 = hex(0x10544D);
pub const SUPPORT_GREEN_20: Color32 = hex(0x12413E);
pub const SUPPORT_GREEN_10: Color32 = hex(0x142D2E);
pub const SUPPORT_GREEN_5: Color32 = hex(0x152426);
pub const SUPPORT_GREEN_2: Color32 = hex(0x161E21);

// --- Support Blue Ramp (ChatRender) ---
pub const SUPPORT_BLUE_100: Color32 = hex(0x2DB1FC);
pub const SUPPORT_BLUE_90: Color32 = hex(0x2BA2E6);
pub const SUPPORT_BLUE_80: Color32 = hex(0x2893D0);
pub const SUPPORT_BLUE_70: Color32 = hex(0x2684B9);
pub const SUPPORT_BLUE_60: Color32 = hex(0x2475A3);
pub const SUPPORT_BLUE_50: Color32 = hex(0x21658D);
pub const SUPPORT_BLUE_40: Color32 = hex(0x1F5677);
pub const SUPPORT_BLUE_30: Color32 = hex(0x1D4761);
pub const SUPPORT_BLUE_20: Color32 = hex(0x1B384A);
pub const SUPPORT_BLUE_10: Color32 = hex(0x182934);
pub const SUPPORT_BLUE_5: Color32 = hex(0x172229);
pub const SUPPORT_BLUE_2: Color32 = hex(0x161D22);

// --- Support Red Ramp ---
pub const SUPPORT_RED_100: Color32 = hex(0xFF5359);
pub const SUPPORT_RED_90: Color32 = hex(0xE84D53);
pub const SUPPORT_RED_80: Color32 = hex(0xD0484D);
pub const SUPPORT_RED_70: Color32 = hex(0xB94247);
pub const SUPPORT_RED_60: Color32 = hex(0xA23C41);
pub const SUPPORT_RED_50: Color32 = hex(0x8A363B);
pub const SUPPORT_RED_40: Color32 = hex(0x733136);
pub const SUPPORT_RED_30: Color32 = hex(0x5C2B30);
pub const SUPPORT_RED_20: Color32 = hex(0x45252A);
pub const SUPPORT_RED_10: Color32 = hex(0x2D2024);
pub const SUPPORT_RED_5: Color32 = hex(0x221D21);
pub const SUPPORT_RED_2: Color32 = hex(0x1B1B1F);

// --- Support Orange Ramp (ChatCapture / Mic) ---
pub const SUPPORT_ORANGE_100: Color32 = hex(0xFAA630);
pub const SUPPORT_ORANGE_90: Color32 = hex(0xE3982E);
pub const SUPPORT_ORANGE_80: Color32 = hex(0xCC8A2C);
pub const SUPPORT_ORANGE_70: Color32 = hex(0xB67C2B);
pub const SUPPORT_ORANGE_60: Color32 = hex(0x9F6E29);
pub const SUPPORT_ORANGE_50: Color32 = hex(0x886027);
pub const SUPPORT_ORANGE_40: Color32 = hex(0x715225);
pub const SUPPORT_ORANGE_30: Color32 = hex(0x5A4423);
pub const SUPPORT_ORANGE_20: Color32 = hex(0x443622);
pub const SUPPORT_ORANGE_10: Color32 = hex(0x2D2820);
pub const SUPPORT_ORANGE_5: Color32 = hex(0x21211F);
pub const SUPPORT_ORANGE_2: Color32 = hex(0x1B1D1E);

// --- Channel & EQ Accents ---
pub const PRIMARY_FUCHSIA_100: Color32 = hex(0xFF53B0);
pub const PRIMARY_FUCHSIA_50: Color32 = hex(0x802A58);
pub const PRIMARY_VIOLET_100: Color32 = hex(0x8F51F4);
pub const PRIMARY_VIOLET_50: Color32 = hex(0x48297A);
pub const PRIMARY_TANGERINE_100: Color32 = hex(0xFF7C53);
pub const PRIMARY_LIME_100: Color32 = hex(0xADFA30);
pub const PRIMARY_CYAN_100: Color32 = hex(0x2DEFFC);

// --- Extended / Semantic Tokens ---
pub const AQUAMARINE: Color32 = hex(0x1E8B76);
pub const ROYAL_BLUE: Color32 = hex(0x4271FF);
const fn white_alpha(a: u8) -> Color32 {
    Color32::from_rgba_premultiplied(a, a, a, a)
}

pub const FORGE_BORDER: Color32 = white_alpha(26);
pub const FORGE_DIVIDER: Color32 = white_alpha(15);
pub const FORGE_TRANSPARENT_ENABLED: Color32 = white_alpha(20);
pub const FORGE_TRANSPARENT_BORDER: Color32 = white_alpha(89);

/// All 10 EQ band marker colors in band index order (1..=10).
pub const BAND_COLORS: [Color32; 10] = [
    PRIMARY_VIOLET_100,    // Band 1: #8F51F4
    PRIMARY_PURPLE_100,    // Band 2: #5168F4
    PRIMARY_FUCHSIA_100,   // Band 3: #FF53B0
    SUPPORT_RED_100,       // Band 4: #FF5359
    PRIMARY_TANGERINE_100, // Band 5: #FF7C53
    SUPPORT_ORANGE_100,    // Band 6: #FAA630
    PRIMARY_LIME_100,      // Band 7: #ADFA30
    SUPPORT_GREEN_100,     // Band 8: #02DDBC
    PRIMARY_CYAN_100,      // Band 9: #2DEFFC
    SUPPORT_BLUE_100,      // Band 10: #2DB1FC
];

// --- Backward-Compatible Semantic Aliases ---
pub const TEXT: Color32 = GREY_PRIMARY_100;
pub const TEXT_DIM: Color32 = GREY_PRIMARY_70;

/// Main content canvas background (`#232B32`).
pub const WINDOW_BG: Color32 = BLACK_PRIMARY_100;
/// Card/panel fill.
pub const PANEL_BG: Color32 = BLACK_SECONDARY_50;
/// Standard DSP / Mixer card fill (`#2D343D`).
pub const CARD_BG: Color32 = SECONDARY_TROUT_40;
/// Recessed sub-card / input / band-strip fill (`#171F24`).
pub const CARD_INNER_BG: Color32 = BLACK_SECONDARY_100;
/// Control fill and hover.
pub const CONTROL_BG: Color32 = SECONDARY_TROUT_20;
pub const CONTROL_HOVER: Color32 = SECONDARY_TROUT_30;
pub const TRACK_BG: Color32 = SECONDARY_TROUT_40;

// --- Spacing & Radius Helpers ---
pub const CARD_RADIUS: f32 = 6.0;
pub const PILL_RADIUS: f32 = 4.0;
pub const CONTROL_RADIUS: f32 = 4.0;
pub const CARD_PADDING: egui::Margin = egui::Margin::symmetric(12.0, 10.0);

/// Standard outer card container frame matching `UI_SPEC.md` (`#2D343D`, 6px radius, 1px border).
pub fn card_frame() -> egui::Frame {
    egui::Frame::none()
        .fill(CARD_BG)
        .rounding(egui::Rounding::same(CARD_RADIUS))
        .stroke(egui::Stroke::new(1.0_f32, FORGE_BORDER))
        .inner_margin(CARD_PADDING)
}

/// Recessed sub-card frame (`#171F24`, 4px radius, 1px border).
pub fn inner_card_frame() -> egui::Frame {
    egui::Frame::none()
        .fill(CARD_INNER_BG)
        .rounding(egui::Rounding::same(PILL_RADIUS))
        .stroke(egui::Stroke::new(1.0_f32, FORGE_BORDER))
        .inner_margin(egui::Margin::symmetric(10.0, 8.0))
}

/// Compact pill badge frame (`4px` radius).
pub fn pill_frame(fill: Color32) -> egui::Frame {
    egui::Frame::none()
        .fill(fill)
        .rounding(egui::Rounding::same(PILL_RADIUS))
        .inner_margin(egui::Margin::symmetric(8.0, 4.0))
}

/// Sonar 3-zone peak meter colour for normalised linear amplitude `[0.0 ..= 1.0]`.
pub fn peak_meter_color(level: f32) -> Color32 {
    if level > 0.71 {
        SUPPORT_RED_100
    } else if level >= 0.50 {
        SUPPORT_ORANGE_100
    } else {
        SUPPORT_GREEN_100
    }
}

/// Return an `Inter-Light` (300) `FontId` at `size` px.
pub fn font_light(size: f32) -> FontId {
    FontId::new(size, FontFamily::Name("inter_light".into()))
}

/// Return an `Inter-Regular` (400) `FontId` at `size` px.
pub fn font_regular(size: f32) -> FontId {
    FontId::new(size, FontFamily::Proportional)
}

/// Return an `Inter-Medium` (500) `FontId` at `size` px.
pub fn font_medium(size: f32) -> FontId {
    FontId::new(size, FontFamily::Name("inter_medium".into()))
}

/// Return an `Inter-SemiBold` (600) `FontId` at `size` px.
pub fn font_semibold(size: f32) -> FontId {
    FontId::new(size, FontFamily::Name("inter_semibold".into()))
}

/// Return an `Inter-Bold` (700) `FontId` at `size` px.
pub fn font_bold(size: f32) -> FontId {
    FontId::new(size, FontFamily::Name("inter_bold".into()))
}

/// Return an `Inter-ExtraBold` (800) `FontId` at `size` px.
pub fn font_extrabold(size: f32) -> FontId {
    FontId::new(size, FontFamily::Name("inter_extrabold".into()))
}

/// Embed static Inter TTF weights (`300`..`800`) into `egui::Context`.
pub fn configure_fonts(ctx: &egui::Context) {
    let mut fonts = FontDefinitions::default();

    let weights: [(&str, &[u8]); 6] = [
        ("inter_light", include_bytes!("../assets/fonts/Inter-Light.ttf")),
        ("inter_regular", include_bytes!("../assets/fonts/Inter-Regular.ttf")),
        ("inter_medium", include_bytes!("../assets/fonts/Inter-Medium.ttf")),
        ("inter_semibold", include_bytes!("../assets/fonts/Inter-SemiBold.ttf")),
        ("inter_bold", include_bytes!("../assets/fonts/Inter-Bold.ttf")),
        ("inter_extrabold", include_bytes!("../assets/fonts/Inter-ExtraBold.ttf")),
    ];

    for (name, bytes) in weights {
        fonts
            .font_data
            .insert(name.to_owned(), FontData::from_static(bytes));
    }

    if let Some(family) = fonts.families.get_mut(&FontFamily::Proportional) {
        family.insert(0, "inter_regular".to_owned());
    }

    let register_weight = |fonts: &mut FontDefinitions, family_name: &str, font_key: &str| {
        let mut chain = vec![font_key.to_owned(), "inter_regular".to_owned()];
        if let Some(prop) = fonts.families.get(&FontFamily::Proportional) {
            for fallback in prop {
                if !chain.contains(fallback) {
                    chain.push(fallback.clone());
                }
            }
        }
        fonts
            .families
            .insert(FontFamily::Name(family_name.into()), chain);
    };

    register_weight(&mut fonts, "inter_light", "inter_light");
    register_weight(&mut fonts, "inter_medium", "inter_medium");
    register_weight(&mut fonts, "inter_semibold", "inter_semibold");
    register_weight(&mut fonts, "semibold", "inter_semibold");
    register_weight(&mut fonts, "inter_bold", "inter_bold");
    register_weight(&mut fonts, "inter_extrabold", "inter_extrabold");

    ctx.set_fonts(fonts);
}

/// Apply the GG Sonar dark theme to an egui context.
pub fn apply(ctx: &egui::Context) {
    let mut style = (*ctx.style()).clone();
    style.visuals.dark_mode = true;
    style.visuals.override_text_color = Some(TEXT);
    style.visuals.panel_fill = WINDOW_BG;
    style.visuals.window_fill = SECONDARY_TROUT_20;
    style.visuals.faint_bg_color = PANEL_BG;
    style.visuals.extreme_bg_color = BLACK_SECONDARY_30;
    style.visuals.window_rounding = egui::Rounding::same(CARD_RADIUS);
    style.visuals.menu_rounding = egui::Rounding::same(CONTROL_RADIUS);

    style.visuals.widgets.noninteractive.bg_fill = PANEL_BG;
    style.visuals.widgets.noninteractive.bg_stroke =
        egui::Stroke::new(1.0_f32, SECONDARY_TROUT_20);
    style.visuals.widgets.noninteractive.rounding = egui::Rounding::same(CONTROL_RADIUS);

    style.visuals.widgets.inactive.bg_fill = CONTROL_BG;
    style.visuals.widgets.inactive.weak_bg_fill = CONTROL_BG;
    style.visuals.widgets.inactive.rounding = egui::Rounding::same(CONTROL_RADIUS);

    style.visuals.widgets.hovered.bg_fill = CONTROL_HOVER;
    style.visuals.widgets.hovered.weak_bg_fill = CONTROL_HOVER;
    style.visuals.widgets.hovered.rounding = egui::Rounding::same(CONTROL_RADIUS);

    style.visuals.widgets.active.bg_fill = PRIMARY_PURPLE_50;
    style.visuals.widgets.active.weak_bg_fill = PRIMARY_PURPLE_50;
    style.visuals.widgets.active.rounding = egui::Rounding::same(CONTROL_RADIUS);

    style.visuals.selection.bg_fill = PRIMARY_PURPLE_50;
    style.visuals.selection.stroke = egui::Stroke::new(1.0_f32, PRIMARY_PURPLE_100);

    style.text_styles.insert(egui::TextStyle::Small, font_regular(12.0));
    style.text_styles.insert(egui::TextStyle::Body, font_regular(14.0));
    style.text_styles.insert(egui::TextStyle::Button, font_semibold(12.0));
    style.text_styles.insert(egui::TextStyle::Heading, font_semibold(18.0));
    style.text_styles.insert(
        egui::TextStyle::Monospace,
        egui::FontId::new(12.0, FontFamily::Monospace),
    );

    style.spacing.item_spacing = egui::vec2(8.0, 8.0);
    style.spacing.button_padding = egui::vec2(10.0, 6.0);
    style.spacing.window_margin = egui::Margin::same(0.0);
    ctx.set_style(style);
}

/// Primary accent colour for a channel role.
pub fn role_color(role: Role) -> Color32 {
    match role {
        Role::Master => PRIMARY_PURPLE_100,
        Role::Game => SUPPORT_GREEN_100,
        Role::ChatRender => SUPPORT_BLUE_100,
        Role::Media => PRIMARY_FUCHSIA_100,
        Role::Aux => PRIMARY_VIOLET_100,
        Role::ChatCapture => SUPPORT_ORANGE_100,
    }
}

/// Active sub-nav tab pill background colour for a channel role.
pub fn role_pill_bg(role: Role) -> Color32 {
    match role {
        Role::Master => PRIMARY_PURPLE_50,
        Role::Game => SUPPORT_GREEN_50,
        Role::ChatRender => SUPPORT_BLUE_50,
        Role::Media => PRIMARY_FUCHSIA_50,
        Role::Aux => PRIMARY_VIOLET_50,
        Role::ChatCapture => SUPPORT_ORANGE_50,
    }
}

/// The virtual devices the original routes into.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Role {
    Master,
    Game,
    ChatRender,
    ChatCapture,
    Media,
    Aux,
}

impl Role {
    pub fn title(self) -> &'static str {
        match self {
            Role::Master => "Master",
            Role::Game => "Game",
            Role::ChatRender => "Chat",
            Role::ChatCapture => "Mic",
            Role::Media => "Media",
            Role::Aux => "Aux",
        }
    }

    /// The identifier the original uses in `virtualAudioDevice` and in
    /// its device ids (`Game`, `ChatRender`, `ChatCapture`, `Media`, `Aux`).
    pub fn device_key(self) -> &'static str {
        match self {
            Role::Master => "Master",
            Role::Game => "game",
            Role::ChatRender => "chatRender",
            Role::ChatCapture => "chatCapture",
            Role::Media => "media",
            Role::Aux => "aux",
        }
    }

    /// The caption above each mixer column, from the locale file.
    pub fn subtitle(self) -> &'static str {
        match self {
            Role::Master => "Master",
            Role::Game => "Game",
            Role::ChatRender => "Chat",
            Role::ChatCapture => "Mic",
            Role::Media => "Media",
            Role::Aux => "Aux",
        }
    }

    /// The mixer's five output faders plus the mic in the classic layout.
    pub const COLUMNS: [Role; 6] = [
        Role::Master,
        Role::Game,
        Role::ChatRender,
        Role::Media,
        Role::Aux,
        Role::ChatCapture,
    ];
}

impl From<crate::model::Role> for Role {
    fn from(r: crate::model::Role) -> Self {
        match r {
            crate::model::Role::Master => Role::Master,
            crate::model::Role::Game => Role::Game,
            crate::model::Role::ChatRender => Role::ChatRender,
            crate::model::Role::ChatCapture => Role::ChatCapture,
            crate::model::Role::Media => Role::Media,
            crate::model::Role::Aux => Role::Aux,
        }
    }
}

impl From<Role> for crate::model::Role {
    fn from(r: Role) -> Self {
        match r {
            Role::Master => crate::model::Role::Master,
            Role::Game => crate::model::Role::Game,
            Role::ChatRender => crate::model::Role::ChatRender,
            Role::ChatCapture => crate::model::Role::ChatCapture,
            Role::Media => crate::model::Role::Media,
            Role::Aux => crate::model::Role::Aux,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn configure_fonts_embeds_all_inter_weights_and_styles() {
        let ctx = egui::Context::default();
        configure_fonts(&ctx);
        apply(&ctx);

        let style = ctx.style();
        assert_eq!(style.text_styles.get(&egui::TextStyle::Body), Some(&font_regular(14.0)));
        assert_eq!(style.text_styles.get(&egui::TextStyle::Small), Some(&font_regular(12.0)));
        assert_eq!(style.text_styles.get(&egui::TextStyle::Button), Some(&font_semibold(12.0)));
        assert_eq!(style.text_styles.get(&egui::TextStyle::Heading), Some(&font_semibold(18.0)));

        let _ = ctx.run(Default::default(), |ctx| {
            egui::CentralPanel::default().show(ctx, |ui| {
                for fid in [
                    font_light(12.0),
                    font_regular(14.0),
                    font_medium(13.0),
                    font_semibold(12.0),
                    font_bold(16.0),
                    font_extrabold(18.0),
                    FontId::new(12.0, FontFamily::Name("semibold".into())),
                ] {
                    let galley = ui.fonts(|f| f.layout_no_wrap("Sonar".into(), fid, TEXT));
                    assert!(galley.size().x > 0.0);
                }
            });
        });
    }
}
