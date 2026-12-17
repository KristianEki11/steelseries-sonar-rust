// Pull out the URLs recorded in an Electron simple-cache entry.
const fs = require('fs');
const dir = 'C:/Users/KristianEki/AppData/Roaming/steelseries-gg-client/Cache/Cache_Data/';
for (const f of process.argv.slice(2)) {
  const b = fs.readFileSync(dir + f);
  const s = b.toString('latin1');
  const urls = [...s.matchAll(/https?:\/\/[\x21-\x7e]{6,200}/g)].map(m => m[0]);
  const uniq = [...new Set(urls)].slice(0, 12);
  console.log(f + ' ' + b.length + ' -> ' + uniq.join(' | ').slice(0, 600));
}
