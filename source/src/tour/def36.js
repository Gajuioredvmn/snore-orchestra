// 第三十六關 布袋戲台：左邊兩道是武生，右邊兩道是大花臉。按一下打一下，往旁邊一甩就翻筋斗。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], PX = [-.515, -.025], PY = -.06, PZ = 1.365;
const SAY = [['喝！', '看刀！', '殺！'], ['哈！', '納命來！', '哇呀！']];
function art() {
  SAY.forEach((l, i) => l.forEach((t, j) => word(`say36_${i}${j}`, t, { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: ['#8fc0ff', '#ffb03a'][i], ol: ['#0e1e4a', '#4a1408'][i], grow: .06 })));
  word('hao36', '好！', { font: 'DelaGothicOne', px: 110, c: '#fff6d8', c2: '#ff8a5a', ol: '#4a1408', grow: .07 }); word('clap36', '啪 啪 啪', { font: 'Iansui', px: 80, c: '#ffffff', c2: '#ffd0e0', ol: '#4a1a34', rise: .05 });
}
export default (basic) => ({
  set: 's36', song: 36, spr: art, lanes: ['huq', 'daw', 'lod', 'ouc'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '布袋戲台', mv: '第三十六樂章', tune: '羅西尼〈威廉・泰爾〉序曲', amb: 'hut', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'jie' || k === 'baby' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.72, .42, 0], bpm: 144, mercy: .78,
  dreams: { daw: ['daw_36z'], huq: ['huq_36z'], ouc: ['ouc_36z'] },
  dreamRamp: (b) => sm(206, 212, b) * sm(400, 390, b),
  singer: (b, m) => m < 64 ? 1 : m < 70 ? 2 : m < 76 ? 0 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.PP = [set.C.pup0, set.C.pup1]; st.KD = ['jie', 'baby'].map((k) => [set.by[k], set.C['body_' + k]]); st.film = null; st.p2 = [0, 1].map(() => ({ x: 0, v: 0, r: 0, w: 0, f: -9, d: 1, bad: -9 })); st.sy = { t: -9, i: 0, j: 0 }; st.cl = -9; st.hp = 0;
    for (const [p] of st.KD) { p.wake = 1; p.lidT = .8; p.wT = 0; }
  },
  strike(st, i, g = 1) { const p = st.p2[i], q = i ? -1 : 1; p.v += q * 2.3 * g; p.w += -q * 7 * g; st.p2[1 - i].v += q * .8 * g; st.p2[1 - i].w += -q * 3 * g; if (Math.random() < .25) st.sy = { t: st.tt, i, j: Math.floor(Math.random() * 3) }; const o = plate(Q.set(-.27 + q * .02, PY - .12, PZ + .28), {}); for (let k = 0; k < 3; k++) emit({ k: 'white', x: o.x, y: o.y, vx: (Math.random() - .5) * .35, vy: .05 + Math.random() * .2, g: .5, s: .004 + Math.random() * .004, life: .35, a: .9, c: [1, .9, .6] }); },
  onHit(g, n) { const i = n.l < 2 ? 0 : 1; if (n.ty === 'fl') { const p = this.p2[i]; p.f = this.tt; p.d = n.k === 2 ? 1 : -1; this.sy = { t: this.tt, i: 2, j: 0 }; sfx('swish', .4, 1.3); return; } this.strike(this, i, n.ty === 'hold' ? 1.3 : 1); },
  onMiss(g, n) { if (n && n.ty === 'fl') this.p2[n.l < 2 ? 0 : 1].bad = this.tt; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.p2.forEach((p, i) => { // 戲偶：彈簧
      const q = i ? -1 : 1, c = st.PP[i]; p.v += (-p.x * 150 - p.v * 13) * dt; p.x += p.v * dt; p.w += (-p.r * 170 - p.w * 14) * dt; p.r += p.w * dt; if (!c) return; c.mesh.visible = real; const e = (t - p.f) / .72, fly = e > 0 && e < 1, bad = sm(.9, .5, t - p.bad) * sm(0, .1, t - p.bad), bow = F.bow ? sm(0, .4, t - F.bow) * sm(1.8, 1.3, t - F.bow) : 0, idle = Math.sin(t * 2.6 + i * 2) * .012 + (play ? Math.abs(Math.sin(bt * Math.PI)) * .012 : 0);
      const up = fly ? 4 * e * (1 - e) * .24 : 0, a = cl(p.r, -.8, .8) + (fly ? p.d * e * Math.PI * 2 : 0) + bad * 1.0 * (i ? 1 : -1), ce = .20; _a.makeTranslation(PX[i] + cl(p.x, -.10, .10), PY, PZ + up + idle - bad * .06 - bow * .05); if (fly) { _a.multiply(_b.makeTranslation(0, 0, ce)); _a.multiply(_b.makeRotationY(a)); _a.multiply(_b.makeTranslation(0, 0, -ce)); } else _a.multiply(_b.makeRotationY(a)); _a.multiply(_b.makeRotationX(bow * .55)); _a.multiply(_b.makeTranslation(-PX[i], -PY, -PZ)); c.u.M.value.copy(_a);
    });
    if (F.fight && t - (st.fz || 0) > .28) { st.fz = t; st.fi = 1 - (st.fi || 0); st.strike(st, st.fi, .9); sfx('tock', .16, 1.5 + st.fi * .2); }
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI + i * .8), q = i === 1 ? (st.p2[0].x - st.p2[1].x) * .25 : 0; p.rT = s * .020 + q; if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    // 莫煩和莫哭（背影）
    st.KD.forEach(([p, c], i) => { p.h.mesh.visible = real; if (c) c.mesh.visible = real; const e = t - st.cl, j = i && e < 1.6 ? Math.abs(Math.sin(e * 11)) * .020 * sm(1.6, 1.1, e) : 0, s = Math.sin(t * 1.1 + i * 2) * .004; (p.wo || (p.wo = new T.Vector3())).set(s, 0, j); p.rT = s * 5 + (i ? Math.sin(bt * Math.PI) * .03 * (play ? 1 : 0) : 0); if (c) c.u.M.value.copy(_a.makeTranslation(s * .4, 0, j)); });
    if (!real) return;
    { const s = st.sy, u = t - s.t; if (u < .85 && s.t > 0) { const k = s.i === 2 ? 'hao36' : `say36_${s.i}${s.j}`, o = plate(Q.set(s.i === 2 ? -.27 : PX[s.i] + (s.i ? .22 : -.18), PY, PZ + (s.i === 2 ? .60 : .46)), {}); im({ k, x: cl(o.x, -.32, .32), y: o.y + u * .012, s: (s.i === 2 ? .044 : .030) * (1 + .5 * Math.exp(-u * 13)), a: sm(0, .03, u) * sm(.85, .55, u), r: s.i === 2 ? 0 : s.i ? .08 : -.08 }); } }
    { const u = t - st.cl; if (u < 1.8) { const o = plate(st.KD[1][0].top(Q), {}); im({ k: 'clap36', x: o.x + .07, y: o.y + .030 + u * .012, s: .030, a: sm(0, .08, u) * sm(1.8, 1.3, u), r: .07 + Math.sin(t * 24) * .03 }); } }
  },
  clap(st) { st.cl = st.tt; for (let i = 0; i < 3; i++) setTimeout(() => sfx('clap1', .35, 1.35), i * 190); },
  ev: (g) => [[17, () => g.ui.tip('翻筋斗：<em>順著箭頭甩出去</em>', 1.8)], [44, () => g.ui.say('daw_36x', 'daw')], [92, () => g.ui.say('daw_36y', 'daw')], [122, () => g.ui.zz(0)], [150, () => g.ui.say('daw_36w', 'daw')], [180, () => g.ui.zz(2)], [214, () => g.ui.say('daw_36x', 'daw')]],
});
