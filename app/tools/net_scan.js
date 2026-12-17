const fs = require('fs');
const dir = 'C:/Users/KristianEki/AppData/Roaming/steelseries-gg-client/Network/';
const needles = process.argv.slice(2);
for (const f of fs.readdirSync(dir)) {
  const p = dir + f;
  let st; try { st = fs.statSync(p); } catch (e) { continue; }
  if (!st.isFile()) continue;
  const b = fs.readFileSync(p);
  const s = b.toString('latin1');
  const found = needles.filter(n => s.includes(n));
  console.log(f + ' ' + b.length + (found.length ? ' HIT ' + found.join(',') : ''));
}
