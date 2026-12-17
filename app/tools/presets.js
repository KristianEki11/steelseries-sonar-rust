// Copy the cached Sonar preset catalogue to a local JSON and summarise it.
const fs = require('fs');
const src = 'C:/Users/KristianEki/AppData/Roaming/steelseries-gg-client/Cache/Cache_Data/f_00016e';
let s = fs.readFileSync(src, 'latin1');
const start = s.indexOf('[{');
const end = s.lastIndexOf('}]') + 2;
s = s.slice(start, end);
const arr = JSON.parse(s);
fs.writeFileSync('presets.json', JSON.stringify(arr));
console.log('presets ' + arr.length);
console.log('keys ' + JSON.stringify(Object.keys(arr[0])));
const names = {};
for (const p of arr) { const k = (p.category || 'none'); names[k] = (names[k] || 0) + 1; }
console.log('categories ' + JSON.stringify(names));
const types = {};
(function w(o) { if (o && typeof o === 'object') { for (const k of Object.keys(o)) { if (k === 'type' && typeof o[k] === 'string') types[o[k]] = (types[o[k]] || 0) + 1; w(o[k]); } } })(arr);
console.log('filter/inner types ' + JSON.stringify(types));
