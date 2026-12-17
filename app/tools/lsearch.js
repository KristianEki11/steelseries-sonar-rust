// Search the shipped English locale for any key or value matching a regex.
const fs = require('fs');
const j = JSON.parse(fs.readFileSync('C:/PROGRA~1/SteelSeries/GG/localization/en_US.json', 'utf8')).locale;
const out = {};
(function walk(o, pre) {
  for (const k of Object.keys(o)) {
    const v = o[k], nk = pre ? pre + '.' + k : k;
    if (v && typeof v === 'object') walk(v, nk);
    else out[nk] = v;
  }
})(j, '');
const re = new RegExp(process.argv[2].replace(/^"|"$/g, ''), 'i');
let n = 0;
for (const k of Object.keys(out).sort()) {
  if (re.test(k) || re.test(String(out[k]))) { console.log(k + '\t' + out[k]); if (++n > 400) break; }
}
console.error('matches ' + n);
