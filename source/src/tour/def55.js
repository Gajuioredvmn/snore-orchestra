// 第五十五關 兒童音樂會：曲子變小聲，就是大響要來了。兩指按住，莫眠摀住莫哭的耳朵；太早放，她會哭。
import { T } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), BANG = [35, 67, 91, 123];
function art() {
  word('bang55', '咚！！', { font: 'DelaGothicOne', px: 120, c: '#ffffff', c2: '#ffcf4a', ol: '#7a1a20', grow: .10 }); word('hide55', '摀住', { font: 'Huninn', px: 60, c: '#ffffff', c2: '#ffd0dc', ol: '#5a2038' }); word('wah55', '哇——', { font: 'DelaGothicOne', px: 74, c: '#ffffff', c2: '#a8d8ff', ol: '#1a3a6a', grow: .08 }); word('sh55', '噓……', { font: 'Iansui', px: 62, c: '#ffffff', c2: '#e0d8f0', ol: '#3a2a4a' }); word('clp55', '啪 啪 啪', { font: 'Iansui', px: 50, c: '#ffffff', c2: '#ffe6d0', ol: '#4a3028' });
}
export default (basic) => ({
  set: 's55', song: 55, spr: art, lanes: ['jhu', 'baby', 'ji', 'heh'], tx: [-.42, -.215, .215, .41], co: [0, .05], ly: -.08,
  name: '兒童音樂會', mv: '第五十五樂章', tune: '海頓〈驚愕交響曲〉', amb: 'hall', ambG: .3, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => ({ mo: [C.body_mo, C.cv_mo, C.ca_mo, C.cb_mo], jie: [C.body_jie, C.ca_jie, C.cb_jie], jxa: [C.body_jxa, C.jx1, C.jx2] })[k] || [C['body_' + k]], side: [-1, 1, -1, 1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.30, .75, 0], bpm: 85,
  dreams: { jhu: ['jhu_55z'], heh: ['heh_55z'] },
  dreamRamp: (b) => sm(125, 132, b) * sm(500, 490, b),
  singer: (b, m) => m < 67 ? 3 : m < 74 ? 2 : m < 80 ? 0 : 1,
  init(st, set) { basic(st, set); st.S = set; st.M = set.by.mo; st.JI = set.by.jie; st.J = set.by.jxa; st.MB = [set.C.body_mo, set.C.cv_mo, set.C.ca_mo, set.C.cb_mo]; st.IB = [set.C.body_jie, null, set.C.ca_jie, set.C.cb_jie]; st.JB = [set.C.body_jxa, set.C.jx1, set.C.jx2]; st.film = null; st.b0 = -9; st.bi = -1; st.ck = -1; st.cry = -9; st.jy = 0; st.M.wake = 1; st.M.lidT = .85; st.M.wT = 0; st.JI.wake = 1; st.JI.lidT = .7; st.JI.wT = 0; st.J.wake = 1; st.J.lidT = 1; st.J.wT = 0; },
  bang(st) { st.b0 = st.tt; sfx('boom0', .9, .8); sfx('stamp', .8, .7); st.P.forEach((p) => { p.yv += (Math.random() - .5) * 1.4; }); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, B = st.P[1];
    let near = 9, cov = F.cover ?? (g && g.mini ? st.cm || 0 : 0), up = F.pose ?? -1;
    if (play) {
      for (const b of BANG) if (bt < b + 1.0) { near = b - bt; break; } cov = near < 2.25 && near > -1.0 ? 1 : 0; const k = BANG.findIndex((b) => bt > b - .02 && bt < b + .6); if (k >= 0 && k !== st.bi) { st.bi = k; st.bang(st); }
      const c = BANG.findIndex((b) => bt > b + 1.15 && bt < b + 2); if (c >= 0 && c !== st.ck) { st.ck = c; const bad = g.lanes.some((l) => l.a.some((n) => n.ty === 'hold' && Math.abs(n.b - (BANG[c] - 2)) < .3 && n.s === 2)); if (bad) { st.cry = t; sfx('cry2', .5, 1.1); } }
      up = near < 2.2 && near > 0 ? 0 : near <= 0 && near > -1 ? 1 : Math.floor(bt) % 2 ? 2 : 0;
    } else if (up < 0) up = F.conduct ? (Math.floor(t * 1.5) % 2 ? 2 : 0) : 0;
    const u = t - st.b0; if (u < .5) up = 1; const clap = F.clap ? (Math.floor(t * 5) % 2 ? 3 : 2) : 0, clj = F.clapJ ? (Math.floor(t * 4.4 + .5) % 2 ? 3 : 2) : 0;
    st.MB.forEach((m, i) => { if (m) m.mesh.visible = real && i === (cov ? 1 : clap); }); st.IB.forEach((m, i) => { if (m) m.mesh.visible = real && i === clj; }); st.JB.forEach((m, i) => { if (m) m.mesh.visible = real && i === up; });
    for (const p of [st.M, st.JI, st.J]) p.h.mesh.visible = real;
    // 焦響：片尾回頭看觀眾
    st.jy += ((F.turn ? 2.7 : 0) - st.jy) * (1 - Math.exp(-dt * 2.6)); { const o = st._m || (st._m = new T.Matrix4()), n = st._n || (st._n = new T.Matrix4()); o.makeTranslation(0, -.42, 0); o.multiply(n.makeRotationZ(st.jy)); o.multiply(n.makeTranslation(0, .42, 0)); st.JB.forEach((m) => m && m.u.M.value.copy(o)); } const J = st.J; if (st.jy > .02) { J.yT = J.yaw = st.jy; J.yv = 0; } else J.yT = play ? Math.sin(bt * .5) * .22 : 0; J.nd = up === 1 ? -.06 : .03 * Math.sin(bt * Math.PI); J.rT = .015 * Math.sin(bt * Math.PI / 2); if (play) { J.look = [Math.sin(bt * .5) * .6, near < 2.2 ? -.2 : 0]; J.feel = near < 2.2 && near > 0 ? -.5 : -.1; }
    const M = st.M; M.nd = cov ? .07 : .02; M.rT = .010 * Math.sin(t * .9); if (!st.film) { M.look = cov ? [-.1, -.7] : [.5 + .2 * Math.sin(t * .5), -.05]; M.lidT = .85; M.feel = cov ? -.15 : .15; st.JI.look = [-.3, -.05]; st.JI.lidT = .6; } st.JI.rT = .012 * Math.sin(t * .8 + 1); st.JI.nd = .03;
    const cr = t - st.cry < 2.2; if (play) { if (cr !== st.cw) { st.cw = cr; B.wake = cr ? 1 : 0; B.lidT = cr ? .5 : 0; B.cT = cr ? 1 : 0; B.feel = cr ? -1 : 0; } }
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 2 + i * .9), q = i === 1 && cov; p.rT = q ? 0 : s * .018; if (!p.wake) p.nd = (i === 1 ? .0 : .05) + (q ? .01 : .03 * Math.abs(s)) - (u < .3 ? .07 * Math.exp(-u * 12) : 0); });
    if (!real || (!g && !st.film)) return;
    if (cov && u > .8) { const o = plate(B.top(Q), {}); im({ k: 'hide55', x: o.x - .02, y: o.y + .145, s: .024, a: .9, r: -.05 }); } if (play && near < 2.2 && near > .15) im({ k: 'sh55', x: .10, y: .20, s: .030, a: .85 * sm(2.2, 1.9, near), r: .05 });
    if (u < .9) { im({ k: 'bang55', x: Math.sin(t * 60) * .006 * Math.exp(-u * 5), y: .255, s: .085 * (1 + .6 * Math.exp(-u * 14)), a: sm(0, .03, u) * sm(.9, .6, u), r: -.05 }); im({ k: 'dot', x: 0, y: .05, s: 1.0, a: .30 * Math.exp(-u * 9), c: [1, .92, .7], add: 1 }); if (st.eb !== st.b0) { st.eb = st.b0; for (let i = 0; i < 16; i++) emit({ k: 'white', x: (Math.random() - .5) * .3, y: .2, vx: (Math.random() - .5) * 1.1, vy: (Math.random() - .3) * .6, g: .4, s: .006, life: .6, a: .9, c: [1, .9, .55] }); } }
    if (cr) { const v = t - st.cry, o = plate(B.top(Q), {}); im({ k: 'wah55', x: o.x, y: o.y + .05 + Math.sin(t * 34) * .003, s: .034, a: sm(0, .05, v) * sm(2.2, 1.8, v) }); for (const q of [-1, 1]) if (Math.random() < dt * 22) { const e = plate(B.nose(Q), {}); emit({ k: 'white', x: e.x + q * .03, y: e.y + .01, vx: q * .2, vy: .14, g: .8, s: .0045, life: .5, a: .9, c: [.6, .85, 1] }); } }
    if (F.clap) { const o = plate(M.top(Q), {}); im({ k: 'clp55', x: o.x, y: o.y + .035, s: .018, a: .8, r: Math.sin(t * 12) * .03 }); }
  },
  ev: (g) => [[17, () => g.ui.tip('再一次，更小聲', 1.4)], [30.4, () => g.ui.tip('要來了：<em>兩指按住</em>，響完再放', 2.2)], [62.6, () => g.ui.tip('變小聲了……', 1.4)], [48, () => g.ui.zz(0)], [76, () => g.ui.zz(3)], [87, () => g.ui.tip('小心', 1)], [102, () => g.ui.zz(2)], [118.5, () => g.ui.tip('最大的一次：<em>按住</em>', 1.6)], [136, () => g.ui.zz(1)]].sort((a, b) => a[0] - b[0]),
});
