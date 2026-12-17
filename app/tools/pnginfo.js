const fs = require('fs');
const b = fs.readFileSync(process.argv[2]);
console.log('bytes ' + b.length + ' magic ' + b.slice(0, 8).toString('hex'));
