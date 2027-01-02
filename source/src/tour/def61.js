// 第六十一關 網咖：電話一響，四個人睡著也一起敲鍵盤，假裝是辦公室（連打）。平常每點一下，那個人的鍵盤就亮一下。
import { T } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), XS = [-.885, -.300, .300, .885], RING = [40, 76, 112], KEYS = ['lai', 'xxn', 'lge', 'daj'], W_ = ['報表！', '會議！', '存檔！', '寄出！', '預算！', '喀喀喀'];
function art() {
  W_.forEach((t, i) => word('of61' + i, t, { font: 'Huninn', px: 60, c: '#ffffff', c2: ['#8ae8ff', '#ffd24a', '#a8f0b0', '#ffb0d0', '#d0b8ff', '#ffffff'][i], ol: '#1a1c34', grow: .03 })); word('rg61', '鈴鈴鈴！', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffb0a0', ol: '#4a1420' });
  slot('bar61', 420, 90, (x) => { x.fillStyle = 'rgba(20,22,40,.9)'; x.strokeStyle = '#8ae8ff'; x.lineWidth = 5; x.beginPath(); x.roundRect(-200, -36, 400, 72, 20); x.fill(); x.stroke(); x.fillStyle = '#ffffff'; x.font = '40px Huninn'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('媽媽　來電中', 24, 2); x.fillStyle = '#5ae08a'; x.beginPath(); x.arc(-158, 0, 20, 0, 7); x.fill(); });
  slot('kc61', 60, 60, (x) => { x.fillStyle = '#f4f6ff'; x.strokeStyle = '#2a2e48'; x.lineWidth = 5; x.beginPath(); x.roundRect(-20, -20, 40, 40, 9); x.fill(); x.stroke(); x.fillStyle = 'rgba(120,140,200,.35)'; x.beginPath(); x.roundRect(-13, -15, 26, 24, 6); x.fill(); });
}
export default (basic) => ({
  set: 's61', song: 61, spr: art, lanes: KEYS, tx: [-.375, -.128, .128, .375], co: [0, .05], ly: -.08,
  name: '網咖', mv: '第六十一樂章', tune: '裘普林〈演藝人〉', amb: 'store', ambG: .5, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k], C['ty_' + k], C['ph_' + k]].filter(Boolean), side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.95, .15, 0], bpm: 81,
  dreams: { lai: ['lai_61z'], xxn: ['xxn_61z'] },
  dreamRamp: (b) => sm(117, 123, b) * sm(500, 490, b),
  singer: (b, m) => m < 66 ? 2 : m < 73 ? 0 : m < 80 ? 1 : 3,
  init(st, set) { basic(st, set); st.S = set; st.VB = KEYS.map((k) => [set.C['body_' + k], set.C['ty_' + k], set.C['ph_' + k]]); st.film = null; st.ht = [-9, -9, -9, -9]; st.ri = -1; st.r0 = -9; st.pw = 0; st.ws = []; },
  ring(st) { st.r0 = st.tt; for (let i = 0; i < 4; i++) setTimeout(() => sfx('bell2', .4, 1.9 + (i % 2) * .2), i * 120); },
  onHit(g, n) { if (n.ty === 'tap') this.ht[n.l] = this.tt; },
  onMash(g, n, x, y) { this.pw = Math.min(1.3, this.pw + .22); const i = Math.floor(Math.random() * 4); this.ht[i] = this.tt; if (Math.random() < .8) sfx('tick', .30, .8 + Math.random() * .6); if (Math.random() < .35 && this.ws.length < 5) this.ws.push({ k: Math.floor(Math.random() * W_.length), i, t: this.tt, r: Math.random() * .3 - .15 }); const o = plate(Q.set(XS[i], -.52, .58), {}); emit({ k: 'kc61', x: o.x + (Math.random() - .5) * .08, y: o.y, vx: (Math.random() - .5) * .4, vy: .35 + Math.random() * .25, g: 1.1, s: .009, r: Math.random() * 6, vr: 8, life: .7, a: 1 }); },
  onMashEnd(g, n, r) { if (r >= 1) sfx('gold', .4); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (play) { const k = RING.findIndex((b) => bt > b - .7 && bt < b + 1); if (k >= 0 && k !== st.ri) { st.ri = k; st.ring(st); } } st.pw = Math.max(0, st.pw - dt * .9);
    const busy = (play && RING.some((b) => bt > b - .05 && bt < b + 4)) || F.busy; st.VB.forEach((v, i) => { const u = t - st.ht[i], ph = real && i === 0 && F.phone, up = real && !ph && (u < .09 || (busy && Math.sin(t * 27 + i * 1.9) > .1) || (F.type && F.type.includes(i) && Math.sin(t * 24 + i * 2) > 0)); if (v[0]) v[0].mesh.visible = !ph && !up; if (v[1]) v[1].mesh.visible = !!up; if (v[2]) v[2].mesh.visible = !!ph; });
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI + i * .9); p.rT = s * .016 + (busy ? Math.sin(t * 30 + i) * .010 : 0); if (!p.wake) p.nd = .06 + .03 * Math.abs(s) - (busy ? .05 : 0); });
    if (!real || (!g && !st.film)) { st.ws.length = 0; return; }
    { const v = t - st.r0; if (v < 1.5 || F.call) { const a = F.call ? 1 : sm(0, .06, v) * sm(1.5, 1.2, v); im({ k: 'bar61', x: Math.sin(t * 46) * .003, y: .315, s: .040, a }); if (v < 1.2) im({ k: 'rg61', x: -.20, y: .235, s: .032, a: a * .95, r: -.1 + Math.sin(t * 44) * .05 }); } }
    st.ht.forEach((h, i) => { const v = t - h; if (v < .3) { const o = plate(Q.set(XS[i], -.54, .57), {}); im({ k: 'dot', x: o.x, y: o.y, s: .030, sx: 2.6, a: .5 * (1 - v / .3), c: [[.4, .7, 1], [.3, 1, .85], [1, .5, .4], [1, .6, .9]][i], add: 1 }); } });
    st.ws = st.ws.filter((w) => { const v = t - w.t; if (v > .8) return false; const o = plate(st.P[w.i].top(Q), {}); im({ k: 'of61' + w.k, x: cl(o.x + w.r * .25, -.36, .36), y: o.y + .035 + v * .06, s: .025, a: sm(0, .05, v) * sm(.8, .5, v), r: w.r }); return true; });
    if (F.type) for (const i of F.type) if (Math.random() < dt * 3) st.ws.push({ k: Math.floor(Math.random() * W_.length), i, t, r: Math.random() * .3 - .15 });
  },
  ev: (g) => [[37.6, () => g.ui.tip('電話來了！<em>一直點</em>，假裝在上班', 1.8)], [20, () => g.ui.zz(0)], [56, () => g.ui.zz(1)], [74, () => g.ui.tip('又打來了', 1.1)], [92, () => g.ui.zz(2)], [110, () => g.ui.tip('最後一通', 1.1)], [124, () => g.ui.zz(3)], [138, () => g.ui.zz(0)]].sort((a, b) => a[0] - b[0]),
});
