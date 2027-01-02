// 第六十二關 兒童病房：有人裝睡，眼睛偷開一條縫——那幾小節不要點他，飄到他那一道的是禮物，不是音符。點到他會笑出來。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['zxg', 'zhs', 'ydd', 'wlo'];
// 起、迄（拍）、誰在裝睡（跟 tour/s62.py 的 FAKE 同一份）
const FAKE = [[27, 36, 2], [51, 60, 0], [87, 96, 3], [111, 120, 1], [135, 144, 2], [159, 168, 0]];
const MV = [-.335, .4661, .1035];
function art() {
  [['#e8484a', '#ffd24a'], ['#4a8ad8', '#ffffff'], ['#5ab06a', '#ffe08a']].forEach(([a, b], i) => slot('gf62' + i, 110, 120, (x) => { x.lineJoin = 'round'; x.strokeStyle = '#3a2030'; x.lineWidth = 6; x.fillStyle = a; x.beginPath(); x.roundRect(-38, -18, 76, 62, 8); x.fill(); x.stroke(); x.fillStyle = b; x.fillRect(-8, -18, 16, 62); x.fillRect(-38, 6, 76, 12); x.fillStyle = b; for (const q of [-1, 1]) { x.beginPath(); x.ellipse(q * 17, -28, 17, 10, q * -.45, 0, 7); x.fill(); x.stroke(); } x.beginPath(); x.arc(0, -22, 7, 0, 7); x.fill(); x.stroke(); }));
  word('peek62', '偷看', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#ffe08a', ol: '#3a2448' }); word('hee62', '噗嗤！', { font: 'DelaGothicOne', px: 76, c: '#ffffff', c2: '#ffb0c8', ol: '#4a1a38', grow: .05 }); word('real62', '真的睡了', { font: 'Iansui', px: 58, c: '#ffffff', c2: '#c8f0d0', ol: '#1c3a30' });
}
export default (basic) => ({
  set: 's62', song: 62, spr: art, lanes: KEYS, tx: [-.385, -.19, .19, .385], co: [0, .05], ly: -.08,
  name: '兒童病房', mv: '第六十二樂章', tune: '葛魯伯〈平安夜〉', amb: 'clinic', ambG: .25, ap: 1.15, mercy: .9,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'san' ? [C.body_san, C.bk_san] : k === 'sin' ? [C.body_sin] : [C['body_' + k], C['qt_' + k], k === 'ydd' ? C.sd_ydd : null].filter(Boolean), side: [-1, 1, -1, 1, 1, -1], bl: .5, rm: .52, fab: () => 1 },
  light: [.85, .25, 0], bpm: 112,
  dreams: { zhs: ['zhs_62z'], san: ['san_62z'] },
  dreamRamp: (b) => sm(184, 192, b) * sm(500, 490, b),
  singer: (b, m) => { const l = m < 64 ? 3 : m < 69 ? 0 : m < 75 ? 1 : 2, f = FAKE.find(([a, z]) => b >= a - 1 && b < z); return f && f[2] === l ? (l + 1) % 4 : l; },
  haz: () => FAKE.map(([a, z, l]) => [a + .3, z - .3, l]),
  init(st, set) { basic(st, set); st.S = set; st.SN = set.by.san; st.SB = [set.C.body_san, set.C.bk_san]; st.N_ = set.by.sin; st.NB = set.C.body_sin; st.YB = [set.C.body_ydd, set.C.sd_ydd]; st.QY = set.C.qt_ydd; st.film = null; st.pk = -1; st.hee = -9; st.hl = 0; st.rl = [-9, -9, -9, -9]; st.N_.wake = 1; st.N_.lidT = .8; st.N_.wT = 0; st.SN.wT = 0; st.SN.wake = 0; st.SN.lidT = 0; },
  onCaught(g, l) { this.hee = this.tt; this.hl = l; sfx('laugh', .5, 1.5); const p = this.P[l]; p.sT = 1; p.wT = .6; setTimeout(() => { p.sT = 0; p.wT = 0; }, 1100); g.ui.shout('他在裝睡！'); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    const f = play ? FAKE.find(([a, z]) => bt > a - .6 && bt < z) : null, pk = f ? f[2] : g && g.mini && g.haz.length ? g.haz.find((h) => t > h.t0 - .5 && t < h.t1)?.l ?? -1 : -1;
    if (pk !== st.pk) { if (st.pk >= 0) { const p = st.P[st.pk]; p.wake = 0; p.lidT = 0; p.look = [0, 0]; if (play) st.rl[st.pk] = t; } st.pk = pk; } if (pk >= 0) { const p = st.P[pk], b = (t * .8) % 1.6; p.wake = .5; p.lidT = b > 1.35 ? .02 : .30; p.look = [Math.sin(t * 1.7) * .9, .1]; p.nd = .04; }
    const S_ = st.SN, N = st.N_, sh = real; S_.h.mesh.visible = N.h.mesh.visible = sh; st.SB.forEach((m, i) => { if (m) m.mesh.visible = sh && i === (F.share ? 1 : 0); }); if (st.NB) st.NB.mesh.visible = sh;
    if (st.YB[0]) st.YB[0].mesh.visible = !F.share; if (st.YB[1]) st.YB[1].mesh.visible = sh && !!F.share; if (st.QY) st.QY.mesh.visible = !F.share; { const p = st.P[2], w = p.wo || (p.wo = new T.Vector3()); w.set(...(F.share ? MV : [0, 0, 0])); }
    S_.rT = .018 * Math.sin(t * .8); if (!S_.wake) S_.nd = .08 + .04 * Math.abs(Math.sin(t * .8)); N.rT = .010 * Math.sin(t * .7); N.nd = .03; if (!st.film) { N.look = pk >= 0 ? [cl([-.5, .2, .9, 1][pk]), -.5] : [Math.sin(t * .4) * .6, -.3]; N.lidT = .75; N.feel = pk >= 0 ? .4 : .1; if (play && st.sb !== Math.floor(bt / 6)) { st.sb = Math.floor(bt / 6); S_.puff(.7); } }
    st.P.forEach((p, i) => { if (i > 3 || i === pk) return; const s = Math.sin(bt * Math.PI / 3 + i * .9); p.rT = s * .022 + (F.share && i === 2 ? .12 : 0); if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    if (!real) return;
    // 聖誕樹的小燈
    for (let i = 0; i < 9; i++) { const a = i * 2.4, v = i / 9, o = plate(Q.set(1.20 + (.36 - .30 * v) * Math.cos(a), 1.15 - .30 * (1 - v), .36 + 1.4 * v), {}), k = .5 + .5 * Math.sin(t * 2.2 + i * 1.9); im({ k: 'dot', x: o.x, y: o.y, s: .014, a: .25 + .6 * k, c: [[1, .5, .4], [1, .9, .5], [.5, .8, 1]][i % 3], add: 1 }); }
    if (!g && !st.film) return;
    if (pk >= 0) { const o = plate(st.P[pk].top(Q), {}); im({ k: 'peek62', x: o.x, y: o.y + .035 + Math.sin(t * 5) * .003, s: .024, a: .95, r: Math.sin(t * 3) * .06 }); }
    // 假音符：禮物
    if (f) { const AP = (g.AP || 1.6) * 1.15, n = plate(st.P[f[2]].mouth(Q), {}), top = (g.top ?? .5) + .1; for (let b = f[0] + .5, i = 0; b < f[1] - .4; b += 1.5, i++) { const r = g.bm.T(b) - t; if (r < -.25 || r > AP) continue; const w = 1 - r / AP, y = mix(top, n.y + .02, Math.min(1, w)), x = mix(n.x * .8, n.x, Math.min(1, w)) + Math.sin(t * 3 + i) * .006; im({ k: 'gf62' + i % 3, x, y, s: .030, a: sm(0, .1, w) * sm(-.25, 0, r), r: Math.sin(t * 3 + i * 2) * .25 }); } }
    { const u = t - st.hee; if (u < 1.1) { const o = plate(st.P[st.hl].top(Q), {}); im({ k: 'hee62', x: cl(o.x, -.34, .34), y: o.y + .06, s: .036 * (1 + .5 * Math.exp(-u * 13)), a: sm(0, .04, u) * sm(1.1, .8, u) }); } }
    st.rl.forEach((r, i) => { const u = t - r; if (u < 1.2) { const o = plate(st.P[i].top(Q), {}); im({ k: 'real62', x: o.x, y: o.y + .035 + u * .01, s: .022, a: sm(0, .1, u) * sm(1.2, .9, u) }); } });
  },
  ev: (g) => [[23.6, () => g.ui.tip('有人裝睡！<em>不要點偷看的那個</em>', 2)], [42, () => g.ui.zz(1)], [68, () => g.ui.zz(3)], [84, () => g.ui.tip('又有人偷看', 1.2)], [102, () => g.ui.zz(0)], [126, () => g.ui.zz(2)], [156, () => g.ui.tip('最後一個裝睡的', 1.4)], [176, () => g.ui.zz(1)], [200, () => g.ui.zz(0)]],
});
