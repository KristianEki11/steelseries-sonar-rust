# SteelSeries GG Sonar — Verified UI Specification

> **Evidence Basis:** Every hex color, layout dimension, typography rule, component name, English UI string, and vector path in this specification is derived strictly from:
> - Reference screenshot: `attachments/picture-1.png` (`2892x1799` px captured at `175%` Windows DPI scaling, where `1 CSS px ≈ 1.75 device px`; scale checks confirmed `1.75x` across TitleBar, SideNav, Mixer columns, ChatMix, and controls)
> - Inspected renderer bundles under `app/.inspect/pretty/render/`: `122.js`, `136.js`, `249.js`, `301.js`, `68.js`, `993.js`, and `index.js`
> - Inspected localization table: `C:\Program Files\SteelSeries\GG\localization\en_US.json` (`locale.soundstage.*`)
>
> **Scope Exclusion (from `picture-1.png`):** Red slash annotations in `attachments/picture-1.png` cross out **Engine**, **Moments**, **Aim Tools**, **Giveaways**, **News**, the account avatar (`"D"`), **Discord**, and **Feedback** from the left sidebar. Only **Sonar** (selected) and the bottom **Settings** gear button belong in the target shell.

---

## 1. Verified Color Tokens

### 1.1 Base Theme Palette (`122.js:24003-24140`)

