import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = 'c:\\Users\\KristianEki\\Documents\\Craft Anything\\steelseriesgg';
const DESIGN_DIR = path.join(ROOT, 'design');
const OUT_FILE = path.join(DESIGN_DIR, 'sonar-1to1.figcraft');
const SCRIPT_FILE = path.join(ROOT, 'app', 'tools', 'sonar_figcraft_script.json');
const FIGCRAFT_CLI = 'C:\\Program Files\\ArtCraft\\FigCraft\\figcraft-cli.exe';
const LIVE_DIR = path.join(ROOT, 'reference', 'live_captures');

// Exact color tokens from app/src/theme.rs
const C = {
  pageBg: '#0E1216',
  brandOrange: '#FC4C02',
  sidebar: '#161A1E',
  windowBar: '#161A1E',
  canvas: '#1E242A',
  canvasDeep: '#191D22',
  card: '#222931',
  cardDark: '#1B2126',
  cardAlt: '#20282E',
  editor: '#171F24',
  popup: '#191D22',
  tooltip: '#161A1F',
  border: '#2C343E',
  borderLight: '#383E4A',
  divider: '#293239',
  textPrimary: '#F2F4F9',
  textSecondary: '#868FA2',
  textMuted: '#616978',
  primaryPurple: '#5168F4',
  purpleDark: '#28315E',
  master: '#5168F4',
  game: '#02DDBC',
  gamePill: '#0C7B6D',
  chat: '#2DB1FC',
  media: '#F63B7E',
  aux: '#9C53FF',
  mic: '#FA9A0E',
  red: '#FF5359',
  meterGreen: '#02DDBC',
  meterAmber: '#FA9A0E',
  meterRed: '#FF5359',
  white: '#FFFFFF',
  linkBlue: '#2DB1FC',
};

const ROLES = [
  { key: 'game', name: 'GAME', tab: 'Game', color: C.game, pillBg: C.gamePill, preset: 'Marvel Rivals', device: 'Speakers (Realt... 100%', level: 0.35, meter: 0.0 },
  { key: 'chat', name: 'CHAT', tab: 'Chat', color: C.chat, pillBg: '#1D4761', preset: 'Balanced', device: 'Speakers (Realt... 100%', level: 0.90, meter: 0.0 },
  { key: 'media', name: 'MEDIA', tab: 'Media', color: C.media, pillBg: '#4E1A33', preset: 'Movie: Immersion', device: 'Speakers (Realt... 100%', level: 0.68, meter: 0.56 },
  { key: 'aux', name: 'AUX', tab: 'Aux', color: C.aux, pillBg: '#321E54', preset: 'Music: Bright', device: 'Speakers (Realt... 100%', level: 0.25, meter: 0.0 },
  { key: 'mic', name: 'MIC', tab: 'Mic', color: C.mic, pillBg: '#4A3110', preset: 'Alias Pro - Boom Arm', device: 'Microphone Array (2-... 90%', level: 0.52, meter: 0.0 },
];

// Primitive builders
function rect(name, x, y, w, h, props = {}) {
  return { type: 'rectangle', name, x, y, width: w, height: h, props };
}

function ellipse(name, x, y, w, h, props = {}) {
  return { type: 'ellipse', name, x, y, width: w, height: h, props };
}

function txt(name, x, y, w, h, text, opts = {}) {
  return {
    type: 'text',
    name,
    x,
    y,
    width: w,
    height: h,
    text,
    props: {
      fill: opts.color || C.textPrimary,
      fontFamily: 'Inter',
      fontWeight: opts.weight || 400,
      fontSize: opts.size || 12,
      textAlign: opts.align || 'left',
      textAlignVertical: opts.valign || 'middle',
      ...(opts.props || {}),
    },
  };
}

function vec(name, x, y, w, h, svgPath, props = {}) {
  return {
    type: 'vector',
    name,
    x,
    y,
    width: w,
    height: h,
    path: svgPath,
    props: {
      fill: 'none',
      stroke: C.textSecondary,
      strokeWeight: 1.5,
      ...props,
    },
  };
}

function frame(name, x, y, w, h, props = {}, children = []) {
  return {
    type: 'frame',
    name,
    x,
    y,
    width: w,
    height: h,
    props: { clip: true, ...props },
    children,
  };
}

function pill(name, x, y, w, h, label, bg, fg, opts = {}) {
  const children = [
    txt(`${name} Label`, 6, 0, w - 12, h, label, {
      color: fg,
      size: opts.size || 12,
      weight: opts.weight || 600,
      align: opts.align || 'center',
    }),
  ];
  return frame(
    name,
    x,
    y,
    w,
    h,
    {
      fill: bg,
      cornerRadius: opts.radius ?? 6,
      ...(opts.stroke ? { stroke: opts.stroke, strokeWeight: 1 } : {}),
    },
    children
  );
}

function toggleSwitch(name, x, y, on = true) {
  return frame(
    name,
    x,
    y,
    36,
    20,
    {
      fill: on ? C.primaryPurple : '#3A414E',
      cornerRadius: 10,
    },
    [
      ellipse(`${name} Knob`, on ? 18 : 2, 2, 16, 16, { fill: C.white }),
    ]
  );
}

function swirlBadge(name, x, y, size = 18, bg = C.primaryPurple) {
  return frame(
    name,
    x,
    y,
    size,
    size,
    { fill: bg, cornerRadius: size / 2 },
    [
      vec(
        `${name} Swirl`,
        Math.round(size * 0.22),
        Math.round(size * 0.28),
        Math.round(size * 0.56),
        Math.round(size * 0.44),
        'M 1 6 C 4 2, 7 2, 10 6 M 2.5 8.5 C 5 6, 7.5 6, 9 8.5',
        { stroke: C.white, strokeWeight: 1.5, strokeCap: 'round' }
      ),
    ]
  );
}

