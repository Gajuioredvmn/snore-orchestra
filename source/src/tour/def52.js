// 第五十二關 消防隊寢室：警鈴一響，順序固定：兩指按鈴、四件消防衣一件一件往上撥、滑下桿子。從頭到尾沒有人醒。
import { T } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3();
const BELL = [36, 92, 132], OFF = [86, 127, 1e6], KEYS = ['sui', 'myn', 'mxh', 'hu'];
const RING = [.27, 1.47, 2.60];
function art() {
  word('ring52', '鈴鈴鈴！', { font: 'DelaGothicOne', px: 80, c: '#ffffff', c2: '#ffb0a0', ol: '#7a1410' }); word('wear52', '穿！', { font: 'DelaGothicOne', px: 72, c: '#ffffff', c2: '#ffe070', ol: '#5a3a08', rise: .05 }); word('go52', '出勤！', { font: 'DelaGothicOne', px: 90, c: '#ffffff', c2: '#ffd24a', ol: '#7a1410', grow: .05 }); word('bk52', '收隊', { font: 'Huninn', px: 72, c: '#ffffff', c2: '#a8e0ff', ol: '#12304a', grow: .05 });
  [['hel52r', '#e8483a', '#a82a20'], ['hel52y', '#f4c83e', '#b8861a']].forEach(([k, a, b]) => slot(k, 130, 100, (x) => { x.lineJoin = 'round'; x.lineWidth = 6; x.strokeStyle = '#3a2410'; x.fillStyle = a; x.beginPath(); x.moveTo(-40, 14); x.bezierCurveTo(-42, -44, 42, -44, 40, 14); x.closePath(); x.fill(); x.stroke(); x.fillStyle = b; x.beginPath(); x.ellipse(0, 18, 56, 11, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#fff6d8'; x.beginPath(); x.moveTo(-12, -14); x.lineTo(12, -14); x.lineTo(10, 6); x.lineTo(0, 13); x.lineTo(-10, 6); x.closePath(); x.fill(); x.lineWidth = 3; x.stroke(); x.fillStyle = 'rgba(255,255,255,.4)'; x.beginPath(); x.ellipse(-20, -14, 6, 13, .5, 0, 7); x.fill(); }));
}
export default (basic) => ({
  set: 's52', song: 52, spr: art, lanes: KEYS, tx: [-.385, -.18, .18, .385], co: [0, .05], ly: -.08,
  name: '消防隊寢室', mv: '第五十二樂章', tune: '比才《卡門》鬥牛士之歌', amb: 'barrack', ambG: .5, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k], C['fd_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.85, .15, 0], bpm: 122,
  dreams: { sui: ['sui_52z'], mxh: ['mxh_52z'] },
  dreamRamp: (b) => sm(141, 149, b) * sm(500, 490, b),
  singer: (b, m) => m < 64 ? 3 : m < 70 ? 0 : m < 77 ? 2 : 1,
  init(st, set) { basic(st, set); st.S = set; st.A_ = KEYS.map((k) => set.C['body_' + k]); st.B_ = KEYS.map((k) => set.C['fd_' + k]); st.on = [0, 0, 0, 0]; st.film = null; st.ri = -1; st.r0 = -9; st.sl = -9; st.bk = -9; st.wt = [-9, -9, -9, -9]; },
  ring(st) { st.r0 = st.tt; sfx('bell2', .5, 1.5); for (let i = 1; i < 6; i++) setTimeout(() => sfx('bell2', .35, 1.5 + (i % 2) * .12), i * 130); },
  slide(st) { st.sl = st.tt; sfx('swish', .5, .8); },
  wear(st, i, v) { if (st.on[i] === v) return; st.on[i] = v; if (v) st.wt[i] = st.tt; sfx('swish', .3, v ? 1.4 : .9); st.P[i].yv += i % 2 ? 1.2 : -1.2; const o = plate(st.P[i].nose(Q), {}); for (let j = 0; j < 7; j++) emit({ k: 'white', x: o.x + (Math.random() - .5) * .14, y: o.y - .09 + Math.random() * .03, vx: (Math.random() - .5) * .3, vy: .06 + Math.random() * .1, g: .2, s: .006, life: .45, a: .6 }); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (play) {
      const k = BELL.findIndex((b) => bt > b - .03 && bt < b + 2); if (k >= 0 && k !== st.ri) { st.ri = k; st.ring(st); }
      const q = BELL.findIndex((b) => bt > b + 5.95 && bt < b + 7); if (q >= 0 && q !== st.si) { st.si = q; st.slide(st); }
      KEYS.forEach((_, i) => st.wear(st, i, BELL.some((b, j) => bt >= b + 2 + i && bt < OFF[j] + i * .5) ? 1 : 0)); const o = OFF.findIndex((b) => bt > b && bt < b + 2); if (o >= 0 && o !== st.oi) { st.oi = o; st.bk = t; }
    } else if (F.suit) F.suit.forEach((v, i) => st.wear(st, i, v));
    for (let i = 0; i < 4; i++) { if (st.A_[i]) st.A_[i].mesh.visible = !real || !st.on[i]; if (st.B_[i]) st.B_[i].mesh.visible = real && !!st.on[i]; }
    const u = t - st.r0, al = F.alarm || (u > 0 && u < 1.0) ? 1 : 0;
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * .9), w = t - st.wt[i]; p.rT = s * .018 + (al ? Math.sin(t * 44 + i) * .012 : 0); if (!p.wake) p.nd = .05 + .03 * Math.abs(s) - (w < .4 ? .09 * sm(.4, .1, w) : 0); });
    if (!real || (!g && !st.film)) return;
    if (al) { const o = plate(Q.set(...RING), {}), f = .5 + .5 * Math.sin(t * 24); im({ k: 'dot', x: o.x, y: o.y, s: .16 + .04 * f, a: .45 * f + .15, c: [1, .22, .12] }); im({ k: 'dot', x: 0, y: .2, s: 1.0, a: .10 + .07 * f, c: [1, .1, .06] }); im({ k: 'ring52', x: o.x - .005 + Math.sin(t * 50) * .003, y: o.y - .075, s: .032, a: .95, r: Math.sin(t * 42) * .05 }); }
    for (let i = 0; i < 4; i++) { const w = t - st.wt[i]; if (w > 0 && w < .7) { const o = plate(st.P[i].top(Q), {}); im({ k: 'wear52', x: o.x, y: o.y + .03, s: .030 * (1 + .5 * Math.exp(-w * 13)), a: sm(.7, .4, w) }); } }
    { const w = t - st.sl; if (w > 0 && w < 1.8) { const A = plate(Q.set(0, .06, 3.1), {}), B = plate(Q.set(0, .06, .06), {}); for (let i = 0; i < 4; i++) { const v = (w - i * .15) / .8; if (v <= 0 || v >= 1) continue; const e = v * v * .55 + v * .45; im({ k: i ? 'hel52y' : 'hel52r', x: A.x + (B.x - A.x) * e, y: A.y + (B.y - A.y) * e, s: .034, a: sm(0, .08, v) * sm(1, .92, v), r: Math.sin(w * 9 + i) * .16 }); } if (w > .9) im({ k: 'go52', x: 0, y: .25, s: .05 * (1 + .5 * Math.exp(-(w - .9) * 12)), a: sm(.9, .95, w) * sm(1.8, 1.5, w), r: -.05 }); } }
    { const w = t - st.bk; if (w > 0 && w < 1.2) im({ k: 'bk52', x: 0, y: .25 + w * .01, s: .040, a: sm(0, .08, w) * sm(1.2, .9, w) }); }
  },
  ev: (g) => [[32.4, () => g.ui.tip('鈴要響了：<em>兩指</em>，<em>往上撥四下</em>，<em>滑</em>', 2.4)], [56, () => g.ui.zz(3)], [72, () => g.ui.zz(0)], [89, () => g.ui.tip('又要響了，順序一樣', 1.6)], [112, () => g.ui.zz(2)], [129, () => g.ui.tip('第三次', 1.4)], [150, () => g.ui.zz(1)], [170, () => g.ui.zz(3)], [190, () => g.ui.zz(0)]],
});