| Token | Hex | Source Citation | Usage |
|---|---|---|---|
| `BRAND_ORANGE` | `#FC4C02` | `122.js:24003-24140`; `picture-1.png` | TitleBar vertical divider, active SideNav left indicator bar |
| `BLACK_PRIMARY_100` | `#232B32` | `122.js:24003-24140`; `index.js:61111-61118` | `App__Content` canvas, Mixer column gaps, fader `PeakContainer` track well, `AppsContainer` cutout, `AppDisplay` pill bg |
| `BLACK_PRIMARY_90` | `#222930` | `122.js:24003-24140` | `StepsModal__ButtonContainer` footer |
| `BLACK_PRIMARY_80` | `#20282E` | `122.js:24003-24140` | — |
| `BLACK_PRIMARY_70` | `#1F262C` | `122.js:24003-24140`; `index.js:42928-43135, 43525` | `ParametricEqualizer` `GridContainer` bg, `SpeakerWheel` outer (`100%`) circle |
| `BLACK_PRIMARY_60` | `#1E242A` | `122.js:24003-24140`; `index.js:43525` | `SpeakerWheel` middle (`72%`) concentric ring |
| `BLACK_PRIMARY_50` | `#1C2228` | `122.js:24003-24140`; `index.js:43525` | `SpeakerWheel` top (`62%`) concentric ring |
| `BLACK_PRIMARY_40` | `#1B2126` | `122.js:24003-24140` | Boosts (`Bass`/`Voice`/`Treble`) center-fill slider track bg |
| `BLACK_PRIMARY_30` | `#1A1F24` | `122.js:24003-24140` | — |
| `BLACK_PRIMARY_20` | `#191D22` | `122.js:24003-24140` | — |
| `BLACK_PRIMARY_10` | `#171C20` | `122.js:24003-24140` | — |
| `BLACK_PRIMARY_5` | `#171B1F` | `122.js:24003-24140` | — |
| `BLACK_PRIMARY_2` | `#161A1E` | `122.js:24003-24140` | — |
| `BLACK_SECONDARY_100` | `#171F24` | `122.js:24003-24140`; `index.js:37755-37806, 39343` | Mixer header bg, `PresetsLabelArea` / `ConfigArea` row bg, `DeviceList__Body` bg, `elevation0` |
| `BLACK_SECONDARY_90` | `#171E23` | `122.js:24003-24140` | — |
| `BLACK_SECONDARY_80` | `#171E22` | `122.js:24003-24140` | — |
| `BLACK_SECONDARY_70` | `#171D22` | `122.js:24003-24140` | — |
| `BLACK_SECONDARY_60` | `#161C21` | `122.js:24003-24140` | — |
| `BLACK_SECONDARY_50` | `#161C20` | `122.js:24003-24140` | — |
| `BLACK_SECONDARY_40` | `#161B1F` | `122.js:24003-24140` | — |
| `BLACK_SECONDARY_30` | `#161A1F` | `122.js:24003-24140`; `index.js:63433-63435` | `WindowChrome__Container` & `TitleBar__Container` bg, active fader & EQ value tooltip bg |
| `SECONDARY_TROUT_100` | `#4E5363` | `122.js:24003-24140` | `SmallToggleButton` off track bg |
| `SECONDARY_TROUT_90` | `#484E5D` | `122.js:24003-24140`; `index.js:33564-33571` | Unmuted `MuteButton` 1px border |
| `SECONDARY_TROUT_80` | `#434956` | `122.js:24003-24140`; `index.js:12073-12125` | `Tabs__Divider` (`2px x 16px` vertical rule after `Mixer`) |
| `SECONDARY_TROUT_70` | `#3E4350` | `122.js:24003-24140` | — |
| `SECONDARY_TROUT_60` | `#383E4A` | `122.js:24003-24140`; `index.js:12073-12125, 39375, 41041` | Disabled tab border (`2px`), `SettingsContainerHeader` divider (`2px`), `DeviceList__StyledDragIndicator` border |
| `SECONDARY_TROUT_50` | `#323943` | `122.js:24003-24140` | — |
| `SECONDARY_TROUT_40` | `#2D343D` | `122.js:24003-24140`; `index.js:33387-33411, 40422, 40446, 41041` | `SubAppHeader__Spacer` divider, Classic mixer fader body bg, `Mixer__ChatMixContainer` bg, `SettingsContainer` card bg, selected `DeviceList` item bg (`39400`) |
| `SECONDARY_TROUT_30` | `#272F37` | `122.js:24003-24140`; `index.js:34011` | `ClassicMasterArea` base before `.classic.main-area` `#2D343D` override; `StreamerArea` base (`33959`) |
| `SECONDARY_TROUT_20` | `#222931` | `122.js:24003-24140`; `index.js:36868, 37755`; `993.js:6821` | `DevicesLabelArea` / `DeviceHeader` row bg, `[≡]` dropdown menu (`Rhe`) bg, `elevation1` |
| `SECONDARY_TROUT_10` | `#1D242A` | `122.js:24003-24140` | — |
| `SECONDARY_TROUT_5` | `#1A2227` | `122.js:24003-24140` | — |
| `SECONDARY_TROUT_2` | `#182025` | `122.js:24003-24140` | — |
| `GREY_PRIMARY_100` | `#D0D9F6` | `122.js:24003-24140` | Primary body/label text, active SideNav tab text, unselected SubNav tab text, `MuteButton` unmuted icon, ChatMix thumb & header, `HeadIcon` headset (`#d0d9f6`), EQ curve |
| `GREY_PRIMARY_90` | `#BDC6E1` | `122.js:24003-24140` | Fader active tooltip text, Spatial `Speaker__StyledTooltip` text (`index.js:43393`) |
| `GREY_PRIMARY_80` | `#ABB4CC` | `122.js:24003-24140` | — |
| `GREY_PRIMARY_70` | `#98A1B7` | `122.js:24003-24140`; `picture-1.png` | `SideNav` unselected text & `Settings` icon, `SubAppHeader` `"Sonar"` H1, `"Apps"` / `"Apps to be routed"` title, `DeviceList__LabelHeader` |
| `GREY_PRIMARY_60` | `#868FA2` | `122.js:24003-24140`; `index.js:43548` | `HeadIcon` face shadow (`#868fa2`) |
| `GREY_PRIMARY_50` | `#737C8D` | `122.js:24003-24140` | — |
| `GREY_PRIMARY_40` | `#616978` | `122.js:24003-24140`; `index.js:63307` | Disabled SubNav tab text, `"Presets"`/`"Devices"` row label, TitleBar window control default icon color, inactive dot in `StreamerArea` |
| `GREY_PRIMARY_30` | `#4E5763` | `122.js:24003-24140` | — |
| `GREY_PRIMARY_20` | `#3C444E` | `122.js:24003-24140` | — |
| `GREY_PRIMARY_10` | `#293239` | `122.js:24003-24140` | Column `SwitchButton` (`24x24` circle) bg, EQ gridlines (`opacity: 0.3`) |
| `GREY_PRIMARY_5` | `#20282E` | `122.js:24003-24140` | — |
| `GREY_PRIMARY_2` | `#1B2328` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_100` | `#F2F4F9` | `122.js:24003-24140`; `68.js:6978` | Vertical fader thumb fill, `SmallToggleButton` thumb, `SmallSquareCheckbox` check, `CircularCheckbox` border/check (`706.js:2307`) |
| `GREY_SECONDARY_90` | `#DCDEE3` | `122.js:24003-24140`; `index.js:63410` | `TitleBar__SteelSeriesLogo` & `GGLogo`, Close button hover icon (`63370`) |
| `GREY_SECONDARY_80` | `#C6C8CD` | `122.js:24003-24140`; `index.js:63307` | Minimize/Maximize hover icon |
| `GREY_SECONDARY_70` | `#B0B3B7` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_60` | `#9A9DA1` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_50` | `#84878B` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_40` | `#6E7176` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_30` | `#585B60` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_20` | `#42464A` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_10` | `#2C3034` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_5` | `#212529` | `122.js:24003-24140` | — |
| `GREY_SECONDARY_2` | `#1A1E22` | `122.js:24003-24140`; `index.js:43393` | `Speaker__StyledTooltip` background |
| `PRIMARY_PURPLE_100` | `#5168F4` | `122.js:24003-24140`; `picture-1.png` | `Master` role primary, TitleBar Min/Max hover bg, Toggle ON track, Checkbox ON bg, Spatial selected speaker, EQ Band 2 |
| `PRIMARY_PURPLE_90` | `#4B60DF` | `122.js:24003-24140`; `68.js:6980` | Fader thumb center notch, ChatMix & Boosts slider active bar, `purpleBrand.enabled` |
| `PRIMARY_PURPLE_80` | `#4558C9` | `122.js:24003-24140` | `purpleBrand.pressed` |
| `PRIMARY_PURPLE_70` | `#3F51B4` | `122.js:24003-24140` | — |
| `PRIMARY_PURPLE_60` | `#39499E` | `122.js:24003-24140` | — |
| `PRIMARY_PURPLE_50` | `#334189` | `122.js:24003-24140`; `picture-1.png` | Active `Mixer` tab pill background (`index.js:51568`), `purpleBrand.disabled` |
| `PRIMARY_PURPLE_40` | `#2E3974` | `122.js:24003-24140` | — |
| `PRIMARY_PURPLE_30` | `#28315E` | `122.js:24003-24140` | — |
| `PRIMARY_PURPLE_20` | `#222A49` | `122.js:24003-24140` | — |
| `PRIMARY_PURPLE_10` | `#1C2233` | `122.js:24003-24140` | — |
| `PRIMARY_PURPLE_5` | `#191E29` | `122.js:24003-24140` | — |
| `PRIMARY_PURPLE_2` | `#171C22` | `122.js:24003-24140` | — |
| `SUPPORT_GREEN_100` | `#02DDBC` | `122.js:24003-24140`; `picture-1.png` | `Game` primary, peak meter safe region, Streamer active routing dot, EQ Band 8 |
| `SUPPORT_GREEN_90` | `#04C9AC` | `122.js:24003-24140`; `index.js:39418` | `DeviceList` `"CURRENT DEVICE"` green dot |
| `SUPPORT_GREEN_50` | `#0C7B6D` | `122.js:24003-24140` | `Game` tab active pill bg (`background.success`) |
| `SUPPORT_GREEN_80..2` | `80:#06B69C`, `70:#08A28C`, `60:#0A8F7D`, `40:#0E685D`, `30:#10544D`, `20:#12413E`, `10:#142D2E`, `5:#152426`, `2:#161E21` | `122.js:24003-24140` | Support green ramp |
| `SUPPORT_BLUE_100` | `#2DB1FC` | `122.js:24003-24140`; `picture-1.png` | `Chat` (`ChatRender`) primary, `text.info`, EQ Band 10 |
| `SUPPORT_BLUE_90` | `#2BA2E6` | `122.js:24003-24140`; `picture-1.png` | Footer `"Get help"` FAQ link text (`picture-1.png`) |
| `SUPPORT_BLUE_50` | `#21658D` | `122.js:24003-24140`; `249.js:11386` | `Chat` tab active pill bg |
| `SUPPORT_BLUE_80..2` | `80:#2893D0`, `70:#2684B9`, `60:#2475A3`, `40:#1F5677`, `30:#1D4761`, `20:#1B384A`, `10:#182934`, `5:#172229`, `2:#161D22` | `122.js:24003-24140` | Support blue ramp |
| `SUPPORT_RED_100` | `#FF5359` | `122.js:24003-24140` | `MuteButton` muted border & icon, peak meter clip (`> -3dB`), Spatial muted speaker, EQ Band 4 |
| `SUPPORT_RED_90` | `#E84D53` | `122.js:24003-24140`; `index.js:63368` | TitleBar Close button hover bg, Preset `1.svg` color (`index.js:35140`) |
| `SUPPORT_RED_50` | `#8A363B` | `122.js:24003-24140` | `forgeColors.background.error` |
| `SUPPORT_RED_80..2` | `80:#D0484D`, `70:#B94247`, `60:#A23C41`, `40:#733136`, `30:#5C2B30`, `20:#45252A`, `10:#2D2024`, `5:#221D21`, `2:#1B1B1F` | `122.js:24003-24140` | Support red ramp |
| `SUPPORT_ORANGE_100` | `#FAA630` | `122.js:24003-24140`; `picture-1.png` | `Mic` (`ChatCapture`) primary, peak meter `-6dB..-3dB`, EQ Band 6 |
| `SUPPORT_ORANGE_90` | `#E3982E` | `122.js:24003-24140`; `index.js:35175` | Preset `3.svg` color |
| `SUPPORT_ORANGE_50` | `#886027` | `122.js:24003-24140` | `Mic` tab active pill bg (`background.warning`) |
| `SUPPORT_ORANGE_80..2` | `80:#CC8A2C`, `70:#B67C2B`, `60:#9F6E29`, `40:#715225`, `30:#5A4423`, `20:#443622`, `10:#2D2820`, `5:#21211F`, `2:#1B1D1E` | `122.js:24003-24140` | Support orange ramp |
| `PRIMARY_FUCHSIA_100` / `_50` | `#FF53B0` / `#802A58` | `122.js:24003-24140`; `249.js:11391`; `picture-1.png` | `Media` primary / active tab pill bg; Band 3 (`#FF53B0`) |
| `PRIMARY_VIOLET_100` / `_50` | `#8F51F4` / `#48297A` | `122.js:24003-24140`; `249.js:11397`; `picture-1.png` | `Aux` primary / active tab pill bg; Band 1 (`#8F51F4`); Preset `5.svg` (`35209`) |
| `PRIMARY_TANGERINE_100` | `#FF7C53` | `122.js:24003-24140` | EQ Band 5 marker |
| `PRIMARY_LIME_100` | `#ADFA30` | `122.js:24003-24140` | EQ Band 7 marker |
| `PRIMARY_CYAN_100` | `#2DEFFC` | `122.js:24003-24140` | EQ Band 9 marker |
| `PINK_PRIMARY_100` / `_2` | `#F297C0` / `#050304` | `122.js:24003-24140` | Pink ramp endpoints |
| Preset `2.svg` / `4.svg` | `#E6704B` / `#E64B9F` | `index.js:35156`, `35193` | Built-in preset icon foreground colors |

### 1.2 `forgeColors` Semantic Tokens (`122.js:16810-16878`)

- **Strokes (`122.js:16810-16878`):** `border`: `#FFFFFF1a` (`rgba(255,255,255,0.10)`), `divider`: `#FFFFFF0f` (`rgba(255,255,255,0.06)`).
- **Backgrounds (`122.js:16810-16878`):** `elevation0`: `#171F24`, `elevation1`: `#222931`, `elevation2`: `#2D343D`, `success`: `#0C7B6D`, `warning`: `#886027`, `error`: `#8A363B`, `info`: `#17597E`.
- **Text (`122.js:16810-16878`):** `primary`: `#D0D9F6`, `secondary`: `#98A1B7`, `tertiary`: `#616978`, `success`: `#02DDBC`, `warning`: `#FAA630`, `error`: `#FF5359`, `info`: `#2DB1FC`, `onCTA`: `#FFF`.
- **Interactive Button States (`122.js:16810-16878`):**
  - `purpleBrand` (`122.js:16810-16878`): `enabled #4B60DF`, `hover #5168F4`, `pressed #4558C9`, `disabled #334189`
  - `orangeBrand` (`122.js:16810-16878`): `enabled #D64309`, `hover #FF5718`, `pressed #BB3C0C`, `disabled #54210E`
  - `transparent` (`122.js:16810-16878`): `enabled #FFFFFF14`, `hover #FFFFFF1F`, `pressed #FFFFFF33`, `disabled #FFFFFF0A`, `border #FFFFFF59`
  - `error` (`122.js:16810-16878`): `enabled #B94247`, `hover #D0484D`, `pressed #A23C41`, `disabled #5C2B30`
  - `control` (`122.js:16810-16878`): `enabled #D0D9F6`, `disabled #616978`
