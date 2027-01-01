// 第四十二關 水族館：海獺牽著手睡。水會把牠們推開，兩根手指一起按住，才漂不走。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Board } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
const XS = [-.780, -.300, .300, .780], WZ = .60, HY = .06;
const FISH = [['#ffb04a', '#ffffff', '#e8642a'], ['#4ac8e8', '#fff3a0', '#2a7ac8'], ['#ff8fb0', '#ffe0ea', '#d85a8a'], ['#ffe05a', '#fffbe0', '#e0a020']];
function art() {
  FISH.forEach(([a, b, c], i) => [1, -1].forEach((q) => slot('fi42_' + i + (q > 0 ? 'r' : 'l'), 120, 84, (x) => { // 小魚：朝右、朝左
    x.scale(q, 1); x.lineJoin = 'round'; x.fillStyle = c; x.beginPath(); x.moveTo(-26, 0); x.quadraticCurveTo(-58, -30, -52, -2); x.quadraticCurveTo(-58, 28, -26, 4); x.fill(); x.beginPath(); x.moveTo(-10, -22); x.quadraticCurveTo(4, -42, 20, -20); x.fill();
    const g = x.createLinearGradient(0, -28, 0, 28); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.beginPath(); x.ellipse(6, 0, 42, 26, 0, 0, 7); x.fill(); x.save(); x.clip(); x.fillStyle = b; x.fillRect(-14, -30, 10, 60); x.fillRect(14, -30, 7, 60); x.restore();
    x.fillStyle = c; x.beginPath(); x.ellipse(2, 7, 12, 6, .5, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(32, -5, 7.5, 0, 7); x.fill(); x.fillStyle = '#1a2030'; x.beginPath(); x.arc(34, -5, 4.2, 0, 7); x.fill();
  })));
  for (let i = 0; i < 2; i++) slot('je42_' + i, 120, 170, (x) => { // 水母：傘、觸手
    const c = ['180,210,255', '255,190,230'][i]; x.lineCap = 'round'; for (let k = -2; k <= 2; k++) { x.strokeStyle = `rgba(${c},.55)`; x.lineWidth = k % 2 ? 4 : 6.5; x.beginPath(); x.moveTo(k * 13, -28); x.bezierCurveTo(k * 15 + 12, 4, k * 15 - 14, 30, k * 14 + 6, 62 - Math.abs(k) * 9); x.stroke(); }
    const g = x.createRadialGradient(-8, -58, 4, 0, -40, 52); g.addColorStop(0, `rgba(255,255,255,.95)`); g.addColorStop(.5, `rgba(${c},.80)`); g.addColorStop(1, `rgba(${c},.45)`); x.fillStyle = g; x.beginPath(); x.moveTo(-44, -28); x.bezierCurveTo(-46, -92, 46, -92, 44, -28); x.quadraticCurveTo(33, -18, 22, -28); x.quadraticCurveTo(11, -18, 0, -28); x.quadraticCurveTo(-11, -18, -22, -28); x.quadraticCurveTo(-33, -18, -44, -28); x.fill();
  });
  slot('ri42', 220, 70, (x) => { x.strokeStyle = 'rgba(225,252,255,.9)'; x.lineWidth = 3.4; x.beginPath(); x.ellipse(0, 0, 102, 28, 0, 0, 7); x.stroke(); });
  slot('bu42', 40, 40, (x) => { x.strokeStyle = 'rgba(225,250,255,.85)'; x.lineWidth = 2.6; x.fillStyle = 'rgba(200,240,255,.18)'; x.beginPath(); x.arc(0, 0, 15, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(-5, -5, 3.4, 0, 7); x.fill(); });
  word('dr42', '漂走了…', { font: 'Iansui', px: 66, c: '#e8fbff', c2: '#8fd8f0', ol: '#0c3a54', rise: .04 });
  word('ho42', '牽好了', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#ffd0a8', ol: '#7a3a2a', grow: .05 });
}
export default (basic) => ({
  set: 's42', song: 42, spr: art, lanes: ['lng', 'bbe', 'xsh', 'hye'], tx: [-.37, -.145, .145, .37], co: [0, .05], ly: -.08,
  name: '水族館', mv: '第四十二樂章', tune: '聖桑〈水族館〉', amb: 'river', ambG: .30, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .54, fab: () => 1 },
  light: [.42, .78, 0], bpm: 76,
  dreams: { hye: ['hye_42z'] },
  dreamRamp: (b) => sm(82, 88, b) * sm(400, 390, b),
  singer: (b, m) => m < 66 ? 3 : m < 72 ? 2 : m < 79 ? 1 : 0,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.gap = [0, 0]; st.gv = [0, 0]; st.was = [0, 0]; st.film = null; st.say = { t: -9, k: 0, p: 0 }; st.rp = []; st.rf = 0; st.wk = 0;
    st.fish = [...Array(7)].map((_, i) => ({ k: i % 4, d: i % 2 ? 1 : -1, x: Math.random() * 2.6 - 1.3, z: -.86 + i * .175, y: -.55 + (i % 3) * .35, v: .10 + Math.random() * .10, s: .020 + (i % 3) * .005, p: i * 1.7 }));
    st.jel = [[0, 2.06, .24, 0], [.18, 1.90, .2, 1], [-.20, 2.16, .2, 1], [-.86, 1.79, .07, 0], [.86, 1.79, .07, 1]];
    if (!st.B) { st.B = [new Board(1.34, 1.34), new Board(1.34, 1.34)]; st.B[0].load('a/couple42.webp'); st.B[1].load('a/couple42w.webp'); }
  },
  onHit(g, n) { const p = this.P[n.l]; if (p && n.ty !== 'hold') this.rp.push({ x: XS[n.l], t: this.tt }); if (this.rp.length > 12) this.rp.shift(); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 兩對：水慢慢推開；兩指都按住就拉回來
    for (let p = 0; p < 2; p++) {
      let to = F.gap ? F.gap[p] : 0, on = 0;
      if (live) {
        const a = g.lanes[p * 2], b = g.lanes[p * 2 + 1], ha = a.hold && a.hold.ty === 'hold', hb = b.hold && b.hold.ty === 'hold'; on = ha && hb ? 1 : 0;
        let n = null; for (const l of [a, b]) for (let j = Math.max(0, l.h - 1); j < l.a.length; j++) { const q = l.a[j]; if (q.t - t > 3) break; if (q.ty === 'hold' && q.len !== 0 && (q.e ?? q.t) > t - .1) { n = q; break; } }
        if (n) { const r = n.t - t; to = on ? 0 : r > 0 ? sm(2.6, .3, r) : (ha || hb) ? .7 : 1.35; }
        if (on && !st.was[p]) { st.say = { t, k: 1, p }; const o = plate(Q.set((XS[p * 2] + XS[p * 2 + 1]) / 2, -.12, WZ + .12), {}); for (let i = 0; i < 7; i++) emit({ k: 'white', x: o.x, y: o.y, vx: (Math.random() - .5) * .35, vy: .08 + Math.random() * .22, g: .5, s: .005, life: .5, a: .9 }); sfx('pop1', .14, 1.5); }
        if (!on && n && n.t - t < -.3 && !(ha || hb) && (st.say.p !== p || t - st.say.t > 2.5)) st.say = { t, k: 0, p };
      }
      st.was[p] = on; const k = to < st.gap[p] ? 10 : 2.4; st.gap[p] += (to - st.gap[p]) * (1 - Math.exp(-dt * k));
    }
    st.P.forEach((p, i) => { // 浮在水上：一起一伏，肚子跟著呼吸
      const pr = i >> 1, q = i % 2 ? 1 : -1, s = Math.sin(t * 1.25 + pr * 1.3 + i * .22), s2 = Math.sin(t * .8 + pr * 2), dx = q * st.gap[pr] * .062 + s2 * .010, dz = s * .010, a = s * .020 + q * st.gap[pr] * .03;
      (p.wo || (p.wo = new T.Vector3())).set(dx, 0, dz); p.rT = -a; if (!p.wake) p.yT = s2 * .05; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeRotationY(a * .5)).setPosition(dx + XS[i] - (XS[i] * Math.cos(a * .5) + WZ * Math.sin(a * .5)), 0, dz + WZ - (WZ * Math.cos(a * .5) - XS[i] * Math.sin(a * .5)));
    });
    st.B.forEach((b, i) => { const a = st.rf * (i ? st.wk : 1 - st.wk); b.mesh.visible = real && a > .01; b.u.al.value = a; b.u.c.value.set(.62, .78, .95); b.at(0, -1.07, -.93); });
    if (!real) return;
    const lit = .55 + .45 * L.wL.value;
    for (const j of st.jel) { const u = t * .22 + j[0] * 5 + j[3], sz = j[2] > .1 ? .036 : .026, o = plate(Q.set(j[0] + Math.sin(u * 1.7) * j[2] * .5, 2.0, j[1] + Math.sin(u) * j[2] * .55), {}), pu = 1 + .09 * Math.sin(t * 2.2 + j[0] * 9); im({ k: 'je42_' + j[3], x: o.x, y: o.y, s: sz / pu, sx: pu * pu, a: .80, r: Math.sin(u * 1.7 + 1) * .2, c: [lit, lit, lit] }); }
    for (const f of st.fish) { f.x += f.d * f.v * dt; if (Math.abs(f.x) > 1.45) { f.d = -Math.sign(f.x); f.x = Math.sign(f.x) * 1.44; f.z = -.90 + Math.random() * 1.05; } const o = plate(Q.set(f.x, f.y, f.z + Math.sin(t * .9 + f.p) * .03), {}); im({ k: 'fi42_' + f.k + (f.d > 0 ? 'r' : 'l'), x: o.x, y: o.y, s: f.s, sx: 1 + .06 * Math.sin(t * 9 + f.p), a: .96 * (1 - .55 * st.rf), r: Math.sin(t * .9 + f.p) * .06, c: [lit, lit, lit] }); if (Math.random() < dt * .12) emit({ k: 'bu42', x: o.x, y: o.y + .01, vx: 0, vy: .10, g: -.02, s: .005, life: 1.4, a: .8, sway: [5, .02, f.p] }); }
    for (const r of st.rp) { const u = (t - r.t) / 1.1; if (u < 0 || u > 1) continue; const o = plate(Q.set(r.x, -.62, WZ + .01), {}); im({ k: 'ri42', x: o.x, y: o.y, s: .010 + .020 * u, a: .6 * (1 - u) }); }
    { const u = t - st.say.t, o = plate(Q.set((XS[st.say.p * 2] + XS[st.say.p * 2 + 1]) / 2, -.1, WZ + .56), {}); if (u < 1.1) im({ k: st.say.k ? 'ho42' : 'dr42', x: o.x, y: o.y + .035 + u * .012, s: .034 * (1 + .3 * Math.exp(-u * 12)), a: sm(0, .06, u) * sm(1.1, .8, u) }); }
  },
  ev: (g) => [[6, () => g.ui.tip('快漂走了：<em>兩根手指一起按住</em>', 2.2)], [16.6, () => g.ui.say('ao_42c')], [28, () => g.ui.zz(0)], [46, () => g.ui.zz(2)], [66, () => g.ui.zz(1)], [104, () => g.ui.zz(3)], [120, () => g.ui.zz(0)]],
});
