// 第六十七關 教堂排練：一個主題，四個人輪流接。台上本來只有神父一個，門一開，多一個人坐下來，就多一道。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['ttg', 'fan', 'zhen', 'du'], PX = [-.615, -.055, .455, .960];
const JOIN = [-9, 29.5, 37.5, 45.5]; // 走進來坐下（跟 tour/s67.py 的 JOIN 同一份，早一點點）
const GC = [[1, .35, .4], [1, .8, .3], [.35, .6, 1], [.35, .9, .6], [.75, .45, 1]];
function art() {
  ['備好料了！', '收攤了！', '下課了。'].forEach((s, i) => word('in67' + i, s, { font: 'Huninn', px: 62, c: '#ffffff', c2: '#ffe2b0', ol: '#4a2a5e' }));
  slot('ray67', 120, 260, (x) => { const g = x.createLinearGradient(0, -125, 0, 125); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(-14, -125); x.lineTo(14, -125); x.lineTo(54, 125); x.lineTo(-54, 125); x.closePath(); x.fill(); });
}
export default (basic) => ({
  set: 's67', song: 67, spr: art, lanes: KEYS, tx: [-.300, -.060, .165, .385], co: [0, .05], ly: -.08,
  name: '教堂排練', mv: '第六十七樂章', tune: '巴赫〈觸技曲與賦格〉', amb: 'hall', ambG: .4, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.75, .35, 0], bpm: 92,
  dreams: { ttg: ['ttg_67z'] },
  dreamRamp: (b) => sm(147, 153, b) * sm(500, 490, b),
  singer: (b, m) => b < 32 ? 0 : b < 40 ? 1 : b < 48 ? 2 : m < 65 ? 0 : m < 71 ? 1 : m < 78 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.B4 = KEYS.map((k) => set.C['body_' + k]); st.film = null; st.here = [1, 0, 0, 0]; st.jt = [-9, -9, -9, -9]; st.fl = [0, 0, 0, 0]; st.gc = 0; },
  come(i) { this.here[i] = 1; this.jt[i] = this.tt; const p = this.P[i]; p.wake = 1; p.lidT = .8; p.look = [0, -.1]; },
  onHit(g, n) { this.fl[n.l] = 1; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (play) JOIN.forEach((b, i) => { if (i && !st.here[i] && bt > b) { st.come(i); sfx('door', .45); } if (i && st.here[i] && bt > b + 1.9 && st.P[i].wake) { const p = st.P[i]; p.wake = 0; p.lidT = 0; p.puff(.8); } });
    const HR = F.here || (real ? st.here : [1, 1, 1, 1]);
    st.B4.forEach((m, i) => { const v = !!HR[i]; if (m) m.mesh.visible = v; st.P[i].h.mesh.visible = v; });
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 4 + i * .9), v = t - st.jt[i]; p.rT = s * .020 + (v < .5 ? .10 * Math.sin(v * 12) * (1 - v * 2) : 0); if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    st.fl = st.fl.map((v) => Math.max(0, v - dt * 2.2));
    if (!real) return;
    // 燭光
    { const o = plate(Q.set(1.34, .70, 1.43), {}); im({ k: 'dot', x: o.x, y: o.y, s: .05 + .006 * Math.sin(t * 9) * Math.sin(t * 5.3), a: .35, c: [1, .75, .4], add: 1 }); }
    if (!g && !st.film) return;
    // 彩色玻璃：打中一下，就有一道光照下來
    st.fl.forEach((v, i) => { if (v < .02) return; const o = plate(Q.set(0, 1.9, 2.86), {}), b = plate(Q.set(PX[i], .1, 1.0), {}), x = mix(o.x, b.x, .5), y = mix(o.y, b.y, .5), h = Math.hypot(b.x - o.x, b.y - o.y) / 2; im({ k: 'ray67', x, y, s: h, r: Math.atan2(b.x - o.x, o.y - b.y), a: .16 * v, c: GC[(i + st.gc) % 5], add: 1 }); im({ k: 'dot', x: o.x + .05 * Math.cos(i * 1.57 + .8), y: o.y + .05 * Math.sin(i * 1.57 + .8), s: .05, a: .5 * v, c: GC[(i + st.gc) % 5], add: 1 }); });
    if (play && Math.floor(bt / 8) !== st.gc) st.gc = Math.floor(bt / 8);
    // 門開了
    st.jt.forEach((j, i) => { const u = t - j; if (!i || u > 2.2) return; const o = plate(st.P[i].top(Q), {}), a = sm(0, .12, u) * sm(2.2, 1.5, u); im({ k: 'dot', x: 0, y: -.42, s: .40, a: a * .22, c: [1, .9, .65], add: 1 }); im({ k: 'in67' + (i - 1), x: cl(o.x, -.34, .34), y: o.y + .04 + u * .01, s: .026, a }); });
  },
  ev: (g) => [[22, () => g.ui.zz(0)], [30, () => g.ui.tip('門開了。<em>多一個人，多一道</em>', 1.7)], [62, () => g.ui.zz(1)], [70, () => g.ui.tip('三個三個，<em>往上爬</em>', 1.5)], [84, () => g.ui.zz(2)], [99, () => g.ui.light([.3, .95, 0])], [112, () => g.ui.zz(3)], [130, () => g.ui.zz(0)]],
});