- **Extended Accents (`122.js:16810-16878`):** `aquamarine #1E8B76` (ChatMix Left Gamepad), `royalBlue #4271FF` (ChatMix Right Chat), `electricRed #E8315D`, `hotOrange #CE580B`, `neonYellow #AC8E17`, `limeGreen #5D881A`, `skyBlue #2185B0`, `vividPurple #AF41FF`, `neonPink #E411B3`, `cyberMagenta #EE0C87`.

### 1.3 Channel Role Color Mapping (`249.js:11374-11427`, `index.js:38382`, `index.js:51566-51626`)

| Tab / Column | Role ID | Header & Icon Color (`primary`) | Active Tab Pill Bg (`secondary`) | Pixel Check (`picture-1.png`) | Behavior |
|---|---|---|---|---|---|
| **Mixer / MASTER** (`index.js:38382, 51567-51575`) | `Master` | `#5168F4` (`PRIMARY_PURPLE_100`) | `#334189` (`PRIMARY_PURPLE_50`) | `#5168F4` / `#334189` (`picture-1.png`) | `withRightDivider: true` (`2px x 16px` `#434956`, `index.js:12073-12125`) |
| **Game / GAME** (`249.js:11374-11427`) | `Game` | `#02DDBC` (`text.success`) | `#0C7B6D` (`background.success`) | `#02DDBC` (`picture-1.png`) | Always visible when Sonar enabled |
| **Chat / CHAT** (`249.js:11374-11427`) | `ChatRender` | `#2DB1FC` (`text.info`) | `#21658D` (`SUPPORT_BLUE_50`) | `#2DB1FC` (`picture-1.png`) | Always visible when Sonar enabled |
| **Media / MEDIA** (`249.js:11374-11427`) | `Media` | `#FF53B0` (`PRIMARY_FUCHSIA_100`) | `#802A58` (`PRIMARY_FUCHSIA_50`) | `#FF53B0` (`picture-1.png`) | `hideOnDisabled: true` (shows disabled outlined tab pill when disabled) |
| **Aux / AUX** (`249.js:11374-11427`) | `Aux` | `#8F51F4` (`PRIMARY_VIOLET_100`) | `#48297A` (`PRIMARY_VIOLET_50`) | `#8F51F4` (`picture-1.png`) | `hideOnDisabled: true` (shows disabled outlined tab pill when disabled) |
| **Mic / MIC** (`249.js:11374-11427`) | `ChatCapture` | `#FAA630` (`text.warning`) | `#886027` (`background.warning`) | `#FAA630` (`picture-1.png`) | Input channel (`isMic: true`), separated visually before column 6 |

---

## 2. Window, Shell & Typography Geometry

### 2.1 Typography (`136.js:15539-15613`, `122.js:18305-18319`)

Font family: `"Inter"`.

| Token | Short | Weight | Size / Line-Height (CSS px) | Letter Spacing | Transform | Typical Use |
|---|---|---|---|---|---|---|
| `h1` | `G7` | `800` | `32px / 40px` | `0.25px` | none | Splash / hero titles |
| `h2` | `lR` | `600` | `24px / 32px` | `0` | none | Modal headers |
| `h3` | `Wg` | `600` | `20px / 24px` | `0.15px` | none | Section headers |
| `subtitle1` | `QC` | `600` | `18px / 24px` | `0.15px` | none | `SubAppHeader` (`"Sonar"`) |
| `subtitle2` | `vm` | `600` | `16px / 22px` | `0.1px` | none | Sub-nav tabs (`Mixer`, `Game`...), Mixer column headers (`MASTER`, `GAME`...) |
| `subtitle3` | `eO` | `600` | `14px / 20px` | `0.1px` | none | Settings section titles, DeviceList headers (uppercase) |
| `body1` | `mP` | `400` | `14px / 20px` | `0` | none | Standard body copy |
| `body2` | `p1` | `400` | `12px / 18px` | `0.25px` | none | Compact body copy / descriptions |
| `button1` | `qP` | `600` | `14px` | `1.25px` | `uppercase` | Medium CTA buttons (`40px` tall) |
| `button2` | `ZD` | `600` | `12px / 16px` | `1.25px` | `uppercase` | Small CTA buttons (`32px` tall) |
| `label` | `VH` | `300` | `12px / 16px` | `0.25px` | none | `"Apps"` / `"Apps to be routed"`, `"Presets"` / `"Devices"` labels (uppercase) |
| `caption` | `Bt` | `600` | `10px / 14px` | `0.75px` | `uppercase` | `"CHATMIX"`, routed app pills, small tags |

### 2.2 Window Chrome & Top GG Bar (`index.js:63300-63435`, `picture-1.png`)

- **Root Grid (`WindowChrome__Container`, `index.js:63433-63435`):** `grid-template-rows: auto minmax(0, 1fr)`, background `#161A1F` (`BLACK_SECONDARY_30`).
- **TitleBar (`TitleBar__Container`, `index.js:63404-63421`):**
  - Height: **`32px`** (`picture-1.png`: `56px / 1.75 = 32px`, `y=0..55`), background `#161A1F`.
  - Left Logo Group (`LogoContainer`, `index.js:63408-63420`): `display: flex; align-self: flex-start; padding-top: 10px; padding-left: 15px`.
    - `SteelSeriesLogo` (`Xn.bt` SVG, `index.js:63410`): `height: 12px; width: auto`, color `#DCDEE3` (`GREY_SECONDARY_90`).
    - `VerticalDivider` (`index.js:63414`): `width: 1px; height: 16px; margin: -2px 8px 0`, color `#FC4C02` (`BRAND_ORANGE`).
    - `GGLogo` (`Xn.GG` SVG, `index.js:63416`): `height: 12px; width: auto`, color `#DCDEE3` (`GREY_SECONDARY_90`).
  - Right Window Controls (`BaseControl`, `index.js:63300-63389`): `width: 48px; height: 100%; background: transparent`. Icons in `#616978` (`GREY_PRIMARY_40`).
    - **Minimize (`_`) / Maximize / Restore (`index.js:63305-63355`):** hover background `#5168F4` (`PRIMARY_PURPLE_100`), hover icon `#C6C8CD` (`GREY_SECONDARY_80`).
    - **Close (`×`, `index.js:63368-63375`):** hover background `#E84D53` (`SUPPORT_RED_90`), hover icon `#DCDEE3` (`GREY_SECONDARY_90`).

### 2.3 Left Sidebar (`SideNav`, `index.js:60482-61118`, `122.js:32166`, `picture-1.png`)

- **Shell Grid (`App__Container`, `index.js:61090-61098`):** `grid-template-columns: 80px 1fr` (`sidebarNarrowWidth = 80px`, `122.js:32166`).
- **Sidebar Rail (`SideNav__Container`, `index.js:60952-60988`):**
  - Outer width: **`80px`** (`picture-1.png`: `140px / 1.75 = 80px`, `x=14..153`), `padding: 4px` (resulting in **`72px` inner column width**), background `#171F24` (`elevation0`).
  - **Nav Item (`SideNav__NavItem` / `Tab__Container`, `index.js:60482-60546`):** height **`72px`**, `margin-bottom: 4px`, `padding: 2px`, `gap: 2px`, `border-radius: 4px`. Label font: `10px`, weight `400`, letter-spacing `0.25px`.
    - **Active (`Sonar`, `SoundStageTab`, `index.js:60719-60755`):** background `#FFFFFF14` (`transparent.enabled`), text `#D0D9F6` (`GREY_PRIMARY_100`), left accent bar **`4px` wide** in `#FC4C02` (`BRAND_ORANGE`, `picture-1.png` `x=21..27`, `y=198..319` = `~70px` tall). Logo container `width: 68px`, `SoundStageTab__Logo` SVG `height: 22px` (concentric arcs icon `36907`). Label: `"Sonar"`.
    - *(Note: No other top nav tabs are rendered per `picture-1.png` red-slash exclusions.)*
  - **Bottom Footer (`SideNav__FooterNav`, `index.js:60898-60931`):** `padding: 12px 0; gap: 4px`.
    - **Settings Button (`SettingsButton`):** `40px x 40px` square button centered horizontally, icon `SettingsOutlined` (`width: 16px`), color `#98A1B7` (`GREY_PRIMARY_70`, `picture-1.png` `y=1564..1746`). Clicking opens GG **Settings** view (`Sonar > Shortcuts` / `Overlays`).

