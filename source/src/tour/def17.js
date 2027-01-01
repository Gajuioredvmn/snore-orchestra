// 第十七關 開往離島的船：一道浪一小節，整排人跟著船往同一邊滾。
import { T, V } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, slot, word } from '../fx.js';
import { sfx } from '../audio.js';
import { bg } from '../stage.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
export const SEA = [[102, 114], [228, 240]];
function art() {
  slot('sick', 92, 128, (x) => { // 嘔吐袋
    x.lineJoin = 'round'; x.lineWidth = 8; x.strokeStyle = '#2a2233'; x.fillStyle = '#fbf3e2';
    x.beginPath(); x.moveTo(-30, -50); for (let i = 0; i < 6; i++) x.lineTo(-30 + 10 * i + 5, i % 2 ? -50 : -42); x.lineTo(30, -50); x.lineTo(34, 54); x.lineTo(-34, 54); x.closePath(); x.stroke(); x.fill();
    x.fillStyle = 'rgba(160,120,90,.25)'; x.beginPath(); x.moveTo(10, -46); x.lineTo(30, -50); x.lineTo(34, 54); x.lineTo(16, 54); x.closePath(); x.fill();
    x.fillStyle = '#3f9fc0'; x.beginPath(); x.roundRect(-22, -18, 42, 34, 6); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 4; x.lineCap = 'round';
    for (const y of [-6, 6]) { x.beginPath(); x.moveTo(-15, y); x.quadraticCurveTo(-8, y - 7, -1, y); x.quadraticCurveTo(6, y + 7, 13, y); x.stroke(); }
  });
  slot('wave17', 512, 150, (x) => { // 浪頭
    const g = x.createLinearGradient(0, -60, 0, 75); g.addColorStop(0, 'rgba(190,232,255,.95)'); g.addColorStop(.35, 'rgba(70,150,210,.80)'); g.addColorStop(1, 'rgba(20,60,130,0)');
    x.fillStyle = g; x.beginPath(); x.moveTo(-256, 75); x.lineTo(-256, 0);
    for (let i = 0; i < 4; i++) { const a = -256 + i * 128; x.bezierCurveTo(a + 30, -10, a + 50, -62, a + 92, -52); x.bezierCurveTo(a + 70, -38, a + 96, -6, a + 128, 0); }
    x.lineTo(256, 75); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(-256, 0);
    for (let i = 0; i < 4; i++) { const a = -256 + i * 128; x.bezierCurveTo(a + 30, -10, a + 50, -62, a + 92, -52); x.moveTo(a + 92, -52); x.bezierCurveTo(a + 70, -38, a + 96, -6, a + 128, 0); } x.stroke();
  });
  word('big17', '大浪！', { font: 'DelaGothicOne', px: 92, c: '#ffffff', c2: '#6fc4ff', ol: '#0f2a4a', grow: .10 });
}
export default (basic) => ({
  set: 's17', song: 17, spr: art, lanes: ['hail', 'yuon', 'yung', 'ao'], tx: [-.37, -.125, .125, .37], co: [0, .05], ly: -.08,
  name: '開往離島的船', mv: '第十七樂章', tune: '小約翰・史特勞斯〈藍色多瑙河〉', amb: 'train', ambG: .55, ap: 1.0,
  o: { safe: [-.462, .462, -.93, .88], amp0: .16, wid: .32, lw: 1.7, own: (k, C) => [C['quilt_' + k]], side: [1, -1, 1, -1], bl: .5, rm: .54 },
  light: [1.0, .42, 0], bpm: 50,
  dreamRamp: (b) => sm(24, 38, b),
  singer: (b, m) => m < 66 ? 0 : m < 74 ? 1 : m < 82 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.r = 0; st.rv = 0; st.bags = []; st.nb = 0; st.film = 0; st.C4 = st.lanes.map((k) => [set.C['quilt_' + k], set.C['body_' + k]]); },
  tick(st, t, dt, bt, g) {
    // 船身：平常三拍一晃；大浪跟著粉紅羊的方向倒
    let tg = Math.sin(bt * Math.PI / 6) * .20, big = 0;
    if (st.still) tg = 0;
    if (g) for (const w of g.SW) { const r = w.t - t, z = sm(.34, .02, r) * sm(-1.15, -.62, r); if (z > 0) { tg = tg * (1 - z) + w.dir * z; big = Math.max(big, z); } }
    if (st.toss != null) tg = st.toss;
    st.rv += ((tg - st.r) * 62 - st.rv * 9.5) * dt; st.r += st.rv * dt; const r = st.r;
    V.lean = r * .050; if (big > .5 && Math.abs(st.rv) > 4) V.jolt = .0022 * Math.sin(t * 50); else V.jolt = 0;
    st.P.forEach((p, i) => {
      const lag = r - st.rv * .012 * i, dx = lag * .105;
      (p.wo || (p.wo = new T.Vector3())).set(dx, 0, 0);
      if (!p.wake) { p.yT = lag * .62; p.rT = lag * .10; } else if (!st.film) { p.yT = lag * .2; }
      for (const c of st.C4[i]) if (c) c.u.M.value.copy(_m.makeTranslation(dx, 0, 0));
    });
    if (!g || g.dead) return;
    const sea = SEA.find(([a, b]) => bt > a - 1.6 && bt < b + 1.2);
    if (sea) {
      const a = sm(sea[0] - 1.6, sea[0] - .2, bt) * sm(sea[1] + 1.2, sea[1] + .1, bt), y0 = V.cy ?? 0;
      if (bt < sea[0] + .6) { const u = bt - sea[0] + 1.6; im({ k: 'big17', x: 0, y: .02, s: .105 * (1 + .3 * Math.exp(-u * 5)), a: sm(0, .2, u) * sm(2.2, 1.8, u) }); }
      // 浪從畫面下緣打上來
      for (const [k, z, v, h] of [[0, .62, .33, 0], [1, .70, -.26, .05]]) for (const q of [-1, 0, 1]) { const w = z * .30 * (1024 / 150) * .994, x = ((t * v + r * .2) % w + w) % w - w / 2 + q * w; im({ k: 'wave17', x, y: V.B + .035 + h + .05 * a + .02 * Math.sin(t * 2 + k * 2) + .05 * Math.abs(r), s: z * .30, a: .8 * a }); }
      if (bt > st.nb) { st.nb = bt + .34; st.bags.push({ x: (Math.random() - .5) * .9, y: V.B + .10, vx: r * .5 + (Math.random() - .5) * .3, vy: 1.05 + Math.random() * .5, a: Math.random() * 6, w: (Math.random() - .5) * 9, t }); }
    } else st.nb = 0;
    for (const b of st.bags) { b.vy -= 1.5 * dt; b.x += (b.vx + st.rv * .02) * dt; b.y += b.vy * dt; b.a += b.w * dt; const k = t - b.t; im({ k: 'sick', x: b.x, y: b.y, s: .062, r: b.a, a: sm(0, .1, k) * sm(1.9, 1.5, k) }); }
    if (st.bags.length && t - st.bags[0].t > 2) st.bags.shift();
  },
  onSw(g, n) { if (n.k === 0) sfx('swish', .5, .55); for (let i = 0; i < 2; i++) { const o = plate(this.path(n.l, .8, Q), {}); emit({ k: 'drop', x: o.x + (Math.random() - .5) * .08, y: o.y, vx: this.r * .6, vy: .3 + Math.random() * .3, g: 1.2, s: .012 + Math.random() * .01, life: .7, c: [.62, .9, 1], a: .9 }); } },
  ev: (g) => [[14, () => g.ui.zz(0)], [47, () => g.ui.zz(1)], [88, () => g.ui.zz(2)], [99.2, () => g.ui.say('zhou_q1')], [100.4, () => g.ui.tip('粉紅羊<em>順著浪滑</em>', 1.4)], [140, () => g.ui.zz(3)], [194, () => g.ui.zz(0)], [225.2, () => g.ui.say('zhou_q2')], [270, () => g.ui.zz(1)], [318, () => g.ui.zz(2)]],
});