function ggShell(name, x, y, activeTopTab, activeSide, contentChildren) {
  const topTabs = [
    { id: 'Mixer', x: 96, w: 62, pillColor: C.primaryPurple, textColor: C.white },
    { id: 'Game', x: 204, w: 64, pillColor: C.gamePill, textColor: C.game },
    { id: 'Chat', x: 280, w: 58, pillColor: '#1D4761', textColor: C.chat },
    { id: 'Media', x: 350, w: 66, pillColor: '#4E1A33', textColor: C.media },
    { id: 'Aux', x: 428, w: 52, pillColor: '#321E54', textColor: C.aux },
    { id: 'Mic', x: 492, w: 52, pillColor: '#4A3110', textColor: C.mic },
  ];

  const topNavChildren = [];
  if (activeTopTab !== null) {
    topNavChildren.push(txt('Sonar Heading', 102, 56, 120, 26, 'Sonar', { size: 18, weight: 600, color: C.textPrimary }));
    for (const t of topTabs) {
      const isActive = activeTopTab === t.id;
      if (isActive) {
        topNavChildren.push(pill(`Tab ${t.id}`, t.x, 108, t.w, 30, t.id, t.pillColor, t.textColor, { size: 13, weight: 600, radius: 6 }));
      } else {
        topNavChildren.push(txt(`Tab ${t.id}`, t.x, 108, t.w, 30, t.id, { size: 13, weight: 500, color: C.textSecondary, align: 'center' }));
      }
      if (t.id === 'Mixer') {
        topNavChildren.push(rect('Tab Divider', 180, 114, 1, 18, { fill: C.divider }));
      }
    }
    // Right menu button
    topNavChildren.push(
      frame('Top Right Menu Btn', 1464, 108, 32, 30, { fill: C.canvas, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
        rect('Line 1', 9, 10, 14, 1.5, { fill: C.textSecondary }),
        rect('Line 2', 9, 14.5, 14, 1.5, { fill: C.textSecondary }),
        rect('Line 3', 9, 19, 14, 1.5, { fill: C.textSecondary }),
      ])
    );
  }

  const sideChildren = [
    rect('SideNav Bg', 0, 36, 76, 864, { fill: C.sidebar }),
    rect('SideNav Border', 75, 36, 1, 864, { fill: C.divider }),
  ];

  // Sonar active icon tile
  sideChildren.push(
    frame('SideNav Sonar Item', 0, 44, 76, 60, { fill: activeSide === 'sonar' ? '#1F262C' : C.sidebar }, [
      ...(activeSide === 'sonar' ? [rect('Active Orange Bar', 0, 0, 3, 60, { fill: C.brandOrange })] : []),
      swirlBadge('Sonar Side Icon', 27, 12, 22, 'none'),
      txt('Sonar Side Label', 4, 38, 68, 16, 'Sonar', { size: 11, weight: 500, color: activeSide === 'sonar' ? C.textPrimary : C.textSecondary, align: 'center' }),
    ])
  );

  // Bottom settings gear
  sideChildren.push(
    frame('SideNav Settings Item', 0, 840, 76, 52, { fill: activeSide === 'settings' ? '#1F262C' : C.sidebar }, [
      ...(activeSide === 'settings' ? [rect('Settings Orange Bar', 0, 0, 3, 52, { fill: C.brandOrange })] : []),
      ellipse('Settings Gear Ring', 30, 16, 16, 16, { fill: 'none', stroke: activeSide === 'settings' ? C.textPrimary : C.textSecondary, strokeWeight: 1.8 }),
      ellipse('Settings Gear Core', 35, 21, 6, 6, { fill: 'none', stroke: activeSide === 'settings' ? C.textPrimary : C.textSecondary, strokeWeight: 1.5 }),
    ])
  );

  return frame(name, x, y, 1520, 900, { fill: C.canvas }, [
    // Top GG Window Bar (36px)
    rect('Window Top Bar', 0, 0, 1520, 36, { fill: C.windowBar }),
    rect('Window Bar Border', 0, 35, 1520, 1, { fill: C.divider }),
    ellipse('GG Brand Mark', 16, 11, 14, 14, { fill: 'none', stroke: C.brandOrange, strokeWeight: 2 }),
    txt('GG Wordmark', 36, 8, 40, 20, 'GG', { size: 13, weight: 700, color: C.textPrimary }),
    txt('Win Min', 1420, 6, 28, 24, '—', { size: 12, color: C.textSecondary, align: 'center' }),
    txt('Win Max', 1452, 6, 28, 24, '□', { size: 12, color: C.textSecondary, align: 'center' }),
    txt('Win Close', 1484, 6, 28, 24, '×', { size: 15, color: C.textSecondary, align: 'center' }),

    ...sideChildren,
    ...topNavChildren,

    // Main content
    ...contentChildren,

    // Footer
    ...(activeTopTab !== null
      ? [
          txt('Footer Prompt', 102, 862, 116, 20, 'Having any issues?', { size: 11, color: C.textSecondary }),
          txt('Footer Link', 216, 862, 60, 20, 'Get help', { size: 11, color: C.linkBlue }),
        ]
      : []),
  ]);
}

function mixerStrip({
  name,
  x,
  y,
  w,
  h,
  roleName,
  roleColor,
  preset,
  device,
  level = 0.65,
  meter = 0.0,
  streamer = false,
  streamLevel = 0.65,
  isMaster = false,
  masterClassicEditor = false,
  masterStreamerEditor = false,
  muted = false,
}) {
  const children = [];
  const bg = (masterClassicEditor || masterStreamerEditor) ? C.editor : C.card;

  // Header row (role + gear or X)
  children.push(
    txt(`${roleName} Header`, 14, 12, w - 48, 22, roleName, {
      size: 14,
      weight: 600,
      color: roleColor,
      align: 'center',
    })
  );
  children.push(
    frame(`${roleName} Header Action`, w - 32, 12, 20, 20, { fill: 'none' }, [
      ...(masterClassicEditor || masterStreamerEditor
        ? [txt('Close X', 0, 0, 20, 20, '×', { size: 16, weight: 600, color: C.textPrimary, align: 'center' })]
        : [ellipse('Gear Outer', 3, 3, 14, 14, { fill: 'none', stroke: C.textSecondary, strokeWeight: 1.5 })]),
    ])
  );

  if (masterClassicEditor) {
    children.push(txt('Shortcuts Title', 12, 42, 120, 16, 'SHORTCUTS (i)', { size: 11, weight: 600, color: C.textSecondary }));
    children.push(txt('Vol - Label', 12, 64, 88, 14, 'Vol -', { size: 11, color: C.textSecondary }));
    children.push(txt('Vol + Label', 110, 64, 88, 14, 'Vol +', { size: 11, color: C.textSecondary }));
    children.push(pill('Vol - Key', 12, 82, 88, 26, '—', '#1C2228', C.textSecondary, { stroke: C.border, radius: 4 }));
    children.push(pill('Vol + Key', 110, 82, 88, 26, '—', '#1C2228', C.textSecondary, { stroke: C.border, radius: 4 }));
    children.push(txt('Mute Label', 12, 118, 88, 14, 'Mute', { size: 11, color: C.textSecondary }));
    children.push(pill('Mute Key', 12, 136, 186, 26, '—', '#1C2228', C.textSecondary, { stroke: C.border, radius: 4 }));
    return frame(name, x, y, w, h, { fill: bg, cornerRadius: 6, stroke: C.border, strokeWeight: 1 }, children);
  }

  if (masterStreamerEditor) {
    children.push(txt('Devices Section', 12, 42, 120, 16, 'DEVICES', { size: 11, weight: 600, color: C.textSecondary }));
    const boxes = [
      { label: 'PERSONAL MIX', y: 62 },
      { label: 'STREAM MIX', y: 112 },
      { label: 'MIC INPUT', y: 162 },
    ];
    for (const b of boxes) {
      children.push(txt(`${b.label} Lbl`, 12, b.y, 186, 14, b.label, { size: 10, weight: 600, color: C.textSecondary }));
      children.push(
        frame(`${b.label} Box`, 12, b.y + 18, 186, 28, { fill: '#1C2228', stroke: C.border, strokeWeight: 1, cornerRadius: 4 }, [
          txt('Select Device', 8, 0, 150, 28, 'Select device', { size: 11, color: C.textPrimary }),
          txt('Chevron', 164, 0, 16, 28, '▾', { size: 11, color: C.textSecondary, align: 'center' }),
        ])
      );
    }
    children.push(txt('Audio Port Lbl', 12, 214, 186, 14, 'AUDIO PORT', { size: 10, weight: 600, color: C.textSecondary }));
    children.push(ellipse('Radio 1', 14, 236, 10, 10, { fill: C.primaryPurple }));
    children.push(txt('Headphone Out', 30, 233, 140, 16, 'Headphone out', { size: 11, color: C.textPrimary }));
    children.push(ellipse('Radio 2', 14, 258, 10, 10, { fill: 'none', stroke: C.textSecondary, strokeWeight: 1.5 }));
    children.push(txt('Line Out', 30, 255, 140, 16, 'Line out', { size: 11, color: C.textSecondary }));
    children.push(txt('Shortcuts Lbl', 12, 284, 186, 16, 'SHORTCUTS (i)', { size: 11, weight: 600, color: C.textSecondary }));
    const keys = [
      { l: 'Personal\nVol -', x: 12, y: 304 },
      { l: 'Stream\nVol -', x: 110, y: 304 },
      { l: 'Personal\nVol +', x: 12, y: 356 },
      { l: 'Stream\nVol +', x: 110, y: 356 },
      { l: 'Personal\nMute', x: 12, y: 408 },
      { l: 'Stream\nMute', x: 110, y: 408 },
    ];
    for (const k of keys) {
      children.push(txt(`${k.l} Lbl`, k.x, k.y, 88, 26, k.l, { size: 10, color: C.textSecondary }));
      children.push(pill(`${k.l} Key`, k.x, k.y + 28, 88, 22, '—', '#1C2228', C.textSecondary, { stroke: C.border, radius: 4 }));
    }
    return frame(name, x, y, w, h, { fill: bg, cornerRadius: 6, stroke: C.border, strokeWeight: 1 }, children);
  }

  // Preset Row
  if (isMaster) {
    children.push(txt('PRESETS Label', 12, 42, 100, 18, 'PRESETS', { size: 11, weight: 600, color: C.textMuted }));
    children.push(txt('DEVICES Label', 12, 74, 100, 18, 'DEVICES', { size: 11, weight: 600, color: C.textMuted }));
  } else {
    children.push(swirlBadge(`${roleName} Preset Icon`, 18, 42, 16, C.primaryPurple));
    children.push(txt(`${roleName} Preset`, 40, 41, w - 50, 18, preset, { size: 12, weight: 500, color: C.textPrimary }));
    children.push(txt(`${roleName} Device`, 14, 74, w - 28, 18, device, { size: 11, color: C.textSecondary, align: 'center' }));
  }

  // Fader area (y = 108 .. 334, track height ~ 220)
  const trackTop = 114;
  const trackH = 220;

  if (!streamer) {
    const cx = Math.round(w / 2);
    children.push(rect(`${roleName} Fader Track`, cx - 3, trackTop, 6, trackH, { fill: '#151A1F', cornerRadius: 3 }));
    if (meter > 0) {
      const mh = Math.round(trackH * meter);
      children.push(rect(`${roleName} Meter Fill`, cx - 3, trackTop + trackH - mh, 6, mh, { fill: C.meterGreen, cornerRadius: 3 }));
      if (meter > 0.5) {
        children.push(rect(`${roleName} Meter Peak`, cx - 3, trackTop + trackH - mh, 6, Math.round(mh * 0.25), { fill: C.meterAmber, cornerRadius: 2 }));
      }
    }
    const thumbY = trackTop + Math.round((1 - level) * (trackH - 22));
    children.push(
      frame(`${roleName} Fader Thumb`, cx - 9, thumbY, 18, 22, { fill: C.white, cornerRadius: 4 }, [
        rect('Thumb Notch', 5, 10, 8, 2, { fill: C.primaryPurple }),
      ])
    );
    // Mute button
    children.push(
      frame(
        `${roleName} Mute`,
        cx - 14,
        356,
        28,
        24,
        {
          fill: muted ? C.card : '#272F37',
          stroke: muted ? C.red : C.border,
          strokeWeight: 1,
          cornerRadius: 5,
        },
        [txt('Mute Icon', 0, 0, 28, 24, muted ? '🔇' : '🔊', { size: 12, color: muted ? C.red : C.textSecondary, align: 'center' })]
      )
    );
  } else {
    const cols = [
      { cx: Math.round(w * 0.30), lv: level, m: meter, tag: 'Personal' },
      { cx: Math.round(w * 0.70), lv: streamLevel, m: meter, tag: 'Stream' },
    ];
    for (const col of cols) {
      children.push(txt(`${roleName} ${col.tag} Icon`, col.cx - 10, 96, 20, 16, col.tag === 'Personal' ? '🎧' : '📡', { size: 11, color: C.textSecondary, align: 'center' }));
      children.push(rect(`${roleName} ${col.tag} Track`, col.cx - 3, trackTop + 6, 6, trackH - 12, { fill: '#151A1F', cornerRadius: 3 }));
      if (col.m > 0) {
        const mh = Math.round((trackH - 12) * col.m);
        children.push(rect(`${roleName} ${col.tag} Meter`, col.cx - 3, trackTop + 6 + (trackH - 12) - mh, 6, mh, { fill: C.meterGreen, cornerRadius: 3 }));
      }
      const thumbY = trackTop + 6 + Math.round((1 - col.lv) * (trackH - 34));
      children.push(
        frame(`${roleName} ${col.tag} Thumb`, col.cx - 8, thumbY, 16, 20, { fill: C.white, cornerRadius: 4 }, [
          rect('Notch', 4, 9, 8, 2, { fill: C.primaryPurple }),
        ])
      );
      children.push(
        frame(`${roleName} ${col.tag} Mute`, col.cx - 13, 356, 26, 22, { fill: '#272F37', stroke: C.border, strokeWeight: 1, cornerRadius: 5 }, [
          txt('Icon', 0, 0, 26, 22, '🔊', { size: 11, color: C.textSecondary, align: 'center' }),
        ])
      );
    }
  }

  // Apps box
  children.push(txt(`${roleName} Apps Lbl`, 12, 418, 120, 16, isMaster ? 'Apps to be routed' : 'Apps', { size: 11, color: C.textSecondary }));
  if (isMaster) {
    children.push(txt('Learn More Link', w - 76, 418, 66, 16, 'Learn More', { size: 11, color: C.textMuted, align: 'right' }));
  }
  children.push(rect(`${roleName} Apps Box`, 12, 440, w - 24, 62, { fill: C.cardAlt, stroke: C.border, strokeWeight: 1, cornerRadius: 5 }));

  return frame(name, x, y, w, h, { fill: bg, cornerRadius: 6, stroke: C.border, strokeWeight: 1 }, children);
}

