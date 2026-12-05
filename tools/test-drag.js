/* 轻量 DOM stub：端到端验证 index.html 的缩放/拖拽交互（无需浏览器）
   用法：node tools/test-drag.js */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.join(__dirname, '..');

/* ── 假元素 ── */
function makeEl(id) {
  const el = {
    id,
    style: (() => { const s = {}; s.setProperty = (k, v) => { s[k] = v; }; s.removeProperty = k => { delete s[k]; }; return s; })(),
    dataset: {},
    scrollLeft: 0,
    scrollWidth: 0,
    clientWidth: id === 'stage' ? 1400 : 300,
    clientHeight: id === 'stage' ? 760 : 200,
    _ls: {},
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); },
      remove(c) { this._s.delete(c); },
      toggle(c, f) { f ? this._s.add(c) : this._s.delete(c); },
      contains(c) { return this._s.has(c); }
    },
    addEventListener(t, fn) { (this._ls[t] = this._ls[t] || []).push(fn); },
    removeEventListener() {},
    appendChild() {},
    setPointerCapture() {},
    releasePointerCapture() {},
    getBoundingClientRect() {
      return { left: 0, top: 0, right: this.clientWidth, bottom: this.clientHeight, width: this.clientWidth, height: this.clientHeight };
    },
    querySelectorAll() { return []; },
    querySelector() { return this._sub || (this._sub = makeEl('sub')); },
    closest() { return null; },
    focus() {},
    get innerHTML() { return this._html || ''; },
    set innerHTML(v) { this._html = v; },
    textContent: ''
  };
  return el;
}

const els = {};
const getEl = id => (els[id] = els[id] || makeEl(id));

const document = {
  readyState: 'complete',
  getElementById: getEl,
  createElement: () => makeEl('dyn'),
  querySelectorAll: () => [],
  querySelector: () => null,
  addEventListener() {},
  body: makeEl('body')
};

const window = {
  addEventListener() {},
  removeEventListener() {}
};

const sandbox = {
  window,
  document,
  console,
  Math,
  Date,
  isFinite,
  requestAnimationFrame: fn => { fn(); return 1; },
  cancelAnimationFrame() {},
  setTimeout: (fn) => { fn(); return 1; },
  clearTimeout() {},
  performance: { now: () => Date.now() }
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

/* ── 加载数据与主脚本 ── */
for (const f of ['data/route.js', 'data/works.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sandbox, { filename: f });
}
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const m = html.match(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/);
if (!m) throw new Error('未找到内联 script');
vm.runInContext(m[1], sandbox, { filename: 'index.html<script>' });

/* ── 取内部状态：通过 world 的 transform 反推 ── */
const world = getEl('world');
const stage = getEl('stage');
const parse = () => {
  const t = world.style.transform || '';
  const mt = t.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*scale\(([-\d.]+)\)/);
  if (!mt) return null;
  return { tx: +mt[1], ty: +mt[2], s: +mt[3] };
};

const fire = (type, ev) => (stage._ls[type] || []).forEach(fn => fn(ev));
const baseEv = (x, y) => ({ clientX: x, clientY: y, pointerId: 1, preventDefault() {}, stopPropagation() {}, target: { closest: () => null } });

let pass = 0, fail = 0;
const ok = (cond, msg) => { cond ? pass++ : fail++; console.log((cond ? '  ✅ ' : '  ❌ ') + msg); };

console.log('— 初始 fit —');
let v = parse();
console.log('  transform:', world.style.transform);
ok(v && isFinite(v.tx) && isFinite(v.ty), '初始 tx/ty 为有限数');

console.log('\n— 滚轮放大 8 次（原 bug：tx/ty 变 NaN）—');
for (let i = 0; i < 8; i++) fire('wheel', { ...baseEv(700, 380), deltaY: -120 });
v = parse();
console.log('  transform:', world.style.transform);
ok(v && isFinite(v.tx) && isFinite(v.ty) && isFinite(v.s), '滚轮放大后 tx/ty/s 仍为有限数（不再 NaN）');
ok(v && v.s > 0.5, '确实放大了（s=' + (v ? v.s : '?') + '）');

console.log('\n— 放大后拖拽 —');
const before = parse();
fire('pointerdown', baseEv(700, 380));
fire('pointermove', baseEv(760, 420)); // dx=60, dy=40
fire('pointerup', baseEv(760, 420));
const after = parse();
console.log('  拖拽前:', JSON.stringify(before), '\n  拖拽后:', JSON.stringify(after));
ok(after && before && Math.abs((after.tx - before.tx) - 60) < 1.01 && Math.abs((after.ty - before.ty) - 40) < 1.01,
  '拖拽位移正确（dx=60, dy=40 真实生效）');

console.log('\n— 边界：向右拖到极限不露白 —');
fire('pointerdown', baseEv(200, 200));
fire('pointermove', baseEv(200 + 5000, 200 + 5000));
fire('pointerup', baseEv(5200, 5200));
v = parse();
ok(v && v.tx <= 0.01 && v.ty <= 0.01, '向右下拖到底后 tx≤0、ty≤0（左/上边不露白）');

console.log('\n— 边界：向左上拖到极限 —');
fire('pointerdown', baseEv(1400, 760));
fire('pointermove', baseEv(1400 - 9999, 760 - 9999));
fire('pointerup', baseEv(-8599, -9239));
v = parse();
const r = stage.getBoundingClientRect();
ok(v && Math.abs(v.tx - (r.width - 3200 * v.s)) < 1.5, '向左拖到底 tx = 视口宽 - 图宽（右边缘贴合，不露白）');
ok(v && Math.abs(v.ty - (r.height - 3276 * v.s)) < 1.5, '向上拖到底 ty = 视口高 - 图高');

console.log('\n— 双击放大后仍可拖拽 —');
const b2 = parse();
fire('dblclick', baseEv(700, 380));
const a2 = parse();
ok(a2 && isFinite(a2.tx) && isFinite(a2.ty), '双击放大后 tx/ty 为有限数');
fire('pointerdown', baseEv(700, 380));
fire('pointermove', baseEv(650, 350));
fire('pointerup', baseEv(650, 350));
const a3 = parse();
ok(a3 && Math.abs((a3.tx - a2.tx) - (-50)) < 1.01, '双击放大后拖拽仍生效（dx=-50）');

console.log('\n— 缩小后拖拽不死锁 —');
for (let i = 0; i < 14; i++) fire('wheel', { ...baseEv(700, 380), deltaY: 120 });
v = parse();
console.log('  缩小后:', JSON.stringify(v));
ok(v && isFinite(v.tx) && isFinite(v.ty), '连续缩小后 tx/ty 仍为有限数');
fire('pointerdown', baseEv(700, 380));
fire('pointermove', baseEv(750, 380));
fire('pointerup', baseEv(750, 380));
const a4 = parse();
ok(a4 && isFinite(a4.tx), '缩小态拖拽不产生 NaN');

console.log('\n结果：' + pass + ' 通过 / ' + fail + ' 失败');
process.exit(fail ? 1 : 0);
