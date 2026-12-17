const fs = require('fs');
const path = require('path');
const root = 'C:/Users/KristianEki/AppData/Roaming/craft-anything/engines/ghidra-cache/9068ad0a5c201daa-f2dfab6faedc84f0';
function walk(dir, depth) {
  let ents = [];
  try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
  for (const e of ents) {
    const p = path.join(dir, e.name);
    if (/\.lock$/i.test(e.name) || /^~/.test(e.name)) console.log('LOCK ' + p);
    if (e.isDirectory() && depth < 4) walk(p, depth + 1);
  }
}
walk(root, 0);
console.error('scanned ' + root);