function mixerPageContent({
  streamer = false,
  masterClassicEditor = false,
  masterStreamerEditor = false,
  popup = null,
}) {
  const out = [];
  let curX = 102;
  out.push(
    mixerStrip({
      name: 'MASTER Strip',
      x: curX,
      y: 158,
      w: 210,
      h: streamer ? 560 : 518,
      roleName: 'MASTER',
      roleColor: C.master,
      level: 0.96,
      meter: 0.65,
      streamer,
      isMaster: true,
      masterClassicEditor,
      masterStreamerEditor,
    })
  );
  curX += 218;

  const gameX = curX;
  for (const r of ROLES) {
    if (r.key === 'mic') curX += 10;
    out.push(
      mixerStrip({
        name: `${r.name} Strip`,
        x: curX,
        y: 158,
        w: 177,
        h: 518,
        roleName: r.name,
        roleColor: r.color,
        preset: r.preset,
        device: r.device,
        level: r.level,
        meter: r.meter,
        streamer,
        streamLevel: r.level,
      })
    );
    curX += 185;
  }

  // CHATMIX bar under GAME + CHAT
  const chatmixY = streamer ? 684 : 684;
  out.push(
    frame('CHATMIX Bar', gameX, chatmixY, 362, 54, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      txt('CHATMIX Title', 0, 6, 362, 16, 'CHATMIX', { size: 11, weight: 600, color: C.textSecondary, align: 'center' }),
      pill('Game Icon', 14, 28, 22, 16, '🎮', 'none', C.game, { size: 12 }),
      rect('Chatmix Track', 46, 34, 270, 4, { fill: '#151A1F', cornerRadius: 2 }),
      frame('Chatmix Thumb', 174, 26, 14, 20, { fill: C.white, cornerRadius: 3 }, [
        rect('Notch', 6, 5, 2, 10, { fill: C.primaryPurple }),
      ]),
      pill('Chat Icon', 326, 28, 22, 16, '💬', 'none', C.chat, { size: 12 }),
    ])
  );

  // Popups
  if (popup === 'preset') {
    const favs = ['Marvel Rivals', 'Sons Of The Forest', 'Valorant Pro Preset', '007 First Light'];
    const pChildren = [
      txt('Favorites Header', 14, 10, 140, 18, 'Favorites', { size: 12, weight: 500, color: C.textSecondary }),
    ];
    favs.forEach((f, idx) => {
      const fy = 34 + idx * 32;
      if (idx === 0) {
        pChildren.push(rect('Active Fav Bg', 8, fy, 198, 28, { fill: '#272F37', cornerRadius: 4 }));
      }
      pChildren.push(swirlBadge(`Fav Icon ${idx}`, 16, fy + 6, 16, C.primaryPurple));
      pChildren.push(txt(`Fav Name ${idx}`, 38, fy, 160, 28, f, { size: 12, color: C.textPrimary }));
    });
    pChildren.push(pill('Browse CTA', 12, 170, 190, 32, 'Browse', C.primaryPurple, C.white, { size: 12, weight: 600 }));
    out.push(frame('Preset Dropdown Popup', gameX + 4, 224, 214, 214, { fill: C.popup, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, pChildren));
  }

  if (popup === 'device') {
    out.push(
      frame(
        'Device Dropdown Popup',
        gameX + 4,
        254,
        214,
        164,
        { fill: C.popup, stroke: C.border, strokeWeight: 1, cornerRadius: 6 },
        [
          txt('Dropdown Title', 14, 10, 160, 16, 'GAME OUTPUT', { size: 11, weight: 600, color: C.textSecondary }),
          frame('Active Device Item', 10, 32, 194, 30, { fill: '#272F37', cornerRadius: 4 }, [
            txt('Drag', 8, 0, 14, 30, '⋮⋮', { size: 11, color: C.textSecondary }),
            txt('Device Name', 24, 0, 164, 30, 'Speakers (Realtek(R) Audio)', { size: 11, color: C.textPrimary }),
          ]),
          txt('Excluded Header', 14, 68, 160, 16, 'EXCLUDED DEVICES', { size: 10, weight: 600, color: C.textSecondary }),
          rect('Excluded Box', 10, 88, 194, 26, { fill: '#161A1E', cornerRadius: 4 }),
          txt('No Device', 10, 88, 194, 26, 'No device', { size: 11, color: C.textMuted, align: 'center' }),
          pill('Device Manager CTA', 10, 122, 194, 30, 'Device Manager', C.primaryPurple, C.white, { size: 12, weight: 600 }),
        ]
      )
    );
  }

  return out;
}

