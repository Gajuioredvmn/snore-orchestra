// 第三十關 早上八點的 KTV：牆上的燈條跟著呼聲跳；最高的那一聲，全體一起撐住。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
const W = 720, H = 297, HIGH = [112, 118.4], COL = ['#5ad8ff', '#ff5ab0', '#ffe07a', '#b06aff'];
function art() {
  word('hold30', '撐住！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#ff6ab8', ol: '#2a0a30', grow: .05 });
  word('win30', '九十八分！', { font: 'DelaGothicOne', px: 100, c: '#ffffff', c2: '#ffe07a', ol: '#3a1a10', grow: .06 });
}
function screen(s, o) {
  const { c } = s; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120a2c'); g.addColorStop(1, '#2c1250'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const n = 32, bw = W / n; for (let i = 0; i < n; i++) { const l = Math.min(3, Math.floor(i / 8)), v = cl(.05 + o.lv[l] * (.45 + .55 * Math.abs(Math.sin(i * 1.7 + o.t * 9))) + .05 * Math.abs(Math.sin(i * .6 + o.t * 3))), h = Math.round(v * 11); for (let j = 0; j < 11; j++) { c.globalAlpha = j < h ? 1 : .10; c.fillStyle = j > 8 ? '#ffffff' : COL[l]; c.beginPath(); c.roundRect(i * bw + 3, H - 22 - j * 18, bw - 6, 13, 3); c.fill(); } } c.globalAlpha = 1;
  c.fillStyle = 'rgba(10,6,26,.55)'; c.fillRect(0, 0, W, 58); c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = '34px Huninn'; c.fillStyle = '#ffd6ee'; c.fillText(o.title, 20, 30); c.textAlign = 'right'; c.fillStyle = '#9fe6ff'; c.fillText(o.right, W - 20, 30);
  if (o.big) { c.fillStyle = 'rgba(10,6,26,.45)'; c.fillRect(0, 58, W, H - 58); c.textAlign = 'center'; c.font = '120px DelaGothicOne'; c.lineWidth = 12; c.strokeStyle = '#4a1050'; c.strokeText(o.big, W / 2, 178); c.fillStyle = '#ffe07a'; c.fillText(o.big, W / 2, 178); } s.done();
}
function ac(s, n) { const { c } = s; c.fillStyle = '#0e1a20'; c.fillRect(0, 0, 216, 102); c.font = '74px Huninn'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#7affd0'; c.fillText(n + '°', 112, 54); s.done(); }
export default (basic) => ({
  set: 's30', song: 30, spr: art, lanes: ['sin', 'mba', 'gyi', 'bxg'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '早上八點的 KTV', mv: '第三十樂章', tune: '普契尼〈公主徹夜未眠〉', amb: 'cine', ambG: .3, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.72, .34, 0], bpm: 66,
  dreams: { sin: ['sin_30z'], mba: ['mba_30z'], gyi: ['gyi_30z'] },
  dreamRamp: (b) => sm(119, 121, b) * sm(300, 290, b),
  singer: (b, m) => m < 66 ? 3 : m < 71 ? 1 : m < 77 ? 0 : 2,
  init(st, set) { basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.lv = [0, 0, 0, 0]; st.hp = 0; st.sc = st.sc || new Sheet(0, 1.474, 1.595, 1.93, .79, W, H, 1); st.ac = st.ac || new Sheet(1.44, 1.466, 1.868, .35, .164, 216, 102, 1); st.an = 0; for (const s of [st.sc, st.ac]) scene.add(s.mesh); },
  onHit(g, n, q) { this.lv[n.l] = Math.min(1.1, this.lv[n.l] + (n.ty === 'hold' ? .9 : .7)); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.sc.mesh.visible = st.ac.mesh.visible = real; const n = F.ac || 18; if (st.an !== n) { st.an = n; ac(st.ac, n); } st.ac.u.c.value.set(.9, .9, .9); st.sc.u.c.value.set(.85, .85, .85);
    for (let i = 0; i < 4; i++) { const on = live && g.lanes[i].hold; st.lv[i] += on ? (.95 + .12 * Math.sin(t * 13 + i) - st.lv[i]) * (1 - Math.exp(-dt * 10)) : -st.lv[i] * (1 - Math.exp(-dt * 3.2)); if (!play && !F.quiet && Math.random() < dt * 2) st.lv[i] = Math.max(st.lv[i], .25 + Math.random() * .3); }
    const hi = play && bt > HIGH[0] && bt < HIGH[1], m = play ? Math.max(0, Math.floor((130 - bt) / 66 * 60)) : 0;
    if (real) screen(st.sc, { t, lv: F.quiet ? [0, 0, 0, 0] : st.lv, title: F.title || (play ? '第一首' : '歡迎光臨　早鳥歡唱'), right: F.right || (play ? '剩下 ' + Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : '08:05'), big: F.big || (play && bt > 130.6 ? '98 分' : '') });
    const all = st.lv.reduce((a, b) => a + b, 0) / 4; if (hi && play) g.kick = Math.max(g.kick || 0, .10 * all);
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * .8), d = s * .004, h = live && g.lanes[i].hold && g.lanes[i].hold.ty === 'hold' ? 1 : 0; p.hd_ = (p.hd_ || 0) + (h - (p.hd_ || 0)) * (1 - Math.exp(-dt * 6)); (p.wo || (p.wo = new T.Vector3())).set(d + (hi ? Math.sin(t * 40 + i) * .0016 * p.hd_ : 0), 0, p.hd_ * .012); p.rT = s * .022; if (!p.wake) p.nd = .06 - p.hd_ * .16; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d * .5, 0, 0)); });
    if (!real) return;
    // 鏡球的光點
    const k = (L.wN.value * .9 + L.wL.value * .4) * (F.quiet ? .25 : 1); for (let i = 0; i < 22; i++) { const a = i * 2.399 + t * .22, r = .28 + .48 * ((i * .618) % 1), x = Math.cos(a) * r * .62, y = .12 + Math.sin(a) * r; if (Math.abs(x) < .5 && y > -.30) im({ k: 'dot', x, y, s: .010 + .006 * ((i * 7) % 3), a: .16 * k * (.6 + .4 * Math.sin(t * 2 + i)), c: [[.5, .9, 1], [1, .5, .8], [1, .92, .6], [.8, .6, 1]][i % 4], add: 1 }); }
    if (hi) { const u = t - (st.h0 ??= t), a = sm(0, .15, u); im({ k: 'hold30', x: 0, y: .505 + .006 * Math.sin(t * 30), s: .060 + .018 * cl((bt - HIGH[0]) / (HIGH[1] - HIGH[0])), a, r: Math.sin(t * 24) * .015 }); } else if (play) st.h0 = undefined;
  },
  ev: (g) => [[1.2, () => g.ui.tip('長的<em>按滿</em>，尾巴不要掉', 1.8)], [30, () => g.ui.zz(1)], [60, () => g.ui.zz(0)], [84, () => g.ui.zz(2)], [95, () => g.ui.say('sin_30c')], [110.6, () => g.ui.say('ao_30d')]],
});