### 2.4 Sonar Workspace Header, Sub-Nav & Footer (`index.js:12073-12125, 33387-33411, 50915-50983, 51475-51756`, `picture-1.png`)

- **Main Content Area (`App__Content`, `index.js:61111-61118`):** `margin-left: 24px` (`picture-1.png`: `42px / 1.75 = 24px`), background `#232B32` (`BLACK_PRIMARY_100`).
- **Top SubApp Header (`SubAppHeader`, `index.js:33387-33411`):**
  - `padding: 24px 0`.
  - Title `"Sonar"` (`h1`, `subtitle1` `18px/24px` weight `600`, color `#98A1B7`, `margin-bottom: 24px`; `picture-1.png` `y=106..128`).
  - Divider (`SubAppHeader__Spacer`): `width: calc(100% - 24px); height: 2px; background: #2D343D` (`SECONDARY_TROUT_40`; `picture-1.png` `y=182..185`).
- **Sub-Navigation Row (`SoundStage__Container`, `index.js:50915-50983, 51475-51500`):**
  - Container width: `calc(100% - 24px)`.
  - `TabsHeader__StyledTabHeader`: `height: 32px; padding-bottom: 16px` (`box-sizing` places `32px` active pills vertically aligned with the `[≡]` button).
  - **Tab List (`Tabs__Container`, `index.js:12073-12125`):** `gap: 24px`.
    - **Tab Pill (`Tabs__StyledTab`):** `subtitle2` (`16px/22px` `600`), `padding: 6px 8px`, `border-radius: 4px`.
      - Selected (`index.js:51567-51626`, `picture-1.png`): role `primary` text color & role `secondary` pill bg (e.g., `Mixer` = `#5168F4` text on `#334189` bg).
      - Unselected (`index.js:12073-12125`, `picture-1.png`): `#D0D9F6` (`GREY_PRIMARY_100`) text on transparent bg.
      - Disabled channel (`index.js:12073-12125`): `#616978` (`GREY_PRIMARY_40`) text, `border: 2px solid #383E4A` (`SECONDARY_TROUT_60`), `padding: 4.4px 6.4px`.
    - **Divider (`Tabs__Divider`, `index.js:12073-12125`):** placed after `Mixer` (`withRightDivider: true`), `width: 2px; height: 16px; background: #434956` (`SECONDARY_TROUT_80`).
    - Tab order: **`Mixer` | `Game` `Chat` `Media` `Aux` `Mic`** (localized via `en_US.json` / tab IDs; note `"Mic"` = `locale.soundstage.virtualAudioDevice.mic`).
  - **Right Menu Button (`[≡]`, `index.js:50975-50983`):** SteelForge `Button` `OUTLINE` (`background: transparent`, `1px solid #FFFFFF59`, `#D0D9F6` icon), `SMALL` (`32px x 32px`), `MenuOutlined` icon (`51521`; `picture-1.png`: `x=2794..2850`, `y=242..290`).
  - **Overflow Menu (`Rhe`, `993.js:6821-6841`):** `width: 256px`, background `#222931` (`SECONDARY_TROUT_20`), `padding: 8px`, `border-radius: 4px`. Contains:
    1. `"Streamer mode"` toggle (`locale.soundstage.mode.stream`, tooltip `locale.soundstage.mode.switch.tooltip`)
    2. `"Settings"` (`Device Manager` / Sonar settings)
    3. `"FAQ"`
    4. `"Tutorial Streamer Mode"` (`locale.soundstage.mode.tutorial.stream`, visible in Streamer mode)
    5. `"Turn off Sonar"` / `"Turn on Sonar"` (`locale.soundstage.turnOffSonar` / `turnOnSonar`)
- **Footer (`SoundStage__FaqLink`, `index.js:51497-51500, 51749-51756`):**
  - `margin-top: 30px; padding-bottom: 10px`.
  - Copy: `"Having any issues?"` (`#D0D9F6`) + space + `"Get help"` link (`#2BA2E6` in `picture-1.png`).

---

## 3. Classic Mixer 6-Column Grid (`index.js` + `68.js` + `993.js` + `picture-1.png`)

### 3.1 Grid Layout & Outer Proportions

- **Page Container (`Mixer__MixerPageContainer`, `index.js:40417`):** `height: 598px; min-height: 538px`.
- **Grid (`Mixer__MixerContainer`, `index.js:40420`):** `display: grid; grid: 1fr 0fr / repeat(7, auto); width: min-content; flex: 1; gap: 3px`.
  - Column gaps expose `#232B32` (`BLACK_PRIMARY_100`, `5px` in `picture-1.png`).
  - Vertical separator (`2px` line + `3px` gaps on each side = `~14px` in `picture-1.png`) sits in slot 6 separating output channels (`MASTER`, `GAME`, `CHAT`, `MEDIA`, `AUX`) from the `MIC` input column.
- **Column Widths:**
  - **`MASTER` (`MasterMixer__Container`, `index.js:38375`):** fixed `min-width: 210px; max-width: 210px` (`picture-1.png`: `x=196..563`, `368px / 1.75 = 210.3px`).
  - **Channels `GAME`, `CHAT`, `MEDIA`, `AUX`, `MIC` (`Mixer__Container`, `index.js:37658`):** fixed `min-width: 177px; max-width: 177px` (`picture-1.png`: `310px / 1.75 = 177.1px`).
  - Vertical row gap inside each column card in Classic (`StandardPanel`, `index.js:37658, 38375`, `122.js:24003-24140`): `gap: 1px` (`0px` in inline Editor mode, exposing `#232B32` hairline dividers between Header, Presets, Devices, and Fader Area).

### 3.2 Row 1 — Column Header (`index.js:37658-37735, 38375-38450`, `122.js:24003-24140`)

- Background: `#171F24` (`BLACK_SECONDARY_100`, `122.js:24003-24140`).
- Minimum height: **`39px`**.
- Content alignment: `padding: 0 44px 0 10px` (Master icon container `width: 18px`), `gap: 10px` between icon and uppercase label.
- **Icon & Label (`249.js:11374-11427`, `index.js:38382`, `picture-1.png`):** Role-colored (`#5168F4` `MASTER`, `#02DDBC` `GAME`, `#2DB1FC` `CHAT`, `#FF53B0` `MEDIA`, `#8F51F4` `AUX`, `#FAA630` `MIC`), typography `subtitle2` (`16px`, weight `600`, uppercase). Clicking a channel header navigates directly to that channel's tab (`index.js:37717`).
- **Right Action Button (`SwitchButton`, `index.js:37723-37728`, `122.js:24003-24140`):** `24px x 24px` circular button anchored `right: 10px`, background `#293239` (`GREY_PRIMARY_10`), icon color `#D0D9F6` (`12px x 12px` gear `O0.L6` in Standard mode, `12px x 12px` close `O0.w0` when toggled to inline Editor panel). Disabled with tooltip on `MASTER` if required render/capture devices are not routed (`index.js:38410-38448`).

### 3.3 Row 2 — Presets Row & Row 3 — Devices Row (`index.js:36868-36930, 37755-37806`, `122.js:24003-24140`)

- **Row 2 (`Presets`):** height **`32px`**, background `#171F24` (`BLACK_SECONDARY_100`, `index.js:37755-37806`).
  - **`MASTER` column (`MasterStandardPanel__PresetsLabelArea`, `index.js:37755-37806`):** shows static uppercase `label` `"PRESETS"` (`12px`, weight `300`, `#616978`, `margin-left: 8px`).
  - **Channel columns (`StandardPanel__ConfigArea`):** `padding: 0 10px`; contains clickable preset selector dropdown showing active preset icon + preset name (e.g., `"Default"` / `"Valorant"` / `"Voice"`).