function gameHeaderStrip(activeBrowse = false) {
  const favs = ['Marvel Rivals', 'Sons Of\nThe\nForest', 'Valorant\nPro Preset', '007 First\nLight'];
  const favChildren = favs.map((label, idx) =>
    frame(
      `Fav Tile ${idx}`,
      8 + idx * 60,
      6,
      54,
      54,
      {
        fill: C.primaryPurple,
        cornerRadius: 6,
        ...(idx === 0 ? { stroke: C.game, strokeWeight: 2 } : {}),
      },
      [
        txt(`Fav Label ${idx}`, 4, 22, 46, 28, label, { size: 9, weight: 500, color: C.white }),
        swirlBadge(`Fav Swirl ${idx}`, 36, 4, 14, 'none'),
      ]
    )
  );
  for (let i = 4; i < 9; i++) {
    favChildren.push(
      rect(`Empty Fav Slot ${i}`, 8 + i * 60, 6, 54, 54, {
        fill: C.cardDark,
        stroke: C.border,
        strokeWeight: 1,
        cornerRadius: 6,
      })
    );
  }

  return [
    txt('PRESET Label', 102, 158, 80, 16, '● PRESET', { size: 10, weight: 600, color: C.game }),
    frame('Current Preset Card', 102, 178, 250, 66, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      swirlBadge('Preset Artwork', 12, 13, 40, C.primaryPurple),
      txt('Preset Name', 62, 16, 130, 34, 'Marvel Rivals  <', { size: 13, weight: 500, color: C.textPrimary }),
      txt('Fav Star', 222, 10, 18, 18, '★', { size: 13, color: C.mic, align: 'center' }),
      pill('Preset Dots', 218, 36, 22, 16, '···', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4, size: 11 }),
    ]),
    frame(
      'Browse Search Btn',
      362,
      178,
      62,
      66,
      {
        fill: activeBrowse ? '#1F2A38' : C.card,
        stroke: activeBrowse ? C.primaryPurple : C.border,
        strokeWeight: 1.5,
        cornerRadius: 6,
      },
      [txt('Search Icon', 0, 0, 62, 66, '🔍', { size: 18, color: C.textPrimary, align: 'center' })]
    ),
    txt('FAVORITES Label', 436, 158, 140, 16, 'FAVORITES (4/9)', { size: 10, weight: 600, color: C.textSecondary }),
    frame('Favorites Bar', 436, 178, 948, 66, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, favChildren),
    txt('TEST Label', 1396, 158, 60, 16, 'TEST', { size: 10, weight: 600, color: C.textSecondary }),
    frame('Test Pad', 1396, 178, 100, 66, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      pill('Test 1', 8, 8, 38, 22, '🎮', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4 }),
      pill('Test 2', 54, 8, 38, 22, '📡', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4 }),
      pill('Test 3', 8, 36, 38, 22, '🎹', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4 }),
      pill('Test 4', 54, 36, 38, 22, '🎵', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4 }),
    ]),
  ];
}

