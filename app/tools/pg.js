// Dump a page of a pretty JS file with line numbers.
const fs = require('fs');
const f = process.argv[2];
const from = parseInt(process.argv[3] || '1', 10);
const to = parseInt(process.argv[4] || '40', 10);
const lines = fs.readFileSync(f, 'utf8').split('\n');
for (let i = from; i <= Math.min(to, lines.length); i++) console.log(i + ': ' + lines[i - 1]);
console.error('file lines ' + lines.length);