- **Row 3 (`Devices`):** height **`32px`**, background `#222931` (`SECONDARY_TROUT_20`, `index.js:37755-37806`).
  - **`MASTER` column (`MasterStandardPanel__DevicesLabelArea`, `index.js:37755-37806`):** shows static uppercase `label` `"DEVICES"` (`12px`, weight `300`, `#616978`, `margin-left: 8px`) plus optional device-linking indicator/tooltip (`locale.soundstage.mixer.linkAll.tooltip.On/Off`).
  - **Channel columns (`DeviceHeader` / `DeviceLabelArea`):** shows physical endpoint dropdown with active device name or `"No device selected"` (`locale.soundstage.mixer.noDeviceSelected`), overflow badge (`"#NUMBER# more..."`), wireless status indicator, and device-switching popup / Device Manager trigger.

### 3.4 Row 4 — Fader Body, Track, Thumb & Mute Button (`index.js:33478-33596, 34011, 40422`, `68.js:6961-7002`)

- **Body Container:** background `#2D343D` (`SECONDARY_TROUT_40`, `index.js:40422`), `border-radius: 0 0 4px 4px`, `padding: 24px 10px 10px 10px`, `gap: 15px` (`padding-top: 24px` in `ClassicMasterArea`).
  - Columns spanning rows 1–2 (`MASTER`, `MEDIA`, `AUX`, `MIC`): bottom edge aligns with the bottom of the `CHATMIX` row (columns `GAME` and `CHAT` terminate above `CHATMIX`). `MIC` omits the `Apps` cutout box and gives its vertical fader the remaining column height.
- **Vertical Fader Track (`VolumeSlider` / `MultiRangeSlider` + `PeakMeter`, `index.js:33478-33508`, `68.js:6961-7002`):**
  - Track well (`PeakContainer`): width **`6px`** (`picture-1.png`: `10px / 1.75 = 5.7px`), `height: 100%`, `border-radius: 2px`, background `#232B32` (`BLACK_PRIMARY_100`).
  - Live peak bar inside track (`122.js:24003-24140`, `68.js:6961-7002`): green `#02DDBC` below `-6 dB`, amber `#FAA630` from `-6 dB` to `-3 dB`, red `#FF5359` above `-3 dB`.
  - Range: `0..100` (`min: 0`, `max: 100`, `step: 1`, `invert: true`).
- **Vertical Thumb (`68.js:6978-6993`, `122.js:24003-24140`, `picture-1.png`):**
  - Size: **`16px` wide × `22px` tall** (`picture-1.png`: `28px x 38px`, `1.75x`).
  - Fill (`68.js:6978-6993`): `#F2F4F9` (`GREY_SECONDARY_100`), `border-radius: 2px`, `box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25)`.
  - Inner horizontal center notch: **`10px` wide × `2px` tall**, `#4B60DF` (`PRIMARY_PURPLE_90`, `picture-1.png` `y=571..573`).
  - Active drag/hover tooltip (`68.js:6961-7002`, `122.js:24003-24140`): `min-width: 45px; height: 20px; border-radius: 4px`, background `#161A1F` (`BLACK_SECONDARY_30`), text `#BDC6E1` (`GREY_PRIMARY_90`).
- **Mute Button (`MuteButton__StyledMuteButton`, `index.js:33564-33571`):**
  - Size: **`26px x 26px`** (`picture-1.png`: `45px x 40px` footprint with DPI/border), `border-radius: 4px`, background `transparent`.
  - **Unmuted (`index.js:33564-33571`):** `1px solid #484E5D` (`SECONDARY_TROUT_90`) border (hover `#D0D9F6`), icon `Xn.fS` (`11x12` speaker+wave) in `#D0D9F6`.
  - **Muted (`index.js:33564-33571`):** `1px solid #FF5359` (`SUPPORT_RED_100`) border, icon `Xn.K9` (`15x12` speaker+X) in `#FF5359`.

### 3.5 Row 5 — `Apps to be routed` / `Apps` Boxes (`index.js:33705-33938`, `picture-1.png`)

- Present at bottom of `MASTER` (title: `"Apps to be routed"`, `locale.soundstage.mixer.appsToBeRouted`) and `GAME`, `CHAT`, `MEDIA`, `AUX` (title: `"Apps"`, `locale.soundstage.mixer.apps`). Absent in `MIC`.
- **Outer (`AppContainer`, `index.js:33913-33938`):** `width: 91%`, `padding: 0 8px 8px 8px`. Header uses `label` (`12px` light `#98A1B7`).
- **Inner Cutout (`AppsContainer` / `ApplicationsContainer`):** background `#232B32` (`BLACK_PRIMARY_100`), `border-radius: 4px`, `height: 90px` inner list (`picture-1.png`: `~106px` total cutout height), `margin-top: 5px`, `padding: 3px 0 8px 8px`, supports drag-and-drop app reassignment.
- **Routed App Pills (`AppDisplay`, `index.js:33705-33707`):** `height: 10px` inner + `5px` vertical/horizontal padding (`~20px` pill height), `border-radius: 4px`, background `#232B32`, role-colored `caption` text + optional warning/info icon (`locale.soundstage.deviceRouting.infoTooltip` / `warningTooltip`).

### 3.6 ChatMix Bar (`Mixer__ChatMixContainer`, `index.js:40446-40453`, `993.js:1099-1129`, `picture-1.png`)

- **Placement:** `grid-area: 2 / 2 / span 1 / span 2` — spans directly beneath `GAME` and `CHAT` (`357px` total width including `3px` center gap).
- **Dimensions & Surface:** `height: 50px` (`picture-1.png`: `88px / 1.75 = 50.3px`), `padding: 0 15px`, `border-radius: 0 0 8px 8px`, background `#2D343D` (`SECONDARY_TROUT_40`).
- **Header (`ChatMix__Header`, `index.js:40446-40453`, `122.js:24003-24140`):** `"CHATMIX"` (`caption` `10px` `600` uppercase, `#D0D9F6`).
- **Horizontal Slider Row:**
  - **Left Icon (`index.js:40446-40453`, `122.js:16810-16878`, `picture-1.png`):** `20px x 20px` Gamepad (`30377` `SportsEsportsOutlined`) in `#1E8B76` (`forgeColors.accent.aquamarine`).
  - **Track (`Qo`, `993.js:1099-1129`, `picture-1.png`):** `height: 6px`, pill rounded, `#232B32` / dark base track with `#4B60DF` (`purpleBrand.enabled`) fill expanding symmetrically from center `0` toward active side; thumb `#D0D9F6` circular/pill knob (`~24px` wide in `picture-1.png` `x=860..901`).
  - **Right Icon (`index.js:40446-40453`, `122.js:16810-16878`, `picture-1.png`):** `20px x 20px` Chat bubble with sound bars (`75574`) in `#4271FF` (`forgeColors.accent.royalBlue`).
  - Disabled tooltips (`en_US.json`): `"Please select same playback device for Game and Chat to use ChatMix"` / `"Please select a playback device to use ChatMix"` / `"Please use your hardware dial to control ChatMix"`.

---

## 4. Streamer Mode & Per-Channel Tab Specs

### 4.1 Streamer Mode Mixer (`index.js:34241-34420`)

Toggled via the `[≡]` menu (`"Streamer mode"`, `locale.soundstage.mode.stream`).
- **Dual-Fader Column (`StreamerArea`, `index.js:33959, 34241-34420`):** replaces the single fader in each column (`MASTER`, `GAME`, `CHAT`, `MEDIA`, `AUX`, `MIC`) with **two parallel faders** (`padding: 20px 10px 16px 10px`, `column-gap: 23%`, background `#2D343D` via `Mixer`, `#272F37` inner base):
  - **Left (`monitor-slider` / `monitor-mute`, `index.js:34350-34400`, `122.js:24003-24140`):** **Personal Mix** (`locale.soundstage.mode.dropdown.monitor`), topped by `Headphone` icon (`rJ` active / `cJ` disabled `24x24` viewBox) and `10x10` status dot (`#02DDBC` active, `#616978` inactive).
  - **Right (`stream-slider` / `stream-mute`, `index.js:34350-34400`, `122.js:24003-24140`):** **Stream Mix** (`locale.soundstage.mode.dropdown.stream`), topped by `Stream` concentric sound-wave icon (`uJ` active / `pJ` disabled `24x24` viewBox) and `10x10` status dot (`#02DDBC` / `#616978`).
  - Includes Stream Monitoring / Loopback button (`StreamMonitoringButton__LoopbackButton`, tooltip `"Listen to what your audience hears"`).
