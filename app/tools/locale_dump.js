const fs = require('fs');
const p = 'C:/PROGRA~1/SteelSeries/GG/localization/en_US.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8')).locale;
const q = (process.argv[2] || 'sonar').toLowerCase();
const out = {};
(function walk(o, pre) {
  for (const k of Object.keys(o)) {
    const v = o[k], nk = pre ? pre + '.' + k : k;
    if (v && typeof v === 'object') walk(v, nk);
    else out[nk] = v;
  }
})(j, '');
const ks = Object.keys(out).sort();
console.error('total ' + ks.length + ', matching ' + ks.filter(k => k.toLowerCase().includes(q)).length);
for (const k of ks) {
  if (k.toLowerCase().includes(q)) console.log(k + '\t' + JSON.stringify(out[k]));
}
