/* 逐点核对：以每个点的坐标为中心裁一块固定大小的窗，点必落在窗的正中，
   便于量它相对周围地名的偏移。用法：node tools/probe.js [地点key...]
   输出 assets/probe/pin_<key>.png */
global.window = {};
require('../data/route.js');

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

const d = jpeg.decode(fs.readFileSync(__dirname + '/../assets/yujitu.jpg'), { useTArray: true });
const W = d.width, H = d.height;
const GEO = { ax: 3.73, ay: 4.39, lng: 121.0, lat: 30.5, x: 85.0, y: 51.0 };
const P = window.SUSHI_PLACES;

const HALF = 260;          // 半窗宽（原始像素），全域 520px ≈ 3.4 个方格
const SC = 3;

const keys = process.argv.slice(2).length
  ? process.argv.slice(2)
  : Object.keys(P).filter(k => P[k].mapPos);

keys.forEach(k => {
  const p = P[k];
  const x = p.mapPos ? p.mapPos[0] : GEO.x + (p.lng - GEO.lng) * GEO.ax;
  const y = p.mapPos ? p.mapPos[1] : GEO.y - (p.lat - GEO.lat) * GEO.ay;
  const cx = Math.round(x / 100 * W), cy = Math.round(y / 100 * H);
  const ow = HALF * 2 * SC, oh = HALF * 2 * SC;
  const buf = Buffer.alloc(ow * oh * 3);
  for (let py = 0; py < oh; py++) for (let px = 0; px < ow; px++) {
    const sx = Math.max(0, Math.min(W - 1, cx - HALF + Math.floor(px / SC)));
    const sy = Math.max(0, Math.min(H - 1, cy - HALF + Math.floor(py / SC)));
    const i = (sy * W + sx) * 4, o = (py * ow + px) * 3;
    buf[o] = d.data[i]; buf[o + 1] = d.data[i + 1]; buf[o + 2] = d.data[i + 2];
  }
  // 正中画十字，标出该点实际落处
  const mid = HALF * SC;
  for (let t = -14; t <= 14; t++) {
    for (const o of [[mid + t, mid], [mid, mid + t]]) {
      const x2 = Math.max(0, Math.min(ow - 1, o[0])), y2 = Math.max(0, Math.min(oh - 1, o[1]));
      const i = (y2 * ow + x2) * 3;
      buf[i] = 200; buf[i + 1] = 30; buf[i + 2] = 30;
    }
  }
  const out = __dirname + '/../assets/probe/pin_' + k + '.png';
  writePNG(out, ow, oh, buf);
  console.log(k, p.ancient, 'x=' + x.toFixed(2) + '% y=' + y.toFixed(2) + '% →', out);
});