- **Per-Channel Streamer Routing (`locale.soundstage.redirection.*`):**
  - Checkboxes at top of channel controls: `"Add to personal mix"` and `"Add to stream mix"`.
  - **Audio port** selector (Alias Pro wired output): `"Audio port"` -> `"Headphone out"` / `"Line out"`.

### 4.2 Per-Channel Tab Anatomy (`index.js:41041-41049, 49695-49732`)

All 5 channel tabs (`Game`, `Chat`, `Media`, `Aux`, `Mic`) share a common structure:
1. **Top VAD Header (`Gge`, `index.js:49698-49732`):**
   - Preset picker card (`browse`, current preset badge, quick favorite pills, QuickSet info `"Game-Ready Audio, Every Time!"`, `Favorite` / `Unfavorite`, `My presets`, `SteelSeries`, `Community presets`).
   - Browse Preset Modal (`Age`): search field, filter tabs (`All`, `SteelSeries`, `Favorites`, `My presets`), grid tiles.
2. **Primary DSP Card (`SettingsContainer`, `index.js:41041-41049`):**
   - Surface `#2D343D` (`SECONDARY_TROUT_40`, `index.js:41041-41049`, `122.js:24003-24140`), `border-radius: 4px`.
   - Top Bar (`SettingsContainerHeader`, `index.js:41041-41049`): `height: 86px`, bottom divider `2px solid #383E4A` (`SECONDARY_TROUT_60`).
   - Two-Column Lower Grid (`SettingsRowContainer`): `grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px`, sub-cards `min-height: 164px`.

### 4.3 Parametric Equalizer (`Game`, `Chat`, `Media`, `Aux`, `Mic`; `index.js:41350-42777, 42928-43135`)

- **Container (`GraphArea` & `GridContainer`, `index.js:42928-43135`, `122.js:24003-24140`):** `padding: 20px`; graph canvas bg `#1F262C` (`BLACK_PRIMARY_70`), height **`344px`**.
- **Axes & Grid:**
  - **Y-Axis (Gain dB):** visible bounds `-13.75 dB` to `+13.75 dB`, interactive range `-12 dB` to `+12 dB`, horizontal ticks at `-12, -6, 0, +6, +12`.
  - **X-Axis (Frequency Hz, log scale):** visible bounds `50/3 Hz` (~16.67 Hz) to `24000 Hz`, usable range `20 Hz` to `20000 Hz`, ticks labeled: `20Hz`, `50Hz`, `100Hz`, `200Hz`, `500Hz`, `1kHz`, `2kHz`, `5kHz`, `10kHz`, `20kHz`.
  - **Gridlines (`index.js:42928-43135`, `122.js:24003-24140`):** `#293239` (`GREY_PRIMARY_10`) at `opacity: 0.3`.
  - **Frequency Zone Labels (`en_US.json`):** `Sub Bass`, `Bass`, `Low Mids`, `Mid Range`, `Upper Mids`, `Highs`.
- **Curves & Band Markers (`index.js:42362-42422`):**
  - `globalGainLine` (`index.js:42367-42371`): `#D0D9F6`, transparent fill.
  - `bandMarkerGainColorZone` / `bandMarkerGainLine`: active selected band response curve + 5% opacity fill under curve.
  - Up to **10 Band Markers (`bandMarkers`, `index.js:42396-42402`, `122.js:24003-24140`):** circle radius `a`, hit stroke `2*a`, 10 distinct colors in band index order:
    `#8F51F4` (1), `#5168F4` (2), `#FF53B0` (3), `#FF5359` (4), `#FF7C53` (5), `#FAA630` (6), `#ADFA30` (7), `#02DDBC` (8), `#2DEFFC` (9), `#2DB1FC` (10) (`122.js:24003-24140`).
  - **Q Handles (`qHandles`):** horizontal bar height `0.4*a` + two circles radius `0.6*a`.
  - **EQ Tooltip (`index.js:42928-43135`, `122.js:24003-24140`):** height `69px`, `border-radius: 4px`, bg `#161A1F`, text `#BDC6E1`. Shows `Band #N`, Frequency (`Hz`/`kHz`), Gain (`dB`), `Q Factor`, and `Filter Type` (`PEAKING EQ`, `LOW SHELVING`, `HIGH SHELVING`, `LOW PASS`, `HIGH PASS`, `BAND PASS PEAK 0dB`, `BAND PASS PEAK Q`, `ALL PASS`, `NOTCH FILTER`, `BYPASS`).
- **Boosts & General Gain (`en_US.json`, `index.js:41346, 43000-43030`, `122.js:24003-24140`):**
  - **Volume boost** (`locale.soundstage.generalGain.label`), **Bass** (`bassBoost`), **Voice** (`voiceClarity`), **Treble** (`trebleBoost`): range `-12 dB .. +12 dB`, center-zero slider track `#1B2126` (`BLACK_PRIMARY_40`) with `#4B60DF` (`PRIMARY_PURPLE_90`) center-anchored fill (`122.js:24003-24140`).
  - **Test Audio Sample Player (`audioSamplePlayer`):** `"Test"` with sample presets (`Gaming`, `Communication`, `Communication + noise`, `Movie`, `Music`, `Spatial`) and Play/Pause button.

### 4.4 Spatial Audio (`Game` & Output Channels; `index.js:43224-43610`, `en_US.json`)

- **Header:** `"Spatial Audio"` toggle + form-factor selector (`"Headphone mode"` / `"Speaker mode"`, disabled tooltip when real surround hardware is selected: `"Disabled while using a device with real surround system"`).
- **8-Speaker Radial Diagram (`SpeakerWheel`):**
  - Three concentric circular rings (`border-radius: 50%`, `index.js:43525-43530`):
    - Outer (`bottom`, `100%`): `#1F262C` (`BLACK_PRIMARY_70`, `index.js:43530`)
    - Middle (`middle`, `72%`): `#1E242A` (`BLACK_PRIMARY_60`, `index.js:43530`)
    - Top (`top`, `62%`): `#1C2228` (`BLACK_PRIMARY_50`, `index.js:43530`)
  - Center icon: `SpeakerWheel__StyledHeadIcon` (`26px x 26px`, viewBox `0 0 26 22`, `#D0D9F6` headset + `#868FA2` silhouette, `index.js:43531-43595`).
  - **7 Interactive Speakers (`Speaker` `18x18` SVG rotated per angle; `subWoofer` excluded from radial wheel):**
    - `center`: `[-15deg .. 15deg]` (`top` tooltip)
    - `frontLeft`: `[15deg .. 60deg]` (`left` tooltip)
    - `frontRight`: `[-60deg .. -15deg]` (`right` tooltip)
    - `sideLeft`: `[60deg .. 120deg]` (`left` tooltip)
    - `sideRight`: `[-120deg .. -60deg]` (`right` tooltip)
    - `rearLeft`: `[120deg .. 180deg]` (`left` tooltip)
    - `rearRight`: `[-180deg .. -120deg]` (`right` tooltip)
  - Speaker states (`jne`, `index.js:43282-43395`): `idle` (`#D0D9F6`), `selected` (`#5168F4` border + 20% halo + persistent `"#1A1E22"` tooltip), `muted` (`#FF5359` border, speaker & X).
- **Sliders:** `"Tuning "` (`reverbGainDB`, range `-12..0 dB`, endpoints `"Performance"` .. `"Immersion"`) and `"Distance"` (range `0..12`).

### 4.5 Channel-Specific Processing Panels & Shared Controls

- **Chat Tab (`ChatRender`):** EQ + `"Volume boost"` + `"Clearcast AI noise cancellation"` (`Min`..`Max` slider, tooltip mentions de-reverb) + `"Smart Volume"`.
- **Media / Aux Tabs:** EQ + `"Volume boost"` + `"Spatial Audio"` + `"Smart Volume"`.
- **Mic Tab (`ChatCapture`):**
  - Top quick record/loopback strip (`"Record"`, `"Stop recording"`, `"Play"`, `"Pause"`).
  - EQ + `"Volume boost"`.
  - `"Clearcast AI noise cancellation"` (`Min`..`Max` slider) & Noise Reduction (`Noise gate` + `"Automatically compute the threshold for the noise gate effect."`).
  - `"Compressor"` (`volumeStabilizer.label`, impact slider).
  - `"ECHO CANCELLATION"` (`aec.settingOn` / `settingOff`).
  - `Sidetone` (where supported by hardware).
