// 第六十九關 老馬戲團：大家在台上打瞌睡，觀眾以為是表演。空中飛人那一段，斜斜的一排就是盪過去，最後兩個一起按，接住。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['qxi', 'sch', 'bjx', 'wlu'];
// 飛人盪過去的拍（跟 tour/s69.py 的 SWING 同一份）
const SWING = [138, 146, 154, 162, 170, 178, 186, 194];
function art() {
  const man = (k, a, b, hair) => slot(k, 150, 150, (x) => { x.lineJoin = x.lineCap = 'round'; x.strokeStyle = '#2a2448'; x.lineWidth = 6; x.fillStyle = a; x.beginPath(); x.moveTo(-10, 6); x.quadraticCurveTo(26, 10, 40, 44); x.quadraticCurveTo(46, 58, 34, 58); x.quadraticCurveTo(8, 46, -18, 30); x.closePath(); x.fill(); x.stroke(); x.lineWidth = 17; x.strokeStyle = '#2a2448'; x.beginPath(); x.moveTo(-10, 10); x.quadraticCurveTo(-30, -6, -34, -50); x.stroke(); x.lineWidth = 9; x.strokeStyle = b; x.stroke(); x.lineWidth = 6; x.strokeStyle = '#2a2448'; x.fillStyle = b; x.beginPath(); x.arc(4, -14, 23, 0, 7); x.fill(); x.stroke(); x.fillStyle = hair; x.beginPath(); x.arc(4, -16, 23, Math.PI * .95, Math.PI * 1.95); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.arc(-4, -12, 4, .2, 2.9); x.moveTo(17, -11); x.arc(13, -12, 4, .2, 2.9); x.lineWidth = 4; x.stroke(); });
  man('fly69', '#3ac0c8', '#f2c8a6', '#b8a8a0'); man('cat69', '#3a5a9a', '#dca47c', '#f4f2ee');
  slot('bar69', 90, 260, (x) => { x.strokeStyle = '#3a3448'; x.lineWidth = 4; for (const q of [-1, 1]) { x.beginPath(); x.moveTo(q * 26, -125); x.lineTo(q * 26, 112); x.stroke(); } x.lineCap = 'round'; x.lineWidth = 11; x.beginPath(); x.moveTo(-34, 114); x.lineTo(34, 114); x.stroke(); x.strokeStyle = '#ffd24a'; x.lineWidth = 5; x.stroke(); });
  word('got69', '接住！', { font: 'DelaGothicOne', px: 74, c: '#ffffff', c2: '#ffe08a', ol: '#a81a34', grow: .08 }); word('clp69', '啪啪啪', { font: 'Huninn', px: 54, c: '#ffffff', c2: '#ffd0a0', ol: '#6a2430' });
}
export default (basic) => ({
  set: 's69', song: 69, spr: art, lanes: KEYS, tx: [-.385, -.180, .180, .385], co: [0, .05], ly: -.08,
  name: '老馬戲團', mv: '第六十九樂章', tune: '富契克〈角鬥士入場〉', amb: 'hall', ambG: .4, ap: 1.05,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1, 1, -1], bl: .5, rm: .52, fab: () => 1 },
  light: [.7, .4, 0], bpm: 176,
  dreams: { sch: ['sch_69z'] },
  dreamRamp: (b) => sm(309, 315, b) * sm(500, 490, b),
  singer: (b, m) => m < 69 ? 0 : m < 75 ? 1 : m < 80 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.PR = [[set.by.yhu, set.C.body_yhu], [set.by.fsh, set.C.body_fsh]]; st.film = null; st.fly = -9; st.dir = 1; st.got = -9; st.sw = -1; for (const [p] of st.PR) { p.wT = 0; p.wake = 1; p.lidT = .8; } },
  swing(d) { this.fly = this.tt; this.dir = d; sfx('swish', .35, .8); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.PR.forEach(([p, b], i) => { const v = real && !!F.pair; p.h.mesh.visible = v; if (b) b.mesh.visible = v; if (v) { p.rT = (i ? 1 : -1) * .03 + .008 * Math.sin(t * .8); p.nd = .04; } });
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 4 + i * .9); p.rT = s * .034; if (!p.wake) p.nd = .05 + .05 * Math.abs(s); });
    if (play) { const i = SWING.findIndex((b) => bt >= b - .6 && bt < b + 3); if (i !== st.sw) { st.sw = i; if (i >= 0) st.swing(i % 2 ? -1 : 1); } }
    if (!real) return;
    // 高台上兩個飛人：一個站著等，一個盪過去
    const air = F.trap || (play && bt > 104 && bt < 202) || (g && g.mini), vis = play ? sm(104, 110, bt) * sm(203, 199, bt) : air ? 1 : 0;
    if (vis > .01) { const u = (t - st.fly) / 1.35, A = plate(Q.set(-.92, 1.30, 3.00), {}), B = plate(Q.set(.92, 1.30, 3.00), {}), top = .56; const k = u >= 0 && u < 1 ? u : u >= 1 ? 1 : 0, e = k < 1 ? .5 - .5 * Math.cos(k * Math.PI) : 1, s = st.fly < 0 ? 0 : st.dir > 0 ? e : 1 - e, fx = mix(A.x + .03, B.x - .03, s), fy = mix(A.y, B.y, s) - .115 * Math.sin(s * Math.PI), ang = (s - .5) * 1.1;
      const px = 0, L_ = Math.hypot(fx - px, top + .10 - fy); im({ k: 'bar69', x: (fx + px) / 2, y: (fy + top + .10) / 2 + .03, s: L_ / 2, r: Math.atan2(fx - px, top + .10 - fy), a: .8 * vis });
      const near = u >= 1 ? sm(1.9, 1.5, u) : 1; if (u < 1) for (let i = 1; i < 5; i++) im({ k: 'dot', x: fx - st.dir * i * .018 * Math.sin(k * Math.PI), y: fy + .004 * i, s: .020 - i * .003, a: .25 * vis * Math.sin(k * Math.PI), c: [.5, 1, 1], add: 1 }); im({ k: 'fly69', x: fx, y: fy, s: .050, sx: st.dir, r: -ang * .7, a: vis }); const cx = st.dir > 0 ? B.x + .035 : A.x - .035, cy = B.y + .018; im({ k: 'cat69', x: cx, y: cy, s: .050, sx: -st.dir, r: .1 * st.dir * (u > .8 && u < 1.3 ? 2 : 1), a: vis });
      if (u >= .96 && st.got < st.fly) { st.got = t; sfx('clap1', .35); for (let i = 0; i < 10; i++) emit({ k: 'star', x: (st.dir > 0 ? B.x : A.x), y: cy, vx: (Math.random() - .5) * .4, vy: .1 + Math.random() * .25, g: .5, s: .014, life: .7, a: 1, vr: 4 }); } const v = t - st.got; if (v < 1.1 && st.got > 0) im({ k: 'got69', x: cl(cx, -.33, .33), y: cy + .085, s: .034 * (1 + .5 * Math.exp(-v * 12)), a: vis * sm(0, .05, v) * sm(1.1, .8, v) }); }
    if (!g && !st.film) return;
    // 觀眾拍手
    if ((play && (bt > 216 || (bt > 16 && bt < 104)) && Math.random() < dt * (bt > 216 ? 2.2 : .5)) || (F.clap && Math.random() < dt * 4)) emit({ k: 'clp69', x: (Math.random() < .5 ? -1 : 1) * (.22 + Math.random() * .2), y: -.50, vx: 0, vy: .16, g: 0, s: .014, r: (Math.random() - .5) * .5, life: 1.3, a: .85 });
    if (play && bt > 216 && Math.random() < dt * 10) emit({ k: 'dot', x: (Math.random() - .5) * .95, y: .55, vx: (Math.random() - .5) * .08, vy: -.14, g: 0, s: .006, life: 4, a: .95, c: [[1, .85, .3], [1, .4, .5], [.4, .8, 1]][Math.floor(Math.random() * 3)], sway: [2, .05, Math.random() * 6] });
  },
  ev: (g) => [[20, () => g.ui.tip('睡著了，<em>要讓人以為是表演</em>', 1.8)], [52, () => g.ui.zz(0)], [90, () => g.ui.zz(3)], [122, () => g.ui.tip('空中飛人：<em>滑過去，再兩個一起按</em>', 2.2)], [136, () => g.ui.light([.95, .1, 0])], [168, () => g.ui.zz(2)], [200, () => g.ui.light([.3, .95, 0])], [232, () => g.ui.zz(1)], [264, () => g.ui.zz(0)], [288, () => g.ui.zz(3)]],
});
