/* 离线校验：把各地点的换算坐标画到古图上，编号后输出，供人工核对落点 */
global.window = {};
require('../data/route.js');
require('../data/works.js');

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
const FONT = {
  '0': ['01110','10001','10011','10101','11001','10001','01110'],
  '1': ['00100','01100','00100','00100','00100','00100','01110'],
  '2': ['01110','10001','00001','00010','00100','01000','11111'],
  '3': ['11111','00010','00100','00010','00001','10001','01110'],
  '4': ['00010','00110','01010','10010','11111','00010','00010'],
  '5': ['11111','10000','11110','00001','00001','10001','01110'],
  '6': ['00110','01000','10000','11110','10001','10001','01110'],
  '7': ['11111','00001','00010','00100','01000','01000','01000'],
  '8': ['01110','10001','10001','01110','10001','10001','01110'],
  '9': ['01110','10001','10001','01111','00001','00010','01100']
};
function text(rgb, stride, x0, y0, s, sc, col) {
  let cx = x0;
  for (const ch of String(s)) {
    const g = FONT[ch];
    if (g) {
      for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (g[r][c] === '1')
        for (let dy = 0; dy < sc; dy++) for (let dx = 0; dx < sc; dx++) {
          const px = cx + c * sc + dx, py = y0 + r * sc + dy;
          if (px < 0 || py < 0) continue;
          const i = (py * stride + px) * 3;
          if (i >= 0 && i < rgb.length - 2) { rgb[i] = col[0]; rgb[i + 1] = col[1]; rgb[i + 2] = col[2]; }
        }
      cx += 6 * sc;
    } else cx += 4 * sc;
  }
}

const img = jpeg.decode(fs.readFileSync(__dirname + '/../assets/yujitu.jpg'), { useTArray: true });
const W = img.width, H = img.height;
const out = Buffer.alloc(W * H * 3);
for (let i = 0; i < W * H; i++) {
  out[i * 3] = img.data[i * 4];
  out[i * 3 + 1] = img.data[i * 4 + 1];
  out[i * 3 + 2] = img.data[i * 4 + 2];
}

const P = window.SUSHI_PLACES, ROUTE = window.SUSHI_ROUTE;
const GEO = { ax: 3.73, ay: 4.39, lng: 121.0, lat: 30.5, x: 85.0, y: 51.0 };

const keys = Object.keys(P).filter(k =>
  ROUTE.some(r => r.p === k) || window.SUSHI_WORKS.some(w => w.p === k));
const pos = {};
keys.forEach((k, n) => {
  const p = P[k];
  const x = p.mapPos ? p.mapPos[0] : GEO.x + (p.lng - GEO.lng) * GEO.ax;
  const y = p.mapPos ? p.mapPos[1] : GEO.y - (p.lat - GEO.lat) * GEO.ay;
  pos[k] = [x, y];
  const cx = Math.round(x / 100 * W), cy = Math.round(y / 100 * H);
  for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) {
    if (dx * dx + dy * dy > 36) continue;
    const px = cx + dx, py = cy + dy;
    if (px < 0 || py < 0 || px >= W || py >= H) continue;
    const i = (py * W + px) * 3;
    out[i] = 200; out[i + 1] = 30; out[i + 2] = 30;
  }
  text(out, W, cx + 8, cy - 4, String(n + 1), 2, [0, 60, 190]);
  console.log(String(n + 1).padStart(2), k, P[k].ancient, '→ x=' + x.toFixed(1) + '% y=' + y.toFixed(1) + '%');
});

writePNG(__dirname + '/verify.png', W, H, out);
console.log('\nwrote verify.png');
