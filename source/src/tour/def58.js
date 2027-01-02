// 第五十八關 清晨花市：往上撥，從花堆裡抽一朵；打得準，頭上就多開一朵花。漏掉太多，花會掉下來。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), FC = [['#e8485a', '#ff8a98'], ['#ffcf3a', '#fff0a0'], ['#b088e0', '#dcc4ff'], ['#ffffff', '#ffe0ec'], ['#ff9a4a', '#ffd0a0']];
const PX = [-.905, -.385, .155, .770];
function art() {
  FC.forEach(([a, b], i) => slot('fl58' + i, 110, 110, (x) => { x.lineJoin = 'round'; x.strokeStyle = 'rgba(70,20,40,.55)'; x.lineWidth = 4; for (let k = 0; k < 7; k++) { x.save(); x.rotate(k * .8976 + i); x.fillStyle = a; x.beginPath(); x.ellipse(0, -28, 15, 22, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = b; x.beginPath(); x.ellipse(0, -32, 7, 12, 0, 0, 7); x.fill(); x.restore(); } x.fillStyle = i === 1 ? '#c87a20' : '#ffc83a'; x.beginPath(); x.arc(0, 0, 13, 0, 7); x.fill(); x.stroke(); }));
  slot('stem58', 60, 220, (x) => { x.lineCap = 'round'; x.strokeStyle = '#3f8a48'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, -104); x.quadraticCurveTo(7, 0, -3, 104); x.stroke(); x.fillStyle = '#58a85a'; x.beginPath(); x.ellipse(15, 8, 18, 7, -.6, 0, 7); x.fill(); });
  slot('pt58', 40, 40, (x) => { x.fillStyle = '#ff9ab8'; x.beginPath(); x.ellipse(0, 0, 10, 16, .5, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.45)'; x.beginPath(); x.ellipse(-2, -4, 4, 8, .5, 0, 7); x.fill(); });
  word('ac58', '哈啾！', { font: 'DelaGothicOne', px: 76, c: '#ffffff', c2: '#ffd0dc', ol: '#5a2038', grow: .08 }); word('bl58', '開了', { font: 'Huninn', px: 66, c: '#ffffff', c2: '#ffe08a', ol: '#6a2a48', grow: .05 });
}
const SPOT = [[0, .020, 0], [-.030, .012, .3], [.030, .012, -.3], [-.055, -.006, .6], [.055, -.006, -.6], [0, .046, .2], [-.028, .040, .5], [.028, .040, -.5]];
export default (basic) => ({
  set: 's58', song: 58, spr: art, lanes: ['mrs', 'hxa', 'chu', 'zyi'], tx: [-.385, -.155, .07, .325], co: [0, .05], ly: -.08,
  name: '清晨花市', mv: '第五十八樂章', tune: '柴可夫斯基〈花之圓舞曲〉', amb: 'hut', ambG: .3, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'zyi' ? [C.body_zyi, C.bq_zyi] : [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.75, .35, 0], bpm: 166,
  dreams: { mrs: ['mrs_58z'], chu: ['chu_58z'] },
  dreamRamp: (b) => sm(187, 196, b) * sm(500, 490, b),
  singer: (b, m) => m < 64 ? 2 : m < 71 ? 3 : m < 79 ? 0 : 1,
  init(st, set) { basic(st, set); st.S = set; st.ZB = [set.C.body_zyi, set.C.bq_zyi]; st.film = null; st.fl = [[], [], [], []]; st.hc = [0, 0, 0, 0]; st.up = []; st.ac = -9; st.ai = 0; },
  grow(i) { const a = this.fl[i]; if (a.length < SPOT.length) a.push({ c: Math.floor(Math.random() * FC.length), t: this.tt, s: .9 + Math.random() * .3 }); },
  onHit(g, n) { const i = n.l; if (n.ty === 'fl') { this.up.push({ i, t: this.tt, c: Math.floor(Math.random() * FC.length) }); sfx('swish', .3, 1.5); return; } if (g.mini) return; if (++this.hc[i] >= (g.hard ? 9 : 6)) { this.hc[i] = 0; this.grow(i); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.ZB.forEach((m, i) => { if (m) m.mesh.visible = real && i === (F.bunch ? 1 : 0) || (!real && i === 0); });
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 3 + i * .9), a = t - st.ac < .5 && st.ai === i; p.rT = s * .030; if (!p.wake) p.nd = .05 + .03 * Math.abs(s) + (a ? .14 * sm(.5, .1, t - st.ac) : 0); });
    if (play && st.fl.some((f) => f.length > 5) && t - st.ac > 14 && Math.random() < dt * .25) { st.ai = st.fl.findIndex((f) => f.length > 5); st.ac = t; sfx('sneeze', .4, 1.1); const f = st.fl[st.ai], o = plate(st.P[st.ai].top(Q), {}); for (let k = 0; k < 9; k++) emit({ k: 'fl58' + (f[k % f.length].c), x: o.x + (Math.random() - .5) * .08, y: o.y, vx: (Math.random() - .5) * .7, vy: .2 + Math.random() * .3, g: .6, s: .014, r: Math.random() * 6, vr: 5, life: 1.0, a: 1 }); st.fl[st.ai] = []; }
    if (!real && !st.drm) st.drm = 1; if (!g && !st.film) return;
    // 頭上的花
    const FL = F.fl || null; st.P.forEach((p, i) => { if (i > 3) return; const o = plate(p.top(Q), {}), a = FL ? Array.from({ length: FL[i] }, (_, k) => ({ c: (k + i) % FC.length, t: -9, s: 1 })) : st.fl[i]; a.forEach((f, k) => { const v = t - f.t, [dx, dy, r] = SPOT[k], s = .017 * f.s * (v < .5 ? 1.3 * sm(0, .18, v) - .3 * sm(.18, .4, v) : 1); im({ k: 'fl58' + f.c, x: o.x + dx * .85 + Math.sin(t * 1.6 + k) * .001, y: o.y + dy * .8 - .012, s, r: r + Math.sin(t * 1.3 + k * 2) * .06, a: 1 }); }); });
    if (!real) { st.up.length = 0; return; }
    // 抽出來的花：往上飛，落進自己頭上
    st.up = st.up.filter((u) => { const v = (t - u.t) / .75, p = st.P[u.i], a = plate(Q.set(PX[u.i], -.60, .30), {}), b = plate(p.top(Q), {}); if (v >= 1) { if (!g?.mini) st.grow(u.i); return false; } const e = v * v * (3 - 2 * v), x = mix(a.x, b.x, e) + Math.sin(v * Math.PI) * .05, y = mix(a.y, b.y, e) + Math.sin(v * Math.PI) * .10; if (v < .6) im({ k: 'stem58', x, y: y - .038, s: .040, a: sm(.6, .4, v), r: .1 }); im({ k: 'fl58' + u.c, x, y, s: .024, r: v * 5, a: 1 }); if (Math.random() < .5) emit({ k: 'pt58', x, y, vx: (Math.random() - .5) * .1, vy: -.05, g: .05, s: .007, r: Math.random() * 6, vr: 3, life: .8, a: .9 }); return true; });
    if (play && bt > 90 && Math.random() < dt * (bt > 186 ? 9 : 3)) emit({ k: 'pt58', x: (Math.random() - .5) * .95, y: .5, vx: (Math.random() - .5) * .06, vy: -.10 - Math.random() * .05, g: 0, s: .008, r: Math.random() * 6, vr: 2, life: 4.5, a: .85, sway: [2, .06, Math.random() * 6] });
    { const u = t - st.ac; if (u < 1.0) { const o = plate(st.P[st.ai].top(Q), {}); im({ k: 'ac58', x: cl(o.x, -.34, .34), y: o.y + .05, s: .032 * (1 + .5 * Math.exp(-u * 13)), a: sm(0, .04, u) * sm(1, .7, u) }); } }
  },
  ev: (g) => [[9.5, () => g.ui.tip('從花堆裡<em>往上撥</em>，抽一朵', 1.8)], [30, () => g.ui.zz(0)], [66, () => g.ui.zz(1)], [84, () => g.ui.tip('點得準，<em>頭上就會開花</em>', 1.8)], [118, () => g.ui.zz(2)], [156, () => g.ui.zz(3)], [204, () => g.ui.zz(0)], [252, () => g.ui.zz(1)]],
});
