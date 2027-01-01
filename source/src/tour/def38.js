// 第三十八關 書法班：每一筆滑過去，後面的大紅紙就多一畫；有人的臉快要碰到墨，往上一撥。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3();
const INK = [3, 9, 16.5, 22, 27, 33.5, 38.5, 45.25, 52, 57, 63, 69, 78, 87.25, 98, 111]; // 跟 tour/s38.py 一樣
const STR = [[[10, 14], [44, 12]], [[13, 25], [41, 23.5]], [[27, 5], [27, 37]], [[5, 37], [48, 34.5]], [[15, 45], [14, 70], [7, 93]], [[15, 46], [39, 44.5], [39, 89], [32, 84]], [[17, 58], [37, 57]], [[16, 70], [37, 69]], [[87, 6], [73, 12], [58, 14]], [[58, 20], [63, 29]], [[71, 18], [74, 27]], [[89, 17], [80, 29]], [[58, 40], [87, 38], [85, 64]], [[50, 52], [97, 50]], [[57, 66], [85, 64]], [[71, 31], [71, 93], [61, 86]]];
function stroke(c, i, f, sh, S) { // 毛筆：起筆重、中間細、收筆重
  const P = STR[i], D = []; let len = 0; for (let k = 1; k < P.length; k++) { const d = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); D.push(d); len += d; } const dot = len < 14, n = Math.ceil(len * 1.6);
  for (let k = 0; k <= n * f; k++) { const u = k / n; let r = u * len, j = 0; while (j < D.length - 1 && r > D[j]) { r -= D[j]; j++; } const a = P[j], b = P[j + 1], q = Math.min(1, r / D[j]), hook = P.length > 2 && j === P.length - 2 && D[j] < 14; const w = dot ? 1.6 + 3.2 * Math.sin(Math.min(1, u * 1.05) * 2.6) : hook ? 3.6 * (1 - q * .8) : 3.0 + 1.7 * Math.exp(-u * 9) + 1.5 * Math.exp(-(1 - u) * 11) + (q > .9 || q < .1 ? .5 : 0); const jx = sh * Math.sin(k * .9 + i) * .9, jy = sh * Math.sin(k * 1.3 + i * 2) * .9; c.beginPath(); c.ellipse((a[0] + (b[0] - a[0]) * q + jx) * S, (a[1] + (b[1] - a[1]) * q + jy) * S, w * S, w * .86 * S, -.5, 0, 7); c.fill(); }
}
function art() {
  slot('jing38', 130, 130, (x) => { x.save(); x.scale(-1, 1); x.translate(-52, -50); x.fillStyle = 'rgba(28,22,34,.86)'; for (let i = 0; i < 16; i++) stroke(x, i, 1, 0, 1.04); x.restore(); }); // 印在臉上，左右相反
  slot('blot38', 60, 60, (x) => { x.fillStyle = 'rgba(28,22,34,.88)'; x.beginPath(); x.ellipse(0, 0, 15, 12, .3, 0, 7); x.ellipse(11, 9, 6, 5, 0, 0, 7); x.ellipse(-12, 10, 4, 4, 0, 0, 7); x.ellipse(16, -6, 3, 3, 0, 0, 7); x.fill(); });
  word('up38', '扶起來！', { font: 'Iansui', px: 70, c: '#ffffff', c2: '#ffd8a0', ol: '#3a1a10', rise: .04 }); word('ink38', '沾到了…', { font: 'Iansui', px: 68, c: '#e8e4f0', c2: '#a8a0c0', ol: '#1c1828', rise: .05 });
}
export default (basic) => ({
  set: 's38', song: 38, spr: art, lanes: ['bij', 'yta', 'sfa', 'xnz'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '書法班', mv: '第三十八樂章', tune: '德布西〈亞麻色頭髮的少女〉', amb: 'lib', ambG: .4, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'mos' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.46, .72, 0], bpm: 72,
  dreams: { yta: ['yta_38z'], sfa: ['sfa_38z'], xnz: ['xnz_38z'] },
  dreamRamp: (b) => 0 * b, // 一直留在教室，字才看得到寫完
  singer: (b, m) => m < 62 ? 0 : m < 68 ? 1 : m < 75 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.K = set.by.mos; st.KB = set.C.body_mos; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.dp = [0, 0, 0, 0]; st.dv = [0, 0, 0, 0]; st.bad = [-9, -9, -9, -9]; st.bt_ = [0, 0, 0, 0]; st.ok = {}; st.n = -1; st.up = { t: -9, l: 0 }; const k = st.K; k.wake = 1; k.lidT = .8; k.wT = 0;
    if (!st.PG) st.PG = new Sheet(.06, 1.855, 1.285, .75, .75, 400, 400, 1); else scene.add(st.PG.mesh);
  },
  page(st, n, f) { const key = `${n}:${Math.round(f * 20)}`; if (st.PG.key === key) return; st.PG.key = key; const c = st.PG.c; c.clearRect(0, 0, 400, 400); c.fillStyle = '#1a1420'; for (let i = 0; i <= n; i++) stroke(c, i, i === n ? f : 1, st.ok[i] === 0 ? 1.1 : 0, 4); st.PG.done(); },
  onSw(g, n) { const i = INK.findIndex((b) => Math.abs(g.bm.B(n.t) - b) < 1.6); if (i >= 0) this.ok[i] = 1; if (n.k === 0) sfx('paper', .35, .8); },
  onHit(g, n) { if (n.ty === 'fl') { this.dv[n.l] = -5; this.up = { t: this.tt, l: n.l, ok: 1 }; sfx('swish', .3, 1.2); return; } if (n.ty === 'hold') { const i = INK.findIndex((b) => Math.abs(g.bm.B(n.t) - b) < .2); if (i >= 0) this.ok[i] = 1; } },
  onMiss(g, n) { if (!n) return; if (n.ty === 'fl') { this.bad[n.l] = this.tt; this.bt_[n.l] = 1; this.up = { t: this.tt, l: n.l, ok: 0 }; sfx('tock', .25, .7); } else if (n.ty === 'sw' || n.ty === 'hold') { const i = INK.findIndex((b) => Math.abs(g.bm.B(n.t) - b) < 1.6); if (i >= 0 && this.ok[i] === undefined) this.ok[i] = 0; } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 大紅紙
    { const m = st.PG.mesh; m.visible = real; const l = L.wN.value * .9 + L.wL.value + L.wM.value; st.PG.u.c.value.set(l, l, l); if (play) { let n = -1; for (let i = 0; i < 16; i++) if (bt >= INK[i]) n = i; if (bt < 1) { st.ok = {}; } const f = n < 0 ? 0 : sm(0, 1.1, (bt - INK[n])); if (n < 0) st.page(st, 0, 0); else st.page(st, n, f); if (n !== st.n) { st.n = n; } } else st.page(st, F.ink === undefined ? 0 : Math.floor(F.ink), F.ink === undefined ? 0 : Math.min(1, F.ink % 1 || (F.ink >= 15 ? 1 : 0))); }
    // 頭越來越低
    const go = [0, 0, 0, 0]; if (live) g.lanes.forEach((l, i) => { for (let j = l.h; j < l.a.length; j++) { const q = l.a[j], r = q.t - t; if (r > 2.6) break; if (q.ty !== 'fl' || q.s) continue; go[i] = sm(2.5, .15, r); break; } }); if (F.dip) F.dip.forEach((v, i) => { go[i] = v; }); st.bad.forEach((b, i) => { if (t - b < .9) go[i] = 1.15; });
    st.P.forEach((p, i) => { st.dv[i] += ((go[i] - st.dp[i]) * 70 - st.dv[i] * 13) * dt; st.dp[i] += st.dv[i] * dt; const a = cl(st.dp[i], -.25, 1.2), s = Math.sin(bt * Math.PI / 2 + i * .8); (p.wo || (p.wo = new T.Vector3())).set(0, -.050 * Math.max(0, a), -.075 * Math.max(0, a)); p.rT = (i === 0 ? .004 : .020) * s; if (!p.wake) p.nd = .04 + .34 * a; });
    { const k = st.K, s = Math.sin(t * 1.2); k.h.mesh.visible = real; if (st.KB) st.KB.mesh.visible = real; k.rT = s * .015 + (F.laugh ? Math.sin(t * 15) * .03 : 0); k.nd = F.laugh ? -.04 + Math.abs(Math.sin(t * 7.5)) * .06 : .04; if (!F.keep) k.look = [Math.sin(t * .6) * .7, -.5]; k.feel = F.laugh ? 1 : .4; }
    if (!real) return;
    const at = (p) => { Q.setFromMatrixPosition(p.h.M0).add(p.wo); Q.y -= .215; return plate(Q, {}); };
    st.P.forEach((p, i) => { const o = at(p); if (F.print) im({ k: 'jing38', x: o.x + [0, .050, -.052, .048][i], y: o.y + [.062, -.028, -.030, -.026][i], s: [.030, .032, .032, .034][i], a: .92 * F.print, r: [0, .12, -.10, .08][i] }); else if (st.bt_[i]) im({ k: 'blot38', x: o.x + (i % 2 ? .045 : -.045), y: o.y - .030, s: .018, a: .9 }); });
    { const u = t - st.up.t; if (u < 1.1) { const o = plate(st.P[st.up.l].top(Q), {}); im({ k: st.up.ok ? 'up38' : 'ink38', x: cl(o.x, -.33, .33), y: o.y + .030, s: .030, a: sm(0, .06, u) * sm(1.1, .75, u), r: st.up.l % 2 ? .05 : -.05 }); } }
  },
  ev: (g) => [[7.5, () => g.ui.tip('臉快碰到墨了：<em>往上一撥</em>', 2)], [20.5, () => g.ui.say('mos_38d', 'mos')], [29, () => g.ui.zz(1)], [47.2, () => g.ui.say('mos_38f', 'mos')], [61, () => g.ui.zz(2)], [76, () => g.ui.say('mos_38e', 'mos')], [95, () => g.ui.zz(3)]],
});
