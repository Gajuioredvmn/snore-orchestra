// 第四十四關 貓咪旅館：左邊兩隻唱一句，右邊兩隻回一句。尾巴甩到臉上，往旁邊撥開。
import { T, scene } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const XS = [-.800, -.268, .268, .800], Q4 = [-1, -1, 1, 1], Z0 = .20, PV = [.262, -.335, .535];
const CARD = [['喵準', '寄宿　第 3 天', '#5a8ac0'], ['貓膩', '寄宿　第 12 天', '#c89a20'], ['老五', '寄宿　第 1 天', '#d8605a'], ['咪路', '寄宿　第 184 天', '#8a7ac0']];
function card(s, i, own) {
  const k = i + '|' + own; if (s.key === k) return; s.key = k; const c = s.c; c.clearRect(0, 0, 352, 144); c.fillStyle = own ? '#fff0c8' : '#fffdf6'; c.beginPath(); c.roundRect(3, 3, 346, 138, 12); c.fill(); c.strokeStyle = CARD[i][2]; c.lineWidth = 7; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#3a2a24'; c.font = '54px Huninn'; c.fillText(CARD[i][0], 176, 48); c.fillStyle = own ? '#d8382e' : '#6a5a50'; c.font = (own ? 46 : 36) + 'px Huninn'; c.fillText(own ? '店長的' : CARD[i][1], 176, own ? 104 : 105); s.done();
}
function art() {
  word('achoo44', '哈啾！', { font: 'DelaGothicOne', px: 74, c: '#ffffff', c2: '#ffb0c0', ol: '#6a2a3a', grow: .08 }); word('meow44', '喵～', { font: 'Iansui', px: 72, c: '#fff6ea', c2: '#ffc89a', ol: '#5a2f1a', rise: .05 }); word('fluf44', '噗', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#ffe0b0', ol: '#6a4a2a' });
}
export default (basic) => ({
  set: 's44', song: 44, spr: art, lanes: ['mzn', 'mni', 'mlu', 'mmi'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '貓咪旅館', mv: '第四十四樂章', tune: '〈貓的二重唱〉', amb: 'home', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'mtx' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.62, .56, 0], bpm: 112, mercy: .78,
  dreamRamp: (b) => sm(150, 156, b) * sm(400, 390, b),
  singer: (b, m) => m < 65 ? 1 : m < 69 ? 0 : m < 73 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.W5 = set.by.mtx; st.C5 = set.C.body_mtx; st.TL = [0, 1, 2, 3].map((i) => set.C['tl' + i]); st.a = [0, 0, 0, 0]; st.v = [0, 0, 0, 0]; st.ok = [-9, -9, -9, -9]; st.bad = [-9, -9, -9, -9]; st.film = null; st.own = false; st.fl = 0; st.W5.wake = 0; st.W5.lidT = 0; st.mw = { t: -9, i: 0 };
    if (!st.CD) st.CD = XS.map((x) => new Sheet(x, -.412, .024, .350, .143, 352, 144, 1)); else st.CD.forEach((c) => scene.add(c.mesh));
  },
  onHit(g, n) { if (n.ty !== 'fl') return; const i = n.l; this.ok[i] = this.tt; this.v[i] = Q4[i] * 16; sfx('swish', .35, 1.4); const o = plate(Q.set(XS[i], PV[1], PV[2]), {}); for (let k = 0; k < 5; k++) emit({ k: 'white', x: o.x, y: o.y, vx: Q4[i] * Math.random() * .3, vy: .05 + Math.random() * .2, g: .2, s: .006, life: .6, a: .7 }); },
  onMiss(g, n) { if (n && n.ty === 'fl') { this.bad[n.l] = this.tt; sfx('pa', .2, 1.6); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, W = st.W5;
    W.h.mesh.visible = real; if (st.C5) st.C5.mesh.visible = real; { const s = Math.sin(t * .95); W.rT = s * .014; if (!W.wake) W.nd = .05 + s * .03; if (play && Math.random() < dt * .22) W.puff(.5); }
    // 尾巴：平常直直站著慢慢擺；快到的時候倒到自己臉上
    const need = [0, 0, 0, 0]; if (live) g.lanes.forEach((l, i) => { for (let j = l.h; j < l.a.length; j++) { const q = l.a[j]; if (q.t - t > 1.5) break; if (q.ty === 'fl' && !q.s) { need[i] = sm(1.35, .35, q.t - t); break; } } }); if (F.tail !== undefined) need[F.tail] = 1;
    for (let i = 0; i < 4; i++) {
      const q = Q4[i], b = t - st.bad[i], hold = b < 1.5 ? 1 : 0, to = -q * 1.42 * Math.max(need[i], hold) + (1 - Math.max(need[i], hold)) * (Math.sin(t * (1.1 + i * .17) + i * 2) * .17 + q * .10), d = Math.min(dt, .03);
      st.v[i] += ((to - st.a[i]) * 62 - st.v[i] * 11) * d; st.a[i] = cl(st.a[i] + st.v[i] * d, -1.6, 1.6); const c = st.TL[i]; if (!c) continue; c.mesh.visible = real; const px = XS[i] + q * PV[0]; _a.makeTranslation(px, PV[1], PV[2]); _a.multiply(_b.makeRotationY(st.a[i])); _a.multiply(_b.makeTranslation(-px, -PV[1], -PV[2])); c.u.M.value.copy(_a);
    }
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * 1.1), b = t - st.bad[i], sz = b > .5 && b < 1.1 ? Math.sin((b - .5) / .6 * Math.PI) : 0; p.rT = s * .024; if (!p.wake) p.nd = .05 + .03 * Math.abs(s) + sz * .30; });
    // 名牌
    st.CD.forEach((c, i) => { card(c, i, i === 3 && st.own); const l = L.wN.value * .62 + L.wL.value * .95 + L.wM.value; c.u.c.value.set(l, l * .97, l * .93); c.mesh.visible = real; const s = i === 3 ? Math.abs(Math.cos(st.fl * Math.PI)) : 1, zc = .0955; c.mesh.scale.set(1, 1, Math.max(.02, s)); c.mesh.position.set(0, 0, zc * (1 - Math.max(.02, s))); });
    if (!g) return;
    for (let i = 0; i < 4; i++) { const u = t - st.bad[i] - .5, o = plate(st.P[i].top(Q), {}); if (u > 0 && u < .9) im({ k: 'achoo44', x: cl(o.x, -.36, .36), y: o.y + .04, s: .038 * (1 + .5 * Math.exp(-u * 13)), a: sm(0, .03, u) * sm(.9, .6, u) }); const v = t - st.ok[i]; if (v < .8) im({ k: 'meow44', x: cl(o.x, -.38, .38), y: o.y + .035 + v * .02, s: .032, a: sm(0, .05, v) * sm(.8, .5, v), r: Q4[i] * -.06 }); }
  },
  flip(st, s) { return (async () => { sfx('paper', .5, .9); for (let i = 0; i < 16; i++) { st.fl = (i + 1) / 16; if (i === 7) st.own = true; await s.sleep(.035); } st.fl = 0; sfx('tock', .35, 1.3); })(); },
  ev: (g) => [[3, () => g.ui.tip('左邊唱完，<em>右邊回</em>', 1.6)], [10.4, () => g.ui.tip('尾巴蓋到臉了，<em>往旁邊撥開</em>', 1.8)], [44, () => g.ui.zz(0)], [68, () => g.ui.zz(2)], [84, () => g.ui.zz(1)], [132, () => g.ui.zz(3)], [170, () => g.ui.zz(0)], [194, () => g.ui.zz(2)]],
});
