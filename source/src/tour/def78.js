// 第七十八關 回到山屋：第一關的那間房間，多了安眠醫師。句子的尾巴，整排的人一起呼吸。最後天亮。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['fan', 'zhen', 'xia', 'mian'], XS = [-.735, -.245, .245, .735];
const TAPE = [-.50, .98, 1.06];
function art() {
  slot('br78', 128, 60, (x) => { const g = x.createRadialGradient(0, 0, 4, 0, 0, 60); g.addColorStop(0, 'rgba(232,242,255,.75)'); g.addColorStop(1, 'rgba(232,242,255,0)'); x.fillStyle = g; x.save(); x.scale(1, .42); x.beginPath(); x.arc(0, 0, 60, 0, 7); x.fill(); x.restore(); });
  slot('wv78', 64, 64, (x) => { x.strokeStyle = '#ffe2a0'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.arc(-22, 0, 34, -.75, .75); x.stroke(); });
}
export default (basic) => ({
  set: 's78', song: 78, spr: art, lanes: KEYS, tx: [-.375, -.125, .125, .375], co: [0, .05], ly: .0,
  name: '回到山屋', mv: '第七十八樂章', tune: '德弗札克〈念故鄉〉', amb: 'hut', ambG: 1, ap: 1.15,
  o: { safe: [-.455, .455, -.74, .88], own: (k, C) => [C['quilt_' + k], C['body_' + k]], side: [1, 1, -1, -1], bl: .5, rm: .54 },
  light: [1, .62, 0], bpm: 60, moonAt: [.034, .886, .058], moonBar: [.815, .8385],
  dreams: { zhen: ['zhen_78z'] },
  dreamRamp: (b) => sm(148, 154, b) * sm(500, 490, b),
  singer: (b, m) => m < 63 ? 0 : m < 69 ? 3 : m < 76 ? 1 : 2,
  init(st, set) { basic(st, set); st.S = set; st.film = null; st.wv = [-9, -9, -9, -9]; },
  onSw(g, n) { this.wv[n.l] = this.tt; this.P[n.l].puff(.7); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (!real) return;
    if (F.rec) { const o = plate(Q.set(...TAPE), {}); for (let i = 0; i < 3; i++) { const u = (t * .8 + i / 3) % 1; for (const q of [-1, 1]) im({ k: 'wv78', x: o.x + q * (.085 + .07 * u), y: o.y + .005, s: .016 + .018 * u, r: q < 0 ? Math.PI : 0, a: .9 * Math.sin(u * Math.PI) * F.rec }); } im({ k: 'dot', x: o.x, y: o.y, s: .12, a: .28 * F.rec, c: [1, .8, .45], add: 1 }); }
    if (!g && !st.film) return;
    // 山上很冷，吐氣是白的
    st.wv.forEach((a, i) => { const u = t - a; if (u > 1.5) return; const o = plate(st.P[i].mouth(Q), {}); im({ k: 'br78', x: o.x, y: o.y + .035 + .06 * u, s: .045 + .05 * u, a: .75 * sm(0, .15, u) * sm(1.5, .4, u) }); });
  },
  ev: (g) => [[1, () => g.ui.tip('同一間房間。<em>慢慢來</em>', 1.6)], [12.6, () => g.ui.tip('句子的尾巴，<em>一筆滑過整排</em>', 1.5)], [26, () => g.ui.zz(0)], [48, () => g.ui.zz(2)], [64, () => g.ui.light([1, .25, 0])], [74, () => g.ui.zz(1)], [96, () => g.ui.zz(3)], [108, () => g.ui.light([.55, .2, .45])], [116, () => g.ui.light([.1, .1, .95])], [130, () => g.ui.zz(0)]],
});
