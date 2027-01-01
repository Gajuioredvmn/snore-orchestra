// 第二十一關 連假塞車：後面的車按喇叭，被吵到的那個小孩皺起臉。按住他，一隻手伸過去摸摸頭。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
const XS = [-.860, -.300, .260, .835], X0 = -1.0, X1 = 1.0, Z0 = 1.36, Z1 = 1.96;
// 喇叭（拍子, 哪一個小孩），跟 tour/s21.py 一樣
const HONK = [[24, 0], [40, 2], [56, 1], [104, 2], [112, 0], [120, 1], [138, 2], [146, 1], [154, 0], [162, 2]];
function art() {
  word('honk21', '叭——！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#ff9a3a', ol: '#3a1408', grow: .06 });
  slot('pat21', 190, 130, (x) => { x.lineJoin = 'round'; const g = x.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, '#ffe2c6'); g.addColorStop(1, '#eeb890'); x.fillStyle = g; x.strokeStyle = 'rgba(150,90,60,.55)'; x.lineWidth = 3; x.beginPath(); x.moveTo(86, -46); x.quadraticCurveTo(40, -48, 14, -34); x.quadraticCurveTo(-40, -44, -76, -18); x.quadraticCurveTo(-90, -6, -74, 2); x.quadraticCurveTo(-88, 14, -70, 22); x.quadraticCurveTo(-76, 36, -54, 38); x.quadraticCurveTo(-46, 48, -28, 42); x.quadraticCurveTo(10, 40, 40, 18); x.quadraticCurveTo(64, 6, 86, 4); x.closePath(); x.fill(); x.stroke(); for (const [a, b, c, d] of [[-74, 2, -34, 2], [-70, 22, -32, 18]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); } x.fillStyle = '#4a7ab0'; x.beginPath(); x.roundRect(66, -54, 30, 66, 6); x.fill(); });
  slot('mir21', 330, 120, (x) => { // 後照鏡：只照得到眉毛、眼睛和鼻樑
    x.fillStyle = '#20242e'; x.beginPath(); x.roundRect(-150, -46, 300, 92, 30); x.fill(); const g = x.createLinearGradient(0, -36, 0, 36); g.addColorStop(0, '#56688a'); g.addColorStop(1, '#2c3a56'); x.fillStyle = g; x.beginPath(); x.roundRect(-140, -36, 280, 72, 22); x.fill(); x.save(); x.beginPath(); x.roundRect(-140, -36, 280, 72, 22); x.clip();
    x.fillStyle = '#d79c74'; for (const q of [-1, 1]) { x.beginPath(); x.ellipse(q * 98, 16, 13, 20, 0, 0, 7); x.fill(); } const f = x.createRadialGradient(0, 14, 10, 0, 14, 110); f.addColorStop(0, '#f6cda4'); f.addColorStop(1, '#dba27a'); x.fillStyle = f; x.beginPath(); x.ellipse(0, 22, 96, 84, 0, 0, 7); x.fill();
    x.fillStyle = '#3a2a2c'; x.beginPath(); x.moveTo(-104, 2); x.bezierCurveTo(-96, -50, -40, -70, 0, -66); x.bezierCurveTo(50, -70, 98, -50, 104, 2); x.bezierCurveTo(90, -16, 80, -24, 62, -28); x.bezierCurveTo(30, -18, -8, -20, -30, -30); x.bezierCurveTo(-60, -26, -88, -16, -104, 2); x.fill();
    x.strokeStyle = '#3a2a2c'; x.lineWidth = 7; x.lineCap = 'round'; for (const q of [-1, 1]) { x.beginPath(); x.moveTo(q * 22, -11); x.quadraticCurveTo(q * 38, -19, q * 56, -10); x.stroke(); } x.fillStyle = 'rgba(232,130,106,.55)'; x.beginPath(); x.ellipse(0, 32, 17, 13, 0, 0, 7); x.fill(); x.restore();
    x.save(); x.beginPath(); x.roundRect(-140, -36, 280, 72, 22); x.clip(); x.fillStyle = 'rgba(255,255,255,.13)'; x.beginPath(); x.moveTo(-120, 40); x.lineTo(-80, -40); x.lineTo(-48, -40); x.lineTo(-88, 40); x.fill(); x.restore(); });
  slot('eye21', 60, 60, (x) => { x.fillStyle = '#fffaf2'; x.strokeStyle = '#4a302a'; x.lineWidth = 3.5; x.beginPath(); x.ellipse(0, 0, 21, 18, 0, 0, 7); x.fill(); x.stroke(); });
  slot('pup21', 40, 40, (x) => { x.fillStyle = '#4a2e22'; x.beginPath(); x.arc(0, 0, 13, 0, 7); x.fill(); x.fillStyle = '#1c1214'; x.beginPath(); x.arc(0, 0, 8, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(-4, -5, 4, 0, 7); x.fill(); });
  slot('lid21', 60, 60, (x) => { x.fillStyle = '#eebf96'; x.beginPath(); x.ellipse(0, 0, 23, 20, 0, 0, 7); x.fill(); x.strokeStyle = '#4a302a'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(-20, 2); x.quadraticCurveTo(0, 12, 20, 2); x.stroke(); });
}
function road(s, o) { // 後車窗外：一整排車燈，慢慢往前推
  const { c, cv } = s, W = cv.width, H = cv.height, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141c3e'); g.addColorStop(.48, '#3a3a66'); g.addColorStop(.52, '#20263c'); g.addColorStop(1, '#161a28'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#0e1430'; c.beginPath(); c.moveTo(0, H * .5); for (let i = 0; i <= 8; i++) c.lineTo(i * W / 8, H * (.40 - .09 * Math.sin(i * 1.9 + 1))); c.lineTo(W, H * .52); c.lineTo(0, H * .52); c.fill();
  c.strokeStyle = 'rgba(230,230,240,.4)'; c.lineWidth = 3; for (const k of [-1, 1]) { c.setLineDash([16, 14]); c.lineDashOffset = -o.d * 40; c.beginPath(); c.moveTo(W / 2 + k * 14, H * .52); c.lineTo(W / 2 + k * 190, H); c.stroke(); } c.setLineDash([]);
  for (let r = 7; r >= 0; r--) for (const l of [-1, 0, 1]) { const z = r + 1 - (o.d * (1 + l * .08) % 1), k = 1 / (1 + z * .62), x = W / 2 + l * 330 * k * 1.15, y = H * .52 + H * .60 * k, s_ = 190 * k, on = o.h > 0 && r === 0 && l === 0, a = cl(z * 2); c.globalAlpha = a; c.fillStyle = ['#5a6074', '#7a4a4a', '#3f5a72', '#8a8a92'][(r * 3 + l + 4) % 4]; c.beginPath(); c.roundRect(x - s_ / 2, y - s_ * .52, s_, s_ * .50, s_ * .10); c.fill(); c.fillStyle = '#1c2230'; c.beginPath(); c.roundRect(x - s_ * .36, y - s_ * .74, s_ * .72, s_ * .30, s_ * .08); c.fill(); for (const q of [-1, 1]) { const R = s_ * (on ? .46 : .22), u = c.createRadialGradient(x + q * s_ * .36, y - s_ * .28, 0, x + q * s_ * .36, y - s_ * .28, R); u.addColorStop(0, 'rgba(255,246,214,1)'); u.addColorStop(.25, 'rgba(255,232,170,.9)'); u.addColorStop(1, 'rgba(255,214,130,0)'); c.fillStyle = u; c.fillRect(x + q * s_ * .36 - R, y - s_ * .28 - R, R * 2, R * 2); } }
  c.globalAlpha = 1; if (o.h > 0) { c.fillStyle = `rgba(255,240,200,${.35 * o.h})`; c.fillRect(0, 0, W, H); } c.fillStyle = 'rgba(210,228,255,.06)'; c.beginPath(); c.moveTo(W * .1, 0); c.lineTo(W * .3, 0); c.lineTo(W * .14, H); c.lineTo(-W * .06, H); c.fill(); s.done();
}
export default (basic) => ({
  set: 's21', song: 21, spr: art, lanes: ['kaa', 'kab', 'kac', 'kma'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '連假塞車', mv: '第二十一樂章', tune: '奧芬巴哈〈康康舞〉', amb: 'train', ambG: .12, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.60, .66, 0], bpm: 142, mercy: .78,
  dreams: { kaa: ['kaa_21z'], kma: ['kma_21z'] },
  dreamRamp: (b) => sm(174, 180, b) * sm(400, 390, b),
  singer: (b, m) => m < 68 ? 3 : m < 74 ? 1 : m < 80 ? 0 : 2,
  init(st, set) { basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.d = 0; st.v = .1; st.hk = -9; st.hl = 0; st.frown = [0, 0, 0, 0]; st.hi = 0; st.win = st.win || new Sheet((X0 + X1) / 2, 2.325, Z0, X1 - X0, Z1 - Z0, 1000, 300, 1); scene.add(st.win.mesh); },
  honk(st, t, l) { st.hk = t; st.hl = l; if (l >= 0) st.frown[l] = 1; sfx('horn', .55, .95 + Math.random() * .1); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 喇叭比長音早半拍響
    if (live) { while (st.hi < HONK.length && bt > HONK[st.hi][0] + 1) st.hi++; const h = HONK[st.hi]; if (h && bt > h[0] - .9 && !h.done) { h.done = 1; if (!g.watch) st.honk(st, t, h[1]); } if (bt < 2) for (const h of HONK) h.done = 0; }
    const go = live ? (bt > 173 ? 1 : .18 + .5 * Math.max(0, Math.sin(bt * .2) - .5)) : F.v ?? .12; st.v += (go - st.v) * (1 - Math.exp(-dt * 1.6)); st.d += st.v * dt * .9; const h = Math.exp(-(t - st.hk) * 4) * (Math.sin((t - st.hk) * 30) > -.4 ? 1 : .2);
    st.win.mesh.visible = real; st.win.u.c.value.set(.95, .95, .95); road(st.win, { d: st.d, h: t - st.hk < .9 ? h : 0 });
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI + i * .8), kick = live && bt > 174, d = s * (kick ? .009 : .004), hold = p.hold || g && g.lanes && g.lanes[i] && g.lanes[i].hold ? 1 : 0; if (hold) st.frown[i] *= Math.exp(-dt * 2.4); else st.frown[i] *= Math.exp(-dt * .7); const f = st.frown[i]; (p.wo || (p.wo = new T.Vector3())).set(d + f * Math.sin(t * 34) * .004, 0, Math.sin(t * 12 + i) * .0008 * st.v + (kick ? Math.abs(s) * .008 : 0)); p.rT = s * (kick ? .035 : .018); if (!p.wake) { p.feel = f > .15 ? -1 : 0; p.cT = f * .5; } const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d * .5, 0, 0)); });
    if (!real) return;
    // 照後鏡：康樂的眼睛
    { const x = .20, y = .60, lx = F.lx ?? Math.sin(t * .5) * .8, u = .100 * 2 / 330 * 1.0, blink = Math.sin(t * .9) > .985, k = st.mk || 1; im({ k: 'mir21', x, y, s: .085, a: 1 }); for (const q of [-1, 1]) { const ex = x + q * .054, ey = y - .0040; if (blink) im({ k: 'lid21', x: ex, y: ey, s: .034, a: 1 }); else { im({ k: 'eye21', x: ex, y: ey, s: .034, a: 1 }); im({ k: 'pup21', x: ex + lx * .007, y: ey, s: .027, a: 1 }); } } }
    // 摸頭的手
    st.P.forEach((p, i) => { const on = !!(g && g.lanes && g.lanes[i] && g.lanes[i].hold) && i < 3 || F.pat === i; st.pt = st.pt || [0, 0, 0, 0]; st.pt[i] += ((on ? 1 : 0) - st.pt[i]) * (1 - Math.exp(-dt * 11)); if (st.pt[i] > .03) { const o = plate(Q.set(XS[i], -.40, 1.36), {}), u = Math.sin(t * 7); im({ k: 'pat21', x: o.x + .045 + u * .020, y: o.y + .012 - Math.abs(u) * .004 + (1 - st.pt[i]) * .05, s: .062, r: -.10 + u * .07, a: st.pt[i] }); } });
    if (t - st.hk < .9) { const u = t - st.hk; im({ k: 'honk21', x: 0, y: .44, s: .070 * (1 + .35 * Math.exp(-u * 10)), a: sm(0, .05, u) * sm(.9, .55, u), r: Math.sin(t * 50) * .03 * sm(.5, 0, u) }); }
  },
  onMiss(g, n) { if (n && n.ty === 'hold' && n.l < 3) { this.frown[n.l] = 1; sfx('cry2', .25, 1.2); } },
  ev: (g) => [[14.4, () => g.ui.tip('喇叭一響，<em>按住</em>那個小孩', 1.8)], [60, () => g.ui.zz(3)], [98.5, () => g.ui.say('kle_21c')], [130, () => g.ui.zz(0)], [172, () => g.ui.say('kle_21d')], [200, () => g.ui.zz(1)], [236, () => g.ui.zz(2)], [270, () => g.ui.zz(3)]],
});
