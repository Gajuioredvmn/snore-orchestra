// 第五十七關 片場：場記板一打兩指一起；導演喊「倒」，一個一個往旁邊倒，手指跟著滑。四個人其實早就睡著了。
import { T, scene } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), FALL = [[27, 1], [67, -1], [91, 1], [115, -1], [139, 1]], CLAP = [4, 52, 92, 140, 156];
function slate(x, n, a) { x.lineJoin = 'round'; x.fillStyle = '#20242e'; x.strokeStyle = '#f4f0e4'; x.lineWidth = 5; x.beginPath(); x.roundRect(-110, -40, 220, 136, 8); x.fill(); x.stroke(); x.fillStyle = '#f4f0e4'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '30px Huninn'; x.fillText('打完仗的早上', 0, 62); x.font = '66px DelaGothicOne'; x.fillText(n, 0, 10); x.save(); x.translate(-110, -44); x.rotate(a); x.fillStyle = '#f4f0e4'; x.beginPath(); x.roundRect(0, -26, 220, 26, 4); x.fill(); x.fillStyle = '#20242e'; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(14 + i * 44, -26); x.lineTo(36 + i * 44, -26); x.lineTo(24 + i * 44, 0); x.lineTo(2 + i * 44, 0); x.fill(); } x.restore(); }
function art() {
  CLAP.forEach((_, i) => { slot('sl57' + i, 260, 250, (x) => slate(x, String(43 + i), 0)); }); slot('sl57o', 260, 250, (x) => slate(x, '', -.42));
  word('fall57', '倒！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#ffd24a', ol: '#5a2410', grow: .06 }); word('pa57', '啪！', { font: 'DelaGothicOne', px: 80, c: '#ffffff', c2: '#ffcf6a', ol: '#2a2430' }); word('cut57', '卡！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#ffb0a0', ol: '#6a1a18' });
}
export default (basic) => ({
  set: 's57', song: 57, spr: art, lanes: ['lgt', 'meg', 'tgo', 'lyn'], tx: [-.385, -.18, .18, .385], co: [0, .05], ly: -.08,
  name: '片場', mv: '第五十七樂章', tune: '威爾第《阿依達》凱旋進行曲', amb: 'hut', ambG: .3, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'hka' ? [C.body_hka, C.mg_hka] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.65, .45, 0], bpm: 113,
  dreams: { lgt: ['lgt_57z'], lyn: ['lyn_57z'] },
  dreamRamp: (b) => sm(117, 125, b) * sm(500, 490, b),
  singer: (b, m) => m < 64 ? 0 : m < 70 ? 3 : m < 78 ? 1 : 2,
  init(st, set) { basic(st, set); st.S = set; st.H = set.by.hka; st.HB = [set.C.body_hka, set.C.mg_hka]; st.film = null; st.fi = -1; st.f0 = -9; st.fd = 1; st.ci = -1; st.c0 = -9; st.cu = -9; st.ln = [0, 0, 0, 0]; st.H.wake = 1; st.H.lidT = .7; st.H.wT = 0; },
  fall(st, d) { st.f0 = st.tt; st.fd = d; sfx('swish', .5, .7); },
  clap(st, i) { st.c0 = st.tt; st.ci = i; sfx('clap1', .8, .8); sfx('tock', .7, 1.2); },
  cut(st) { st.cu = st.tt; sfx('stamp', .5, 1.1); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (play) { const k = FALL.findIndex(([b]) => bt > b - .04 && bt < b + 1); if (k >= 0 && k !== st.fi) { st.fi = k; st.fall(st, FALL[k][1]); } const c = CLAP.findIndex((b) => bt > b - .03 && bt < b + 1); if (c >= 0 && c !== st.cj) { st.cj = c; st.clap(st, c); } }
    const u = t - st.f0, near = play ? Math.min(...FALL.map(([b]) => b - bt).filter((v) => v > -1.2).concat(9)) : 9, mg = F.mg ?? (near < 1.6 ? 1 : 0); st.HB.forEach((m, i) => { if (m) m.mesh.visible = real && i === (mg ? 1 : 0); }); st.H.h.mesh.visible = real;
    const H = st.H; H.rT = .012 * Math.sin(t * .9); H.nd = .02 + (mg ? -.03 : .02 * Math.sin(t * .7)); if (!st.film) { H.look = [Math.sin(t * .35) * .5, mg ? 0 : -.35]; H.lidT = mg ? .95 : .55; H.feel = -.15; }
    // 骨牌一樣倒過去，再慢慢回來
    st.P.forEach((p, i) => { if (i > 3) return; const q = st.fd > 0 ? i : 3 - i, v = u - q * .13, k = v > 0 && v < 2.2 ? sm(0, .16, v) * sm(2.2, 1.2, v) : 0; st.ln[i] = k * st.fd * .15; const s = Math.sin(bt * Math.PI / 2 + i * .9); p.rT = -st.ln[i] + s * .018; if (!p.wake) p.nd = .05 + .03 * Math.abs(s) + k * .05; if (v > 0 && v < .05 && real) { const o = plate(Q.set([-.93, -.44, .44, .93][i], -.3, .05), {}); for (let j = 0; j < 4; j++) emit({ k: 'puff', bk: 1, x: o.x + (Math.random() - .5) * .08, y: o.y, vx: (Math.random() - .5) * .12, vy: .03 + Math.random() * .05, dr: 1.4, s: .014, s1: .040, life: .8, a: .5, c: [.92, .80, .58] }); } });
    if (!real || (!g && !st.film)) return;
    if (u < 1.0) { const d = st.fd; im({ k: 'fall57', x: -.12 * d + .24 * d * sm(0, .6, u), y: .27, s: .058 * (1 + .5 * Math.exp(-u * 12)), a: sm(0, .04, u) * sm(1, .7, u), r: -.12 * d }); }
    { const nc = play ? Math.min(...CLAP.map((b) => b - bt).filter((v) => v > 0).concat(9)) : 9, v = t - st.c0; if (nc < 1.4 && v > 1) im({ k: 'sl57o', x: 0, y: .255, s: .060, a: sm(1.4, 1.2, nc) }); else if (v < 1.1) { im({ k: 'sl57' + cl(st.ci, 0, 4), x: 0, y: .255 - .008 * Math.exp(-v * 10), s: .060, a: sm(1.1, .8, v) }); if (v < .6) im({ k: 'pa57', x: .13, y: .325, s: .034 * (1 + .5 * Math.exp(-v * 14)), a: sm(.6, .35, v), r: .1 }); } }
    { const v = t - st.cu; if (v < 1.1) im({ k: 'cut57', x: 0, y: .25, s: .062 * (1 + .5 * Math.exp(-v * 14)), a: sm(0, .03, v) * sm(1.1, .8, v), r: -.06 }); }
  },
  ev: (g) => [[24.4, () => g.ui.tip('導演要喊了：<em>往倒的方向滑</em>', 1.8)], [44, () => g.ui.zz(0)], [64.8, () => g.ui.tip('這次往左倒', 1.3)], [78, () => g.ui.zz(3)], [102, () => g.ui.zz(1)], [128, () => g.ui.zz(2)], [150, () => g.ui.zz(0)], [170, () => g.ui.zz(3)]],
});