function eqGraphCard(hovered = false) {
  const bands = [
    { x: 210, y: 88, color: '#9C53FF' },
    { x: 325, y: 120, color: '#5168F4' },
    { x: 410, y: 120, color: '#F63B7E' },
    { x: 505, y: 170, color: '#FF5359' },
    { x: 595, y: 120, color: '#FA9A0E' },
    { x: 650, y: 120, color: '#F5B82E' },
    { x: 865, y: 126, color: '#9BE130' },
    { x: 980, y: 120, color: '#02DDBC' },
    { x: 1065, y: 120, color: '#00C8D7' },
    { x: 1110, y: 110, color: '#2DB1FC' },
  ];

  const bandDots = bands.map((b, idx) =>
    ellipse(`EQ Band ${idx + 1}`, b.x - 4, b.y - 4, 8, 8, {
      fill: b.color,
      ...(hovered && idx === 0 ? { stroke: C.white, strokeWeight: 2 } : {}),
    })
  );

  const hoverChildren = hovered
    ? [
        // Subtle 5% single-band fill + outline
        vec(
          'Hovered Band Fill',
          0,
          72,
          1200,
          76,
          'M 0 65 C 90 50, 150 18, 210 18 C 280 18, 350 65, 520 75 L 0 75 Z',
          { fill: '#9C53FF14', stroke: '#9C53FF', strokeWeight: 1.2 }
        ),
        // qHandles
        rect('qHandles Bar', 96, 78, 228, 2, { fill: '#9C53FF' }),
        ellipse('qHandle Left', 92, 75, 8, 8, { fill: '#9C53FF' }),
        ellipse('qHandle Right', 320, 75, 8, 8, { fill: '#9C53FF' }),
        // Hover Tooltip
        frame(
          'EQ Hover Tooltip',
          110,
          10,
          196,
          62,
          { fill: C.tooltip, stroke: C.border, strokeWeight: 1, cornerRadius: 6 },
          [
            ellipse('TT Dot', 10, 12, 8, 8, { fill: '#9C53FF' }),
            txt('TT Enabled', 24, 8, 54, 16, 'Enabled', { size: 11, weight: 500, color: C.textPrimary }),
            vec('TT Curve Icon', 106, 12, 16, 8, 'M 0 8 C 4 8, 5 1, 8 1 C 11 1, 12 8, 16 8', { stroke: C.textPrimary, strokeWeight: 1.3 }),
            txt('TT Filter', 126, 8, 64, 16, 'Peaking EQ', { size: 11, color: C.textPrimary }),
            txt('TT Gain Val', 14, 30, 50, 14, '5.0 dB', { size: 11, weight: 600, color: C.textPrimary, align: 'center' }),
            txt('TT Freq Val', 74, 30, 50, 14, '60 Hz', { size: 11, weight: 600, color: C.textPrimary, align: 'center' }),
            txt('TT Q Val', 134, 30, 50, 14, '0.679', { size: 11, weight: 600, color: C.textPrimary, align: 'center' }),
            txt('TT Gain Lbl', 14, 44, 50, 12, 'Gain', { size: 10, color: C.textSecondary, align: 'center' }),
            txt('TT Freq Lbl', 74, 44, 50, 12, 'Freq', { size: 10, color: C.textSecondary, align: 'center' }),
            txt('TT Q Lbl', 134, 44, 50, 12, 'Q', { size: 10, color: C.textSecondary, align: 'center' }),
          ]
        ),
      ]
    : [];

  return [
    frame('EQUALIZER Card', 102, 260, 1394, 514, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      toggleSwitch('EQ Toggle', 18, 16, true),
      txt('EQ Title', 66, 16, 110, 20, 'EQUALIZER', { size: 13, weight: 600, color: C.textPrimary }),
      txt('EQ Help', 164, 16, 18, 20, '?', { size: 13, color: C.textSecondary }),
      pill('EQ More', 1354, 12, 26, 26, '⋮', C.cardDark, C.textSecondary, { stroke: C.border, radius: 5 }),

      // Band Headers
      pill('H Sub Bass', 66, 54, 210, 24, 'SUB BASS', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4, size: 11 }),
      pill('H Bass', 280, 54, 230, 24, 'BASS', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4, size: 11 }),
      pill('H Low Mids', 514, 54, 114, 24, 'LOW MIDS', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4, size: 11 }),
      pill('H Mid Range', 632, 54, 224, 24, 'MID RANGE', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4, size: 11 }),
      pill('H Upper Mids', 860, 54, 180, 24, 'UPPER MIDS', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4, size: 11 }),
      pill('H Highs', 1044, 54, 304, 24, 'HIGHS', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4, size: 11 }),
      pill('Label Preset Dropdown', 1354, 54, 26, 24, '▾', C.cardDark, C.textSecondary, { stroke: C.border, radius: 4 }),

      // Y axis labels
      txt('Y +12', 12, 92, 46, 16, '+12 dB', { size: 10, color: C.textMuted, align: 'right' }),
      txt('Y +6', 12, 160, 46, 16, '+6 dB', { size: 10, color: C.textMuted, align: 'right' }),
      txt('Y 0', 12, 228, 46, 16, '0 dB', { size: 10, color: C.textMuted, align: 'right' }),
      txt('Y -6', 12, 296, 46, 16, '-6 dB', { size: 10, color: C.textMuted, align: 'right' }),
      txt('Y -12', 12, 364, 46, 16, '-12 dB', { size: 10, color: C.textMuted, align: 'right' }),

      // EQ Grid Frame
      frame('EQ Plot Area', 66, 82, 1314, 344, { fill: '#191D22', stroke: C.border, strokeWeight: 1, cornerRadius: 4 }, [
        rect('Zero dB Line', 0, 152, 1314, 1, { fill: C.border }),
        rect('Plus 6 Line', 0, 84, 1314, 1, { fill: '#232B32' }),
        rect('Minus 6 Line', 0, 220, 1314, 1, { fill: '#232B32' }),
        ...hoverChildren,
        vec(
          'EQ Composite Curve',
          0,
          70,
          1314,
          120,
          'M 0 65 C 100 50, 150 22, 210 18 C 300 12, 420 75, 505 88 C 560 94, 595 52, 650 54 C 760 58, 920 64, 1110 42 C 1200 32, 1260 66, 1314 78',
          { stroke: C.textPrimary, strokeWeight: 2 }
        ),
        ...bandDots,
      ]),

      // X axis labels
      txt('X 20Hz', 76, 434, 46, 14, '20Hz', { size: 10, color: C.textMuted }),
      txt('X 50Hz', 220, 434, 46, 14, '50Hz', { size: 10, color: C.textMuted }),
      txt('X 100Hz', 350, 434, 46, 14, '100Hz', { size: 10, color: C.textMuted }),
      txt('X 500Hz', 600, 434, 46, 14, '500Hz', { size: 10, color: C.textMuted }),
      txt('X 1kHz', 720, 434, 46, 14, '1kHz', { size: 10, color: C.textMuted }),
      txt('X 5kHz', 1000, 434, 46, 14, '5kHz', { size: 10, color: C.textMuted }),
      txt('X 20kHz', 1320, 434, 46, 14, '20kHz', { size: 10, color: C.textMuted }),

      // Bass / Voice / Treble row
      txt('Bass Lbl', 18, 466, 44, 24, 'Bass', { size: 12, color: C.textSecondary }),
      rect('Bass Track', 68, 476, 300, 4, { fill: '#151A1F', cornerRadius: 2 }),
      rect('Bass Thumb', 212, 469, 12, 18, { fill: C.white, cornerRadius: 3 }),
      pill('Bass Val', 380, 466, 62, 24, '0.0 dB', C.cardDark, C.textPrimary, { stroke: C.border, radius: 4, size: 11 }),

      txt('Voice Lbl', 474, 466, 44, 24, 'Voice', { size: 12, color: C.textSecondary }),
      rect('Voice Track', 524, 476, 300, 4, { fill: '#151A1F', cornerRadius: 2 }),
      rect('Voice Thumb', 668, 469, 12, 18, { fill: C.white, cornerRadius: 3 }),
      pill('Voice Val', 836, 466, 62, 24, '0.0 dB', C.cardDark, C.textPrimary, { stroke: C.border, radius: 4, size: 11 }),

      txt('Treble Lbl', 930, 466, 48, 24, 'Treble', { size: 12, color: C.textSecondary }),
      rect('Treble Track', 984, 476, 300, 4, { fill: '#151A1F', cornerRadius: 2 }),
      rect('Treble Thumb', 1128, 469, 12, 18, { fill: C.white, cornerRadius: 3 }),
      pill('Treble Val', 1296, 466, 62, 24, '0.0 dB', C.cardDark, C.textPrimary, { stroke: C.border, radius: 4, size: 11 }),
    ]),

    // SPATIAL AUDIO collapsed footer card
    frame('SPATIAL AUDIO Card', 102, 788, 1394, 58, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      toggleSwitch('Spatial Toggle', 18, 19, true),
      txt('Spatial Title', 66, 19, 140, 20, 'SPATIAL AUDIO', { size: 13, weight: 600, color: C.textPrimary }),
      pill('Headphone Mode', 1106, 15, 122, 28, 'HEADPHONE MODE', C.primaryPurple, C.white, { size: 10, weight: 600 }),
      pill('Speaker Mode', 1232, 15, 114, 28, 'SPEAKER MODE', C.cardDark, C.textSecondary, { stroke: C.border, size: 10, weight: 600 }),
      pill('Spatial More', 1354, 15, 26, 28, '⋮', C.cardDark, C.textSecondary, { stroke: C.border, radius: 5 }),
    ]),
  ];
}

function inlineBrowseCard() {
  const samplePresets = [
    '#Blud', '007 First Light', 'AION', 'ARC Raiders',
    'Ace Combat 8: Wings of theve', 'Aion 2', 'Alan Wake 2', 'Alone in the Dark',
    'Among Us', 'Aniimo', 'Anno 117: Pax Romana', 'Apex Legends',
    'Ark survival evolved', 'Armored Core VI: Fires of Rubicon', 'Assassin\'s Creed Black Flag...', 'Assassin\'s Creed Mirage',
  ];
  const cards = samplePresets.map((name, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const cx = 18 + col * 342;
    const cy = 128 + row * 72;
    return frame(`Preset Card ${i}`, cx, cy, 330, 62, { fill: C.cardDark, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      swirlBadge(`Card Swirl ${i}`, 12, 19, 24, '#323943'),
      txt(`Card Name ${i}`, 46, 0, 244, 62, name, { size: 12, color: C.textPrimary }),
      txt(`Card Star ${i}`, 298, 0, 22, 62, i === 1 ? '★' : '☆', { size: 14, color: i === 1 ? C.mic : C.textSecondary, align: 'center' }),
    ]);
  });

  return frame('BROWSE Panel', 102, 260, 1394, 584, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
    txt('BROWSE Header', 18, 16, 120, 22, 'BROWSE  🎮', { size: 14, weight: 600, color: C.textPrimary }),
    pill('Close Browse', 1350, 14, 28, 28, '×', C.cardDark, C.textSecondary, { stroke: C.border, radius: 5, size: 15 }),
    pill('Filter All', 18, 52, 72, 28, 'All  360', C.primaryPurple, C.white, { size: 11, weight: 600 }),
    pill('Filter SS', 98, 52, 108, 28, 'SteelSeries  359', C.cardDark, C.textSecondary, { stroke: C.border, size: 11 }),
    pill('Filter Favs', 214, 52, 90, 28, 'Favorites  4', C.cardDark, C.textSecondary, { stroke: C.border, size: 11 }),
    pill('Filter My', 312, 52, 94, 28, 'My presets  1', C.cardDark, C.textSecondary, { stroke: C.border, size: 11 }),
    pill('Filter New', 414, 52, 64, 28, 'New  6', C.cardDark, C.textSecondary, { stroke: C.border, size: 11 }),
    pill('Add New Btn', 1278, 52, 98, 28, '+ Add New', C.primaryPurple, C.white, { size: 11, weight: 600 }),
    frame('Search Box', 18, 90, 260, 26, { fill: '#161A1E', stroke: C.border, strokeWeight: 1, cornerRadius: 4 }, [
      txt('Search Placeholder', 10, 0, 220, 26, '🔍  Search', { size: 11, color: C.textSecondary }),
    ]),
    ...cards,
  ]);
}

