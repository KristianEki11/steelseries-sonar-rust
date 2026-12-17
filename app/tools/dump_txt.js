const fs = require('fs');
const j = require('../sonar_en.json');
const out = [];
for (const k of Object.keys(j).sort()) out.push(k + '\t' + j[k]);
fs.writeFileSync('sonar_en.txt', out.join('\n'), 'utf8');
console.error('lines ' + out.length);
