// 第二十八關 家具賣場：店員巡到床頭，就按住那個人，裝成在試躺；她走了再繼續睡。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const XS = [-.905, .005, .445, .935], ZP = [0, .22];
const PATROL = [[33, 3], [81, 0], [129, 2], [177, 1], [225, 3], [249, 0], [297, 2], [321, 1]]; // 跟 tour/s28.py 一樣
function art() {
  ['嗯…不錯。', '硬度剛好。', '再躺一下。', '考慮中…'].forEach((t, i) => word('try28_' + i, t, { font: 'Iansui', px: 66, c: '#fff8e4', c2: '#ffd070', ol: '#3a2410', rise: .04 }));
  word('see28', '！', { font: 'DelaGothicOne', px: 120, c: '#ffffff', c2: '#ff6a4a', ol: '#3a1010', grow: .08 });
}
export default (basic) => ({
  set: 's28', song: 28, spr: art, lanes: ['dai', 'bian', 'lei', 'thu'], tx: [-.415, .0, .205, .425], co: [0, .05], ly: -.08,
  name: '家具賣場', mv: '第二十八樂章', tune: '柴可夫斯基〈睡美人圓舞曲〉', amb: 'store', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.93, .88], amp0: .15, wid: .28, lw: 1.5, own: (k, C) => k === 'zjj' ? [] : [C['quilt_' + k]], side: [1, -1, 1, -1, 1], bl: .5, rm: .54 },
  light: [.42, .70, 0], bpm: 200,
  dreams: { dai: ['dai_28z'], lei: ['lei_28z'], thu: ['thu_28z'] },
  dreamRamp: (b) => sm(273, 280, b) * sm(500, 490, b),
  singer: (b, m) => m < 60 ? 0 : m < 66 ? 3 : m < 74 ? 1 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.W = set.by.zjj; st.WB = set.C.body_zjj; st.film = null; st.mx = -1.6; st.yw = 0; st.pt = [0, 0, 0, 0]; st.wd = [-9, -9, -9, -9]; st.sh = 0; st.sus = 0;
    const w = st.W; w.wake = 1; w.lidT = .9; w.wT = 0; w.look = [0, -.4]; const inv = new T.Matrix4().copy(w.h.M0).invert(); w.h.pv = new T.Vector3(0, .22, .9).applyMatrix4(inv); w.h.pv.y = -.9;
  },
  onMiss(g, n) { if (n && n.ty === 'hold' && n.e - n.t > 1) { this.sus = this.tt; sfx('tock', .3, .8); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, w = st.W;
    // 店員：到點以前走到那個人後面，低頭看；平常在後面逛
    let to = F.mx ?? 0, at = -1, near = 9; if (play) { to = Math.sin(t * .42) * 1.15; for (const [b, l] of PATROL) { const r = b - bt; if (r < 8 && r > -6.2) { to = XS[l]; at = l; near = r; } } } else if (F.at !== undefined) at = F.at;
    const dx = to - st.mx, sp = Math.min(Math.abs(dx), (at >= 0 ? .95 : .55) * dt); st.mx += Math.sign(dx) * sp; const wk = cl(Math.abs(dx) * 8), sway = Math.sin(t * 9.5) * wk, hop = Math.abs(sway) * .014, arr = at >= 0 && Math.abs(dx) < .12; st.yw += ((arr ? 0 : cl(dx * 2, -.7, .7) * wk) - st.yw) * (1 - Math.exp(-dt * 6));
    w.h.mesh.visible = !!real; (w.wo || (w.wo = new T.Vector3())).set(st.mx, arr ? -.02 : 0, hop); w.yT = -st.yw; w.yv = 0; w.rT = sway * .03; w.nd = arr ? .16 : .04; if (!F.still) w.look = arr ? [0, -.9] : [Math.sin(t * .9) * .5, -.2]; w.feel = t - st.sus < 2 ? -.5 : .5; if (wk > .5 && real && t - (st.sa || 0) > .33) { st.sa = t; sfx('foot0' + (st.ft = st.ft ? 0 : 1), .07, 1.25); }
    if (st.WB) { st.WB.mesh.visible = !!real; st.WB.u.M.value.copy(_r.makeTranslation(st.mx, arr ? -.02 : 0, hop)).multiply(_m.makeTranslation(0, .22, 0)).multiply(new T.Matrix4().makeRotationZ(-st.yw)).multiply(_m.makeTranslation(0, -.22, 0)); }
    if (play && at >= 0 && near < 1.5 && near > 0 && st.al !== at + bt * 0) { if (st.ab !== PATROL.find((p) => p[1] === at && Math.abs(p[0] - bt) < 9)?.[0]) { st.ab = PATROL.find((p) => p[1] === at && Math.abs(p[0] - bt) < 9)?.[0]; st.sh = t; sfx('tick', .3, 1.2); } }
    // 裝成在試躺
    st.P.forEach((p, i) => { const on = (live && g.lanes[i].hold && g.lanes[i].hold.ty === 'hold' && (g.mini || g.lanes[i].hold.e - g.lanes[i].hold.t > 1)) || F.pose === i; if (on && !st.pt[i]) st.wd[i] = t; if (on) { p.wake = 1; p.lidT = .55; p.look = [Math.sin(t * 3) * .5, .5]; p.feel = .9; } else if (st.pt[i]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } st.pt[i] = on ? 1 : 0; const s = Math.sin(bt * Math.PI * 2 / 3 + i * .7); p.rT = (p.rT || 0) * .0 + s * .025; });
    if (!real) return;
    st.P.forEach((p, i) => { const u = t - st.wd[i]; if (u < 1.5 && u > 0) { const o = plate(p.top(Q), {}); im({ k: 'try28_' + i, x: cl(o.x, -.34, .34), y: o.y + .030, s: .032, a: sm(0, .12, u) * sm(1.5, 1.1, u), r: i % 2 ? .05 : -.05 }); } });
    { const u = t - st.sh; if (u < .7) { const o = plate(w.top(Q), {}); im({ k: 'see28', x: o.x + .07, y: o.y, s: .046 * (1 + .6 * Math.exp(-u * 14)), a: sm(0, .03, u) * sm(.7, .45, u) }); } }
  },
  ev: (g) => [[25, () => g.ui.tip('店員來了：<em>按住他</em>，裝成在試躺', 1.8)], [36, () => g.ui.say('zjj_28b', 'zjj')], [60, () => g.ui.zz(0)], [100, () => g.ui.zz(1)], [131, () => g.ui.say('zjj_28c', 'zjj')], [156, () => g.ui.zz(2)], [205, () => g.ui.zz(3)], [227, () => g.ui.say('zjj_28d', 'zjj')], [271, () => g.ui.say('zjj_28e', 'zjj')], [310, () => g.ui.zz(0)]],
});