- **Shared Controls:**
  - `SmallToggleButton` (`993.js:13663`, `122.js:27658-27705`): `36px x 20px`, `16px x 16px` (`border-radius: 8px`) circular thumb (`#F2F4F9`, press width `21px`); track off `#4E5363` (`SECONDARY_TROUT_100`), checked `#5168F4` (`PRIMARY_PURPLE_100`).
  - `BaseSquareCheckbox` (`122.js:17326-17358`): `border-radius: 2px`, unchecked `#D0D9F6` (`GREY_PRIMARY_100`), checked `#5168F4` (`PRIMARY_PURPLE_100`), check `#F2F4F9` (`GREY_SECONDARY_100`), disabled checked `#334189` (`PRIMARY_PURPLE_50`).
  - `CircularCheckbox` (`706.js:2303-2318`): `22px x 22px`, `2px solid`, off border `#F2F4F9` @ `50%` & bg `#F2F4F9` @ `20%`, checked bg `#F2F4F9` with `#171F24` checkmark.
  - `SteelForge Button` (`993.js:20136-20200`, `122.js:16810-16878`): `MEDIUM` (`40px` height) / `SMALL` (`32px` height), `border-radius: 4px`, `purpleBrand` (`#4B60DF` / hover `#5168F4`) or `OUTLINE` (`1px solid #FFFFFF59`, `#D0D9F6` text).

### 4.6 Device Manager Modal & GG Sonar Settings (`index.js:12678-12688, 39313-39599, 40025-40224`, `en_US.json`)

- **Device Manager (`"Device Manager"`):**
  - Triggered from Overflow Menu or Device dropdowns.
  - Upper card: `"Backup device switch"` toggle (`"Auto"` / `"Manual"` switch setting + `"Automatic backup device switch at boot/reboot"` + `"Auto-switch when Nova Wireless headset is powered off"`).
  - **2-Column Priority Lists (`DeviceLists__Container`, `39531-39537`):** `grid-template-columns: 1fr 1fr; gap: 20px`.
    - Left (`index.js:39339-39355`, `122.js:24003-24140`): `"Output device priority list"` / `"Input device priority list"` (`subtitle3` uppercase), body `#171F24` (`BLACK_SECONDARY_100`), `radius: 4px`, list height `390px`, `padding: 10px 5px 0 10px`.
    - Right: `"Excluded devices"` (`Drag & drop a device to exclude`).
    - Row items (`index.js:39366-39420`, `122.js:24003-24140`): `24x24` drag handle (`2px solid #383E4A` border, `#D0D9F6` icon), `"CURRENT DEVICE"` / `"PREVIOUS DEVICE"` / `"NEXT DEVICE"` `8px` uppercase badge (`#04C9AC` `8x8` circle dot for current device), selected item bg `#2D343D`, `"Channel format"` (`Hi-Res 24 bit / 48 kHz` or `96 kHz`), wireless pill `24x24` (`14.4x14.4` SVG), `"Disable #TABID# channel"` button (`disableVadModal` 4-bullet warning).
    - Toolbar: `"Show"` (`"All devices"` / `"Only active devices"`), `"Use the same device on all output channels"` (`Link all`).
- **GG Settings (`Sonar` section, `index.js:12678-12688`, `en_US.json`):**
  - **`Shortcuts` (`"Sonar shortcuts"`):** `"Volume & mute"` (`Volume Up`, `Volume Down`, `Mute`, `Unmute`) + `"Device change"` (`Next device`, `Previous device`) across channels (`Master`, `Game`, `Chat`, `Media`, `Aux`, `Mic`, `ChatMix Game`/`Chat`, `Personal`/`Stream`, `Linked channels`).
  - **`Overlays` (`"Overlays"`):** `"Display overlays"` toggle, `"Display hardware triggered overlays"` toggle, `"Overlay position"` (`Top Left`, `Top Right`, `Center Left`, `Center Right`, `Bottom Left`, `Bottom Right`), checkboxes/toggles for `Volume`, `Mute / Unmute`, `Device change`, `Multiple actions`.

---

## 5. Vector Icon Geometry Specs (for `icons.rs` / `egui::Painter`)

All SVG path coordinates and `viewBox` rectangles below come verbatim from the rendered React bundles and should be mapped linearly from `(0..vw, 0..vh)` into the target `egui::Rect` in `icons.rs`.

### 5.1 Shell & Window Chrome Icons

| Icon | Module / Location | `viewBox` | Natural Render Size | Geometry Primitives (`currentColor` unless noted) |
|---|---|---|---|---|
| **Sonar Logo** (`SoundStageTab__Logo`) | `68.js:6775-6820` (`36907`) | `0 0 22 22` | `22px` height | 5 paths forming broken concentric arcs around center dot `(11, 11)`:<br>• Outer TL arc: `M2.07088 10.9996H0C0.00105006 9.18898 0.448774 7.40661 1.30349 5.81046C2.1582 4.2143 3.3935 2.85367 4.89988 1.84916C6.40627 0.844648 8.13721 0.227292 9.93928 0.0518142C11.7413 -0.123664 13.5589 0.148156 15.2308 0.84318L14.4336 2.75948C13.0768 2.19588 11.602 1.97554 10.1397 2.11797C8.67746 2.26041 7.27288 2.76122 6.05037 3.57605C4.82786 4.39089 3.82514 5.49461 3.13101 6.78948C2.43688 8.08434 2.07275 9.53039 2.07088 10.9996Z`<br>• Outer BR arc: `M10.9992 22.0004C9.54763 22.0026 8.11018 21.716 6.77052 21.1572L7.5677 19.2409C8.92461 19.8023 10.3989 20.0209 11.8603 19.8774C13.3217 19.7339 14.7253 19.2327 15.9471 18.4181C17.1689 17.6036 18.1713 16.5006 18.8658 15.2068C19.5603 13.9129 19.9255 12.468 19.9291 10.9995H22C21.9966 13.9161 20.8365 16.7123 18.7742 18.7746C16.7119 20.8369 13.9157 21.997 10.9992 22.0004Z`<br>• Center dot: `circle(cx=11, cy=11, r=1.819)`<br>• Inner BR arc: `M10.9994 17.3808V15.3368C12.1503 15.3368 13.2541 14.88 14.0686 14.0668C14.883 13.2536 15.3413 12.1504 15.343 10.9995H17.3871C17.3854 12.6926 16.7117 14.3156 15.5139 15.5122C14.3162 16.7087 12.6924 17.3808 10.9994 17.3808Z`<br>• Inner TL arc: `M6.66363 10.9995H4.61958C4.62161 9.30808 5.29444 7.68648 6.49048 6.49044C7.68652 5.29439 9.30812 4.62156 10.9996 4.61953V6.66359C9.85024 6.66562 8.74855 7.12309 7.93584 7.9358C7.12313 8.74851 6.66566 9.8502 6.66363 10.9995Z` |
| **SteelSeries Emblem** (`Xn.bt`) | `993.js:39238` (`93625`) | `0 0 31 30` | `12px` height | Iconic asymmetric offset-circle mark: large arc with horizontal stem on left, vertical stem on top, inner negative ring (`cx≈18.5, cy≈17.6, r≈7.8` outer / `4.9` cutout / `1.45` core), and upper-left small detached dot (`cx≈6.8, cy≈6.2, r≈2.25`). Exact path strings in `993.js:39242-39246`. |
| **GG Wordmark** (`Xn.GG`) | `993.js:13586` (`40981`) | `0 0 41 21` | `12px` height | Two stylized squared-corner `"G"` paths side by side: left `"G"` spanning `x: 0..19.54, y: 0..20.98`, right `"G"` spanning `x: 20.97..40.52, y: 0..20.98` (`993.js:13586+`). |
| **Sidebar Settings** (`SettingsOutlined`) | `993.js:19755` (`50431`) | `0 0 24 24` | `16px x 16px` | Material `SettingsOutlined` 6-tooth cogwheel (`d: "M19.43 12.98... M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4..."`). |
| **SubNav Overflow Menu** (`MenuOutlined`) | `993.js:19822` (`51521`) | `0 0 24 24` | inside `32x32` button | Three `18x2` horizontal bars: `d: "M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"`. |
| **Window Minimize** (`Xn.tA`) | `993.js:26437` (`76931`) | `0 0 17 3` | `14px x 3px` | Single `rect(width=16, height=3)`. |
| **Window Maximize** (`Xn.PY`) | `993.js:5041` (`25305`) | `0 0 18 17` | `14px x 14px` | Hollow rounded rectangle (`x=0.5..17.5, y=0..17`, outer `r=3.5`, `2.5px` stroke). |
| **Window Unmaximize** (`Xn.u2`) | `993.js:36787` (`81532`) | `0 0 20 21` | `14px x 14px` | Two overlapping rounded squares (`2.5px` stroke, offset top-right). |
| **Window Close** (`Xn.xp`) | `993.js:2540` (`13775`) | `0 0 16 15` | `12px x 12px` | Diagonal cross (`X`) with rounded stroke caps (`993.js:2544`). |

