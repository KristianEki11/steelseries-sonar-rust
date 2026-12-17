const fs = require('fs');
const dir = 'C:/Program Files/SteelSeries/GG/apps/sonar/';
const n = process.argv[2];
const pick = (process.argv[3] || '').split('|').filter(Boolean);
const b = fs.readFileSync(dir + n);
let start = -1;
for (let i = 0; i + 3 < b.length; i++) {
  const a = b[i];
  const ok = (a >= 32 && a < 127) || (a === 0 && b[i + 1] >= 32 && b[i + 1] < 127);
  if (ok) { if (start < 0) start = i; continue; }
  if (start >= 0) {
    const len = i - start;
    if (len >= 4000) {
      const t = b.slice(start, i).toString('utf16le');
      if (!pick.length || pick.some(p => t.includes(p))) {
        console.log('--- @' + start + ' len ' + len + ' ---');
        console.log(t.slice(0, 12000));
      }
    }
    start = -1;
  }
}
