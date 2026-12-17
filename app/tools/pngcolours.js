// Cheap PNG sanity check: decode with zlib and count distinct pixel colours.
const fs = require('fs');
const zlib = require('zlib');
const b = fs.readFileSync(process.argv[2]);
let i = 8, w = 0, h = 0, bitDepth = 0, colorType = 0;
const idat = [];
while (i < b.length) {
  const len = b.readUInt32BE(i);
  const type = b.toString('latin1', i + 4, i + 8);
  const data = b.slice(i + 8, i + 8 + len);
  if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); bitDepth = data[8]; colorType = data[9]; }
  if (type === 'IDAT') idat.push(data);
  if (type === 'IEND') break;
  i += 12 + len;
}
console.log('size ' + w + 'x' + h + ' depth ' + bitDepth + ' colorType ' + colorType);
const raw = zlib.inflateSync(Buffer.concat(idat));
const ch = colorType === 6 ? 4 : 3;
const stride = w * ch;
const colours = new Map();
let prev = Buffer.alloc(stride);
let p = 0;
for (let y = 0; y < h; y++) {
  const f = raw[p++];
  const line = Buffer.from(raw.slice(p, p + stride));
  p += stride;
  for (let x = 0; x < stride; x++) {
    const a = x >= ch ? line[x - ch] : 0, up = prev[x], c = x >= ch ? prev[x - ch] : 0;
    let v = line[x];
    if (f === 1) v += a; else if (f === 2) v += up; else if (f === 3) v += (a + up) >> 1;
    else if (f === 4) { const pp = a + up - c, pa = Math.abs(pp - a), pb = Math.abs(pp - up), pc = Math.abs(pp - c); v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? up : c); }
    line[x] = v & 255;
  }
  if (y % 7 === 0) for (let x = 0; x < w; x++) {
    const k = (line[x * ch] << 16) | (line[x * ch + 1] << 8) | line[x * ch + 2];
    colours.set(k, (colours.get(k) || 0) + 1);
  }
  prev = line;
}
const top = [...colours.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8)
  .map(([k, n]) => '#' + k.toString(16).padStart(6, '0') + ':' + n);
console.log('distinct sampled colours ' + colours.size + ' top ' + top.join(' '));
