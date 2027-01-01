// 第三十五關 中元普渡：燈一閃，有人伸手到供桌上。那個人前面的，長長打一口呼，當作沒有看到。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Board } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], IX = [-.20, .70, -.92, .22, -.42, .98, -.68], TY = 1.12, T3 = 1.40;
export const HAND = [[51, 6, 1], [87, 6, 3], [135, 6, 0], [171, 6, 2], [207, 6, 1], [255, 6, 3], [285, 6, 0]]; // 跟 tour/s35.py 一樣
function art() {
  word('not35', '沒看到～', { font: 'Iansui', px: 70, c: '#ffffff', c2: '#ffd8a0', ol: '#3a1a10', rise: .04 });
  word('eek35', '！', { font: 'DelaGothicOne', px: 120, c: '#ffffff', c2: '#a8c0ff', ol: '#101838', grow: .08 });
}
function ghost(k) { // 三個人影：高的戴毛帽、胖的有鬍子、瘦小的圍著圍巾
  const b = new Board([.40, .50, .38][k], [.62, .56, .50][k]), cv = document.createElement('canvas'); cv.width = 320; cv.height = 400; const x = cv.getContext('2d'); x.translate(160, 0);
  const body = () => { x.beginPath(); if (k === 0) { x.ellipse(0, 130, 74, 80, 0, 0, 7); x.rect(-78, 76, 156, 28); x.ellipse(0, 76, 78, 52, 0, 0, 7); x.ellipse(0, 20, 18, 18, 0, 0, 7); } if (k === 1) { x.ellipse(0, 120, 92, 86, 0, 0, 7); x.ellipse(0, 190, 70, 46, 0, 0, 7); } if (k === 2) { x.ellipse(0, 130, 78, 76, 0, 0, 7); x.ellipse(0, 204, 86, 30, 0, 0, 7); for (const q of [-1, 0, 1]) { x.moveTo(q * 22 - 9, 62); x.lineTo(q * 30, 26); x.lineTo(q * 22 + 11, 62); } } };
  const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#3a4478'); g.addColorStop(.6, '#232a54'); g.addColorStop(1, '#171c3c'); x.fillStyle = g; x.beginPath(); x.moveTo(-58, 200); x.bezierCurveTo(-130, 220, -142, 300, -140, 400); x.lineTo(140, 400); x.bezierCurveTo(142, 300, 130, 220, 58, 200); x.fill(); body(); x.fill();
  x.fillStyle = 'rgba(150,170,240,.35)'; x.beginPath(); x.ellipse(-46, 96, 13, 30, .5, 0, 7); x.fill();
  x.fillStyle = '#fffbe8'; for (const q of [-1, 1]) { x.beginPath(); x.ellipse(q * 30, 128, 15, 17, 0, 0, 7); x.fill(); } x.fillStyle = '#1a1c34'; for (const q of [-1, 1]) { x.beginPath(); x.ellipse(q * 30 + 3, 131, 7, 8, 0, 0, 7); x.fill(); } x.strokeStyle = '#8a98d8'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(-13, 164); x.quadraticCurveTo(0, 174, 13, 164); x.stroke();
  const t = new T.CanvasTexture(cv); t.premultiplyAlpha = true; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; b.u.t.value = t; return b;
}
export default (basic) => ({
  set: 's35', song: 35, spr: art, lanes: ['zyu', 'shr', 'gzh', 'she'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '中元普渡', mv: '第三十五樂章', tune: '聖桑〈骷髏之舞〉', amb: 'hut', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'dai' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.42, .74, 0], bpm: 184, fm: [1, 1, 1],
  dreams: { zyu: ['zyu_35z'], gzh: ['gzh_35z'], she: ['she_35z'] },
  dreamRamp: (b) => sm(255, 262, b) * sm(500, 490, b),
  singer: (b, m) => m < 58 ? 0 : m < 65 ? 1 : m < 71 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.K = set.by.dai; st.KB = set.C.body_dai; st.IT = IX.map((_, i) => set.C['it' + i]); st.film = null; st.fm = [1, 1, 1]; st.gone = {}; st.kx = 1.9; st.ok = {}; st.nt = -9; st.ek = -9; st.nl = 0;
    if (!st.GH) st.GH = [0, 1, 2].map(ghost); else st.GH.forEach((b) => scene.add(b.mesh)); const k = st.K; k.wake = 1; k.lidT = .8; k.wT = 0; const inv = new T.Matrix4().copy(k.h.M0).invert(); k.h.pv = new T.Vector3(0, -1.05, 1.0).applyMatrix4(inv); k.h.pv.y = -.9;
  },
  onMiss(g, n) { if (n && n.ty === 'hold' && n.e - n.t > 1) { this.ek = this.tt; this.nl = n.l; sfx('gasp', .25, 1.2); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    let dark = F.dark || 0; const S = [null, null, null]; // 每個影子：[x, 露出多少, 手上的東西]
    if (play) { st.gone = {}; HAND.forEach(([b, n, l], j) => { const r = bt - b; if (r > n + 1.5) st.gone[j] = 1; if (r > -3 && r < n + 4) { dark = Math.max(dark, sm(-2.4, -.4, r) * sm(n + 1.5, n - .5, r)); S[j % 3] = [IX[j], sm(-2, 0, r) * sm(n + 2, n - .5, r), r > 2.6 ? j : -1, sm(2.2, 3.4, r)]; } }); }
    else if (F.hand) { const [j, t0] = F.hand, r = (t - t0) * 3; dark = Math.max(dark, sm(-.6, .4, r) * sm(8, 6.5, r)); S[j % 3] = [IX[j], sm(0, 2, r) * sm(8, 6, r), F.take && r > 3.6 ? j : -1, sm(3.2, 4.4, r)]; if (F.take && r > 7.6) st.gone[j] = 1; }
    if (F.three) [0, 3, 6].forEach((j, k) => { S[k] = [[-.42, 0, .42][k], F.three, -2, 0]; });
    const fl = dark > .02 && dark < .97 ? .55 + .45 * Math.sign(Math.sin(t * 47) + Math.sin(t * 31)) : 1, dk = dark * (dark < .97 ? Math.max(0, fl) * .5 + .5 : 1); st.fm[1] = 1 - .86 * dk; st.fm[0] = 1 + .55 * dk; if (dark > .05 && !st.wd) { st.wd = 1; if (real) sfx('tick2', .35, .6); } else if (dark <= .05) st.wd = 0;
    const lum = L.wN.value * .55 + L.wL.value * .9 + L.wM.value;
    st.GH.forEach((b, k) => { const s = S[k]; b.mesh.visible = real && !!s && s[1] > .01; if (!b.mesh.visible) return; const sway = Math.sin(t * 2.2 + k) * .008; b.at(s[0] + sway, TY + .20, T3 - .62 + .50 * s[1] + (F.three ? .04 * Math.abs(Math.sin(t * 3 + k * 1.3)) * .5 : 0), 1, sway * 1.2); const c = .75 + .35 * (F.three ? 1 : 0); b.u.c.value.set(c, c, c * 1.05); b.u.al.value = .96; });
    st.IT.forEach((c, j) => { if (!c) return; let vis = real && !st.gone[j], dx = 0, dy = 0, dz = 0; for (const s of S) if (s && s[2] === j) { const e = s[3]; dy = .12 * e; dz = .05 * Math.sin(e * 3.14) - (1 - s[1]) * .62 * (e > .9 ? 1 : 0); dx = Math.sin(t * 9) * .004 * e; } if (F.back && j % 3 === 0) { vis = real; dx = [-.42, 0, .42][j / 3] - IX[j]; dy = 0; dz = .03 * Math.abs(Math.sin(t * 3 + j)) * (F.three || 0); } c.mesh.visible = vis; c.u.M.value.copy(_a.makeTranslation(dx, dy, dz)); });
    // 假裝沒看到
    st.P.forEach((p, i) => { const h = live && g.lanes[i].hold, on = (h && h.ty === 'hold' && (g.mini || h.e - h.t > 1)) || F.pose === i; if (on && !st.ok[i]) { st.ok[i] = 1; st.nt = t; st.nl = i; } if (!on) st.ok[i] = 0; const s = Math.sin(bt * Math.PI * 2 / 3 + i * .9); p.rT = s * .020 + (on ? .05 * (i % 2 ? 1 : -1) : 0); if (!p.wake) { p.nd = on ? -.06 : .05 + .02 * s; p.feel = on ? .7 : t - st.ek < 1 && st.nl === i ? -.6 : 0; } });
    { const k = st.K, on = real && F.walk !== undefined; k.h.mesh.visible = on; if (st.KB) st.KB.mesh.visible = on; if (on) { const dx = F.walk - st.kx; st.kx += Math.sign(dx) * Math.min(Math.abs(dx), .8 * dt); const wk = cl(Math.abs(dx) * 8), sw = Math.sin(t * 9) * wk, hop = Math.abs(sw) * .014; (k.wo || (k.wo = new T.Vector3())).set(st.kx, 0, hop); const yaw = F.yaw ?? cl(dx * 2, -.9, .9) * wk; st.yw = (st.yw || 0) + (yaw - (st.yw || 0)) * (1 - Math.exp(-dt * 6)); k.yaw = k.yT = -st.yw; k.yv = 0; k.rT = sw * .03; if (st.KB) st.KB.u.M.value.copy(_a.makeTranslation(st.kx, -1.05, hop)).multiply(new T.Matrix4().makeRotationZ(-st.yw)).multiply(new T.Matrix4().makeTranslation(0, 1.05, 0)); if (wk > .5 && t - (st.sa || 0) > .33) { st.sa = t; sfx('foot0' + (st.ft = st.ft ? 0 : 1), .08, 1.1); } } else st.kx = 1.9; }
    if (!real) return;
    { const u = t - st.nt; if (u < 1.4) { const o = plate(st.P[st.nl].top(Q), {}); im({ k: 'not35', x: cl(o.x, -.33, .33), y: o.y + .032, s: .032, a: sm(0, .12, u) * sm(1.4, 1.0, u), r: st.nl % 2 ? .05 : -.05 }); } }
    { const u = t - st.ek; if (u < .8) { const o = plate(st.P[st.nl].top(Q), {}); im({ k: 'eek35', x: cl(o.x, -.33, .33), y: o.y + .04, s: .044 * (1 + .6 * Math.exp(-u * 14)), a: sm(0, .03, u) * sm(.8, .5, u) }); } }
    // 香的煙
    if (Math.random() < dt * 2.2) { const o = plate(Q.set((Math.random() - .5) * .10, .62, 1.17), {}); emit({ k: 'puff', x: o.x, y: o.y, vx: (Math.random() - .5) * .02, vy: .05 + Math.random() * .02, g: -.005, dr: .3, s: .006, s1: .026, r: Math.random() * 6, vr: .3, life: 2.2, a: .16 * cl(lum * 1.4), fi: .4, c: [.9, .92, 1] }); }
  },
  ev: (g) => [[44, () => g.ui.tip('燈一閃，<em>按住</em>，當作沒看到', 1.8)], [72, () => g.ui.zz(0)], [115, () => g.ui.zz(2)], [155, () => g.ui.zz(3)], [200, () => g.ui.say('shr_35b')], [232, () => g.ui.zz(0)], [275, () => g.ui.say('shr_35c')]],
});
