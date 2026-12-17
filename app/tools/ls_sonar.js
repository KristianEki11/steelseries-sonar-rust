const fs = require('fs');
const dir = 'C:/Program Files/SteelSeries/GG/apps/sonar';
try {
  const ents = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of ents) console.log((e.isDirectory() ? 'D ' : 'F ') + e.name);
} catch (e) { console.log('ERR ' + e.message); }
