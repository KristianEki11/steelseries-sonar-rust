// List embedded resources (deflate-compressed blobs) inside .NET assemblies.
const fs = require('fs');
const dir = 'C:/Program Files/SteelSeries/GG/apps/sonar/';
const names = ['SteelSeriesSonar.dll', 'SoundStage.Api.dll', 'SoundStage.Models.dll', 'SoundStage.Services.dll', 'SoundStage.AudioRepository.dll', 'Sonar.APOAPI.dll'];
let offset = 0;
while (offset < names.length) { names[offset++] && list(names[offset - 1]); }
function list(n) {
  let b;
  try { b = fs.readFileSync(dir + n); } catch (e) { console.log(n + ': ' + e.message); return; }
  // scan for long runs of plausible text (ASCII or UTF-16) >= 20 KB inside deflate-free data
  let runs = [], start = -1, kind = '';
  for (let i = 0; i + 3 < b.length; i++) {
    const a = b[i];
    if (a >= 32 && a < 127) { if (start < 0) { start = i; kind = 'ascii'; } continue; }
    if (a === 0 && b[i + 1] >= 32 && b[i + 1] < 127) { if (start < 0) { start = i; kind = 'utf16'; } continue; }
    if (start >= 0) { if (i - start >= 4000) runs.push([start, i - start, kind]); start = -1; }
  }
  runs.sort((x, y) => y[1] - x[1]);
  console.log('== ' + n + ' size ' + b.length + ' large text runs: ' + runs.map(r => r[0] + '/' + r[1] + '/' + r[2]).slice(0, 8).join(', '));
  // also count zlib header occurrences (0x78 0x9C / 0x78 0xDA)
  let z = 0; for (let i = 0; i + 1 < b.length; i++) if (b[i] === 0x78 && (b[i + 1] === 0x9c || b[i + 1] === 0xda || b[i + 1] === 0x01)) z++;
  console.log('   zlib-like headers: ' + z);
}
