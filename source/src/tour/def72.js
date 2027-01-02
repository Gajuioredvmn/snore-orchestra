// 第七十二關 體育館（第九章大合奏）：一萬個睡不好的人。觀眾先睡著，手機的光一盞一盞暗掉，台上的人才跟著睡。最後八下是大砲。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['fan', 'zhen', 'xia', 'du'], BOOM = [184, 185, 186, 187, 188, 189, 190, 191];
// 看台上的位子（跟 art/s72.py 同一種排法）：x、y、z、什麼時候睡著（零到一）
const ST = []; for (let j = 0; j < 13; j++) { const y = 2 + .30 * j, z = .55 + .215 * j, hw = 2.35 + .10 * j, n = Math.floor(hw * 2 / .285); for (let i = 0; i < n; i++) { const x = -hw + hw * 2 * (i + .5) / n + (j % 2 ? .07 : -.07); if (Math.abs(x) > 1.5 + .05 * j) continue; if (j < 5 && Math.abs(x) < 1.2) continue; const h = ((i * 7919 + j * 104729) % 997) / 997; ST.push([x, y, z + .2, cl(1 - j / 13 * .55 - .45 + h * .55 + (j === 12 ? -.3 : 0)), h]); } }
function art() {
  word('z72', 'z', { font: 'DelaGothicOne', px: 54, c: '#ffffff', c2: '#cfe0ff', ol: '#1c2454' }); word('bm72', '轟！', { font: 'DelaGothicOne', px: 96, c: '#ffffff', c2: '#ffd060', ol: '#a82a1a', grow: .1 });
  for (let i = 0; i < 10; i++) word('n72' + i, String(i), { font: 'Huninn', px: 60, c: '#ffffff', c2: '#ffe9a8', ol: '#1c2454' }); word('s72', '人睡著', { font: 'Huninn', px: 54, c: '#ffffff', c2: '#ffe9a8', ol: '#1c2454' });
}
export default (basic) => ({
  set: 's72', song: 72, spr: art, lanes: KEYS, tx: [-.385, -.130, .130, .385], co: [0, .05], ly: -.08,
  name: '體育館', mv: '第七十二樂章', tune: '柴可夫斯基〈1812 序曲〉', amb: 'hall', ambG: .45, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1, -1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.85, .25, 0], bpm: 138,
  dreams: { xia: ['xia_72z'] },
  dreamRamp: (b) => sm(197, 203, b) * sm(500, 490, b),
  singer: (b, m) => m < 64 ? 0 : m < 71 ? 2 : m < 79 ? 1 : 3,
  init(st, set) { basic(st, set); st.S = set; st.BK = ['cheng', 'hu', 'yan', 'cai'].map((k) => [set.by[k], set.C['body_' + k]]); st.film = null; st.cr = 0; st.bm = -9; st.bi = 0; for (const [p] of st.BK) { p.wT = 0; p.wake = 0; p.lidT = 0; } },
  onHit(g, n) { if (!g.mini && this.pl && this.bt > 183.5) { if (this.tt - this.bm > .2) { this.bm = this.tt; this.bi++; sfx('boom0', .8); g.kick = Math.max(g.kick || 0, .8); } } },
  tick(st, t, dt, bt, g) {
    st.tt = t; st.bt = bt; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}; st.pl = play;
    st.BK.forEach(([p, b], i) => { p.h.mesh.visible = real; if (b) b.mesh.visible = real; const s = Math.sin(bt * Math.PI / 4 + i * .9 + .5); p.rT = s * .022; if (!p.wake) { p.nd = .05 + .03 * Math.abs(s); if (play && Math.floor(bt / 4 + i * .25) !== p.k72) { p.k72 = Math.floor(bt / 4 + i * .25); if (bt > 30 || i === 0) p.puff(.5 + .4 * st.cr); } } });
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 4 + i * .9); p.rT = s * .024; if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    const want = F.cr ?? (play ? cl(.06 + .94 * sm(0, 122, bt)) : g ? .2 : 0); st.cr += (want - st.cr) * Math.min(1, dt * 1.6); if (!real) return;
    // 看台：醒著的人舉著手機，睡著的就暗掉、冒 z
    const big = play && bt > 152; for (let i = 0; i < ST.length; i++) { const [x, y, z, w, h] = ST[i], o = plate(Q.set(x, y, z), {}); if (w > st.cr) { if (h < .62) im({ k: 'dot', x: o.x + .008, y: o.y - .004, s: .0075, a: .55 + .35 * Math.sin(t * 2 + h * 40), c: [.85, .93, 1], add: 1 }); } else { const u = (t * (.35 + .2 * h) + h * 7) % 1; if (h < (big ? .55 : .30)) im({ k: 'z72', x: o.x + .006 + u * .012, y: o.y + .012 + u * .030, s: (.007 + .005 * u) * (big ? 1.3 : 1), a: sm(0, .15, u) * sm(1, .7, u) * .9, r: Math.sin(u * 5 + h * 9) * .2 }); } }
    if (!g && !F.n) return;
    // 睡著的人數
    { const n = Math.round(10024 * Math.pow(st.cr, 1.6)), str = String(n), w = .0165, y = .340, W = str.length * w + .07; let x = -W / 2; for (const c of str) { im({ k: 'n72' + c, x: x + w / 2, y, s: .0165, a: .95 }); x += w; } im({ k: 's72', x: x + .040, y, s: .0165, a: .95 }); }
    // 大砲
    { const u = t - st.bm; if (u < .9 && play) { const s = st.bi % 2 ? -1 : 1; for (const q of [-1, 1]) { im({ k: 'dot', x: q * .40, y: .06, s: .22 * (1 + u), a: .7 * sm(.45, 0, u), c: [1, .8, .4], add: 1 }); } im({ k: 'bm72', x: s * .24, y: .20, s: .055 * (1 + .6 * Math.exp(-u * 12)), a: sm(0, .04, u) * sm(.9, .55, u), r: s * -.1 }); if (u < .06) for (let i = 0; i < 6; i++) emit({ k: 'dot', x: s * .4, y: .05, vx: -s * Math.random() * .6, vy: .2 + Math.random() * .6, g: .7, s: .008, life: 1.2, a: 1, c: [[1, .85, .3], [1, .4, .4], [.5, .8, 1]][i % 3] }); } }
    if (play && bt > 152 && Math.random() < dt * 14) emit({ k: 'dot', x: (Math.random() - .5) * .95, y: .55, vx: (Math.random() - .5) * .08, vy: -.16, g: 0, s: .006, life: 4, a: .95, c: [[1, .85, .3], [1, .4, .5], [.4, .8, 1]][Math.floor(Math.random() * 3)], sway: [2, .05, Math.random() * 6] });
  },
  ev: (g) => [[2, () => g.ui.tip('觀眾先睡著了。<em>跟著他們</em>', 1.8)], [30, () => g.ui.light([.5, .65, 0])], [44, () => g.ui.zz(0)], [70, () => g.ui.zz(3)], [96, () => g.ui.zz(1)], [102, () => g.ui.tip('一路往下，<em>左右輪流滑</em>', 1.5)], [120, () => g.ui.light([.1, 1, .2])], [140, () => g.ui.zz(2)], [166, () => g.ui.zz(0)], [181, () => g.ui.tip('最後八下，<em>大砲</em>！', 1.3)]],
});
