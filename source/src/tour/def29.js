// 第二十九關 社區瑜珈：全遊戲最慢。老師敲缽說「不要動」，就什麼都不要按；點一下就算動了。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
export const HAZ = [[21.6, 29.2, 9], [58.4, 64.2, 9], [95.2, 98.3, 9]]; // 跟 tour/s29.py 一樣
function art() {
  word('still29', '不要動', { font: 'Iansui', px: 120, c: '#ffffff', c2: '#a8f0dc', ol: '#0e3a34', grow: .03 });
  word('moved29', '動了。', { font: 'Iansui', px: 90, c: '#ffe8e0', c2: '#ffa890', ol: '#3a1810', rise: .04 });
  word('in29', '吸', { font: 'Iansui', px: 90, c: '#ffffff', c2: '#ffe0a0', ol: '#3a2a10' }); word('out29', '吐', { font: 'Iansui', px: 90, c: '#ffffff', c2: '#a0e0ff', ol: '#102a3a' });
  slot('orb29', 220, 220, (x) => { const g = x.createRadialGradient(0, 0, 20, 0, 0, 104); g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(.72, 'rgba(255,236,190,.10)'); g.addColorStop(.90, 'rgba(255,236,190,.55)'); g.addColorStop(1, 'rgba(255,236,190,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 104, 0, 7); x.fill(); });
}
export default (basic) => ({
  set: 's29', song: 29, spr: art, lanes: ['fei', 'bnf', 'kma', 'zjj'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '社區瑜珈', mv: '第二十九樂章', tune: '薩提〈吉諾佩第〉', amb: 'hall', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'yga' || k === 'ao' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, -1], bl: .5, rm: .52, fab: () => 1 },
  light: [.42, .72, 0], bpm: 78,
  dreams: { bnf: ['bnf_29z'], kma: ['kma_29z'], fei: ['fei_29z'] },
  dreamRamp: (b) => 0 * b,
  singer: (b, m) => m < 67 ? 3 : m < 72 ? 2 : m < 77 ? 0 : 1,
  haz: () => HAZ,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.W = set.by.yga; st.WB = set.C.body_yga; st.O = set.by.ao; st.OB = set.C.body_ao; st.film = null; st.bw = -9; st.mv = -9; st.was = null; st.q = 0;
    st.W.wake = 1; st.W.lidT = .55; st.W.wT = 0; st.W.look = [0, -.4]; st.O.wake = 1; st.O.lidT = .85; st.O.wT = 0; st.O.look = [.2, -.1];
  },
  bowl(st, t, g = .5) { st.bw = t; sfx('bell2', g, .62); },
  onCaught(g, l) { this.mv = this.tt; this.ml = l; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    let H = null, nx = null; if (live) for (const h of g.haz) { if (t > h.t0 - .3 && t < h.t1) H = h; else if (h.t0 > t && !nx) nx = h; } if (F.still) H = { t0: F.t0 || t - 1, t1: 1e9, l: 9 };
    if (H && st.was !== H.t0 && real) { st.was = H.t0; if (!F.still) st.bowl(st, t, play ? .42 : .5); } if (!H) st.was = null; st.q += ((H ? 1 : 0) - st.q) * (1 - Math.exp(-dt * 4));
    // 三拍一個呼吸：吸一小節、吐一小節
    const ph = play ? (bt / 6) % 1 : (t / 4.6) % 1, br = .5 - .5 * Math.cos(ph * Math.PI * 2), k = 1 - st.q * .85;
    st.P.forEach((p, i) => { const z = br * .010 * k; (p.wo || (p.wo = new T.Vector3())).set(0, 0, z); p.rT = Math.sin(t * .5 + i * 1.3) * .012 * k; if (!p.wake) p.nd = .05 - br * .03; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(0, 0, z * .5)); });
    { const w = st.W, u = t - st.bw, z = br * .008 * k; w.h.mesh.visible = !!real; if (st.WB) { st.WB.mesh.visible = !!real; st.WB.u.M.value.copy(_m.makeTranslation(0, 0, z * .6)); } (w.wo || (w.wo = new T.Vector3())).set(0, 0, z); if (!F.free) { w.lidT = t - st.mv < 1.6 ? .9 : H ? .25 : .5; w.look = t - st.mv < 1.6 ? [[-.7, -.25, .25, .7][cl(st.ml ?? 1, 0, 3)], -.5] : [0, -.35]; w.feel = t - st.mv < 1.6 ? -.2 : .3; }
      if (u < 3 && real) { const o = plate(Q.set(-.04, .72, 1.20), {}); for (let i = 0; i < 3; i++) { const v = (u - i * .35) / 2.2; if (v > 0 && v < 1) im({ k: 'ring', x: o.x, y: o.y, s: .03 + v * .22, a: .34 * (1 - v) ** 1.5, c: [1, .92, .66] }); } } }
    st.O.h.mesh.visible = !!real; if (st.OB) st.OB.mesh.visible = !!real; if (!F.free) { st.O.look = [Math.sin(t * .4) * .4, H ? -.3 : .0]; }
    if (!real) return;
    // 呼吸的圈
    if (play && bt > 3 && bt < 110) { const a = .9 * (1 - st.q); im({ k: 'orb29', x: 0, y: .50, s: .050 + .050 * br, a }); const inn = ph < .5; im({ k: inn ? 'in29' : 'out29', x: 0, y: .50, s: .030, a: a * .95 }); }
    if (st.q > .02) { const u = H ? t - H.t0 : 9, left = H && H.t1 < 1e8 ? H.t1 - t : 3; im({ k: 'still29', x: 0, y: .50, s: .062 * (1 + .2 * Math.exp(-Math.max(0, u) * 5)), a: st.q * (left < .5 ? .5 : 1) }); if (H && H.t1 < 1e8 && play) { const n = 5, p = cl((t - H.t0) / (H.t1 - H.t0)); for (let i = 0; i < n; i++) im({ k: 'dot', x: (i - 2) * .036, y: .435, s: .008, a: .85 * st.q, c: p * n > i + .5 ? [.66, .94, .86] : [.3, .42, .42] }); } }
    { const u = t - st.mv; if (u < 1.4) { const o = plate(st.P[cl(st.ml ?? 1, 0, 3)].top(Q), {}); im({ k: 'moved29', x: o.x, y: o.y + .035, s: .036, a: sm(0, .06, u) * sm(1.4, 1, u) }); } }
  },
  ev: (g) => [[.6, () => g.ui.say('yga_29b', 'yga')], [5, () => g.ui.tip('很慢很慢。<em>長的才按住</em>', 1.8)], [21.3, () => g.ui.say('yga_29c', 'yga')], [46, () => g.ui.zz(1)], [58.2, () => g.ui.say('yga_29c', 'yga')], [74, () => g.ui.zz(2)], [95, () => g.ui.say('yga_29d', 'yga')], [103, () => g.ui.zz(0)]],
});
