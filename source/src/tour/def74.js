// 第七十四關 嬰兒房：快哭的那個，按住搖一搖就好了。漏掉太多會哭出來，一個哭，隔壁跟著哭。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['yxy', 'yzo', 'wsg', 'ajb'];
// 抱起來搖的拍、哪幾個（跟 tour/s74.py 的 ROCK 同一份）
const ROCK = [[15, [1]], [33, [2]], [51, [0]], [69, [3]], [87, [1, 2]], [99, [0, 3]], [135, [1, 2]]];
function art() {
  word('hm74', '嗯……', { font: 'Huninn', px: 60, c: '#ffffff', c2: '#ffd0c0', ol: '#6a3a44' }); word('wa74', '哇——', { font: 'DelaGothicOne', px: 78, c: '#ffffff', c2: '#a8d8ff', ol: '#2a4a7a', grow: .1 }); word('ok74', '乖', { font: 'Iansui', px: 76, c: '#ffffff', c2: '#ffe0e8', ol: '#8a4a5a' });
  slot('td74', 40, 50, (x) => { x.fillStyle = '#8ad0ff'; x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -18); x.bezierCurveTo(16, 2, 13, 18, 0, 18); x.bezierCurveTo(-13, 18, -16, 2, 0, -18); x.fill(); x.stroke(); });
}
export default (basic) => ({
  set: 's74', song: 74, spr: art, lanes: KEYS, tx: [-.385, -.135, .135, .385], co: [0, .05], ly: -.06,
  name: '嬰兒房', mv: '第七十四樂章', tune: '舒伯特〈小夜曲〉', amb: 'clinic', ambG: .18, ap: 1.2,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1, 1, -1], bl: .5, rm: .52, fab: () => 1 },
  light: [.85, .25, 0], bpm: 82,
  dreams: {},
  dreamRamp: (b) => sm(157, 163, b) * sm(500, 490, b),
  singer: (b, m) => { const r = ROCK.find(([a]) => b >= a && b < a + 2.9); if (r) return r[1][0]; return m < 66 ? 3 : m < 71 ? 1 : m < 77 ? 0 : 2; },
  init(st, set) {
    basic(st, set); st.S = set; st.X = ['yuon', 'hail'].map((k) => [set.by[k], set.C['body_' + k]]); st.film = null; st.u = [0, 0, 0, 0]; st.cry = [-9, -9, -9, -9]; st.ok = [-9, -9, -9, -9]; for (const [p] of st.X) { p.wT = 0; p.wake = 1; p.lidT = .8; }
    st.P.forEach((p, i) => { if (i > 3) return; const m = p.miss.bind(p); p.miss = () => { m(); if (st.pl) st.fuss(i, .34); }; });
  },
  fuss(i, d) { this.u[i] += d; if (this.u[i] >= 1 && this.tt - this.cry[i] > 3) { this.cry[i] = this.tt; this.u[i] = .5; sfx('cry2', .5, .95 + i * .05); for (const j of [i - 1, i + 1]) if (j >= 0 && j < 4) this.u[j] = Math.min(.9, this.u[j] + .25); } },
  onHit(g, n) { this.u[n.l] = Math.max(0, this.u[n.l] - .10); if (n.ty === 'hold') { this.u[n.l] = 0; this.ok[n.l] = this.tt; } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}; st.pl = play;
    st.X.forEach(([p, b], i) => { const v = real && !!(F.who && F.who[i]); p.h.mesh.visible = v; if (b) b.mesh.visible = v; if (v && !p.wake) p.nd = .06 + .04 * Math.abs(Math.sin(t * .8 + i)); });
    const rk = play ? ROCK.find(([a]) => bt > a - 2.5 && bt < a + 3) : null, now = rk && bt >= rk[0];
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 3 + i * .9), c = t - st.cry[i] < 1.8, k = t - st.ok[i] < 2.4, hot = rk && rk[1].includes(i), fuss = (hot && !now) || F.hot === i; p.rT = s * .022 + (k ? Math.sin((t - st.ok[i]) * 4) * .10 * sm(2.4, 1.4, t - st.ok[i]) : 0) + (fuss ? Math.sin(t * 13) * .020 : 0) + (c ? Math.sin(t * 24) * .030 : 0); if (!p.wake) { p.nd = .03 + .02 * Math.abs(s); p.feel = c ? -1 : fuss ? -.8 : -st.u[i] * .7; } });
    if (!real) return; if (!g && F.hot == null) return;
    st.P.forEach((p, i) => { if (i > 3) return; const o = plate(p.top(Q), {}), c = t - st.cry[i], k = t - st.ok[i]; if (((rk && rk[1].includes(i) && !now) || F.hot === i) && c > 1.8) im({ k: 'hm74', x: cl(o.x, -.37, .37), y: o.y + .035 + .003 * Math.sin(t * 9), s: .024, a: play ? sm(rk[0] - 2.5, rk[0] - 2, bt) : 1, r: Math.sin(t * 5) * .05 });
      if (c < 1.8) { im({ k: 'wa74', x: cl(o.x, -.34, .34), y: o.y + .045, s: .036 * (1 + .1 * Math.sin(t * 30)), a: sm(0, .05, c) * sm(1.8, 1.4, c) }); if (Math.random() < dt * 14) { const q = plate(p.nose(Q), {}); emit({ k: 'td74', x: q.x + (Math.random() < .5 ? -1 : 1) * .03, y: q.y + .015, vx: (Math.random() - .5) * .3, vy: .16, g: .7, s: .009, life: .6, a: 1 }); } }
      if (k > .2 && k < 1.7) im({ k: 'ok74', x: cl(o.x, -.37, .37), y: o.y + .035 + k * .012, s: .026, a: sm(.2, .4, k) * sm(1.7, 1.2, k) }); });
  },
  ev: (g) => [[11, () => g.ui.tip('快哭了！<em>按住，搖一搖</em>', 1.8)], [27, () => g.ui.zz(0)], [44, () => g.ui.tip('一個哭，<em>會傳染隔壁</em>', 1.5)], [57, () => g.ui.zz(2)], [84, () => g.ui.zz(1)], [102, () => g.ui.light([.4, .8, 0])], [112, () => g.ui.zz(3)], [140, () => g.ui.zz(0)]],
});
