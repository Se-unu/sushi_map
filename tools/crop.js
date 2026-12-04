/* 局部放大：node tools/crop.js 源图 x% y% w% h% 倍数 */
const fs = require('fs');
const zlib = require('zlib');
const jpeg = require('jpeg-js');

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])));
  return Buffer.concat([len, t, data, crc]);
}
function writePNG(path, w, h, rgb) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 3 + 1)] = 0;
    rgb.copy(raw, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 2;
  fs.writeFileSync(path, Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]));
}

const src = process.argv[2] || 'tools/verify.png';
const [px, py, pw, ph] = process.argv.slice(3, 7).map(Number);
const SC = Number(process.argv[7] || 3);
const out = process.argv[8] || 'tools/crop.png';

let img;
if (src.endsWith('.jpg')) {
  const d = jpeg.decode(fs.readFileSync(src), { useTArray: true });
  const W = d.width, H = d.height;
  img = { W, H, get: (x, y) => {
    const i = (y * W + x) * 4;
    return [d.data[i], d.data[i + 1], d.data[i + 2]];
  }};
} else {
  // 只支持本目录生成的 8bit RGB PNG（无滤波）
  const buf = fs.readFileSync(src);
  let pos = 8, W = 0, H = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.slice(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { W = data.readUInt32BE(0); H = data.readUInt32BE(4); }
    if (type === 'IDAT') idat.push(data);
    pos += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = W * 3;
  img = { W, H, get: (x, y) => {
    const i = y * (stride + 1) + 1 + x * 3;
    return [raw[i], raw[i + 1], raw[i + 2]];
  }};
}

const x0 = Math.round(px / 100 * img.W), y0 = Math.round(py / 100 * img.H);
const cw = Math.round(pw / 100 * img.W), ch = Math.round(ph / 100 * img.H);
const ow = cw * SC, oh = ch * SC;
const buf = Buffer.alloc(ow * oh * 3);
for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
  const sx = Math.min(img.W - 1, x0 + Math.floor(x / SC));
  const sy = Math.min(img.H - 1, y0 + Math.floor(y / SC));
  const c = img.get(sx, sy);
  const i = (y * ow + x) * 3;
  buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2];
}
writePNG(out, ow, oh, buf);
console.log('wrote', out, ow + 'x' + oh, 'from x=' + px + '% y=' + py + '% ' + pw + '%x' + ph + '%');
