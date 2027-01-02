// 第四十八關 牧場（第六章大合奏）：點一下，一隻羊跳過柵欄。數到四十七，還差一隻。牠一直在莫眠背後。
import { T, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4();
const FY = 3.4, GZ = 1.27, BK = ['bgn', 'guan', 'mo', 'ao', 'kle', 'pdu'];
function wool(x, f) { // 跑的羊：f=0 腳收起來、1 腳張開
  const C = (a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }; x.strokeStyle = '#4a3f44'; x.lineWidth = 8; x.lineCap = 'round';
  for (const [a, b] of f ? [[-26, -44], [-14, -30], [22, 40], [32, 52]] : [[-24, -14], [-12, -18], [20, 12], [30, 22]]) { x.beginPath(); x.moveTo(a, 20); x.lineTo(b, f ? 42 : 46); x.stroke(); }
  for (const [a, b, r] of [[-30, 2, 22], [-14, -14, 24], [10, -16, 24], [28, -2, 21], [-10, 14, 23], [14, 14, 22], [0, 0, 28]]) C(a, b, r, '#e9e2d4'); for (const [a, b, r] of [[-30, -2, 20], [-14, -18, 22], [10, -20, 22], [27, -6, 18], [0, -4, 26]]) C(a, b, r, '#fffcf4');
  x.fillStyle = '#4a3f44'; x.beginPath(); x.ellipse(46, -14, 15, 18, .35, 0, 7); x.fill(); x.beginPath(); x.ellipse(33, -20, 10, 5, -.5, 0, 7); x.fill(); C(40, -30, 9, '#fffcf4'); C(48, -31, 8, '#fffcf4'); x.strokeStyle = '#f4ecdc'; x.lineWidth = 2.6; x.beginPath(); x.arc(49, -15, 5, .3, 2.8); x.stroke();
}
function art() { slot('ew48_0', 140, 120, (x) => wool(x, 0)); slot('ew48_1', 140, 120, (x) => wool(x, 1)); word('n4748', '四十七……', { font: 'Iansui', px: 76, c: '#ffffff', c2: '#ffe0a0', ol: '#2a3a20', rise: .03 }); word('n4848', '四十八！', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffd04a', ol: '#3a4a1a', grow: .06 }); word('mee48', '咩', { font: 'Huninn', px: 60, c: '#ffffff', c2: '#ffe8c8', ol: '#4a3a2a' }); }
function board(s, n, all) { const k = n + '|' + all; if (s.key === k) return; s.key = k; const c = s.c; c.clearRect(0, 0, 420, 150); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#e8f0e0'; c.font = '40px Huninn'; c.fillText('今天', 62, 78); c.fillText('隻', 366, 78); c.fillStyle = all ? '#ffd24a' : '#ffffff'; c.font = '104px DelaGothicOne'; c.fillText(String(n), 214, 80); s.done(); }
export default (basic) => ({
  set: 's48', song: 48, spr: art, lanes: ['ysh', 'wlx', 'mtx', 'shd'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '牧場', mv: '第四十八樂章', tune: '巴赫〈羊兒可以安詳地吃草〉', amb: 'hut', ambG: .5, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => BK.includes(k) ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, 1, 1, 1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.60, .58, 0], bpm: 72, mercy: .78,
  dreamRamp: (b) => sm(95, 99, b) * sm(300, 290, b),
  singer: (b, m) => m < 63 ? 3 : m < 68 ? 0 : m < 74 ? 1 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.R = BK.map((k) => [set.by[k], set.C['body_' + k]]); st.M = set.by.mo; st.O = set.by.ao; st.S48 = set.C.sh48; st.film = null; st.ew = []; st.mv = 0; st.say = -9; st.n = 0;
    st.R.forEach(([p], i) => { const up = i === 2 || i === 3; p.wake = up ? 1 : 0; p.lidT = up ? .85 : 0; p.wT = 0; });
    if (!st.CB) st.CB = new Sheet(-.80, 2.432, 2.010, .74, .264, 420, 150, 1); else scene.add(st.CB.mesh);
  },
  hop(st, v = 1) { st.ew.push({ t: st.tt, v: v * (.94 + Math.random() * .12), s: .9 + Math.random() * .2, d: 0 }); if (st.ew.length > 9) st.ew.shift(); },
  onHit(g, n) { if (n.ty === 'sw' && n.k > 1) return; this.hop(this, n.ty === 'sw' ? 1.35 : 1); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.mv += ((F.move ? 1 : 0) - st.mv) * (1 - Math.exp(-dt * 2.4));
    st.R.forEach(([p, c], i) => { const s = Math.sin(t * .9 + i * 1.3), up = i === 2 || i === 3, x = i === 2 ? -st.mv * .15 : 0; p.h.mesh.visible = real; (p.wo || (p.wo = new T.Vector3())).set(x, 0, 0); p.rT = s * (up ? .006 : .016); if (!p.wake) p.nd = .04 + s * .03; if (c) { c.mesh.visible = real; c.u.M.value.copy(_a.makeTranslation(x, 0, 0)); } if (play && !up && Math.random() < dt * .16) p.puff(.45); if (play && up) { p.look = [Math.sin(t * .5 + i) * .4, .1]; } });
    if (st.S48) { st.S48.mesh.visible = real; const q = 1 + Math.sin(t * 1.1) * .012, z = 1.22; st.S48.u.M.value.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, q, z * (1 - q) * .8, 0, 0, 0, 1); }
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i); p.rT = s * .022; if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    const n = F.n ?? (play ? Math.min(47, Math.floor(cl(bt / 143, 0, 1) * 47)) : 0); st.CB.mesh.visible = real; { const l = L.wN.value * .62 + L.wL.value * .9 + L.wM.value; st.CB.u.c.value.set(l, l, l * .94); board(st.CB, n, n > 47); }
    if (!real || (!g && !st.film)) return;
    if (F.hop && t - (st.ht || 0) > F.hop) { st.ht = t; st.hop(st); }
    const lit = .52 * L.wN.value + .92 * L.wL.value + L.wM.value; st.ew = st.ew.filter((e) => t - e.t < 2.3 / e.v);
    for (const e of st.ew) { const u = (t - e.t) * e.v / 2.2, x = mix(-1.35, 1.5, u), j = (x + .42) / .94, air = j > 0 && j < 1, z = GZ + .13 * e.s + (air ? 4 * j * (1 - j) * .30 : Math.abs(Math.sin(u * 26)) * .022) - Math.abs(x) * Math.abs(x) * .03, o = plate(Q.set(x, FY + .05, z), {}); if (air && !e.d) { e.d = 1; if (Math.random() < .35) e.m = t; } const a = sm(0, .06, u) * sm(1, .92, u); im({ k: 'ew48_' + (air ? 1 : Math.floor(u * 16) % 2), x: o.x, y: o.y, s: .031 * e.s, a, r: air ? mix(.28, -.28, j) : 0, c: [lit, lit, Math.min(1, lit * 1.06)] }); if (e.m && t - e.m < .8) im({ k: 'mee48', x: o.x + .03, y: o.y + .045, s: .018, a: a * sm(.8, .5, t - e.m) }); }
    { const u = t - st.say; if (u > 0 && u < 2.2) { const o = plate(Q.set(-.80, 2.43, 2.40), {}); im({ k: n > 47 ? 'n4848' : 'n4748', x: cl(o.x, -.24, .24), y: o.y + .02, s: .040 * (1 + .4 * Math.exp(-u * 10)), a: sm(0, .08, u) * sm(2.2, 1.7, u) }); } }
  },
  ev: (g) => [[5, () => g.ui.tip('點一下，<em>一隻羊跳過去</em>', 1.8)], [12.4, () => g.ui.tip('羊群一起跑：<em>跟著滑</em>', 1.6)], [34, () => g.ui.zz(1)], [54, () => g.ui.zz(3)], [72, () => g.ui.zz(0)], [84, () => g.ui.zz(2)], [118, () => g.ui.zz(1)], [134, () => g.ui.zz(0)]],
});