### 5.2 Channel Role Icons (Mixer Columns & Sub-Nav / Modals)

| Channel | Module | `viewBox` | Render Size | Geometry Primitives |
|---|---|---|---|---|
| **Master** (`Xn.gp`) | `993.js:26099` (`75166`) | `0 0 24 24` | `18px` | 3 vertical equalized sliders with perpendicular thumb bars (`x=3.18` knob @ `y=10.94`, `x=11.65` knob @ `y=7.41`, `x=20.12` knob @ `y=16.59`, stroke width `~2.12`, thumb width `6.35`). |
| **Game** (`30377`) | `301.js:10167` | `0 0 24 24` | `24px x 24px` | Material `SportsEsportsOutlined`: outlined gamepad body + left D-pad `+` cross centered at `(8.5, 10.5)` + right 2 dots `circle(17, 12, r=1)` & `circle(15, 9, r=1)`. |
| **Chat** (`iI`) | `136.js:5293` (`75574`) | `0 0 24 24` | `24px x 24px` | Outlined speech bubble (`x=2..22, y=2..18`, tail down to `(2, 22)`, `2px` walls) containing 5 symmetric vertical EQ bars (`x: 6..7.5 y: 9..11`, `8.5..10 y: 7..13`, `11.25..12.75 y: 5..15`, `14..15.5 y: 7..13`, `16.5..18 y: 9..11`). |
| **Media** (`$U`) | `301.js:31348` (`79647`) | `0 0 21 16` | `21px x 16px` | Outlined rounded rectangle (`x=0.78..20.78, y=0..16, rx=3`, `2px` border) + centered rounded Play triangle pointing right (`x=7.78..13.78, y=5..11`). |
| **Aux** (`In`) | `301.js:32407` (`85968`) | `0 0 20 20` | `20px x 20px` | 3 geometric shapes: top centered filled rounded triangle (`x≈4.6..13.7, y≈0.76..9`), bottom-left filled rounded square (`x=0.17..8.17, y=11.5..19.5, rx=1`), bottom-right filled circle (`cx=14.67, cy=15.5, r=4.5`). |
| **Mic** (`75441`) | `301.js:30382` | `0 0 24 24` | `24px x 24px` | Material `MicNoneOutlined`: capsule (`x=9..15, y=2..14, r=3`, `2px` stroke) + U-cradle (`r=6` arc) + stand stem (`x=11..13, y=18..21`). |

### 5.3 Mixer Control, Streamer, Spatial & Preset Icons

| Icon | Location | `viewBox` | Render Size | Geometry Primitives |
|---|---|---|---|---|
| **Volume / Unmuted** (`Xn.fS`) | `993.js:19410` (`48225`) | `0 0 11 12` | `11px x 12px` | Outlined speaker trapezoid (`x=0.38..7.13, y=0.94..11.06`) + single curved wave arc (`x=8.25..10.53, y=2.42..9.58`). |
| **Muted** (`Xn.K9`) | `993.js:23113` (`63472`) | `0 0 15 12` | `15px x 12px` | Same outlined speaker trapezoid (`x=0.33..7.08`) + diagonal `×` cross (`x=9.32..14.95, y=3.19..8.81`). |
| **Column Gear** (`O0.L6`) | `index.js:67940` | `0 0 12 12` | `12px x 12px` | 6-tooth cogwheel (`outer r≈5.83`, inner hole `r=2.33` centered at `(6, 6)`). |
| **Column Close** (`O0.w0`) | `index.js:67919` | `0 0 12 12` | `12px x 12px` | Crisp `×` cross (`(1.83, 1.83)` to `(10.17, 10.17)` and `(10.17, 1.83)` to `(1.83, 10.17)`, rounded caps). |
| **Personal Headphones On / Off** (`rJ` / `cJ`) | `index.js:33980-34100` | `0 0 24 24` | `24px x 24px` | Headband arc + left/right earcups (`y=12..20, w=6, rx=2`); `cJ` adds diagonal slash `(-45deg)` across icon with cutout gap. |
| **Stream Waves On / Off** (`uJ` / `pJ`) | `index.js:34110-34230` | `0 0 24 24` | `24px x 24px` | Center filled dot `circle(12, 12, r=3)` + 2 pairs of concentric symmetric side broadcast arcs (`r≈6` & `r≈10`); `pJ` adds diagonal slash. |
| **Spatial HeadIcon** | `index.js:43531-43595` | `0 0 26 22` | `26px x 26px` | Oval head (`cx=13, cy=10.97, rx=9.5, ry=10.42`, `#D0D9F6` base + `#868FA2` lower-face shadow), top hairline dot (`ellipse cx=13.09, cy=0.74`), plus horizontal crossbar (`x=1..25, y=10, h=2`) and left/right earcups (`w≈3.8, y=7..15`) in `#D0D9F6` (`index.js:43531-43595`). |
| **Spatial Speaker** (`SpeakerIcon`) | `index.js:43295-43330` | `0 0 18 18` | `18px x 18px` | Outer radiation ring `circle(9, 9, r=8.5)`, inner ring `circle(9, 9, r=8)`, inward-facing speaker cone (`x=7.67..13, y=5.0..13.0`), plus 1 inward sound-wave arc (`x≈5..6.8`) when active or red `×` (`x=3.4..6.9, y=7.2..10.8`) when muted. |
| **Pause** (`50841`) | `993.js:19789` | `0 0 8 10` | `8px x 10px` | Two rounded vertical pills: `rect(x=0, y=0, w=3, h=10, rx=1.5)` + `rect(x=5, y=0, w=3, h=10, rx=1.5)`. |
| **Delete / Trash** | `68.js:6538` | `0 0 11 14` | `11px x 14px` | Lid bar (`y=0.82..2.91, x=0.56..10.88`) + tapered/slotted bin (`x=1.48..9.97, y=3.75..13.18`) with 2 vertical cutout slots. |
| **Chevron Up / Left** | `301.js:6863`, `11485` | `0 0 19 11` / `0 0 7 12` | `19x11` / `7x12` | Rounded V-chevron polyline (`strokeWidth=0.6`, rotate for Down/Right). |
| **Right Arrow** (`O0.vK`) | `index.js:67899` | `0 0 16 16` | `16px x 16px` | Horizontal stem `x=2.67..10.67, y=7.53..8.87` + filled arrowhead tip to `(13.22, 8.20)`. |
| **Star** | `301.js:8774` | `-1 -1 20 20` | `16px..18px` | 5-point star centered around `(9, 9)` (`strokeWidth=2` when outlined). |
| **Built-in Preset Icons (`1..5.svg`)** | `index.js:35120-35219` | `0 0 32 32` | `32px x 32px` | `reserved`: 4 concentric broken arcs + center dot (`16, 16`); `1.svg` (`#E84D53`, `35140`): ring + inner circle + 4 cardinal crosshair ticks; `2.svg` (`#E6704B`, `35156`): diagonal angled tool/figure + upper-left circle `(6.67, 6.67)`; `3.svg` (`#E3982E`, `35175`): stepped geometric flag/trapezoid silhouette; `4.svg` (`#E64B9F`, `35193`): symmetric 3-peak crown above horizontal platform + plinth; `5.svg` (`#8F51F4`, `35209`): rounded dome with 2 circular eyes `(11.33, 14.67)` & `(20.67, 14.67)`, nose triangle `(14..18, 16..20)`, and slotted lower base. |
