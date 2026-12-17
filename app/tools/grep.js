const j = require('../sonar_en.json');
const re = new RegExp((process.argv[2] || 'tab|nav').replace(/^"|"$/g, ''), 'i');
let n = 0;
for (const k of Object.keys(j)) if (re.test(k)) { console.log(k + '\t' + JSON.stringify(j[k])); n++; }
console.error('matched ' + n);
