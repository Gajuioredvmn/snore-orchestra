// 第四十三關 農場：動物一種一種加進來；唱到「呦」老公雞就歪掉，要往上撥回去。
import { T, scene } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const XS = [-.800, -.268, .268, .800], PX = 0, PY = .62, PZ = 1.47;
const TN = [[52, 0], [88, 1], [92, 0], [144, 2], [148, 1], [152, 0], [192, 3], [196, 2], [200, 1], [204, 0]], CALL = ['哞～', '齁齁', '呱呱', '噅噅'];
function face(s, m) { // 牆上的鐘
  if (s.key === m) return; s.key = m; const c = s.c; c.clearRect(0, 0, 200, 200); c.strokeStyle = '#4a3020'; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { c.lineWidth = i % 3 ? 4 : 9; c.beginPath(); c.moveTo(100 + Math.sin(i * .5236) * 82, 100 - Math.cos(i * .5236) * 82); c.lineTo(100 + Math.sin(i * .5236) * 90, 100 - Math.cos(i * .5236) * 90); c.stroke(); }
  for (const [a, l, w] of [[m / 720 * 6.2832, 48, 12], [m / 60 * 6.2832, 72, 7]]) { c.lineWidth = w; c.beginPath(); c.moveTo(100, 100); c.lineTo(100 + Math.sin(a) * l, 100 - Math.cos(a) * l); c.stroke(); } c.fillStyle = '#c8382e'; c.beginPath(); c.arc(100, 100, 9, 0, 7); c.fill(); s.done();
}
function art() {
  CALL.forEach((t, i) => word('call43_' + i, t, { font: 'DelaGothicOne', px: 76, c: '#ffffff', c2: ['#ffe2b0', '#ffc0c8', '#fff0a0', '#ffc890'][i], ol: ['#3a3038', '#8a3a48', '#2a4a80', '#4a2c20'][i], grow: .05 }));
  word('cock43', '咕？', { font: 'Huninn', px: 62, c: '#fff6e0', c2: '#ffc060', ol: '#6a2818' }); word('up43', '站好！', { font: 'DelaGothicOne', px: 72, c: '#fff6c8', c2: '#ff9a4a', ol: '#5a1a08', grow: .06 }); word('ku43', '咕。', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#ffe0a0', ol: '#6a2818' });
}
export default (basic) => ({
  set: 's43', song: 43, spr: art, lanes: ['niu', 'zhu', 'yab', 'mas'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '農場', mv: '第四十三樂章', tune: '〈王老先生有塊地〉', amb: 'hut', ambG: .5, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'wlx' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.62, .56, 0], bpm: 158,
  dreamRamp: (b) => sm(210, 217, b) * sm(400, 390, b),
  singer: (b, m) => m < 64 ? 0 : m < 69 ? 1 : m < 76 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.W5 = set.by.wlx; st.C5 = set.C.body_wlx; st.RO = set.C.rst; st.film = null; st.a = 0; st.v = 0; st.okT = -9; st.bad = -9; st.ku = -9; st.q = null; st.call = { t: -9, i: 0 }; st.li = -1; st.dir = 1; st.W5.wake = 0; st.W5.lidT = 0;
    if (!st.CK) st.CK = new Sheet(.66, 1.925, 2.225, .310, .310, 200, 200, 1); else scene.add(st.CK.mesh);
  },
  onHit(g, n) { if (n.ty !== 'fl') return; this.okT = this.tt; this.v = -this.a * 9; sfx('swish', .35, 1.5); setTimeout(() => sfx('boing', .12, 1.5), 120); const o = plate(Q.set(PX, PY, PZ + .25), {}); for (let i = 0; i < 6; i++) emit({ k: 'feather', x: o.x, y: o.y, vx: (Math.random() - .5) * .5, vy: .10 + Math.random() * .25, g: .25, dr: 1.4, s: .014, r: Math.random() * 6, vr: 4, life: 1, c: [1, .62, .34] }); },
  onMiss(g, n) { if (n && n.ty === 'fl') { this.bad = this.tt; sfx('back', .25, 1.3); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, W = st.W5;
    W.h.mesh.visible = real; if (st.C5) st.C5.mesh.visible = real; { const s = Math.sin(t * .95); W.rT = s * .014; if (!W.wake) W.nd = .04 + s * .03; if (play && Math.random() < dt * .22) W.puff(.5); }
    // 公雞：越來越歪，撥一下站好；沒撥到就倒掛一會兒
    let to = F.tilt ?? 0; if (live) { let n = null; for (const l of g.lanes) for (let j = l.h; j < l.a.length; j++) { const q = l.a[j]; if (q.t - t > 2) break; if (q.ty === 'fl' && !q.s) { n = q; break; } } if (n) { if (st.q !== n) { st.q = n; st.dir = -st.dir; } to = st.dir * 1.15 * sm(1.7, .1, n.t - t); } }
    const hang = sm(0, .25, t - st.bad) * sm(2.4, 1.9, t - st.bad); if (hang > .02) to = st.dir * (1.15 + 1.95 * hang);
    const k = t - st.okT < .9 || (!to && Math.abs(st.a) > .01) ? 90 : 60; st.v += ((to - st.a) * k - st.v * (to ? 13 : 7.5)) * Math.min(dt, .03); st.a += st.v * Math.min(dt, .03); st.a = cl(st.a, -3.2, 3.2);
    const c = st.RO, hop = sm(0, .08, t - st.okT) * sm(.34, .12, t - st.okT) * .05 + sm(0, .1, t - st.ku) * sm(.5, .2, t - st.ku) * .02; if (c) { c.mesh.visible = real; _a.makeTranslation(PX, PY, PZ + hop); _a.multiply(_b.makeRotationY(st.a + Math.sin(t * 1.3) * .03)); _a.multiply(_b.makeTranslation(-PX, -PY, -PZ)); c.u.M.value.copy(_a); }
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * 1.2), on = play && TN.some(([b, l]) => l === i && bt > b - .1 && bt < b + 4); p.rT = s * (on ? .05 : .020); if (!p.wake) p.nd = .05 + .03 * Math.abs(s) + (on ? .05 * Math.abs(Math.sin(bt * Math.PI)) : 0); });
    if (play) { const j = TN.findIndex(([b]) => bt > b - .1 && bt < b + 2); if (j >= 0 && j !== st.li) { st.li = j; st.call = { t, i: TN[j][1] }; } if (j < 0) st.li = -1; }
    st.CK.mesh.visible = real; const l = L.wN.value * .55 + L.wL.value * .85 + L.wM.value; st.CK.u.c.value.set(l, l * .95, l * .86); face(st.CK, F.clock ?? (play ? Math.round(620 + cl(bt, 0, 240) / 240 * 398) : 620));
    { const u = t - st.call.t; if (u < 1.4 && g) { const o = plate(st.P[st.call.i].top(Q), {}); im({ k: 'call43_' + st.call.i, x: cl(o.x, -.38, .38), y: o.y + .05 + u * .01, s: .040 * (1 + .6 * Math.exp(-u * 12)), a: sm(0, .05, u) * sm(1.4, 1.1, u), r: Math.sin(t * 16) * .03 * sm(.8, 0, u) }); } }
    if (!real) return;
    const o = plate(Q.set(PX, PY, PZ + .52), {}); if (Math.abs(st.a) > .35 && hang < .05 && to) im({ k: 'cock43', x: o.x - Math.sign(st.a) * .07, y: o.y + .012, s: .027, a: sm(.35, .6, Math.abs(st.a)), r: .1 * Math.sign(st.a) });
    { const u = t - st.okT; if (u < .9) im({ k: 'up43', x: o.x, y: o.y + .035 + u * .012, s: .033 * (1 + .5 * Math.exp(-u * 13)), a: sm(0, .03, u) * sm(.9, .6, u) }); } { const u = t - st.ku; if (u < 1.6) im({ k: 'ku43', x: o.x + .07, y: o.y + u * .008, s: .026, a: sm(0, .08, u) * sm(1.6, 1.2, u) }); }
  },
  ev: (g) => [[10, () => g.ui.tip('公雞歪了：<em>往上撥</em>，扶他站好', 2.0)], [51, () => g.ui.tip('牛先來，<em>長長的兩聲</em>', 1.6)], [87, () => g.ui.tip('豬加進來，<em>後面還有牛</em>', 1.8)], [118, () => g.ui.zz(0)], [143, () => g.ui.tip('鴨、豬、牛', 1.5)], [191, () => g.ui.tip('馬、鴨、豬、牛，<em>一隻一隻來</em>', 2)], [206, () => g.ui.zz(3)], [226, () => g.ui.zz(2)]],
});
