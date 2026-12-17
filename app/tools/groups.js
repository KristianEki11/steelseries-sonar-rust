const j = require('../sonar_en.json');
const g = {};
for (const k of Object.keys(j)) {
  const parts = k.split('.');
  const key = parts.slice(0, 2).join('.');
  g[key] = (g[key] || 0) + 1;
}
for (const k of Object.keys(g).sort()) console.log(k + '\t' + g[k]);
