// 第六十六關 商務旅館：「再、見、了」三個音，每出現一次就走一個人，床鋪好，那一道不再有音符。最後全部走光，莫眠想起第一次在山上，四張床都在。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['fan', 'zhen', 'xia', 'du'], PX = [-.960, -.475, .475, .960];
// 再見了的拍、走掉的那一道、開始回想（跟 tour/s66.py 同一份）
const CALL = [[56, 0], [110, 1], [148, 3], [170, 2]], MEM = 176;
function art() {
  ['再', '見', '了'].forEach((s, i) => word('by66' + i, s, { font: 'Iansui', px: 96, c: '#ffffff', c2: '#ffe2b0', ol: '#2f3a5e' }));
  word('go66', '先走囉', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#ffe2b0', ol: '#2f3a5e' });
  slot('pr66', 60, 40, (x) => { x.fillStyle = 'rgba(20,26,50,.55)'; for (const q of [-1, 1]) { x.beginPath(); x.ellipse(q * 11, q * 4, 7, 12, q * .1, 0, 7); x.fill(); } });
}
export default (basic) => ({
  set: 's66', song: 66, spr: art, lanes: KEYS, tx: [-.385, -.19, .19, .385], co: [0, .05], ly: -.08,
  name: '商務旅館', mv: '第六十六樂章', tune: '貝多芬〈告別〉', amb: 'lib', ambG: .3, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k], C['qt_' + k], C['em_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.6, .5, 0], bpm: 160,
  dreams: { xia: ['xia_66z'] },
  dreamRamp: (b) => sm(175, 180, b) * sm(500, 490, b),
  singer: (b, m) => { const c = CALL.find(([a]) => b >= a && b < a + 6); if (c) return c[1]; const A = b >= MEM ? [0, 1, 2, 3] : [0, 1, 2, 3].filter((l) => !CALL.some(([a, g]) => g === l && b >= a)); if (!A.length) return 2; const r = m < 65 ? 0 : m < 72 ? 1 : m < 79 ? 2 : 3; return A[Math.min(A.length - 1, Math.floor(r * A.length / 4))]; },
  init(st, set) { basic(st, set); st.S = set; st.B3 = KEYS.map((k) => [set.C['body_' + k], set.C['qt_' + k], set.C['em_' + k]]); st.film = null; st.gone = [0, 0, 0, 0]; st.wk = [0, 0, 0, 0]; st.dt = -9; st.fl = -9; st.fi = 0; },
  leave(i) { this.gone[i] = 1; this.dt = this.tt; this.fl = this.tt; this.fi = i; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (play) CALL.forEach(([b, i]) => { const mem = bt >= MEM, p = st.P[i]; if (mem) { if (st.gone[i]) st.gone[i] = 0; if (st.wk[i]) { st.wk[i] = 0; p.wake = 0; p.lidT = 0; p.sT = 0; } return; } if (bt > b + 3.6 && !st.wk[i]) { st.wk[i] = 1; p.wake = 1; p.lidT = .7; p.look = [0, -.2]; } if (bt > b + 5.2 && !st.gone[i]) { st.leave(i); sfx('door', .4); } });
    const GN = F.gone || (real ? st.gone : [0, 0, 0, 0]);
    st.B3.forEach(([b, q, e], i) => { const v = !GN[i]; if (b) b.mesh.visible = v; if (q) q.mesh.visible = v; if (e) e.mesh.visible = !v && real; st.P[i].h.mesh.visible = v; });
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 4 + i * .9); p.rT = s * .020; if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    if (!real || (!g && !st.film)) return;
    // 走的時候：門開一條縫，走廊的光照進來；腳印從床尾走到門口
    { const u = t - st.dt; if (u < 2.2) { const a = sm(0, .15, u) * sm(2.2, 1.4, u), o = plate(Q.set(0, 1.84, 1.02), {}), b = plate(Q.set(PX[st.fi], -.2, .75), {}); im({ k: 'dot', x: o.x, y: o.y, s: .26, a: a * .45, c: [1, .86, .55], add: 1 }); im({ k: 'dot', x: b.x, y: b.y, s: .16, a: sm(.7, 0, u) * .7, c: [1, .95, .85], add: 1 }); im({ k: 'go66', x: cl(b.x, -.36, .36), y: b.y + .16 + u * .01, s: .026, a }); for (let i = 0; i < 7; i++) { const v = i / 6, k = u - .2 - i * .14; if (k < 0) continue; const q = plate(Q.set(mix(PX[st.fi] * .5, .0, v), mix(-.95, 1.5, v) * (Math.abs(v - .0) < .01 ? 1 : 1), .01), {}); if (v > .35 && v < .8) continue; im({ k: 'pr66', x: q.x, y: q.y, s: .012, a: a * .8 }); } } }
    // 再、見、了
    if (play) { const c = CALL.find(([b]) => bt > b - .1 && bt < b + 5.5); if (c) for (let i = 0; i < 3; i++) { const u = bt - c[0] - i; if (u > 0) im({ k: 'by66' + i, x: -.11 + .11 * i, y: .245, s: .042 * (1 + .25 * Math.exp(-u * 6)), a: sm(0, .12, u) * sm(5.4, 4.4, bt - c[0]) }); } }
    else if (F.bye) for (let i = 0; i < 3; i++) { const u = t - F.bye - i * .6; if (u > 0) im({ k: 'by66' + i, x: -.11 + .11 * i, y: .245, s: .042, a: sm(0, .12, u) }); }
  },
  ev: (g) => [[12, () => g.ui.zz(0)], [34, () => g.ui.zz(3)], [53, () => g.ui.tip('聽到<em>再、見、了</em>，就少一個人', 1.8)], [64, () => g.ui.tip('空的床沒有音符，<em>顧剩下的人</em>', 1.8)], [84, () => g.ui.zz(2)], [126, () => g.ui.zz(3)], [150, () => g.ui.light([.95, .1, 0])], [158, () => g.ui.zz(2)], [192, () => g.ui.zz(1)], [216, () => g.ui.zz(0)]],
});
