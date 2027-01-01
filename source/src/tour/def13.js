// 第十三關 深夜辦公室：掃地機器人一台變兩台、兩台變滿地，撞到誰的椅子，就把它撥開。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Board } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const XS = [-.830, -.277, .277, .830], N = 12, W = .60, H = W * 300 / 480, MP = [0, 1.45], AP = [1.52, 2.62];
const DOCK = (i) => [-1.72 + .36 * (i % 5), 3.60 - .05 * Math.floor(i / 5), i >= 5 ? .16 * Math.floor(i / 5) : 0];
// 第幾拍以後，地上有幾台
const COUNT = [[0, 1], [30, 2], [64, 3], [80, 5], [108, 7], [134, 2], [143, 4], [152, 8], [180, 10], [196, 12]];
const r1 = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const P0 = (i, t) => [Math.sin(t * (.34 + .10 * r1(i, 1)) + i * 2.1) * (1.02 - .12 * r1(i, 2)), -.80 - .26 * r1(i, 3) + Math.sin(t * (.26 + .09 * r1(i, 4)) + i) * .05];
function art() {
  word('bump13', '叩！', { font: 'DelaGothicOne', px: 96, c: '#ffffff', c2: '#ffb14a', ol: '#3a1a08', grow: .06 });
  word('beep13', '嗶——', { font: 'DelaGothicOne', px: 96, c: '#eafffb', c2: '#58e0cc', ol: '#0c2f3a', grow: .04 });
  slot('rice13', 120, 112, (x) => { x.lineJoin = 'round'; x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(0, 46, 46, 8, 0, 0, 7); x.fill(); const g = x.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e6e2d6'); x.fillStyle = g; x.beginPath(); x.moveTo(-8, -46); x.quadraticCurveTo(0, -54, 8, -46); x.lineTo(50, 30); x.quadraticCurveTo(54, 46, 38, 46); x.lineTo(-38, 46); x.quadraticCurveTo(-54, 46, -50, 30); x.closePath(); x.fill(); x.fillStyle = '#20302a'; x.beginPath(); x.roundRect(-20, 8, 40, 38, 5); x.fill(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-30, 16); x.lineTo(-8, -28); x.stroke(); });
  for (const [, n] of COUNT) if (n > 1) word('n13_' + n, n + ' 台', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffd08a', ol: '#3a2008', grow: .03 });
}
export default (basic) => ({
  set: 's13', song: 13, spr: art, lanes: ['gong', 'jia', 'mei', 'qian'], tx: [-.38, -.13, .13, .38], co: [0, .05], ly: -.08,
  name: '深夜辦公室', mv: '第十三樂章', tune: '杜卡〈魔法師的弟子〉', amb: 'lib', ambG: .4, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'man' || k === 'ao' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.55, .80, 0], bpm: 104,
  dreams: { gong: ['gong_13z'], jia: ['jia_13z'], qian: ['qian_13z'] },
  dreamRamp: (b) => sm(150, 156, b) * sm(300, 290, b),
  singer: (b, m) => m < 72 ? 1 : m < 78 ? 0 : m < 84 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.CJ = set.C.coat_jia; st.M = set.by.man; st.MB = set.C.body_man; st.A = set.by.ao; st.AB = set.C.body_ao; st.film = null; st.slip = .06; st.num = 1; st.numAt = -9; st.home = 0;
    for (const p of [st.M, st.A]) { p.wake = 1; p.lidT = .8; p.wT = 0; p.h.mesh.visible = false; } st.MB.mesh.visible = st.AB.mesh.visible = false; st.mx = 2.6; st.my = 0;
    st.B = Array.from({ length: N }, (_, i) => ({ b: new Board(W, H), x: (i % 2 ? 1 : -1) * (1.5 + .2 * i), y: -1.0, vx: 0, vy: 0, hit: -9, r: 0, i })); st.tex = {};
    Promise.all(['on', 'hit', 'off'].map(async (k) => { const t = new Board(.1, .1); await t.load(`a/bot_${k}.webp`); scene.remove(t.mesh); st.tex[k] = t.u.t.value; })).catch(() => {});
    const inv = new T.Matrix4().copy(st.M.h.M0).invert(); st.M.h.pv = new T.Vector3(MP[0], MP[1], 1.0).applyMatrix4(inv); st.M.h.pv.y = -.9;
  },
  tick(st, t, dt, bt, g) {
    const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, PI = Math.PI, F = st.film || {};
    st.P.forEach((p, i) => { const s = Math.sin(bt * PI / 3 + i * .7), d = s * .004; (p.wo || (p.wo = new T.Vector3())).set(d, 0, 0); p.rT = s * .018; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d, 0, 0)); });
    if (st.CJ) { st.CJ.mesh.visible = real; st.CJ.u.M.value.makeTranslation(0, .05 * st.slip / .06, -st.slip + .002 * Math.sin(t * 1.4)); }
    // 滿姨、敖葉：只在結局出現
    const mv = real && F.man !== undefined, ex = 1 - Math.exp(-dt * 9); st.M.h.mesh.visible = st.MB.mesh.visible = mv && !!st.mvW; st.mvW = mv; if (mv) {
      const dx = F.man - st.mx, step = Math.sign(dx) * Math.min(Math.abs(dx), .85 * dt); st.mx += step; const walk = cl(Math.abs(dx) * 8), sway = Math.sin(t * 9.5) * walk, hop = Math.abs(sway) * .014, yaw = cl(dx * 1.4, -.6, .6) * walk; st.myaw = (st.myaw || 0) + (yaw - (st.myaw || 0)) * ex; st.my += ((F.dy || 0) - st.my) * ex * .5;
      (st.M.wo || (st.M.wo = new T.Vector3())).set(st.mx, st.my, hop); st.M.yaw = st.M.yT = -st.myaw; st.M.yv = 0; st.M.rT = sway * .03; st.MB.u.M.value.makeTranslation(MP[0] + st.mx, MP[1] + st.my, hop).multiply(_r.makeRotationZ(-st.myaw * .8)).multiply(_m.makeTranslation(-MP[0], -MP[1], 0)); if (walk > .5 && t - (st.stepAt || 0) > .33) { st.stepAt = t; st.foot = st.foot ? 0 : 1; sfx('foot0' + st.foot, .12, 1.1); }
    }
    const av = real && F.ao !== undefined; st.A.h.mesh.visible = st.AB.mesh.visible = av && !!st.avW; st.avW = av; if (av) { st.ax = (st.ax ?? .1) + (F.ao - (st.ax ?? .1)) * ex * .6; (st.A.wo || (st.A.wo = new T.Vector3())).set(st.ax, 0, 0); st.AB.u.M.value.makeTranslation(st.ax, 0, 0); } else st.ax = -.30;
    // 機器人：平常自己亂跑；有紫羊要到，就衝去撞那張椅子
    let n = F.bots ?? 1; if (live) { for (const [b, c] of COUNT) if (bt >= b) n = c; if (n !== st.num) { if (n > st.num) { st.numAt = t; sfx('tick2', .5, 1.5); } st.num = n; } }
    const still = live ? sm(131.2, 131.8, bt) * sm(134.4, 133.6, bt) : F.still || 0, run = 1 - still;
    st.clk = (st.clk || 0) + dt * run * (live ? .8 + .9 * bt / 214 : .8);
    const want = []; if (g && !g.dead) for (const l of g.lanes) for (let j = l.h; j < l.a.length; j++) { const q = l.a[j], r = q.t - t; if (r > 1.3) break; if (q.ty === 'fl' && !q.s && r > -.2) want.push([q, r]); }
    const busy = new Set(); for (const [q, r] of want) { let k = q.bot; if (k === undefined) { const dir = q.k === 3 ? 1 : -1, tx = XS[q.l] - dir * .30; k = st.B.filter((b) => b.i < Math.max(n, 1) && !busy.has(b.i) && !b.task).sort((a, b) => Math.hypot(a.x - tx, a.y + .8) - Math.hypot(b.x - tx, b.y + .8))[0]?.i; if (k === undefined) continue; q.bot = k; st.B[k].task = q; st.B[k].from = [st.B[k].x, st.B[k].y, r]; } busy.add(k); }
    for (const b of st.B) {
      let x, y, z = 0; const q = b.task; if (q && (q.s === 2 || q.s === 1)) { if (q.s === 1) { const d = q.k === 3 ? 1 : -1; b.vx = d * 3.4; b.vy = -.2; b.spin = d * 7; } b.task = null; }
      if (b.task) { const r = b.task.t - t, dir = b.task.k === 3 ? 1 : -1, tx = XS[b.task.l] - dir * .20, ty = -.76, u = cl(1 - (r - .12) / Math.max(.3, b.from[2] - .12)), e = u * u * (3 - 2 * u), bounce = r < .12 ? Math.abs(Math.sin((.12 - r) * 16)) * .05 : 0; b.x = mix(b.from[0], tx, e) - dir * bounce; b.y = mix(b.from[1], ty, e); if (r < .12 && !b.task.bumped) { b.task.bumped = 1; b.hit = t; if (live || g?.mini) { sfx('knock', .35, 1.5); st.P[b.task.l].kv -= .35; } } b.r = Math.sin(t * 22) * .05 * (r < .12 ? 1 : 0); }
      else {
        const [px, py] = P0(b.i, st.clk), on = b.i < n, hx = on ? px : (b.i % 2 ? 1 : -1) * 2.1, hy = on ? py : -1.0; b.vx *= Math.exp(-dt * 2.6); b.vy *= Math.exp(-dt * 2.6); const k = Math.abs(b.vx) > .6 ? 0 : 1 - Math.exp(-dt * 1.6 * (F.still ? 0 : 1)); b.x = cl(b.x + b.vx * dt, -2.2, 2.2); b.y = cl(b.y + b.vy * dt, -1.3, -.74); if (!still) { b.x += (hx - b.x) * k; b.y += (hy - b.y) * k; } b.spin = (b.spin || 0) * Math.exp(-dt * 2); b.r = b.spin * .05;
      }
      const docked = F.home > b.i, held = F.hold === b.i && mv; x = b.x; y = b.y; if (docked) [x, y, z] = DOCK(b.i); if (held) { x = st.mx + MP[0]; y = MP[1] + st.my - .33; z = .70 + .01 * Math.sin(t * 9); }
      const face = F.off && !docked ? 'off' : t - b.hit < .7 || b.task ? 'hit' : docked ? 'on' : still > .5 || F.still ? 'off' : 'on', tx = st.tex[face]; b.b.mesh.visible = real && !!tx && (b.i < Math.max(n, F.home || 0) || Math.abs(x) < 1.9); if (!tx) continue; b.b.u.t.value = tx; const s = docked ? .72 : 1; b.b.at(x, y - .18, z - .03, s, b.r); b.b.mesh.renderOrder = 3 + Math.round((3 - y) * 10); const w = L.wN.value * .55 + L.wL.value * .70 + L.wM.value * .95; b.b.u.c.value.set(w * .97, w * .98, w * 1.04);
      if (b.task && real) { const r = b.task.t - t; if (r < .12 && r > -.2) { const o = plate(Q.set(x, y - .18, .22), {}); im({ k: 'bump13', x: cl(o.x, -.38, .38), y: o.y + .03, s: .046 * (1 + .2 * Math.sin(t * 30)), a: .95 }); } }
    }
    if (st.rice && real) { const o = plate(Q.set(1.20, 2.55, 1.12), {}), ox = o.x, oy = o.y; im({ k: 'rice13', x: ox, y: oy + .008, s: .026, a: 1 }); for (let i = 0; i < 2; i++) { const u = (t * .5 + i * .5) % 1; im({ k: 'dot', x: ox + Math.sin(t * 2 + i * 3) * .008, y: oy + .03 + u * .06, s: .02 + .03 * u, a: .18 * (1 - u), c: [1, 1, 1] }); } }
    if (!live || !real) return;
    const u = t - st.numAt; if (u < 1.5 && st.num > 1) im({ k: 'n13_' + st.num, x: 0, y: -.52, s: .066 * (1 + .25 * Math.exp(-u * 8)), a: sm(0, .12, u) * sm(1.5, 1.1, u) });
    const v = bt - 133.5; if (v > 0 && v < 2) im({ k: 'beep13', x: 0, y: -.42, s: .090 * (1 + .3 * Math.exp(-v * 5)), a: sm(0, .15, v) * sm(2, 1.4, v) });
  },
  onFlick(g, n, D) { sfx('swish', .5, 1.2); g.kick = Math.max(g.kick || 0, .25); const o = plate(Q.set(XS[n.l], -.95, .08), {}); for (let i = 0; i < 4; i++) emit({ k: 'white', x: o.x, y: o.y, vx: (D?.[0] || 1) * -(.1 + Math.random() * .2), vy: .05 + Math.random() * .1, g: .2, s: .006 + Math.random() * .006, life: .5, c: [.9, .92, 1] }); },
  ev: (g) => [[3.2, () => g.ui.say('rob_13a')], [13.4, () => g.ui.tip('機器人來了，<em>照箭頭撥開</em>', 1.8)], [26, () => g.ui.zz(0)], [48, () => g.ui.zz(1)], [70, () => g.ui.zz(2)], [84, () => g.ui.say('rob_13b')], [100, () => g.ui.zz(3)], [122, () => g.ui.zz(0)], [133.3, () => sfx('ring', .18, 1.8)], [160, () => g.ui.zz(1)], [190, () => g.ui.zz(2)]],
});
