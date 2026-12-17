const fs = require('fs');
const p = 'C:/PROGRA~1/SteelSeries/GG/localization/en_US.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8')).locale;
const out = {};
(function walk(o, pre) {
  for (const k of Object.keys(o)) {
    const v = o[k], nk = pre ? pre + '.' + k : k;
    if (v && typeof v === 'object') walk(v, nk);
    else out[nk] = v;
  }
})(j, '');
const keep = {};
const want = ['soundstage.', 'widgets.equalizer.', 'widgets.autoFlattenEQ.'];
for (const k of Object.keys(out).sort()) {
  if (want.some(w => k.startsWith(w))) keep[k] = out[k];
}
fs.writeFileSync('sonar_en.json', JSON.stringify(keep, null, 1), 'utf8');
console.error('wrote ' + Object.keys(keep).length + ' keys');
