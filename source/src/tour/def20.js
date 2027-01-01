// 第二十關 夜車：列車長沿著走道走過來，停在誰前面，誰就把票舉起來。眼睛都沒有睜開。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const Z0 = new T.Vector3(), XS = [-.985, -.430, .430, .985], KP = [0, 1.00], SIDE = [1, 1, -1, -1], LX = [-.13, -.08, .08, .13];
function art() {
  word('tix20', '查票。', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffd06a', ol: '#14264a', grow: .03 });
  word('ok20', '喀嚓', { font: 'DelaGothicOne', px: 84, c: '#fff8e0', c2: '#ffb84a', ol: '#3a2408', grow: .05 });
  word('bolt20', '轟隆！', { font: 'DelaGothicOne', px: 96, c: '#ffffff', c2: '#a8c8ff', ol: '#101c44', grow: .05 });
  slot('tk20', 64, 92, (x) => { x.lineJoin = 'round'; x.fillStyle = '#ffd98a'; x.strokeStyle = '#a8752a'; x.lineWidth = 3; x.beginPath(); x.roundRect(-24, -40, 48, 80, 5); x.fill(); x.stroke(); x.fillStyle = '#b0482f'; x.fillRect(-16, -30, 32, 7); x.fillStyle = '#7a5a3a'; x.fillRect(-16, -14, 32, 4); x.fillRect(-16, -5, 22, 4); });
  slot('seat20', 90, 130, (x) => { x.lineJoin = 'round'; x.fillStyle = '#f2c49c'; x.beginPath(); x.roundRect(-13, 4, 26, 62, 12); x.fill(); x.beginPath(); x.ellipse(0, 4, 17, 18, 0, 0, 7); x.fill(); x.fillStyle = '#4a6a9a'; x.beginPath(); x.roundRect(-16, 36, 32, 32, 6); x.fill(); x.fillStyle = '#ffd98a'; x.strokeStyle = '#a8752a'; x.lineWidth = 3; x.beginPath(); x.roundRect(-26, -50, 52, 38, 5); x.fill(); x.stroke(); x.fillStyle = '#b0482f'; x.fillRect(-19, -42, 38, 6); x.fillStyle = '#7a5a3a'; x.fillRect(-19, -30, 26, 5); });
}
export default (basic) => ({
  set: 's20', song: 20, spr: art, lanes: ['lai', 'cheng', 'wen', 'hu'], tx: [-.40, -.17, .17, .40], co: [0, .05], ly: -.08,
  name: '夜車', mv: '第二十樂章', tune: '小約翰・史特勞斯〈雷電波爾卡〉', amb: 'train', ambG: .42, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'cha' ? [] : [C['body_' + k], C['up_' + k]].filter(Boolean), side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.70, .55, 0], bpm: 140, mercy: .78,
  dreams: { lai: ['lai_20z'], hu: ['hu_20z'], wen: ['wen_20z'] },
  dreamRamp: (b) => sm(232, 240, b) * sm(400, 390, b),
  singer: (b, m) => m < 70 ? 3 : m < 76 ? 0 : m < 81 ? 1 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.K = set.by.cha; st.KB = set.C.body_cha; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.U4 = st.lanes.map((k) => set.C['up_' + k]); st.film = null; st.kx = 0; st.ky = 2.4; st.up = [0, 0, 0, 0]; st.upT = [-9, -9, -9, -9]; st.ck = -9; st.ckl = 0; st.fl = -9; st.dark = 0;
    const k = st.K; k.wake = 1; k.lidT = .8; k.wT = .05; k.h.mesh.visible = false; st.KB.mesh.visible = false; const inv = new T.Matrix4().copy(k.h.M0).invert(); k.h.pv = new T.Vector3(KP[0], KP[1], 1.0).applyMatrix4(inv); k.h.pv.y = -.9;
  },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, ex = 1 - Math.exp(-dt * 9);
    // 下一張要查的票
    let nx = null; if (g && !g.dead) for (const l of g.lanes) for (let j = l.h; j < l.a.length; j++) { const q = l.a[j]; if (q.ty !== 'fl' || q.s === 1 || q.s === 2) continue; if (!nx || q.t < nx.t) nx = q; break; }
    const r = nx ? nx.t - t : 99, near = r < 2.6;
    const tx = F.x ?? (near ? LX[nx.l] : 0), ty = F.y ?? (near ? mix(0, 1.1, sm(.5, 2.6, r)) : 2.3), dx = tx - st.kx, dy = ty - st.ky, sp = F.sp ?? 1.1; st.kx += dx * ex * .5; const sy = Math.sign(dy) * Math.min(Math.abs(dy), sp * dt); st.ky += sy; const walk = cl(Math.abs(dy) * 6), sway = Math.sin(t * 8.6) * walk, hop = Math.abs(sway) * .014, yaw = F.yaw ?? (near && r < 1.2 ? (nx.l - 1.5) * .34 : dy > .1 ? 0 : 0); st.yw = (st.yw || 0) + (yaw - (st.yw || 0)) * ex * .6;
    const K = st.K, kv = real && !!(F.show ?? 1); K.h.mesh.visible = st.KB.mesh.visible = kv && !!st.kvW; st.kvW = kv; (K.wo || (K.wo = new T.Vector3())).set(st.kx, st.ky, hop); K.yaw = K.yT = -st.yw; K.yv = 0; K.rT = sway * .025; K.nd = near && r < .5 ? .07 : 0; if (!F.look) K.look = near ? [cl((nx.l - 1.5) * .55, -.9, .9), -.35] : [0, -.2]; st.KB.u.M.value.makeTranslation(KP[0] + st.kx, KP[1] + st.ky, hop).multiply(_r.makeRotationZ(-st.yw * .8)).multiply(_m.makeTranslation(-KP[0], -KP[1], 0)); if (kv && walk > .5 && t - (st.stepAt || 0) > .36) { st.stepAt = t; st.foot = st.foot ? 0 : 1; sfx('foot0' + st.foot, .10 * sm(3, 0, st.ky), 1); }
    // 手放著／舉票：兩個身體換
    st.P.forEach((p, i) => { const up = F.all || t - st.upT[i] < 1.25 ? 1 : 0; if (up !== st.up[i]) { st.up[i] = up; p.kv -= up ? .25 : .1; } const sh = (Math.sin(t * 21 + i) + Math.sin(t * 15.7)) * .0009, s = Math.sin(bt * Math.PI + i * .8), d = s * .004; (p.wo || (p.wo = new T.Vector3())).set(d, 0, sh); p.rT = s * .018; for (const [c, v] of [[st.C4[i], !up], [st.U4[i], up]]) if (c) { c.u.M.value.copy(_m.makeTranslation(d * .5, 0, sh + (up ? .010 * Math.exp(-(t - st.upT[i]) * 9) : 0))); c.mesh.visible = !!v; } });
    if (!real) return;
    { const u = t - st.ck; if (u < .8) { const o = plate(Q.set(XS[st.ckl] + SIDE[st.ckl] * .25, -.3, 1.24), {}); im({ k: 'ok20', x: cl(o.x, -.38, .38), y: o.y + .02, s: .044 * (1 + .4 * Math.exp(-u * 12)), a: sm(0, .05, u) * sm(.8, .5, u) }); } }
    // 整車的票：椅背上面一隻一隻手
    if (real) st.P.forEach((p, i) => { if (!st.up[i]) return; Q.setFromMatrixPosition(p.h.M0).add(p.wo || Z0); Q.x += [1, 1, -1, -1][i] * .236; Q.y -= .16; Q.z += .065; const o = plate(Q, {}); im({ k: 'tk20', x: o.x, y: o.y, s: .030, r: [-1, -1, 1, 1][i] * .10, a: 1, c: [.95, .94, .92] }); });
    if (F.back) for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { if ((i * 7 + j * 3) % 5 === 4) continue; const e = sm(0, .25, t - F.back - j * .35 - i * .09); if (e <= 0) continue; const o = plate(Q.set(XS[i] + .05, 1.55 + 1.25 * j, 1.06 + .13 * e), {}), hd = [...st.P, st.K].some((p) => { const c = plate(Q.setFromMatrixPosition(p.h.M0).add(p.wo || Z0), {}); return Math.abs(c.x - o.x) < .150 && o.y < c.y + .165 && o.y > c.y - .35; }); if (hd) continue; im({ k: 'seat20', x: o.x, y: o.y, s: .070 * (1 - .12 * j), a: sm(0, .3, e), r: Math.sin(t * 1.4 + i + j) * .03, c: [.92, .92, .96] }); }
    if (!live) return;
    if (near && r < 1.6 && r > .1) { const u = 1.6 - r, o = plate(Q.set(KP[0] + st.kx, KP[1] + st.ky - .2, 1.66), {}); im({ k: 'tix20', x: cl(o.x, -.3, .3), y: o.y + .035, s: .040, a: sm(0, .15, u) * sm(1.55, 1.3, u) }); }
    // 雷聲段
    if (bt > 159 && bt < 200 || bt > 231) { const e = Math.floor((bt - .02) / 4); if (e !== st.be) { st.be = e; st.fl = t; if (bt < 200) g.kick = Math.max(g.kick || 0, .3); } } const f = t - st.fl; if (f < .5) { im({ k: 'dot', x: 0, y: .30, s: 1.7, a: .16 * Math.exp(-f * 9) * (Math.sin(f * 70) > -.2 ? 1 : .3), c: [.72, .82, 1] }); if (bt < 200) im({ k: 'bolt20', x: ((st.be % 2) - .5) * .36, y: .48, s: .055 * (1 + .4 * Math.exp(-f * 12)), a: sm(0, .05, f) * sm(.5, .3, f) }); }
  },
  onFlick(g, n) { this.upT[n.l] = g.t; this.ck = g.t + .12; this.ckl = n.l; sfx('snap', .6, 1.3); g.kick = Math.max(g.kick || 0, .2); const o = plate(Q.set(XS[n.l] + SIDE[n.l] * .25, -.3, 1.2), {}); for (let i = 0; i < 6; i++) emit({ k: 'white', x: o.x, y: o.y, vx: (Math.random() - .5) * .35, vy: .15 + Math.random() * .2, g: .7, s: .004 + Math.random() * .005, life: .6, c: [1, .9, .55] }); },
  ev: (g) => [[6.2, () => g.ui.say('cha_20b', 'cha')], [10, () => g.ui.tip('列車長看著誰，<em>往上撥</em>', 1.8)], [64, () => g.ui.zz(0)], [90, () => g.ui.zz(3)], [121, () => g.ui.zz(2)], [164, () => g.ui.zz(1)], [196, () => g.ui.zz(0)], [236, () => g.ui.zz(3)], [264, () => g.ui.zz(2)]],
});
