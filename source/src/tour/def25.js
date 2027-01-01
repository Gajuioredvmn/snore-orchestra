// 第二十五關 巷口公寓：垃圾車半夜開進來，全棟夢遊下樓；往上撥就是丟一包。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, slot, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Truck, pillow, STOP, JUNCTION } from './truck.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
function art() {
  slot('pil', 150, 116, (x) => pillow(x, 124));
  slot('pil1', 150, 116, (x) => pillow(x, 124, '#ffeef2', '#ff9fb8'));
  slot('pil2', 150, 116, (x) => pillow(x, 124, '#f0f6ff', '#9fd8b4'));
  word('in25', '丟！', { font: 'DelaGothicOne', px: 92, c: '#fff6c8', c2: '#ffb21e', ol: '#3a1f08', grow: .10 });
  word('run25', '追！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#ff8a5a', ol: '#3a0d08', grow: .10 });
}
// 車子在哪裡：[拍, 左右, 遠近]
const ROAD = [[83, 3.2, JUNCTION], [87, 0, JUNCTION], [88, 0, JUNCTION], [92.6, 0, STOP], [201, 0, STOP], [207, 0, 8.2], [222, 0, 7.4], [234, 0, 8.8], [244, 0, 7.8], [254, 0, JUNCTION], [255, 0, JUNCTION], [259, -3.2, JUNCTION]];
function road(b) { let i = ROAD.length - 1; while (i > 0 && ROAD[i][0] > b) i--; const a = ROAD[i], z = ROAD[i + 1]; if (!z || b < a[0]) return [a[1], a[2]]; const u = sm(0, 1, (b - a[0]) / (z[0] - a[0])); return [mix(a[1], z[1], u), mix(a[2], z[2], u)]; }
const LED = [[0, '倒車請注意'], [92.6, '等一下就走'], [150, '枕頭也收'], [186, '快滿了'], [200, '要走囉'], [226, '不要追'], [246, '明天再來']];
export default (basic) => ({
  set: 's25', song: 25, spr: art, lanes: ['dai', 'lin', 'dab', 'xib'], tx: [-.37, -.125, .125, .37], co: [0, .05], ly: -.08,
  name: '巷口公寓', mv: '第二十五樂章', tune: '貝多芬〈給愛麗絲〉', amb: 'home', ambG: .5, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [1, -1, 1, -1], bl: .5, rm: .54, fab: () => 1 },
  light: [1.0, .30, 0], bpm: 46,
  dreamRamp: (b) => sm(24, 38, b) * sm(83, 78, b) + sm(262, 274, b), // 垃圾車在的時候，回到真的巷子
  singer: (b, m) => m < 64 ? 0 : m < 70 ? 1 : m < 75 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.fly = []; st.film = null; st.run = 0; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.trk = new Truck(); st.trk.load(); },
  toss(l, t, ok) { // 一包丟出去
    const o = plate(this.P[l].top(Q), {}), N = (Math.random() - .5); this.fly.push({ l, t, x: o.x, y: o.y - .03, ok, a: N * 2, w: (Math.random() < .5 ? -1 : 1) * (6 + Math.random() * 5), k: 'pil' + ['', 1, 2][Math.random() * 3 | 0], u: N * .9, z: 1.05 + Math.random() * .25 });
  },
  tick(st, t, dt, bt, g) {
    const K = st.trk, live = g && !g.dead && !g.mini, chase = live ? sm(201, 203, bt) * sm(254, 250, bt) : st.run;
    // 車子
    if (st.film) { const q = st.film; K.at[0] += (q[0] - K.at[0]) * (1 - Math.exp(-dt * (q[2] || 2.2))); K.at[1] += (q[1] - K.at[1]) * (1 - Math.exp(-dt * (q[2] || 2.2))); } else if (!(g && g.dead)) { const q = live ? road(bt) : [0, STOP]; K.at[0] = q[0]; K.at[1] = q[1]; if (live) { let s = LED[0][1]; for (const [b, w] of LED) if (bt >= b) s = w; K.say(s); } else K.say('往上丟'); }
    if (!st.film && !live && !g) K.at[0] = 3.2;
    K.update(t, dt, chase > .3);
    { const li = [L.wN.value, L.wL.value, L.wM.value]; K.tint.set(.82 + .30 * li[1] + .35 * li[2], .84 + .20 * li[1] + .38 * li[2], .95 + .04 * li[1] + .30 * li[2]); }
    if (K.mesh.visible && K.at[0] === 0 || st.film && Math.abs(K.at[0]) < .3) for (const q of [-1, 1]) { const o = K.point(q * .60, 2.56), on = (Math.sin(t * 7 + q * 1.57) > 0 ? 1 : .15); im({ k: 'dot', x: o.x, y: o.y, s: .16 * K.scale, a: .75 * on, c: [1, .55, .15], add: 1 }); }
    // 人：平常跟著三拍輕輕晃；追車時原地跑
    st.P.forEach((p, i) => {
      const sway = Math.sin(bt * Math.PI / 3 + i * .5) * .012 * (1 - chase), ph = bt * Math.PI + i * 1.57, up = chase * Math.abs(Math.sin(ph)) * .075, dx = sway + chase * Math.sin(ph) * .022, hit = p.bonk ? p.bonk *= Math.exp(-dt * 7) : 0;
      (p.wo || (p.wo = new T.Vector3())).set(dx, 0, up - hit * .05); p.rT = sway * 3 + chase * Math.sin(ph) * .07; if (!p.wake) p.yT = sway * 6;
      const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(dx, 0, up));
    });
    if (live) {
      // 沒丟進去的：彈回來蓋在頭上
      for (const n of g.N) { if (n.t > t + .1) break; if (n.ty === 'fl' && n.s === 2 && !n.bk) { n.bk = 1; if (t - n.t < 1) st.toss(n.l, t, false); } }
      // 快到圈裡的羊抱著枕頭
      for (const n of g.N) { const r = n.t - t; if (r > .95) break; if (n.ty !== 'fl' || n.s || r < -.2) continue; const o = plate(st.P[n.l].top(Q), {}); im({ k: 'pil', x: o.x, y: o.y + .045 + .02 * Math.sin(t * 8), s: .040 * sm(.95, .6, r), r: -.12, a: sm(.95, .7, r) }); }
      for (const [b, k, y] of [[92.4, 'in25', .06], [201, 'run25', .06]]) { const u = bt - b; if (u > 0 && u < 3) im({ k, x: 0, y, s: .12 * (1 + .4 * Math.exp(-u * 4)), r: Math.sin(t * 20) * .03, a: sm(0, .2, u) * sm(3, 2.3, u) }); }
    }
    for (const b of st.fly) {
      const u = (t - b.t) / (b.ok ? .58 : .5), o = K.point(b.u * .9, b.z), s0 = .062, s1 = .050 * K.scale;
      if (u < 1) { const y = mix(b.y, o.y, u) + Math.sin(u * Math.PI) * .26; im({ k: b.k, x: mix(b.x, o.x, u), y, s: mix(s0, s1, u), r: b.a + b.w * (t - b.t) }); }
      else if (b.ok) { if (!b.in) { b.in = 1; K.add(); sfx('seat', .55, 1.3 + Math.random() * .3); for (let i = 0; i < 3; i++) emit({ k: 'feather', x: o.x, y: o.y, vx: (Math.random() - .5) * .35, vy: .15 + Math.random() * .25, g: .25, dr: 1.2, s: .018 + Math.random() * .008, r: Math.random() * 6, vr: (Math.random() - .5) * 5, life: .8 }); } b.end = 1; }
      else { const v = (t - b.t - .5) / .5, h = plate(st.P[b.l].top(Q), {}); if (v < 1) im({ k: b.k, x: mix(o.x, h.x, v), y: mix(o.y, h.y + .02, v) + Math.sin(v * Math.PI) * .16, s: mix(s1, .066, v), r: b.a * (1 - v) + (1 - v) * 7 }); else { if (!b.in) { b.in = 1; st.P[b.l].bonk = 1; st.P[b.l].frown?.(.5, t); sfx('seat', .7, .8); } im({ k: b.k, x: h.x, y: h.y + .018, s: .066, r: .08, a: sm(2.4, 2, v) }); if (v > 2.4) b.end = 1; } }
    }
    if (st.fly.some((b) => b.end)) st.fly = st.fly.filter((b) => !b.end);
  },
  onFlick(g, n) { this.toss(n.l, g.t, true); sfx('swish', .5, 1.2); g.kick = Math.max(g.kick || 0, .2); this.P[n.l].kv -= .5; },
  onSw(g, n) { if (n.k === 0) sfx('swish', .4, .9); },
  ev: (g) => [[9, () => g.ui.zz(0)], [30, () => g.ui.zz(1)], [57, () => g.ui.zz(2)], [84, () => sfx('horn', .35, 1.5)], [90.5, () => g.ui.say('qing_25a')], [92.8, () => g.ui.tip('抱枕頭的羊<em>往上撥</em>', 1.6)], [140, () => g.ui.zz(3)], [199.2, () => g.ui.say('qing_25b')], [203, () => g.ui.say('ltai_25q')], [272, () => g.ui.zz(0)], [281, () => g.ui.zz(1)]],
});
