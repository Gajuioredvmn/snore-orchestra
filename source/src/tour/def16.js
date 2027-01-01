// 第十六關 公司尾牙：台上講一句停一下，台下睡著也鼓掌；一筆滑過去，轉盤就轉一格。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { AU, sfx } from '../audio.js';
import { Board } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const XS = [-.835, -.280, .275, .820], TC = [0, -.80, .640], R = .262, DISH = ['chicken', 'fish', 'soup', 'shrimp', 'lobster', 'bun'], KP = [0, 2.72], MP = [0, 1.25];
// 他停下來等鼓掌的拍子
const PAUSE = [[31.6, 34], [67, 69], [129.8, 132], [161.5, 999]];
const inP = (b) => PAUSE.some(([a, z]) => b > a && b < z);
function hands(x) { // 一雙拍在一起的手
  const one = (s) => { x.save(); x.scale(s, 1); x.translate(-6, 0); x.rotate(.18); const g = x.createLinearGradient(-50, -40, 10, 50); g.addColorStop(0, '#ffe3cb'); g.addColorStop(1, '#eeb893'); x.fillStyle = g; x.strokeStyle = '#9a5a3c'; x.lineWidth = 5; x.beginPath(); x.moveTo(-4, 46); x.bezierCurveTo(-58, 48, -56, -4, -42, -34); x.bezierCurveTo(-36, -50, -12, -52, -4, -38); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-42, -6); x.bezierCurveTo(-66, -22, -60, -40, -46, -30); x.stroke(); x.restore(); }; one(1); one(-1);
}
function art() {
  slot('clapA16', 150, 130, (x) => { x.save(); x.translate(0, 6); hands(x); x.restore(); x.strokeStyle = '#ffe27a'; x.lineWidth = 7; x.lineCap = 'round'; for (const a of [-2.3, -1.57, -.84]) { x.beginPath(); x.moveTo(Math.cos(a) * 50, 2 + Math.sin(a) * 50); x.lineTo(Math.cos(a) * 64, 2 + Math.sin(a) * 62); x.stroke(); } });
  slot('clapB16', 190, 130, (x) => { for (const s of [-1, 1]) { x.save(); x.translate(s * 26, 6); x.rotate(s * .22); x.beginPath(); x.rect(s < 0 ? -90 : 0, -80, 90, 160); x.clip(); hands(x); x.restore(); } });
  word('clap16', '啪啪啪啪！', { font: 'DelaGothicOne', px: 96, c: '#ffffff', c2: '#ffc24a', ol: '#4a1410', grow: .06 });
  word('more16', '……最後三點。', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ff8a7a', ol: '#3a0c10', grow: .03 });
  slot('ball16', 110, 110, (x) => { const g = x.createRadialGradient(-12, -16, 4, 0, 0, 46); g.addColorStop(0, '#fff6cf'); g.addColorStop(1, '#f0b63a'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 44, 0, 7); x.fill(); x.fillStyle = '#c02a3a'; x.font = '46px DelaGothicOne'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('獎', 0, 3); });
}
export default (basic) => ({
  set: 's16', song: 16, spr: art, lanes: ['gong', 'jia', 'ji', 'qian'], tx: [-.385, -.13, .13, .38], co: [0, .05], ly: -.08,
  name: '公司尾牙', mv: '第十六樂章', tune: '威爾第〈飲酒歌〉', amb: 'lib', ambG: .5, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'man' || k === 'kai' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, 1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.52, .58, 0], bpm: 69, mercy: .85,
  dreams: { ji: ['ji_16z'], gong: ['gong_z2'], jia: ['jia_z2'], qian: ['qian_z2'] },
  dreamRamp: (b) => sm(132, 136, b) * sm(300, 290, b),
  singer: (b, m) => m < 70 ? 1 : m < 75 ? 0 : m < 79 ? 3 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.K = set.by.kai; st.KB = set.C.body_kai; st.M = set.by.man; st.MB = set.C.body_man; st.back = ['cheng', 'mei'].map((k) => set.by[k]); st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.ang = 0; st.to = 0; st.claps = 0; st.cl_ = -9; st.mx = 2.4; st.my = .2; st.ball = 0; st.was = false; st.kw = -9;
    const k = st.K; k.wake = 1; k.lidT = .95; k.wT = .2; const pv = (p, c) => { const inv = new T.Matrix4().copy(p.h.M0).invert(); p.h.pv = new T.Vector3(c[0], c[1], 1.0).applyMatrix4(inv); p.h.pv.y = -.9; }; pv(st.M, MP); st.M.wake = 1; st.M.lidT = .8; st.M.wT = 0; st.M.h.mesh.visible = false; st.MB.mesh.visible = false; for (const p of st.back) { p.wake = 0; p.lidT = 0; }
    if (!st.D) { st.D = DISH.map(() => new Board(.245, .212)); st.PL = new Board(.30, .26); Promise.all([...DISH.map((n, i) => st.D[i].load(`a/dish_${n}.webp`)), st.PL.load('a/dish_stack.webp')]).catch(() => {}); } for (const d of [...st.D, st.PL]) { scene.add(d.mesh); d.mesh.visible = false; }
  },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, PI = Math.PI, F = st.film || {}, ex = 1 - Math.exp(-dt * 9), lw = L.wN.value * .66 + L.wL.value * .90 + L.wM.value * 1.0;
    // 轉盤
    st.ang += (st.to - st.ang) * (1 - Math.exp(-dt * 5)); st.D.forEach((d, i) => { const a = st.ang + i * PI / 3, x = TC[0] + R * Math.cos(a), y = TC[1] + R * .92 * Math.sin(a); d.mesh.visible = real && !!d.u.t.value && !F.clean; d.at(x, y - .06, TC[2] - .012); d.mesh.renderOrder = 3 + Math.round((3 - y) * 30); d.u.c.value.set(lw, lw * .98, lw * .94); });
    // 台上的老闆
    const k = st.K, pz = live ? inP(bt) : !!F.pause; if (live && pz !== st.was) { st.was = pz; if (pz) st.kw = t; } const talk = live ? (!pz && bt > 1 ? .5 + .5 * Math.sin(t * 7.5) * Math.sin(t * 2.3) : 0) : 0; if (live) { const c = AU.ctx ? AU.ctx.currentTime : 0; if (pz) { if (k.talk && k.talk.fake) k.talk = null; } else if (!k.talk && bt > 1) k.talk = { fake: 1, t0: c, d: 2 + Math.random() * 2, v: { m: Array.from({ length: 200 }, (_, i) => i % 2 ? Math.random() * .6 : Math.max(0, Math.sin(i * .9) * .5 + Math.random() * .5)) } }; k.look = pz ? [Math.sin(t * 1.3) * .6, -.45] : [0, -.35]; k.feel = pz ? .9 : .2; k.nd = talk * .05; } else { if (k.talk && k.talk.fake) k.talk = null; k.nd = (F.nod || 0) * .3; }
    st.P.forEach((p, i) => { const s = Math.sin(bt * PI * 2 / 2 + i * .8), d = s * .005, j = t - st.cl_ < .5 ? Math.abs(Math.sin((t - st.cl_) * 30)) * .006 : 0; (p.wo || (p.wo = new T.Vector3())).set(d, 0, j); p.rT = s * .022; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d, 0, 0)); });
    st.back.forEach((p, i) => { const s = Math.sin(bt * PI + i * 2); (p.wo || (p.wo = new T.Vector3())).set(s * .004, 0, 0); p.rT = s * .02; if (live && bt > 50 && Math.floor(bt) !== p.bb && Math.floor(bt) % 2 === i) { p.bb = Math.floor(bt); p.puff(.6); } });
    // 滿姨
    const mv = real && F.man !== undefined; st.M.h.mesh.visible = st.MB.mesh.visible = mv && !!st.mvW; st.mvW = mv; st.PL.mesh.visible = mv && !!st.PL.u.t.value; if (mv) {
      const dx = F.man - st.mx, dy = (F.dy || 0) - st.my, step = Math.sign(dx) * Math.min(Math.abs(dx), .80 * dt); st.mx += step; st.my += dy * ex * .4; const walk = cl(Math.abs(dx) * 8), sway = Math.sin(t * 9.5) * walk, hop = Math.abs(sway) * .014, yaw = F.yaw ?? cl(dx * 1.4, -.6, .6) * walk; st.yw = (st.yw || 0) + (yaw - (st.yw || 0)) * ex * .7;
      (st.M.wo || (st.M.wo = new T.Vector3())).set(st.mx, st.my, hop); st.M.yaw = st.M.yT = -st.yw; st.M.yv = 0; st.M.rT = sway * .03; st.MB.u.M.value.makeTranslation(MP[0] + st.mx, MP[1] + st.my, hop).multiply(_r.makeRotationZ(-st.yw * .8)).multiply(_m.makeTranslation(-MP[0], -MP[1], 0)); if (walk > .5 && t - (st.stepAt || 0) > .33) { st.stepAt = t; st.foot = st.foot ? 0 : 1; sfx('foot0' + st.foot, .12, 1.1); }
      st.PL.at(MP[0] + st.mx - st.yw * .15, MP[1] + st.my - .235, .70 + hop); st.PL.mesh.renderOrder = 3 + Math.round((3 - MP[1] - st.my) * 10) + 2; st.PL.u.c.value.set(lw, lw * .98, lw * .94);
    }
    if (st.ball && real) { const u = t - st.ball, o = plate(Q.set(KP[0] + .20, KP[1] - .25, 1.24 + .10 * sm(0, .4, u)), {}); im({ k: 'ball16', x: o.x, y: o.y, s: .040 * sm(0, .25, u), a: 1, r: (1 - sm(0, .5, u)) * -2 }); }
    // 睡著的鼓掌
    if (t - st.cl_ < .45 && real) { const e = Math.floor(t * 11) % 2; [...st.P, ...st.back].forEach((p, i) => { const bk = i > 3, x = bk ? (i === 4 ? -1.20 : 1.20) : XS[i], o = plate(Q.set(x, bk ? 1.42 : -.44, bk ? .86 : .80), {}); im({ k: (e + i) % 2 ? 'clapA16' : 'clapB16', x: o.x, y: o.y, s: bk ? .030 : .046, a: sm(.45, .25, t - st.cl_), r: Math.sin(t * 20 + i) * .06 }); }); im({ k: 'clap16', x: 0, y: .50, s: .070 * (1 + .1 * Math.sin(t * 36)), a: sm(.45, .2, t - st.cl_), r: Math.sin(t * 29) * .03 }); }
    if (!live || !real) return; const v = bt - 69.1; if (v > 0 && v < 2.4) im({ k: 'more16', x: 0, y: .50, s: .062 * (1 + .25 * Math.exp(-v * 6)), a: sm(0, .12, v) * sm(2.4, 1.9, v) });
  },
  onSw(g, n) { if (n.k === 0 || n.k === undefined) { this.to += Math.PI / 3; sfx('swish', .35, .8); } const o = plate(this.path(n.l, .8, Q), {}); emit({ k: 'white', x: o.x, y: o.y + .05, vx: (Math.random() - .5) * .2, vy: .15, g: .3, s: .006, life: .6, c: [1, .86, .5] }); },
  onMash(g, n, x, y) { this.cl_ = g.t; if (Math.random() < .75) sfx('clap1', .30, .9 + Math.random() * .4); emit({ k: 'white', x: (Math.random() - .5) * .8, y: -.15 + Math.random() * .2, vx: (Math.random() - .5) * .5, vy: .4 + Math.random() * .3, g: .8, s: .006 + Math.random() * .006, life: .8, c: [[1, .85, .4], [1, .5, .5], [1, 1, 1]][Math.floor(Math.random() * 3)] }); },
  ev: (g) => [[.8, () => g.ui.tip('一筆滑過去，<em>轉盤會轉</em>', 1.8)], [29.5, () => g.ui.tip('他停了：<em>一直點！鼓掌！</em>', 1.8)], [34.2, () => g.ui.say('kai_16b', 'kai')], [47, () => g.ui.zz(0)], [69.1, () => g.ui.say('kai_16c', 'kai')], [85, () => g.ui.zz(3)], [95, () => g.ui.zz(1)], [132.2, () => g.ui.say('kai_16e', 'kai')], [148, () => g.ui.zz(2)]],
});