function micTabContent() {
  const cards = [
    { title: 'CLEARCAST AI NOISE CANCELLATION', y: 260, h: 110, on: true, desc: 'Uses AI to remove background noise from your microphone in real time.' },
    { title: 'NOISE REDUCTION', y: 382, h: 96, on: false, desc: 'Reduces constant ambient noise (fans, hum).' },
    { title: 'NOISE GATE', y: 490, h: 120, on: true, desc: 'Cuts microphone input below threshold.' },
    { title: 'COMPRESSOR', y: 622, h: 110, on: false, desc: 'Balances loud and quiet voice peaks.' },
  ];
  return [
    txt('PRESET Label', 102, 158, 80, 16, '● PRESET', { size: 10, weight: 600, color: C.mic }),
    frame('Mic Preset Card', 102, 178, 280, 66, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      swirlBadge('Mic Art', 12, 13, 40, C.primaryPurple),
      txt('Mic Preset Name', 62, 16, 180, 34, 'Alias Pro - Boom Arm  <', { size: 13, weight: 500, color: C.textPrimary }),
    ]),
    ...cards.map((c) =>
      frame(c.title, 102, c.y, 1394, c.h, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
        toggleSwitch(`${c.title} Toggle`, 18, 18, c.on),
        txt(`${c.title} Heading`, 66, 18, 360, 20, c.title, { size: 13, weight: 600, color: C.textPrimary }),
        txt(`${c.title} Desc`, 66, 46, 620, 20, c.desc, { size: 12, color: C.textSecondary }),
      ])
    ),
  ];
}

function deviceManagerContent() {
  return [
    txt('DM Title', 102, 56, 175, 26, 'Device Manager  ?', { size: 16, weight: 600, color: C.textPrimary }),
    pill('DM Game Pill', 280, 56, 76, 28, '🎮 Game', C.gamePill, C.game, { size: 12, weight: 600 }),
    txt('DM Chat', 370, 56, 52, 28, 'Chat', { size: 12, color: C.textSecondary, align: 'center' }),
    txt('DM Media', 434, 56, 56, 28, 'Media', { size: 12, color: C.textSecondary, align: 'center' }),
    txt('DM Aux', 502, 56, 44, 28, 'Aux', { size: 12, color: C.textSecondary, align: 'center' }),
    txt('DM Mic', 558, 56, 44, 28, 'Mic', { size: 12, color: C.textSecondary, align: 'center' }),
    txt('DM Feedback', 1200, 56, 250, 26, 'Help us improving this feature  Give feedback', { size: 11, color: C.textSecondary, align: 'right' }),
    txt('DM Close', 1474, 56, 24, 26, '×', { size: 16, color: C.textPrimary, align: 'center' }),

    // Left main panel: GAME DEVICES
    frame('GAME DEVICES Card', 102, 102, 1068, 540, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      txt('GD Header', 18, 16, 180, 20, '🎮  GAME DEVICES', { size: 13, weight: 600, color: C.textPrimary }),
      txt('Show Lbl', 710, 18, 44, 18, 'SHOW', { size: 10, color: C.textSecondary }),
      pill('Only Active', 760, 14, 130, 26, 'Only active devices', C.primaryPurple, C.white, { size: 11, weight: 500 }),
      pill('All Devices', 896, 14, 96, 26, 'All devices', C.cardDark, C.textSecondary, { stroke: C.border, size: 11 }),

      txt('Priority Header', 18, 56, 220, 16, 'OUTPUT DEVICE PRIORITY LIST  ?', { size: 10, weight: 600, color: C.textSecondary }),
      frame('Priority Box', 18, 80, 504, 396, { fill: '#191D22', stroke: C.border, strokeWeight: 1, cornerRadius: 5 }, [
        frame('Current Device Row', 12, 12, 480, 54, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 5 }, [
          txt('Drag', 10, 0, 16, 54, '⋮⋮', { size: 12, color: C.textSecondary }),
          txt('Curr Tag', 32, 8, 140, 16, '● CURRENT DEVICE', { size: 9, weight: 600, color: C.game }),
          txt('Curr Name', 32, 26, 340, 20, 'Speakers (Realtek(R) Audio)', { size: 12, color: C.textPrimary }),
          pill('Curr Vol', 416, 15, 54, 24, '100%', C.cardDark, C.textPrimary, { stroke: C.border, radius: 4, size: 11 }),
        ]),
      ]),

      txt('Excluded Header', 544, 56, 200, 16, 'EXCLUDED DEVICES  ?', { size: 10, weight: 600, color: C.textSecondary }),
      frame('Excluded Box', 544, 80, 506, 396, { fill: '#191D22', stroke: C.border, strokeWeight: 1, cornerRadius: 5 }, [
        txt('Excluded Empty', 16, 16, 120, 18, 'No device', { size: 11, color: C.textMuted }),
      ]),

      txt('Same Device Lbl', 18, 496, 250, 20, 'Use the same device on all output channels  ?', { size: 11, color: C.textSecondary }),
      toggleSwitch('Same Device Toggle', 284, 496, false),
    ]),

    // Backup Device Switch card
    frame('BACKUP DEVICE SWITCH Card', 102, 658, 1068, 76, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      txt('BDS Header', 18, 14, 240, 18, 'BACKUP DEVICE SWITCH  ?', { size: 12, weight: 600, color: C.textPrimary }),
      txt('BDS Sub', 18, 40, 440, 18, 'Sonar will handle your devices like a pro ensuring an endless audio experience!', { size: 11, color: C.game }),
      pill('BDS Manual', 916, 22, 64, 30, 'Manual', C.cardDark, C.textSecondary, { stroke: C.border, size: 11 }),
      pill('BDS Auto', 986, 22, 64, 30, 'Auto', C.primaryPurple, C.white, { size: 11, weight: 600 }),
    ]),

    // Right column
    frame('CHANNEL FORMAT Card', 1188, 102, 308, 86, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      txt('CF Header', 16, 14, 200, 18, '🎮  CHANNEL FORMAT', { size: 12, weight: 600, color: C.textPrimary }),
      txt('CF Value', 16, 46, 220, 18, 'Hi-Res 24 bit / 96 kHz', { size: 12, color: C.textSecondary }),
    ]),
    frame('DM SHORTCUTS Card', 1188, 204, 308, 250, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
      txt('DM SC Header', 16, 14, 200, 18, '🎮  SHORTCUTS  ?', { size: 12, weight: 600, color: C.textPrimary }),
      txt('DM SC Dev', 16, 46, 140, 16, 'Device change', { size: 11, color: C.textSecondary }),
      txt('Prev Dev', 16, 70, 140, 22, 'PREVIOUS DEVICE', { size: 10, color: C.textMuted }),
      rect('Prev Box', 190, 70, 100, 22, { fill: C.cardDark, stroke: C.border, strokeWeight: 1, cornerRadius: 4 }),
      txt('Next Dev', 16, 100, 140, 22, 'NEXT DEVICE', { size: 10, color: C.textMuted }),
      rect('Next Box', 190, 100, 100, 22, { fill: C.cardDark, stroke: C.border, strokeWeight: 1, cornerRadius: 4 }),
      txt('DM SC Vol', 16, 134, 140, 16, 'Volume & Mute', { size: 11, color: C.textSecondary }),
      txt('Vol Up', 16, 158, 140, 22, 'VOLUME UP', { size: 10, color: C.textMuted }),
      rect('Vol Up Box', 190, 158, 100, 22, { fill: C.cardDark, stroke: C.border, strokeWeight: 1, cornerRadius: 4 }),
      txt('Vol Dn', 16, 188, 140, 22, 'VOLUME DOWN', { size: 10, color: C.textMuted }),
      rect('Vol Dn Box', 190, 188, 100, 22, { fill: C.cardDark, stroke: C.border, strokeWeight: 1, cornerRadius: 4 }),
      txt('Mute Row', 16, 218, 140, 22, 'MUTE', { size: 10, color: C.textMuted }),
      rect('Mute Box', 190, 218, 100, 22, { fill: C.cardDark, stroke: C.border, strokeWeight: 1, cornerRadius: 4 }),
    ]),
  ];
}

