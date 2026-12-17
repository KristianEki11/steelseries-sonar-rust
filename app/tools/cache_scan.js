// Scan the Electron HTTP cache for Sonar frontend files (index.html, JS/CSS) by content.
const fs = require('fs');
const dir = 'C:/Users/KristianEki/AppData/Roaming/steelseries-gg-client/Cache/Cache_Data/';
const files = fs.readdirSync(dir).filter(f => f.startsWith('f_'));
const needles = process.argv.slice(2);
let hits = 0;
for (const f of files) {
  const p = dir + f;
  let b;
  try { b = fs.readFileSync(p); } catch (e) { continue; }
  if (b.length > 40 * 1024 * 1024) { console.log(f + ' HUGE ' + b.length); }
  const s = b.toString('latin1');
  for (const n of needles) {
    if (s.includes(n)) {
      const i = s.indexOf('http');
      console.log(f + ' size=' + b.length + ' needle=' + n + ' at=' + s.indexOf(n));
      hits++;
      break;
    }
  }
}
console.error('files ' + files.length + ' hits ' + hits);
