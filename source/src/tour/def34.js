// 第三十四關 山上寺廟：四個小朋友輪唱，燈亮到誰就換誰；唱到最後一句，大鐘自己跟著嗡嗡響。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), XS = [-.810, -.270, .270, .810], BOWL = [-.545, -.475, .50], BELL = [-.66, 1.22, 1.24];
function lead(b) { // 現在輪到誰（跟 tour/s34.py 一樣）
  if (b >= 36 && b < 76) { const k = Math.floor((b - 36) / 8), r = Math.floor((b - 36) % 8 / 4); return k === 0 ? 0 : k === 4 ? 3 : r ? 3 : 0; }
  if (b >= 144 && b < 208) { const k = Math.floor((b - 144) / 8), r = Math.floor((b - 144) % 8 / 4); return k >= 3 ? (k + r) % 4 : r === 0 ? k : Math.max(0, k - 1); }
  return -1;
}
function art() {
  slot('lamp34', 150, 110, (x) => { // 蓮花燈
    for (const [a, c] of [[-.95, '#e86a8a'], [.95, '#e86a8a'], [-.5, '#f48aa4'], [.5, '#f48aa4'], [0, '#ffb0c0']]) { x.save(); x.translate(0, 26); x.rotate(a); const g = x.createLinearGradient(0, -60, 0, 0); g.addColorStop(0, '#fff0e8'); g.addColorStop(1, c); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-26, -18, -18, -48, 0, -62); x.bezierCurveTo(18, -48, 26, -18, 0, 0); x.fill(); x.restore(); }
    x.fillStyle = '#4a8a5a'; x.beginPath(); x.ellipse(0, 30, 52, 11, 0, 0, 7); x.fill(); x.fillStyle = '#fff3b0'; x.beginPath(); x.moveTo(0, -14); x.bezierCurveTo(-11, 2, -8, 14, 0, 14); x.bezierCurveTo(8, 14, 11, 2, 0, -14); x.fill();
  });
  word('turn34', '換你！', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffb0c8', ol: '#4a1430', grow: .06 });
  word('hum34', '嗡—', { font: 'Iansui', px: 90, c: '#f4fff4', c2: '#a8e0b8', ol: '#12301e', rise: .04 });
}
export default (basic) => ({
  set: 's34', song: 34, spr: art, lanes: ['lxs', 'zbz', 'hdo', 'ajg'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '山上寺廟', mv: '第三十四樂章', tune: '〈兩隻老虎〉四部輪唱', amb: 'hut', ambG: .4, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'shr' ? [] : [C['body_' + k], C['up_' + k]].filter(Boolean), side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.86, .24, 0], bpm: 122, mercy: .78,
  dreams: { zbz: ['zbz_34z'], hdo: ['hdo_34z'], ajg: ['ajg_34z'] },
  dreamRamp: (b) => sm(176, 181, b) * sm(400, 390, b),
  singer: (b, m) => { const l = lead(b); return l >= 0 ? l : m < 62 ? 2 : m < 69 ? 1 : m < 75 ? 0 : 3; },
  init(st, set) {
    basic(st, set); st.S = set; st.K = set.by.shr; st.KB = set.C.body_shr; st.A = set.C.body_lxs; st.U = set.C.up_lxs; st.film = null; st.ld = -1; st.lt = -9; st.g = [0, 0, 0, 0]; st.bl = -9; st.bb = -1; const k = st.K; k.wake = 0; k.lidT = 0;
  },
  ting(st, t) { st.tg = t; sfx('bell2', .16, 1.3); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, k = st.K;
    k.h.mesh.visible = real; if (st.KB) st.KB.mesh.visible = real; const up = !!F.touch; if (st.A) st.A.mesh.visible = !up || !st.U; if (st.U) st.U.mesh.visible = up;
    if (play) { const w = bt > 75 && bt < 108; k.wake = w ? 1 : 0; k.lidT = w ? .55 : 0; k.look = [Math.sin(t * .7) * .8, -.5]; } k.rT = Math.sin(t * .6) * .012; k.nd = k.wake ? .05 : .02;
    const l = F.lead ?? (play ? lead(bt) : g?.mini ? (F.lead ?? -1) : -1); if (l !== st.ld) { st.ld = l; if (l >= 0) st.lt = t; }
    st.P.forEach((p, i) => { const on = l === i, s = Math.sin(bt * Math.PI / 2 + i * .8); st.g[i] += ((on ? 1 : l < 0 && play ? .35 : .08) - st.g[i]) * (1 - Math.exp(-dt * 7)); const stiff = play && bt > 76 && bt < 106; p.rT = (stiff ? .004 : .016 + .022 * st.g[i]) * s * (on ? Math.sign(Math.sin(bt * Math.PI)) * .6 + 1 : 1); if (!p.wake) p.nd = stiff ? -.02 : .05 + .03 * st.g[i] * Math.abs(Math.sin(bt * Math.PI)); });
    // 第四句：鐘跟著響
    if (play && (bt >= 60 && bt < 76 || bt >= 168 && bt < 216 || bt >= 28 && bt < 36)) { const b = Math.floor(bt / 4); if (b !== st.bb) { st.bb = b; st.bl = t; } }
    if (!real) return;
    for (let i = 0; i < 4; i++) { const o = plate(Q.set(XS[i], -.60, .275), {}), q = st.g[i], e = t - st.lt; im({ k: 'dot', x: o.x, y: o.y + .004, s: .075 + .01 * Math.sin(t * 7 + i), a: .50 * q, c: [1, .62, .42] }); im({ k: 'lamp34', x: o.x, y: o.y, s: .0225 * (1 + (i === l ? .25 * Math.exp(-e * 8) : 0)), a: 1, c: [.45 + .55 * q, .42 + .55 * q, .46 + .50 * q] }); im({ k: 'dot', x: o.x, y: o.y + .006, s: .016, a: .9 * q, c: [1, .95, .7] }); }
    if (l >= 0) { const e = t - st.lt; if (e < .9 && (play || g?.mini)) { const o = plate(st.P[l].top(Q), {}); im({ k: 'turn34', x: cl(o.x, -.33, .33), y: o.y + .035, s: .032 * (1 + .4 * Math.exp(-e * 12)), a: sm(0, .05, e) * sm(.9, .6, e), r: l % 2 ? .05 : -.05 }); } }
    { const e = t - st.bl; if (e < 2.4) { const o = plate(Q.set(...BELL), {}); if (st.br !== st.bl) { st.br = st.bl; for (let i = 0; i < 2; i++) emit({ k: 'ring', x: o.x, y: o.y, s: .045 + i * .01, s1: .12 + i * .05, life: 1.3 + i * .3, a: .26, c: [.8, 1, .84] }); } im({ k: 'hum34', x: o.x + .01, y: o.y + .075 + e * .012, s: .030, a: .85 * sm(0, .15, e) * sm(1.6, .9, e), r: .03 * Math.sin(t * 30) }); } }
    { const e = t - (st.tg ?? -9); if (e < 1.5) { const o = plate(Q.set(...BOWL), {}); if (st.tr !== st.tg) { st.tr = st.tg; emit({ k: 'ring', x: o.x, y: o.y, s: .012, s1: .06, life: 1.2, a: .5, c: [1, .92, .6] }); } } }
  },
  ev: (g) => [[33, () => g.ui.tip('輪唱：<em>燈亮到誰，就按誰</em>', 2)], [52, () => g.ui.zz(1)], [74, () => g.ui.say('ao_34f')], [98, () => g.ui.zz(2)], [128, () => g.ui.zz(3)], [141, () => g.ui.tip('四個人輪流，<em>從左到右</em>', 1.8)]],
});
