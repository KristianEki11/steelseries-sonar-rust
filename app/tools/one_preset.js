const fs = require('fs');
const a = JSON.parse(fs.readFileSync('presets.json', 'utf8'));
const which = process.argv[2];
const p = which ? a.find(x => x.name === which) : a[0];
console.log(JSON.stringify(p, null, 1).slice(0, 12000));
