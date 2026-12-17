const fs = require('fs');
const j = JSON.parse(fs.readFileSync('mechanics.json', 'utf8'));
console.log('version ' + j.version + ', ' + j.values.length + ' values');
const groups = {};
let sourced = 0, estimated = 0;
for (const v of j.values) {
  groups[v.group] = (groups[v.group] || 0) + 1;
  if (v.source) sourced++; else estimated++;
  if (!v.source && !v.estimated) console.log('MISSING PROVENANCE: ' + v.name);
  if (!('value' in v)) console.log('MISSING VALUE: ' + v.name);
}
console.log('groups: ' + JSON.stringify(groups));
console.log('with source: ' + sourced + ', estimated-only: ' + estimated);
