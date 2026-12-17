// Extract the Steelseries theme colour tokens from the renderer bundle.
const fs = require('fs');
const s = fs.readFileSync('.inspect/pretty/render/122.js', 'utf8');
const re = /([A-Z][A-Z0-9_]{2,})\s*:\s*"(#[0-9A-Fa-f]{3,8}|rgba?\([^)]*\))"/g;
const out = {};
let m;
while ((m = re.exec(s))) if (!(m[1] in out)) out[m[1]] = m[2];
const want = Object.keys(out).filter(k => /^(PRIMARY_PURPLE|BLACK_SECONDARY|WHITE|SECONDARY_TROUT|TERTIARY_TRACK|SUPPORT_BLUE|SUPPORT_ORANGE|SUPPORT_RED|SUPPORT_GREEN|SUPPORT_YELLOW|DIM|ACCENT|DISABLED)/.test(k));
want.sort().forEach(k => console.log(k + '\t' + out[k]));
console.error('tokens ' + Object.keys(out).length);
