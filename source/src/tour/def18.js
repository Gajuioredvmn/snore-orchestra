// 第十八關 捷運座位：車子一轉彎，整排人一起倒；滑一筆，扶回來。窗外、拉環、路線圖的燈都跟著車跑。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Board, Sheet } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const XS = [-.835, -.280, .275, .830], WIN = [[-.66, 1.18], [.66, 1.18]], X0 = -1.25, X1 = 1.25, Z0 = 1.03, Z1 = 1.73, HX = [-1.20, -.86, -.52, -.18, .18, .52, .86, 1.20];
// 第幾拍到站（車子慢下來、停一下、再開）
const STOP = [[51, 53]];
const r1 = (i, k = 0) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
function art() {
  word('curve18L', '← 轉彎', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffd25a', ol: '#3a2808', grow: .04 });
  word('curve18R', '轉彎 →', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffd25a', ol: '#3a2808', grow: .04 });
  word('ding18', '叮咚', { font: 'DelaGothicOne', px: 84, c: '#eafff6', c2: '#5ad0a0', ol: '#0c3a2a', grow: .04 });
}
function handle() { // 拉環：帶子加三角環
  const c = document.createElement('canvas'); c.width = 120; c.height = 340; const x = c.getContext('2d'); x.translate(0, 340); x.scale(1, -1); x.fillStyle = '#4a5160'; x.fillRect(51, 0, 18, 190); x.fillStyle = '#6a7282'; x.fillRect(54, 0, 5, 190); x.fillStyle = '#d8dde4'; x.beginPath(); x.roundRect(40, 176, 40, 34, 8); x.fill(); x.lineWidth = 17; x.lineJoin = 'round'; x.strokeStyle = '#f2b632'; x.beginPath(); x.moveTo(60, 212); x.lineTo(16, 312); x.lineTo(104, 312); x.closePath(); x.stroke(); x.lineWidth = 5; x.strokeStyle = '#ffe49a'; x.beginPath(); x.moveTo(57, 218); x.lineTo(20, 306); x.stroke(); return c;
}
function view(s, o) { // 窗外：隧道裡一條一條的燈，到站才亮
  const { c, cv } = s, W = cv.width, H = cv.height, k = W / (X1 - X0); c.clearRect(0, 0, W, H);
  for (const [x, w] of WIN) {
    const px = (x - w / 2 - X0) * k, pw = w * k; c.save(); c.beginPath(); c.rect(px, 0, pw, H); c.clip(); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b0f1c'); g.addColorStop(1, '#161c2e'); c.fillStyle = g; c.fillRect(px, 0, pw, H);
    if (o.st < .98) { c.globalAlpha = 1 - o.st; for (let i = 0; i < 9; i++) { const u = ((i * .31 + o.d * (1 + .25 * r1(i))) % 2.8) - .3, X = W * (1 - u), L_ = 30 + 190 * o.v, y = H * (.16 + .62 * r1(i, 2)); const q = c.createLinearGradient(X, 0, X + L_, 0); q.addColorStop(0, 'rgba(255,238,190,.9)'); q.addColorStop(1, 'rgba(255,238,190,0)'); c.fillStyle = i % 3 ? q : 'rgba(150,190,255,.20)'; c.fillRect(X, y, L_, i % 3 ? 7 : 26); } for (let i = 0; i < 4; i++) { const X = W * (1.2 - ((i * .5 + o.d * 1.5) % 2)); c.fillStyle = 'rgba(70,84,120,.55)'; c.fillRect(X, 0, 26 + 60 * o.v, H); } c.globalAlpha = 1; }
    if (o.st > .02) { c.globalAlpha = o.st; const b = W * (o.sx || 0); const h = c.createLinearGradient(0, 0, 0, H); h.addColorStop(0, '#eaf4f2'); h.addColorStop(1, '#b9d2cc'); c.fillStyle = h; c.fillRect(px, 0, pw, H); c.fillStyle = '#2f9a6a'; c.fillRect(px, H * .30, pw, H * .22); c.fillStyle = '#ffffff'; c.font = '64px Huninn'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.name, px + pw / 2 + b, H * .41); c.fillStyle = 'rgba(70,100,96,.5)'; for (let i = 0; i < 5; i++) c.fillRect(px + i * pw / 4 - 8 + b, 0, 14, H); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(px, H * .78, pw, H * .22); c.globalAlpha = 1; }
    c.fillStyle = 'rgba(210,228,255,.07)'; c.beginPath(); c.moveTo(px + pw * .1, 0); c.lineTo(px + pw * .34, 0); c.lineTo(px + pw * .12, H); c.lineTo(px - pw * .12, H); c.fill(); c.restore();
  } s.done();
}
export default (basic) => ({
  set: 's18', song: 18, spr: art, lanes: ['du', 'sin', 'jan', 'gza'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '捷運座位', mv: '第十八樂章', tune: '威爾第〈女人善變〉', amb: 'train', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.42, .85, 0], bpm: 72,
  dreams: { sin: ['sin_18z'], jan: ['jan_18z'], du: ['du_z2'] },
  dreamRamp: (b) => sm(90, 96, b) * sm(300, 290, b),
  singer: (b, m) => m < 71 ? 2 : m < 76 ? 0 : m < 80 ? 1 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.lean = 0; st.lv = 0; st.dir = 1; st.dist = 0; st.v = .8; st.st = 0; st.slump = 0; st.cu = -9; st.gone = 0; st.down = 0;
    st.win = st.win || new Sheet((X0 + X1) / 2, .495, Z0, X1 - X0, Z1 - Z0, 1000, 280, 1); scene.add(st.win.mesh);
    if (!st.H) { const t = new T.CanvasTexture(handle()); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; st.H = HX.map(() => { const b = new Board(.120, -.34); b.u.t.value = t; return b; }); } for (const h of st.H) scene.add(h.mesh);
  },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, lw = L.wN.value * .66 + L.wL.value * .92 + L.wM.value * 1.0;
    // 接下來的滑音：越近，倒得越多
    let want = 0; if (g && !g.dead) for (const l of g.lanes) for (let j = l.h; j < l.a.length; j++) { const q = l.a[j], r = q.t - t; if (r > 1.1) break; if (q.ty === 'sw' && !q.s && r > -.25) { const first = q.k === 0; if (first || want) { const d = q.l < 2 ? 1 : -1; if (first) st.dir = d; want = st.dir * sm(1.05, .05, r); } } }
    if (F.lean !== undefined) want = F.lean; if (Math.abs(want) > .25 && !st.cv) { st.cv = 1; st.cu = t; if (live || g?.mini) sfx('torch', .12, .6); } if (Math.abs(want) < .05) st.cv = 0;
    st.lv += ((want - st.lean) * 60 - st.lv * 9) * dt; st.lean += st.lv * dt; st.lean = cl(st.lean, -1.15, 1.15);
    const stop = live ? STOP.some(([a, b]) => bt > a && bt < b) : !!F.stop; st.v += ((stop ? 0 : live ? .7 + .6 * bt / 125 : .7) - st.v) * (1 - Math.exp(-dt * 2)); st.dist += st.v * dt * 1.5; st.st += ((stop ? 1 : 0) - st.st) * (1 - Math.exp(-dt * 3)); if (stop && !st.ws && (live || F.snd)) { sfx('chime3', .45, 1); if (real) st.dg = t; } st.ws = stop;
    st.win.mesh.visible = real; st.win.u.c.value.set(.9, .9, .9); view(st.win, { d: st.dist, v: st.v, st: st.st, sx: (1 - st.st) * .5, name: F.name || '醫院站' });
    st.H.forEach((h, i) => { h.mesh.visible = real; h.at(HX[i], -.42, 2.555, 1, -st.lean * .42 + Math.sin(t * 2.1 + i * .9) * .035 * (.3 + st.v)); h.mesh.renderOrder = 60; h.u.c.value.set(lw, lw * .98, lw * .95); });
    // 辛睏慢慢往旁邊滑；扶一次，正一次
    st.slump = Math.min(1, st.slump + dt * (F.slump ?? .11)); if (F.rest !== undefined) st.slump += (F.rest - st.slump) * (1 - Math.exp(-dt * 4));
    const sh = (Math.sin(t * 23) + Math.sin(t * 17.3)) * .0009 * st.v;
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI + i * .8), k = st.lean * (1 - .12 * ((st.lean > 0 ? 3 - i : i))), a = i === 1 ? st.slump : 0, d = k * .050 + s * .003 + a * .052; (p.wo || (p.wo = new T.Vector3())).set(d, 0, sh - Math.abs(k) * .008 - a * .010); p.rT = -k * .20 + s * .018 - a * .16; const c = st.C4[i]; if (c) { c.u.M.value.copy(_m.makeTranslation(0, 0, .30)).multiply(_r.makeRotationY(k * .045 + a * .05)).multiply(new T.Matrix4().makeTranslation(0, 0, -.30 + sh)); const v = real && !(st.gone & (1 << i)); c.mesh.visible = v; p.h.mesh.visible = v || !real; } });
    if (!real || !live) return; const u = t - st.cu; if (u < .9) im({ k: st.dir > 0 ? 'curve18R' : 'curve18L', x: st.dir * .08 * sm(0, .5, u), y: .47, s: .056 * (1 + .3 * Math.exp(-u * 9)), a: sm(0, .08, u) * sm(.9, .6, u) }); const w = t - (st.dg || -9); if (w < 1.3) im({ k: 'ding18', x: 0, y: .47, s: .070 * (1 + .2 * Math.exp(-w * 7)), a: sm(0, .1, w) * sm(1.3, .9, w) });
  },
  onSw(g, n) { if (n.k === 3) { this.lv -= this.dir * 2.2; this.slump = 0; sfx('swish', .3, 1.1); } const o = plate(this.path(n.l, .8, Q), {}); emit({ k: 'white', x: o.x, y: o.y + .05, vx: this.dir * -.15, vy: .15, g: .3, s: .006, life: .6, c: [1, .9, .6] }); },
  ev: (g) => [[.4, () => g.ui.say('ann_18a')], [8.2, () => g.ui.tip('轉彎了：<em>一筆滑到底</em>', 1.8)], [24, () => g.ui.zz(0)], [40, () => g.ui.zz(1)], [66, () => g.ui.zz(3)], [86, () => g.ui.zz(2)], [104, () => g.ui.zz(0)]],
});
