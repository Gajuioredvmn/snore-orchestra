// 第十四關 保全監控室：八台監視器裡，有人抱著盆栽踮腳走。他走一步，打呼聲就蓋過去一步。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const MON = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) MON.push([-.99 + .66 * c, 2.235 - .475 * r, .60, .405]);
const X0 = -1.30, X1 = 1.30, Z0 = 1.55, Z1 = 2.45, PX = 540, LP = [0, 1.40];
const ROOM = ['十二樓　總務室', '十二樓　走廊', '十樓　茶水間', '八樓　走廊', '六樓　補習班', '三樓　樓梯', '一樓　大廳', '一樓　保全室'];
// 第幾拍走到第幾台螢幕
const PATH = [[0, 0], [3, 0], [24, 1], [40, 2], [56, 3], [72, 4], [104, 5], [121, 5], [153, 6], [186, 7], [204, 7.98]];
const HALT = [[119.6, 121.2], [128.6, 130.0], [136.6, 137.4], [144.6, 146.0]];
function art() {
  word('creak14', '嘰——', { font: 'DelaGothicOne', px: 96, c: '#ffffff', c2: '#ff8a5a', ol: '#3a1408', grow: .06 });
  word('ok14', '無異常', { font: 'DelaGothicOne', px: 84, c: '#eafff2', c2: '#58e08a', ol: '#0c3a20', grow: .03 });
}
// 每台螢幕裡的房間：夜視的綠灰色，只有輪廓
function room(c, i, w, h, t) {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#20352f'); g.addColorStop(1, '#0f1d1a'); c.fillStyle = g; c.fillRect(0, 0, w, h); const F = h * .80; c.fillStyle = '#2c463d'; c.fillRect(0, F, w, h - F); c.strokeStyle = '#4d7365'; c.fillStyle = '#35544a'; c.lineWidth = 2;
  const box = (x, y, a, b, f = '#35544a') => { c.fillStyle = f; c.fillRect(x * w, F - (y + b) * h, a * w, b * h); c.strokeRect(x * w, F - (y + b) * h, a * w, b * h); };
  if (i === 0) { for (const x of [.06, .30, .54]) { box(x, 0, .18, .22); box(x + .05, .22, .08, .12, '#456b5d'); } box(.78, 0, .16, .55); for (let k = 0; k < 4; k++) box(.79, .03 + .13 * k, .14, .10, '#456b5d'); }
  if (i === 1 || i === 3) { for (const x of [.10, .40, .70]) { box(x, 0, .16, .52, '#2f4a41'); c.fillStyle = '#6f9a88'; c.fillRect((x + .12) * w, F - .26 * h, 5, 5); } if (i === 3) box(.58, 0, .09, .30, '#456b5d'); c.fillStyle = '#6f9a88'; for (const x of [.25, .75]) c.fillRect((x - .06) * w, 0, .12 * w, 5); }
  if (i === 2) { box(.05, 0, .50, .24); box(.10, .24, .09, .16, '#456b5d'); box(.24, .24, .12, .10, '#456b5d'); box(.66, 0, .22, .60); c.fillStyle = '#6f9a88'; c.fillRect(.83 * w, F - .35 * h, 4, 22); }
  if (i === 4) { for (const x of [.08, .44]) box(x, 0, .30, .16); c.fillStyle = '#6a8f9a'; c.fillRect(.34 * w, F - .62 * h, .24 * w, .20 * h); box(.82, 0, .10, .20, '#456b5d'); }
  if (i === 5) { for (let k = 0; k < 7; k++) box(.10 + .11 * k, 0, .11, .42 - .06 * k, '#3a5a4f'); c.beginPath(); c.moveTo(.08 * w, F - .70 * h); c.lineTo(.90 * w, F - .30 * h); c.stroke(); }
  if (i === 6) { box(.60, 0, .30, .26); box(.66, .26, .10, .12, '#456b5d'); c.strokeRect(.06 * w, F - .62 * h, .34 * w, .62 * h); c.beginPath(); c.moveTo(.23 * w, F - .62 * h); c.lineTo(.23 * w, F); c.stroke(); box(.47, 0, .07, .24, '#4d7a5f'); }
  if (i === 7) { box(.04, 0, .60, .20); for (let k = 0; k < 4; k++) { c.fillStyle = '#7fa896'; c.beginPath(); c.arc((.12 + .15 * k) * w, F - .29 * h, .055 * h * 1.3, 0, 7); c.fill(); } box(.80, 0, .15, .56, '#2f4a41'); c.fillStyle = '#7fe0a0'; c.fillRect(.82 * w, F - .66 * h, .11 * w, 9); }
}
// 梁上君的影子：抱著樹、踮腳
function sneak(c, x, y, s, ph, still) {
  const a = still ? 1 : Math.sin(ph * Math.PI * 2), up = Math.abs(a) * .035; c.save(); c.translate(x, y - up * s); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = '#dff5ea'; c.shadowColor = 'rgba(190,255,225,.7)'; c.shadowBlur = 10;
  c.lineWidth = .075; const leg = (f) => { const k = f * .16; c.beginPath(); c.moveTo(0, -.42); c.lineTo(k * .9 + .05, -.22 - Math.max(0, f) * .05); c.lineTo(k * 1.1, -.03 - Math.max(0, f) * .10); c.lineTo(k * 1.1 + .07, -.015 - Math.max(0, f) * .12 + .03); c.stroke(); }; leg(a); leg(-a);
  c.lineWidth = .17; c.beginPath(); c.moveTo(0, -.45); c.lineTo(.03, -.66); c.stroke(); c.beginPath(); c.arc(.05, -.86, .135, 0, 7); c.fill(); c.lineWidth = .05; c.beginPath(); c.moveTo(.03, -.66); c.lineTo(.20, -.58); c.stroke();
  c.fillStyle = '#bfe8d0'; c.fillRect(.17, -.66, .14, .12); c.lineWidth = .025; c.strokeStyle = '#a8e0b8'; for (let i = 0; i < 7; i++) { const q = -2.6 + i * .35; c.beginPath(); c.moveTo(.24, -.66); c.quadraticCurveTo(.24 + Math.cos(q) * .10, -.86, .24 + Math.cos(q) * .19, -.80 + Math.sin(q) * .12); c.stroke(); }
  c.restore();
}
function wall(s, o) {
  const k = [o.p.toFixed(3), o.still, o.clear, Math.floor(o.t * 12)].join(); if (k === s.key) return; s.key = k; const { c, cv } = s, W = cv.width, H = cv.height, kx = W / (X1 - X0), kz = H / (Z1 - Z0); c.clearRect(0, 0, W, H); const at = Math.floor(o.p), u = o.p - at;
  MON.forEach(([x, z, w, h], i) => {
    const px = (x - w / 2 - X0) * kx, py = (Z1 - z - h / 2) * kz, pw = w * kx, ph = h * kz; c.save(); c.beginPath(); c.rect(px, py, pw, ph); c.clip(); c.translate(px, py); room(c, i, pw, ph, o.t);
    if (i === at && !o.clear) { sneak(c, (-.06 + 1.10 * u) * pw, ph * .82, ph * .66, o.step, o.still); c.strokeStyle = 'rgba(255,90,74,.85)'; c.lineWidth = 3; const bx = (-.06 + 1.10 * u) * pw; c.strokeRect(bx - ph * .28, ph * .82 - ph * .74, ph * .64, ph * .78); }
    c.fillStyle = 'rgba(0,0,0,.20)'; for (let y = 0; y < ph; y += 4) c.fillRect(0, y, pw, 1.6); const gl = (o.t * 37 + i * 91) % ph; c.fillStyle = 'rgba(200,255,230,.05)'; c.fillRect(0, gl, pw, 14);
    c.font = '22px Huninn'; c.textBaseline = 'top'; c.fillStyle = '#c8f0dc'; c.fillText(ROOM[i], 10, 8); c.font = '20px Huninn'; c.textAlign = 'right'; const m = 14 + Math.floor(o.t / 60) % 40; c.fillText(`02:${String(m).padStart(2, '0')}:${String(Math.floor(o.t) % 60).padStart(2, '0')}`, pw - 10, ph - 28); c.textAlign = 'left';
    c.fillStyle = Math.floor(o.t * 1.4) % 2 ? '#ff5a4a' : '#5a2420'; c.beginPath(); c.arc(pw - 18, 20, 6, 0, 7); c.fill();
    if (o.clear > i) { c.fillStyle = 'rgba(8,30,20,.55)'; c.fillRect(0, ph * .34, pw, ph * .30); c.fillStyle = '#7ff0a8'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '46px DelaGothicOne'; c.fillText('無異常', pw / 2, ph * .49); c.textAlign = 'left'; }
    c.restore();
  }); s.done();
}
const walk = (b) => { let p = 0; for (let i = 0; i < PATH.length - 1; i++) { const [a, x] = PATH[i], [z, y] = PATH[i + 1]; if (b >= a) p = mix(x, y, cl((b - a) / (z - a))); } return p; };
export default (basic) => ({
  set: 's14', song: 14, spr: art, lanes: ['an', 'guy', 'sng', 'bow'], tx: [-.385, -.13, .13, .38], co: [0, .05], ly: -.08,
  name: '保全監控室', mv: '第十四樂章', tune: '柴可夫斯基〈中國舞〉', amb: 'lib', ambG: .45, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'lia' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .55, rm: .52, fab: () => 1 },
  light: [.60, .66, 0], bpm: 96,
  dreamRamp: (b) => sm(185, 192, b) * sm(300, 290, b),
  singer: (b, m) => m < 72 ? 0 : m < 80 ? 1 : m < 88 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.J = set.by.lia; st.JB = set.C.body_lia; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.jx = -2.4; st.step = 0; st.peek = 0; st.creak = -9; st.clear = 0;
    st.tv = st.tv || new Sheet((X0 + X1) / 2, 3.045, Z0, X1 - X0, Z1 - Z0, Math.round((X1 - X0) * PX), Math.round((Z1 - Z0) * PX), 1); scene.add(st.tv.mesh); st.tv.key = '';
    const j = st.J; j.wake = 1; j.lidT = .9; j.wT = .1; j.h.mesh.visible = false; st.JB.mesh.visible = false; const inv = new T.Matrix4().copy(j.h.M0).invert(); j.h.pv = new T.Vector3(LP[0], LP[1], 1.0).applyMatrix4(inv); j.h.pv.y = -.9;
  },
  tick(st, t, dt, bt, g) {
    const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, PI = Math.PI, F = st.film || {}, ex = 1 - Math.exp(-dt * 9);
    const still = live ? HALT.some(([a, b]) => bt > a && bt < b) : !!F.still; if (!still) st.step = live ? bt / 2 : st.step + dt * .9;
    st.tv.mesh.visible = real; const w = .95 + .05 * Math.sin(t * 9); st.tv.u.c.value.set(w, w, w); wall(st.tv, { p: live ? walk(bt) : F.p ?? (st.step * .12) % 8, still, step: st.step, t, clear: F.clear || 0 });
    if (live && still && !st.wasStill) { st.creak = t; sfx('door', .3, 1.9); } st.wasStill = still;
    { const u = t - st.creak; if (u < 1.1 && live && real) { const p = walk(bt), i = Math.min(7, Math.floor(p)), M = MON[i], o = plate(Q.set(M[0] + (p - i - .5) * M[2], 3.04, M[1] + .1), {}); im({ k: 'creak14', x: cl(o.x, -.34, .34), y: o.y + .05, s: .060 * (1 + .3 * Math.exp(-u * 9)), a: sm(0, .08, u) * sm(1.1, .8, u), r: Math.sin(t * 40) * .03 * sm(.4, 0, u) }); } }
    // 本人走進來
    const av = real && F.x !== undefined; st.J.h.mesh.visible = st.JB.mesh.visible = av && !!st.avW; st.avW = av; if (av) { const dx = F.x - st.jx; st.jx += Math.sign(dx) * Math.min(Math.abs(dx), .62 * dt); const m = cl(Math.abs(dx) * 8), hop = Math.abs(Math.sin(t * 5.2)) * .030 * m, yaw = F.yaw ?? cl(dx * 1.4, -.6, .6) * m; st.yw = (st.yw || 0) + (yaw - (st.yw || 0)) * ex * .6; (st.J.wo || (st.J.wo = new T.Vector3())).set(st.jx, F.dy || 0, hop - (F.bow || 0) * .02); st.J.yaw = st.J.yT = -st.yw; st.J.yv = 0; st.J.nd = (F.bow || 0) * .42; st.JB.u.M.value.makeTranslation(LP[0] + st.jx, LP[1] + (F.dy || 0), hop).multiply(_r.makeRotationZ(-st.yw * .8)).multiply(_m.makeTranslation(-LP[0], -LP[1], 0)); if (m > .5 && t - (st.stepAt || 0) > .60) { st.stepAt = t; st.foot = st.foot ? 0 : 1; sfx('foot0' + st.foot, .05, 1.7); } }
    st.P.forEach((p, i) => { const s = Math.sin(bt * PI / 2 + i * .7), d = s * .004; (p.wo || (p.wo = new T.Vector3())).set(d, 0, 0); p.rT = s * .018; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d, 0, 0)); });
    // 漏拍的時候，保全的眼睛會打開一條縫
    if (g && !g.dead) { const P = st.P[0], n = g.cM + g.cW; if (n > (st.seen ?? n)) st.peek = t; st.seen = n; const u = t - st.peek; if (live && st.peek && u < .9) { P.wake = 1; P.lidT = .34 * sm(0, .1, u) * sm(.9, .6, u); P.look = [.6, .5]; st.pk = 1; } else if (st.pk) { st.pk = 0; P.wake = 0; P.lidT = null; P.look = [0, 0]; } }
  },
  onSw(g, n) { if (n.k === 0) sfx('swish', .3, 1.5); const o = plate(this.path(n.l, .8, Q), {}); emit({ k: 'white', x: o.x, y: o.y + .05, vx: (Math.random() - .5) * .2, vy: .15, g: .3, s: .006, life: .6, c: [.7, 1, .85] }); },
  ev: (g) => [[1.2, () => g.ui.tip('照著他的腳步，<em>左右左右</em>', 2)], [27, () => g.ui.zz(0)], [45, () => g.ui.zz(1)], [75, () => g.ui.zz(2)], [101, () => g.ui.zz(0)], [122, () => g.ui.tip('地板會響，<em>慢慢來</em>', 1.6)], [150, () => g.ui.zz(1)], [172, () => g.ui.zz(2)]],
});
