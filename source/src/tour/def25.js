// 第二十五關 巷口公寓：晚上七點垃圾車倒進巷子，全棟睡著了還是會下樓；往上撥就是把手上那包丟進去。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, slot, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Truck, bag, BAG } from './truck.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
function art() {
  for (const k in BAG) slot('bag_' + k, 120, 138, (x) => bag(x, 92, BAG[k]));
  word('in25', '丟！', { font: 'DelaGothicOne', px: 92, c: '#fff6c8', c2: '#ffb21e', ol: '#3a1f08', grow: .10 });
  word('run25', '追！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#ff8a5a', ol: '#3a0d08', grow: .10 });
}
// 垃圾車怎麼開：[時間, 左右, 遠近（車身中心）, 轉幾度]。先橫著經過巷口，停住，車尾轉進來，倒車；走的時候往前開，到巷口左轉。
const IN = [[0, 4.6, 15, 90], [3.4, -.9, 15, 90], [4.4, -.9, 15, 90], [8.6, 0, 15, 0], [9.0, 0, 15, 0], [14.2, 0, 5.3, 0]];
const OUT = [[0, 0, 5.3, 0], [6, 0, 10.2, 0], [21, 0, 9.4, 0], [33, 0, 10.8, 0], [43, 0, 9.8, 0], [52, 0, 15, 0], [55.5, -.9, 15, 90], [59, -4.6, 15, 90]];
export const ROUTE = { in: IN, out: OUT, pass: [[0, 4.6, 15, 90], [3, -.3, 15, 90]], leave: [[0, -.3, 15, 90], [2.6, -4.6, 15, 90]], away: [[0, 0, 5.3, 0], [3.4, 0, 15, 0], [5, -.9, 15, 90], [7, -4.6, 15, 90]] };
const ARRIVE = 78.6, LEAVE = 201;
export function road(K, t) { let i = K.length - 1; while (i > 0 && K[i][0] > t) i--; const a = K[i], z = K[i + 1]; if (!z || t < a[0]) return a.slice(1); const u = sm(0, 1, (t - a[0]) / (z[0] - a[0])); return [1, 2, 3].map((k) => mix(a[k], z[k], u)); }
// 手上那包的位置
const HAND = { dai: [-1.0, -.16, .42], lin: [-.26, -.32, .58], dab: [.27, -.36, .38], xib: [.79, -.31, .54] };
const LED = [[0, '倒車請注意'], [92.8, '等一下就走'], [150, '慢慢來'], [186, '快滿了'], [200, '要走囉'], [226, '不要追'], [246, '明天再來']];
export default (basic) => ({
  set: 's25', song: 25, spr: art, lanes: ['dai', 'lin', 'dab', 'xib'], tx: [-.37, -.125, .125, .37], co: [0, .05], ly: -.08,
  name: '巷口公寓', mv: '第二十五樂章', tune: '貝多芬〈給愛麗絲〉', amb: 'home', ambG: .5, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [1, -1, 1, -1], bl: .5, rm: .54, fab: () => 1 },
  light: [1.0, .30, 0], bpm: 46,
  dreamRamp: (b) => sm(24, 38, b) * sm(78, 72, b) + sm(262, 274, b), // 垃圾車在的時候，回到真的巷子
  singer: (b, m) => m < 64 ? 0 : m < 70 ? 1 : m < 75 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.fly = []; st.film = null; st.run = 0; st.drop = 0; st.empty = 0; st.held = [1, 1, 1, 1]; st.ent = [0, 0, 0, 0]; st.C4 = st.lanes.map((k) => [set.C['body_' + k], set.C['bag_' + k]].filter(Boolean));
    st.trk = new Truck(); st.trk.load();
  },
  hand(l, o = {}) { const h = HAND[this.lanes[l]], w = this.P[l].wo; return plate(Q.set(h[0] + (w ? w.x : 0), h[1], h[2] + (w ? w.z : 0)), o); },
  toss(l, t, ok) { // 手上那包丟出去
    const o = this.hand(l), N = (Math.random() - .5); this.held[l] = 0; this.fly.push({ l, t, x: o.x, y: o.y, ok, w: (Math.random() < .5 ? -1 : 1) * (5 + Math.random() * 4), k: this.lanes[l], u: N * .9, z: 1.05 + Math.random() * .25 });
  },
  drive(name, speed = 1) { this.film = { K: ROUTE[name], t: this.now, v: speed }; },
  tick(st, t, dt, bt, g) {
    st.now = t; const K = st.trk, live = g && !g.dead && !g.mini, chase = live ? sm(201, 203, bt) * sm(254, 250, bt) : st.run; let beep = 0;
    // 車子
    if (st.film) { const q = (t - st.film.t) * st.film.v; K.at = road(st.film.K, q); beep = st.film.K === IN && q > 4.4 && q < 14.2; }
    else if (g && g.dead); else if (live) { K.at = bt < LEAVE ? road(IN, bt - ARRIVE) : road(OUT, bt - LEAVE); beep = bt > ARRIVE + 4.4 && bt < ARRIVE + 14.2; let s = LED[0][1]; for (const [b, w] of LED) if (bt >= b) s = w; K.say(s); }
    else if (g) { K.at = [0, 5.3, 0]; K.say('往上丟'); } else K.at = [4.6, 15, 90];
    if (beep && t > (st.bp || 0)) { st.bp = t + .62; sfx('tick2', .28, 1.5); }
    K.update(t, dt, chase > .3);
    if (K.at[2] > .6 && K.at[2] < 62 && K.n > 3) { // 轉彎的時候，斗裡還是滿的
      const r = K.at[2] * Math.PI / 180, c = Math.cos(r), n = Math.sin(r), m = Math.min(12, K.n); for (let i = 0; i < m; i++) { const x = (-.50 + (i % 6) * .20), o = plate(Q.set(K.at[0] + 1.75 * n + x * c, K.at[1] - 1.75 * c + x * n, .92 + (i / 6 | 0) * .24), {}); im({ k: 'bag_' + ['dai', 'lin', 'dab', 'xib'][(i * 3) % 4], x: o.x, y: o.y, s: .030, r: Math.sin(i * 7) * .3 }); }
    }
    { // 車燈：車頭朝左，先照到巷子底
      const [x, y, a] = K.at, f = x - 2.5 * Math.sin(a * Math.PI / 180); if (y > 14 && a > 30 && f > -3 && f < 3.2) for (const [dx, s, v] of [[-.5, .42, .55], [-1.3, .60, .30]]) { const w = f + dx, e = sm(1.7, 1.0, Math.abs(w)); if (e > 0) { const o = plate(Q.set(w, 16.6, .9), {}); im({ k: 'dot', x: o.x, y: o.y, s: s * .55, a: v * e, c: [1, .90, .62], add: 1 }); } }
    }
    { const li = [L.wN.value, L.wL.value, L.wM.value]; K.tint.set(.82 + .30 * li[1] + .35 * li[2], .84 + .20 * li[1] + .38 * li[2], .95 + .04 * li[1] + .30 * li[2]); }
    if (K.mesh.visible) for (const q of [-1, 1]) { const o = K.point(q * .60, 2.56), on = (Math.sin(t * 7 + q * 1.57) > 0 ? 1 : .15); im({ k: 'dot', x: o.x, y: o.y, s: .16 * K.scale, a: .75 * on, c: [1, .55, .15], add: 1 }); }
    // 人：平常跟著三拍輕輕晃；追車時原地跑
    st.P.forEach((p, i) => {
      const sway = Math.sin(bt * Math.PI / 3 + i * .5) * .012 * (1 - chase), ph = bt * Math.PI + i * 1.57, up = chase * Math.abs(Math.sin(ph)) * .075, dx = sway + chase * Math.sin(ph) * .022, hit = p.bonk ? p.bonk *= Math.exp(-dt * 7) : 0;
      (p.wo || (p.wo = new T.Vector3())).set(dx, 0, up - hit * .05); p.rT = sway * 3 + chase * Math.sin(ph) * .07; if (!p.wake) p.yT = sway * 6;
      const e = st.ent[i]; if (e) { p.wo.x += e; p.wo.z += Math.abs(Math.sin(t * 9 + i)) * .05 * Math.min(1, Math.abs(e) * 4); }
      st.C4[i].forEach((c, j) => { c.u.M.value.copy(_m.makeTranslation(p.wo.x, 0, p.wo.z)); if (j) c.mesh.visible = c.mesh.visible && !!st.held[i] || !!st.held[i] && !st.empty && st.C4[i][0].mesh.visible; if (j && (st.empty || !st.held[i])) c.mesh.visible = false; });
    });
    if (live || g && g.mini) {
      // 太早或漏掉：袋子砸到車邊，彈回手上
      for (const n of g.mini ? g.lanes.flatMap((l) => l.a) : g.N) { if (n.t > t + .1 && !g.mini) break; if (n.ty === 'fl' && n.s === 2 && !n.bk) { n.bk = 1; if (t - n.t < 1 && st.held[n.l]) st.toss(n.l, t, false); } }
      // 手空了，下一隻羊把下一包送到手上
      st.P.forEach((p, l) => {
        if (st.held[l]) return; const n = g.lanes[l].a.find((q) => q.ty === 'fl' && !q.s && q.t > t - .15); let r = n ? n.t - t : 9;
        if (st.drop && bt > st.drop) r = Math.min(r, 1 - (bt - st.drop) * .45); if (r > 1) return;
        const h = st.hand(l), y = h.y + .62 * sm(.12, 1, r); if (r < .12) { st.held[l] = 1; sfx('seat', .25, 1.6); return; } im({ k: 'bag_' + st.lanes[l], x: h.x, y, s: .066, r: Math.sin(t * 5 + l) * .12, a: sm(1, .85, r) });
      });
      if (live && bt > 198.8 && !st.drop) st.drop = bt; if (live && bt > 203) st.drop = 1e6;
    }
    if (live) {
      for (const [b, k, y] of [[92.4, 'in25', .06], [201, 'run25', .06]]) { const u = bt - b; if (u > 0 && u < 3) im({ k, x: 0, y, s: .12 * (1 + .4 * Math.exp(-u * 4)), r: Math.sin(t * 20) * .03, a: sm(0, .2, u) * sm(3, 2.3, u) }); }
    }
    for (const b of st.fly) {
      const u = (t - b.t) / (b.ok ? .58 : .42), o = K.point(b.ok ? b.u * .9 : (b.l < 2 ? -.86 : .86), b.ok ? b.z : 1.5), s1 = .056 * K.scale, k = 'bag_' + b.k;
      if (u < 1) im({ k, x: mix(b.x, o.x, u), y: mix(b.y, o.y, u) + Math.sin(u * Math.PI) * .30, s: mix(.066, s1, u), r: b.w * (t - b.t) });
      else if (b.ok) { K.add(b.k); sfx('seat', .6, 1.1 + Math.random() * .2); for (let i = 0; i < 3; i++) emit({ k: 'dot', x: o.x, y: o.y, vx: (Math.random() - .5) * .3, vy: .05 + Math.random() * .2, g: .1, dr: 1.2, s: .03, life: .5, a: .35, c: [.9, .85, .7] }); b.end = 1; }
      else { const v = (t - b.t - .42) / .45, h = st.hand(b.l); if (!b.hit) { b.hit = 1; K.hit = 1; sfx('bucket', .5); } if (v < 1) im({ k, x: mix(o.x, h.x, v), y: mix(o.y, h.y, v) + Math.sin(v * Math.PI) * .14, s: mix(s1, .066, v), r: (1 - v) * b.w * .5 }); else { st.held[b.l] = 1; st.P[b.l].bonk = 1; sfx('seat', .6, .8); b.end = 1; } }
    }
    if (st.fly.some((b) => b.end)) st.fly = st.fly.filter((b) => !b.end);
  },
  onFlick(g, n) { this.toss(n.l, this.now, true); sfx('swish', .5, 1.2); g.kick = Math.max(g.kick || 0, .2); this.P[n.l].kv -= .5; },
  onSw(g, n) { if (n.k === 0) sfx('swish', .4, .9); },
  ev: (g) => [[9, () => g.ui.zz(0)], [30, () => g.ui.zz(1)], [57, () => g.ui.zz(2)], [77.6, () => sfx('horn', .22, 1.5)], [92.0, () => g.ui.say('qing_25a')], [92.9, () => g.ui.tip('紫羊到圈<em>往上撥</em>，丟', 1.6)], [140, () => g.ui.zz(3)], [199.2, () => g.ui.say('qing_25b')], [203, () => g.ui.say('ltai_25q')], [272, () => g.ui.zz(0)], [281, () => g.ui.zz(1)]],
});