function ggSettingsScreen(subTab) {
  const isOverlays = subTab === 'overlays';
  return ggShell(
    isOverlays ? '03c Settings — Overlays' : '03b Settings — Shortcuts',
    isOverlays ? 3280 : 1640,
    0,
    null,
    'settings',
    [
      // Left Settings Nav (248px)
      rect('Settings Sidebar', 0, 36, 248, 864, { fill: '#181D22' }),
      rect('Settings Sidebar Border', 247, 36, 1, 864, { fill: C.divider }),
      txt('SETTINGS Heading', 20, 52, 140, 24, 'SETTINGS', { size: 14, weight: 700, color: C.textPrimary }),
      txt('SONAR Group', 20, 92, 140, 18, 'SONAR', { size: 11, weight: 600, color: C.textSecondary }),
      pill('Nav Shortcuts', 14, 118, 220, 32, 'Shortcuts', isOverlays ? 'none' : '#2A3038', C.textPrimary, { align: 'left', radius: 5 }),
      pill('Nav Overlays', 14, 156, 220, 32, 'Overlays', isOverlays ? '#2A3038' : 'none', C.textPrimary, { align: 'left', radius: 5 }),

      // Close X top right
      txt('Settings Close', 1470, 52, 24, 24, '×', { size: 18, color: C.textPrimary, align: 'center' }),
      rect('Settings Top Line', 280, 92, 1200, 1, { fill: C.divider }),

      ...(isOverlays
        ? [
            txt('Overlays Title', 280, 114, 200, 24, 'OVERLAYS', { size: 15, weight: 600, color: C.textPrimary }),
            txt('Overlays Sub', 280, 140, 480, 18, 'Turn on & off overlays to notify you that Sonar is working in the background.', { size: 12, color: C.textSecondary }),
            txt('Disp Overlays', 280, 178, 240, 20, 'Display overlays', { size: 13, weight: 500, color: C.textPrimary }),
            toggleSwitch('Disp Overlays Toggle', 1446, 178, true),
            txt('Disp Overlays Sub', 280, 202, 420, 18, 'Sonar will display an animation to let you know that an event has taken place.', { size: 11, color: C.textSecondary }),
            txt('Disp HW Overlays', 280, 236, 300, 20, 'Display hardware triggered overlays', { size: 13, weight: 500, color: C.textPrimary }),
            toggleSwitch('Disp HW Toggle', 1446, 236, true),
            txt('Disp HW Sub', 280, 260, 440, 18, 'Turn on & off hardware triggered overlays (Alias - Alias pro)', { size: 11, color: C.textSecondary }),

            ...['Volume', 'Mute / Unmute', 'Multiple actions', 'Device change'].flatMap((lbl, idx) => [
              pill(`Chk ${idx}`, 280, 294 + idx * 30, 16, 16, '✓', C.primaryPurple, C.white, { radius: 3, size: 10 }),
              txt(`Chk Lbl ${idx}`, 306, 292 + idx * 30, 220, 20, lbl, { size: 12, color: C.textPrimary }),
            ]),

            txt('Overlay Pos Lbl', 280, 426, 160, 18, 'Overlay position', { size: 11, color: C.textSecondary }),
            frame('Overlay Pos Box', 280, 450, 720, 76, { fill: '#191D22', stroke: C.border, strokeWeight: 1, cornerRadius: 5 }, [
              frame('Pos Preview', 16, 16, 76, 44, { fill: '#161A1E', stroke: C.borderLight, strokeWeight: 1, cornerRadius: 3 }, [
                rect('Pos Preview Pill', 48, 6, 20, 6, { fill: C.primaryPurple, cornerRadius: 2 }),
              ]),
              txt('Pos Text', 112, 0, 300, 76, 'Top Right (Default)', { size: 12, color: C.textPrimary }),
              txt('Pos Chevron', 684, 0, 24, 76, '▾', { size: 13, color: C.textSecondary, align: 'center' }),
            ]),
          ]
        : [
            txt('Shortcuts Title', 280, 114, 200, 24, 'SHORTCUTS', { size: 15, weight: 600, color: C.textPrimary }),
            ...['MASTER', 'GAME', 'CHAT', 'MEDIA', 'AUX', 'MIC', 'CHATMIX', 'CONFIGURATION'].map((cat, idx) =>
              frame(`SC Cat ${cat}`, 280, 152 + idx * 72, 1200, 60, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
                txt(`SC Cat Lbl ${cat}`, 18, 0, 220, 60, cat, { size: 13, weight: 600, color: C.textPrimary }),
                txt(`SC Cat Bind ${cat}`, 1060, 0, 120, 60, 'Not bound', { size: 11, color: C.textSecondary, align: 'right' }),
              ])
            ),
          ]),
    ]
  );
}

function tokensPageFrame() {
  const swatches = [
    { name: 'bg/canvas', hex: C.canvas },
    { name: 'bg/sidebar', hex: C.sidebar },
    { name: 'bg/card', hex: C.card },
    { name: 'bg/editor', hex: C.editor },
    { name: 'bg/popup', hex: C.popup },
    { name: 'brand/orange', hex: C.brandOrange },
    { name: 'role/master', hex: C.master },
    { name: 'role/game', hex: C.game },
    { name: 'role/chat', hex: C.chat },
    { name: 'role/media', hex: C.media },
    { name: 'role/aux', hex: C.aux },
    { name: 'role/mic', hex: C.mic },
    { name: 'status/red', hex: C.red },
  ];

  const swatchNodes = swatches.map((s, i) => {
    const col = i % 7;
    const row = Math.floor(i / 7);
    const sx = 40 + col * 206;
    const sy = 110 + row * 116;
    return frame(`Swatch ${s.name}`, sx, sy, 190, 96, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 8 }, [
      rect('Color Chip', 12, 12, 166, 44, { fill: s.hex, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }),
      txt('Token Name', 12, 62, 166, 14, s.name, { size: 11, weight: 600, color: C.textPrimary }),
      txt('Token Hex', 12, 76, 166, 14, s.hex, { size: 10, color: C.textSecondary }),
    ]);
  });

  return frame('Design System — Tokens & UI Kit', 0, 0, 1520, 900, { fill: C.canvas }, [
    txt('DS Heading', 40, 32, 620, 32, 'Sonar 1:1 Design System — Tokens & UI Kit', { size: 22, weight: 700, color: C.textPrimary }),
    txt('DS Sub', 40, 68, 720, 20, 'Extracted from app/src/theme.rs & verified against live SteelSeries GG captures (Inter 400–700).', { size: 12, color: C.textSecondary }),
    ...swatchNodes,

    // Typography scale
    frame('Typography Scale', 40, 370, 680, 240, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 8 }, [
      txt('Typo Title', 20, 16, 200, 20, 'TYPOGRAPHY (Inter)', { size: 12, weight: 600, color: C.textSecondary }),
      txt('Typo H1', 20, 48, 400, 26, 'Sonar — 18px SemiBold (600)', { size: 18, weight: 600, color: C.textPrimary }),
      txt('Typo H2', 20, 84, 400, 22, 'CHANNEL HEADER — 14px SemiBold (600)', { size: 14, weight: 600, color: C.game }),
      txt('Typo Body', 20, 118, 400, 20, 'Preset & Device Label — 12px Regular/Medium', { size: 12, weight: 500, color: C.textPrimary }),
      txt('Typo Small', 20, 148, 400, 18, 'Secondary Metadata & Shortcuts — 11px Regular', { size: 11, weight: 400, color: C.textSecondary }),
      txt('Typo Micro', 20, 176, 400, 16, 'AXIS & BADGE — 10px SemiBold', { size: 10, weight: 600, color: C.textMuted }),
    ]),

    // Core UI Components showcase
    frame('UI Components Kit', 744, 370, 736, 240, { fill: C.card, stroke: C.border, strokeWeight: 1, cornerRadius: 8 }, [
      txt('Comp Title', 20, 16, 200, 20, 'CORE COMPONENTS', { size: 12, weight: 600, color: C.textSecondary }),
      pill('Comp Mixer Pill', 20, 52, 68, 30, 'Mixer', C.primaryPurple, C.white, { size: 12, weight: 600 }),
      pill('Comp Game Pill', 98, 52, 74, 30, '🎮 Game', C.gamePill, C.game, { size: 12, weight: 600 }),
      toggleSwitch('Comp Toggle On', 194, 57, true),
      toggleSwitch('Comp Toggle Off', 242, 57, false),
      pill('Comp Mute Idle', 300, 54, 32, 26, '🔊', '#272F37', C.textSecondary, { stroke: C.border, radius: 5 }),
      pill('Comp Mute Active', 342, 54, 32, 26, '🔇', C.card, C.red, { stroke: C.red, radius: 5 }),
      pill('Comp Primary CTA', 392, 52, 120, 30, 'Browse', C.primaryPurple, C.white, { size: 12, weight: 600 }),
      // Fader sample
      rect('Comp Fader Track', 560, 44, 6, 160, { fill: '#151A1F', cornerRadius: 3 }),
      rect('Comp Meter', 560, 108, 6, 96, { fill: C.meterGreen, cornerRadius: 3 }),
      frame('Comp Thumb', 551, 86, 18, 22, { fill: C.white, cornerRadius: 4 }, [
        rect('Notch', 5, 10, 8, 2, { fill: C.primaryPurple }),
      ]),
      // Tooltip sample
      frame('Comp Tooltip', 20, 108, 196, 62, { fill: C.tooltip, stroke: C.border, strokeWeight: 1, cornerRadius: 6 }, [
        ellipse('Dot', 10, 12, 8, 8, { fill: '#9C53FF' }),
        txt('En', 24, 8, 54, 16, 'Enabled', { size: 11, weight: 500, color: C.textPrimary }),
        txt('Type', 112, 8, 76, 16, 'Peaking EQ', { size: 11, color: C.textPrimary }),
        txt('Vals', 14, 32, 168, 16, '5.0 dB   •   60 Hz   •   0.679', { size: 11, weight: 600, color: C.textPrimary, align: 'center' }),
      ]),
    ]),
  ]);
}

