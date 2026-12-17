const fs = require('fs');
const p = 'C:/Users/KristianEki/AppData/Roaming/craft-anything/engines/ghidra-cache/9068ad0a5c201daa-f2dfab6faedc84f0/craft-anything-project.lock';
try {
  const st = fs.statSync(p);
  console.log('lock exists, mtime ' + st.mtime.toISOString() + ' size ' + st.size);
  console.log('content: ' + JSON.stringify(fs.readFileSync(p, 'utf8').slice(0, 400)));
} catch (e) { console.log('no lock: ' + e.code); }
