const fs = require('fs');
const files = fs.readdirSync('.inspect/pretty/render').filter(f => f.endsWith('.js'));
const re = new RegExp(process.argv[2], 'i');
let n = 0;
for (const f of files) {
  const lines = fs.readFileSync('.inspect/pretty/render/' + f, 'utf8').split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (re.test(lines[i])) { console.log(f + ':' + (i + 1) + ': ' + lines[i].trim().slice(0, 260)); if (++n > 120) process.exit(0); }
  }
}
console.error('hits ' + n);
