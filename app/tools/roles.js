// Find where channel roles map to colours (kc.Xh.Game etc.) in the render bundle.
const fs = require('fs');
const files = fs.readdirSync('.inspect/pretty/render').filter(f => f.endsWith('.js'));
const re = /(Game|ChatRender|ChatCapture|Media|Aux)\s*:\s*\{[^}]{0,200}colors/s;
for (const f of files) {
  const s = fs.readFileSync('.inspect/pretty/render/' + f, 'utf8');
  const lines = s.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (re.test(lines[i]) || (/(Game|ChatRender|ChatCapture|Media|Aux)\b/.test(lines[i]) && /colors\s*:/.test(lines[i]))) {
      console.log(f + ':' + (i + 1) + ': ' + lines[i].slice(0, 300));
    }
  }
}