function buildCommands() {
  const cmds = [];

  // 1. Variables collection
  cmds.push({
    command: 'variable.createCollection',
    params: { name: 'Sonar Tokens', modes: ['Dark'] },
  });
  const tokenVars = [
    ['bg/canvas', C.canvas],
    ['bg/sidebar', C.sidebar],
    ['bg/card', C.card],
    ['bg/editor', C.editor],
    ['bg/popup', C.popup],
    ['border/subtle', C.border],
    ['text/primary', C.textPrimary],
    ['text/secondary', C.textSecondary],
    ['brand/orange', C.brandOrange],
    ['role/master', C.master],
    ['role/game', C.game],
    ['role/game-pill', C.gamePill],
    ['role/chat', C.chat],
    ['role/media', C.media],
    ['role/aux', C.aux],
    ['role/mic', C.mic],
    ['status/red', C.red],
  ];
  for (const [name, value] of tokenVars) {
    cmds.push({
      command: 'variable.create',
      params: { collection: 'Sonar Tokens', name, type: 'color', value },
    });
  }

  // Page 1: 00 Tokens & Components
  cmds.push({ command: 'page.rename', params: { name: '00 Tokens & Components' } });
  cmds.push({ command: 'page.setBackground', params: { color: C.pageBg } });
  cmds.push({ command: 'node.create', params: tokensPageFrame() });

  // Page 2: 01 Mixer (opening page)
  cmds.push({ command: 'page.add', params: { name: '01 Mixer' } });
  cmds.push({ command: 'page.setBackground', params: { color: C.pageBg } });
  cmds.push({ command: 'page.setOpening', params: {} });

  const mixerFrames = [
    ggShell('01a Mixer — Classic (Idle)', 0, 0, 'Mixer', 'sonar', mixerPageContent({})),
    ggShell('01b Mixer — Preset Dropdown', 1640, 0, 'Mixer', 'sonar', mixerPageContent({ popup: 'preset' })),
    ggShell('01c Mixer — Device Dropdown', 3280, 0, 'Mixer', 'sonar', mixerPageContent({ popup: 'device' })),
    ggShell('01d Mixer — Inline Master Editor (Classic)', 4920, 0, 'Mixer', 'sonar', mixerPageContent({ masterClassicEditor: true })),
    ggShell('01e Mixer — Streamer Mode (Dual Faders + Inline Master)', 6560, 0, 'Mixer', 'sonar', mixerPageContent({ streamer: true, masterStreamerEditor: true })),
  ];
  for (const mf of mixerFrames) {
    cmds.push({ command: 'node.create', params: mf });
  }

  // Page 3: 02 Channel Tabs & EQ
  cmds.push({ command: 'page.add', params: { name: '02 Channel Tabs & EQ' } });
  cmds.push({ command: 'page.setBackground', params: { color: C.pageBg } });
  const channelFrames = [
    ggShell('02a Game Tab — Idle EQ & Favorites', 0, 0, 'Game', 'sonar', [...gameHeaderStrip(false), ...eqGraphCard(false)]),
    ggShell('02b Game Tab — EQ Band Hover', 1640, 0, 'Game', 'sonar', [...gameHeaderStrip(false), ...eqGraphCard(true)]),
    ggShell('02c Game Tab — Inline Browse Presets', 3280, 0, 'Game', 'sonar', [...gameHeaderStrip(true), inlineBrowseCard()]),
    ggShell('02d Mic Tab — ClearCast AI & Noise Gate', 4920, 0, 'Mic', 'sonar', micTabContent()),
  ];
  for (const cf of channelFrames) {
    cmds.push({ command: 'node.create', params: cf });
  }

  // Page 4: 03 Device Manager & Settings
  cmds.push({ command: 'page.add', params: { name: '03 Device Manager & Settings' } });
  cmds.push({ command: 'page.setBackground', params: { color: C.pageBg } });
  const settingsFrames = [
    ggShell('03a Device Manager — Output (Game)', 0, 0, null, 'sonar', deviceManagerContent()),
    ggSettingsScreen('shortcuts'),
    ggSettingsScreen('overlays'),
  ];
  for (const sf of settingsFrames) {
    cmds.push({ command: 'node.create', params: sf });
  }

  // Page 5: 99 Live GG Reference
  cmds.push({ command: 'page.add', params: { name: '99 Live GG Reference' } });
  cmds.push({ command: 'page.setBackground', params: { color: C.pageBg } });
  const refs = [
    '01_mixer_classic_idle.png',
    '04_mixer_preset_dropdown.png',
    '05a_mixer_device_dropdown_game.png',
    '07_mixer_inline_editor_master.png',
    '13_mixer_streamer_inline_editors.png',
    '16_game_tab_top.png',
    '17_game_eq_band_hover.png',
    '20b_preset_browser_modal.png',
    '29_settings_backup_device_switch_output.png',
    '31_settings_shortcuts.png',
    '32_settings_overlays.png',
  ];
  refs.forEach((file, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const rx = col * 1640;
    const ry = row * 1020;
    cmds.push({
      command: 'node.create',
      params: txt(`Ref Label ${file}`, rx, ry - 36, 900, 28, file, { size: 18, weight: 600, color: C.textPrimary }),
    });
    cmds.push({
      command: 'image.place',
      params: {
        path: path.join(LIVE_DIR, file),
        x: rx,
        y: ry,
        width: 1520,
        height: 900,
        name: file,
      },
    });
  });

  return cmds;
}

fs.mkdirSync(DESIGN_DIR, { recursive: true });
const cmds = buildCommands();
fs.writeFileSync(SCRIPT_FILE, JSON.stringify(cmds, null, 2), 'utf8');
console.log(`Wrote ${cmds.length} FigCraft commands to ${SCRIPT_FILE}`);

execFileSync(
  FIGCRAFT_CLI,
  [
    'run',
    SCRIPT_FILE,
    '--out',
    OUT_FILE,
    '--automation-read-root',
    ROOT,
    '--automation-write-root',
    ROOT,
  ],
  { stdio: 'inherit' }
);
console.log(`Generated ${OUT_FILE}`);
