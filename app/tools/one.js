const fs = require('fs');
const p = 'C:/Users/KristianEki/AppData/Roaming/steelseries-gg-client/Cache/Cache_Data/f_00016e';
const b = fs.readFileSync(p);
console.log('head', b.slice(0, 120).toString('latin1'));
for (const n of ['sonar', 'Sonar', 'soundstage', 'index.html', 'assets/', '.js', '.css', '6000']) {
  const i = b.toString('latin1').indexOf(n);
  console.log(n + ' -> ' + i + (i >= 0 ? '  ctx: ' + b.slice(Math.max(0, i - 80), i + 120).toString('latin1').replace(/[^\x20-\x7e]/g, '.') : ''));
}
