const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ASAR_PATH = 'C:\\Program Files\\SteelSeries\\GG\\resources\\app.asar';
const OUT_DIR = path.resolve(__dirname, '../assets/fonts');

const FONT_MAP = {
  '1df1a79b5ba2f642b451.woff': 'Inter-Light.ttf',
  '0c4d8533b66adf979dae.woff': 'Inter-Regular.ttf',
  'b1edb54c38f7aa304c6a.woff': 'Inter-Medium.ttf',
  '3b2c0d9f8abad0572737.woff': 'Inter-SemiBold.ttf',
  '5484e71af361cb6a2640.woff': 'Inter-Bold.ttf',
  'd452e940f4fdb7cdf402.woff': 'Inter-ExtraBold.ttf',
};

function readAsarHeader(fd) {
  const pre = Buffer.alloc(16);
  fs.readSync(fd, pre, 0, 16, 0);
  const headerSize = pre.readUInt32LE(4);
  const jsonLen = pre.readUInt32LE(12);
  const jsonBuf = Buffer.alloc(jsonLen);
  fs.readSync(fd, jsonBuf, 0, jsonLen, 16);
  const header = JSON.parse(jsonBuf.toString('utf8'));
  const dataOffset = 8 + headerSize;
  return { header, dataOffset };
}

function findFilesInAsar(node, targetNames, currentPath = '', results = {}) {
  if (!node || !node.files) return results;
  for (const [name, child] of Object.entries(node.files)) {
    const fullPath = currentPath ? `${currentPath}/${name}` : name;
    if (child.files) {
      findFilesInAsar(child, targetNames, fullPath, results);
    } else if (targetNames.has(name)) {
      results[name] = {
        path: fullPath,
        size: child.size,
        offset: Number(child.offset),
      };
    }
  }
  return results;
}

function calcTableChecksum(buf) {
  const paddedLen = (buf.length + 3) & ~3;
  let sum = 0;
  for (let i = 0; i < paddedLen; i += 4) {
    const b0 = i < buf.length ? buf[i] : 0;
    const b1 = i + 1 < buf.length ? buf[i + 1] : 0;
    const b2 = i + 2 < buf.length ? buf[i + 2] : 0;
    const b3 = i + 3 < buf.length ? buf[i + 3] : 0;
    const word = ((b0 << 24) | (b1 << 16) | (b2 << 8) | b3) >>> 0;
    sum = (sum + word) >>> 0;
  }
  return sum;
}

function woffToSfnt(woffBuf) {
  const sig = woffBuf.readUInt32BE(0);
  if (sig !== 0x774F4646) {
    throw new Error(`Invalid WOFF signature: 0x${sig.toString(16)}`);
  }
  const flavor = woffBuf.readUInt32BE(4);
  const numTables = woffBuf.readUInt16BE(12);

  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const entryOffset = 44 + i * 20;
    const tagBuf = woffBuf.subarray(entryOffset, entryOffset + 4);
    const tag = tagBuf.toString('ascii');
    const offset = woffBuf.readUInt32BE(entryOffset + 4);
    const compLength = woffBuf.readUInt32BE(entryOffset + 8);
    const origLength = woffBuf.readUInt32BE(entryOffset + 12);
    const origChecksum = woffBuf.readUInt32BE(entryOffset + 16);

    const rawSlice = woffBuf.subarray(offset, offset + compLength);
    const data = compLength < origLength ? zlib.inflateSync(rawSlice) : Buffer.from(rawSlice);
    if (data.length !== origLength) {
      throw new Error(`Table ${tag} length mismatch: got ${data.length}, expected ${origLength}`);
    }
    tables.push({ tag, tagBuf, data, origChecksum });
  }

  // Sort tables by tag ascending as required by SFNT spec
  tables.sort((a, b) => (a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0));

  const headerLen = 12 + numTables * 16;
  let totalLen = headerLen;
  for (const t of tables) {
    t.outOffset = totalLen;
    t.paddedLen = (t.data.length + 3) & ~3;
    totalLen += t.paddedLen;
  }

  const out = Buffer.alloc(totalLen);
  out.writeUInt32BE(flavor, 0);
  out.writeUInt16BE(numTables, 4);

  let maxPow2 = 1;
  let entrySelector = 0;
  while (maxPow2 * 2 <= numTables) {
    maxPow2 *= 2;
    entrySelector++;
  }
  const searchRange = maxPow2 * 16;
  const rangeShift = numTables * 16 - searchRange;

  out.writeUInt16BE(searchRange, 6);
  out.writeUInt16BE(entrySelector, 8);
  out.writeUInt16BE(rangeShift, 10);

  let headOffset = -1;
  for (let i = 0; i < numTables; i++) {
    const t = tables[i];
    const dirOff = 12 + i * 16;
    t.tagBuf.copy(out, dirOff);
    t.data.copy(out, t.outOffset);

    if (t.tag === 'head') {
      headOffset = t.outOffset;
      // Zero checkSumAdjustment before computing head checksum
      out.writeUInt32BE(0, headOffset + 8);
    }

    const csum = calcTableChecksum(out.subarray(t.outOffset, t.outOffset + t.data.length));
    out.writeUInt32BE(csum, dirOff + 4);
    out.writeUInt32BE(t.outOffset, dirOff + 8);
    out.writeUInt32BE(t.data.length, dirOff + 12);
  }

  if (headOffset !== -1) {
    const wholeChecksum = calcTableChecksum(out);
    const checkSumAdjustment = (0xB1B0AFBA - wholeChecksum) >>> 0;
    out.writeUInt32BE(checkSumAdjustment, headOffset + 8);
  }

  return { out, flavor, tables };
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const fd = fs.openSync(ASAR_PATH, 'r');
  try {
    const { header, dataOffset } = readAsarHeader(fd);
    const targets = new Set(Object.keys(FONT_MAP));
    const found = findFilesInAsar(header, targets);

    for (const [woffName, ttfName] of Object.entries(FONT_MAP)) {
      const info = found[woffName];
      if (!info) {
        throw new Error(`Font ${woffName} not found in ${ASAR_PATH}`);
      }
      const woffBuf = Buffer.alloc(info.size);
      fs.readSync(fd, woffBuf, 0, info.size, dataOffset + info.offset);

      const { out, flavor, tables } = woffToSfnt(woffBuf);
      const outPath = path.join(OUT_DIR, ttfName);
      fs.writeFileSync(outPath, out);

      const outSig = out.readUInt32BE(0);
      const sigStr = outSig === 0x00010000 ? '0x00010000 (TrueType)' : outSig === 0x4F54544F ? 'OTTO (CFF)' : `0x${outSig.toString(16)}`;
      const cmap = tables.find(t => t.tag === 'cmap');
      const glyf = tables.find(t => t.tag === 'glyf');
      const cff = tables.find(t => t.tag === 'CFF ');
      const head = tables.find(t => t.tag === 'head');

      if (!head || head.data.length === 0 || !cmap || cmap.data.length === 0 || ((!glyf || glyf.data.length === 0) && (!cff || cff.data.length === 0))) {
        throw new Error(`Verification failed for ${ttfName}: missing or empty required tables`);
      }

      console.log(
        `OK ${ttfName}: ${out.length} bytes, header=${sigStr}, ` +
        `head=${head.data.length}B, cmap=${cmap.data.length}B, ` +
        `${glyf ? `glyf=${glyf.data.length}B` : `CFF=${cff.data.length}B`} (from ${info.path})`
      );
    }
  } finally {
    fs.closeSync(fd);
  }
}

main();
