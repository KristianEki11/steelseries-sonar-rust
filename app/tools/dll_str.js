// Extract UTF-8 XML and printable strings (>=6 chars) from a .NET assembly's raw bytes.
const fs = require('fs');
const dir = 'C:/Program Files/SteelSeries/GG/apps/sonar/';
const n = process.argv[2];
const mode = process.argv[3] || 'ascii';
const re = process.argv[4] ? new RegExp(process.argv[4], 'i') : null;
const b = fs.readFileSync(dir + n);
if (mode === 'xml') {
  // UTF-8 XML resources: find <?xml ... > ... </
  const s = b.toString('latin1');
  const starts = [];
  let i = 0;
  while ((i = s.indexOf('<?xml', i)) >= 0) { starts.push(i); i++; }
  console.log('xml starts: ' + starts.length + ' at ' + starts.join(', '));
  for (const st of starts) {
    const end = s.indexOf('<', st + 6); // dummy
    const e2 = s.indexOf('\u0000', st);
    console.log('--- @' + st + ' ---');
    console.log(s.slice(st, e2 < 0 ? st + 4000 : Math.min(e2, st + 4000)));
  }
} else {
  const out = [];
  let start = -1;
  for (let i = 0; i <= b.length; i++) {
    const a = b[i];
    if (a >= 32 && a < 127) { if (start < 0) start = i; continue; }
    if (start >= 0) { const len = i - start; if (len >= 6) { const t = b.slice(start, i).toString('latin1'); if (!re || re.test(t)) out.push(start + ' ' + t); } start = -1; }
  }
  console.log(out.join('\n'));
  console.error('strings ' + out.length);
}
