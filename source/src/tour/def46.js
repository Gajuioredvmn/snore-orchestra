// 第四十六關 清晨的冰宮：冷靜滑過去，跟著滑；跳起來，往上撥；落地，一起拍手。媽媽睡著了也會拍。
import { T, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const SX = 0, SY = -1.62, HZ = .86;
const SL = [[30, 1], [54, -1], [78, 1], [102, -1], [150, 1], [174, -1], [222, 1], [246, -1], [270, 1], [294, -1]], JP = [42, 66, 90, 114, 144, 192, 210, 234, 258, 282];
// 走位：關鍵拍 → 橫向位置
const KEY = [[0, -1.05], ...SL.flatMap(([b, d]) => [[b - 1.2, -d * 1.12], [b + 3.2, d * 1.12]]), ...JP.flatMap((b, i) => [[b - .5, i % 2 ? .34 : -.34], [b + 3.5, i % 2 ? .50 : -.50]]), [312, 0]].sort((a, b) => a[0] - b[0]);
const at = (b) => { if (b <= 0) return KEY[0][1]; for (let i = 1; i < KEY.length; i++) if (b < KEY[i][0]) { const [a, x] = KEY[i - 1], [c, y] = KEY[i], u = (b - a) / (c - a); return mix(x, y, u * u * (3 - 2 * u)); } return 0; };
function screen(s, m, on) { const k = m + '|' + on; if (s.key === k) return; s.key = k; const c = s.c; c.clearRect(0, 0, 360, 170); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = on ? '#ffd24a' : '#9adcf0'; c.font = '112px DelaGothicOne'; c.fillText(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, 180, 88); s.done(); }
function art() {
  word('clp46', '啪啪啪', { font: 'Huninn', px: 64, c: '#ffffff', c2: '#ffc0d0', ol: '#6a2a40', grow: .05 }); word('spin46', '轉——', { font: 'Iansui', px: 72, c: '#ffffff', c2: '#a8e0ff', ol: '#1a3a5a', rise: .05 }); word('land46', '落地！', { font: 'DelaGothicOne', px: 70, c: '#ffffff', c2: '#8ad8ff', ol: '#123a5a', grow: .05 });
  slot('ice46', 40, 40, (x) => { x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = i * 1.047; x.beginPath(); x.moveTo(-Math.cos(a) * 15, -Math.sin(a) * 15); x.lineTo(Math.cos(a) * 15, Math.sin(a) * 15); x.stroke(); } });
}
export default (basic) => ({
  set: 's46', song: 46, spr: art, lanes: ['ldu', 'pdu', 'lbi', 'shd'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '清晨的冰宮', mv: '第四十六樂章', tune: '華德托菲爾〈溜冰圓舞曲〉', amb: 'hall', ambG: .3, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'lnj' ? [] : k === 'pdu' ? [C.body_pdu, C.cl0, C.cl1] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.60, .60, 0], bpm: 165,
  dreams: { pdu: ['pdu_46z'], shd: ['shd_46z'] },
  dreamRamp: (b) => sm(213, 221, b) * sm(500, 490, b),
  singer: (b, m) => m < 62 ? 3 : m < 66 ? 0 : m < 72 ? 1 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.J = set.by.lnj; st.JB = set.C.body_lnj; st.M = [set.C.body_pdu, set.C.cl0, set.C.cl1]; st.film = null; st.x = at(0); st.px = st.x; st.yw = 0; st.jp = -9; st.sp = 0; st.cl = -9; st.jn = -1; st.ln = -1; const j = st.J; j.wake = 1; j.lidT = 1; j.wT = 0;
    if (!st.TV) st.TV = new Sheet(0, 3.205, 2.385, .84, .40, 360, 170, 1); else scene.add(st.TV.mesh);
  },
  clap(st, n = 3) { st.cl = st.tt; for (let i = 0; i < n; i++) setTimeout(() => sfx('clap1', .30, 1.15 + Math.random() * .1), i * 150); },
  onHit(g, n) { if (n.ty === 'fl') { this.jp = this.tt; sfx('swish', .3, 1.7); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, J = st.J;
    // 冷靜
    const show = real && !F.hide; if (play) st.x = at(bt); else if (F.x !== undefined) st.x += (F.x - st.x) * (1 - Math.exp(-dt * 2.2)); else st.x = Math.sin(t * .55) * .95;
    const v = (st.x - st.px) / Math.max(dt, .004); st.px = st.x; st.yw += (cl(v * 1.1, -1.05, 1.05) - st.yw) * (1 - Math.exp(-dt * 7));
    if (play) { const k = JP.findIndex((b) => bt > b - .05 && bt < b + 1.5); if (k >= 0 && k !== st.jn) { st.jn = k; if (t - st.jp > .6) st.jp = t; st.spin = t; } const q = JP.findIndex((b) => bt > b + 2.95 && bt < b + 4); if (q >= 0 && q !== st.ln) { st.ln = q; st.land = t; st.clap(st); const o = plate(Q.set(SX + st.x, SY, .05), {}); for (let i = 0; i < 9; i++) emit({ k: 'ice46', x: o.x, y: o.y, vx: (Math.random() - .5) * .5, vy: .05 + Math.random() * .22, g: .5, s: .006, r: Math.random() * 3, vr: 4, life: .6, a: .9 }); } }
    const e = (t - st.jp) / .92, air = e > 0 && e < 1, up = air ? 4 * e * (1 - e) * .20 : 0, ang = st.yw + (air ? Math.PI * 4 * (e * e * (3 - 2 * e)) : 0), tilt = air ? 0 : cl(-v * .05, -.07, .07), bob = Math.sin(t * 2.1) * .006, c = Math.cos(ang), s_ = Math.sin(ang);
    J.h.mesh.visible = show; if (st.JB) { st.JB.mesh.visible = show; _a.makeTranslation(SX + st.x, SY, up + bob); _a.multiply(_b.makeRotationZ(ang)); _a.multiply(_b.makeTranslation(-SX, -SY, 0)); st.JB.u.M.value.copy(_a); }
    (J.wo || (J.wo = new T.Vector3())).set(st.x, 0, up + bob); J.yT = ang; J.yaw = ang; J.yv = 0; J.rT = 0; J.nd = 0; J.look = [0, .05]; J.feel = F.sad ? -.2 : .5;
    if (show && Math.abs(v) > .5 && Math.random() < dt * 14) { const o = plate(Q.set(SX + st.x, SY, .02), {}); emit({ k: 'white', x: o.x, y: o.y, vx: -Math.sign(v) * .05, vy: .03 + Math.random() * .05, g: .2, s: .003, life: .4, a: .7 }); }
    // 媽媽拍手：眼睛沒有張開
    { const u = t - st.cl, on = u >= 0 && u < .95, k = on ? (Math.floor(u / .075) % 2 ? 2 : 1) : 0; st.M.forEach((m, i) => { if (m) m.mesh.visible = real && i === k || (!real && i === 0); }); }
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 1.5 + i * .9), f = play ? cl(st.x * .30, -.28, .28) : 0; p.rT = s * .020; if (!p.wake) { p.nd = .05 + .03 * Math.abs(s); p.yT = f * .6; } });
    st.TV.mesh.visible = real; const l = L.wN.value * .9 + L.wL.value + L.wM.value; st.TV.u.c.value.set(l, l, l); screen(st.TV, F.min ?? (play ? 302 + Math.floor(cl(bt, 0, 312) / 312 * 86) : 301), 0);
    if (!real || !g && !st.film) return;
    { const u = t - st.cl; if (u > 0 && u < 1.1) { const o = plate(st.P[1].top(Q), {}); im({ k: 'clp46', x: o.x - .02, y: o.y + .040 + u * .01, s: .030, a: sm(0, .06, u) * sm(1.1, .8, u), r: Math.sin(t * 26) * .03 }); } }
    if (show) { const o = plate(Q.set(SX + st.x, SY, HZ + .16 + up), {}), u = t - (st.land ?? -9); if (air && e > .1) im({ k: 'spin46', x: o.x + .09, y: o.y, s: .026, a: sm(.1, .25, e) * sm(1, .8, e), r: .08 }); if (u > 0 && u < .8) im({ k: 'land46', x: o.x, y: o.y + .01 + u * .015, s: .028 * (1 + .5 * Math.exp(-u * 13)), a: sm(0, .03, u) * sm(.8, .5, u) }); }
  },
  ev: (g) => [[27, () => g.ui.tip('她滑過去：<em>跟著滑</em>', 1.6)], [39, () => g.ui.tip('她要跳了：<em>往上撥</em>，落地一起拍手', 2.2)], [74, () => g.ui.zz(0)], [98, () => g.ui.zz(3)], [126, () => g.ui.zz(1)], [164, () => g.ui.zz(2)], [226, () => g.ui.zz(1)], [286, () => g.ui.zz(0)]],
});
