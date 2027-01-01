// 第三十七關 辦桌喜宴：有人在台上講話，就小聲打；范統把菜舉過來，就全部一起大聲。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const DISH = [20, 84, 180, 196], TALK = [[51, 83], [115, 178]], CLAP = [60, 68, 76, 80, 124, 132, 144, 156, 164, 172], FY = .72, SP = [-.62, 1.95]; // 跟 tour/s37.py 一樣
const DX = [-.53, -.01, .50, -.01], DY = [-.70, -.82, -.70, -.52], SAY = ['簡單講兩句', '再補充一點', '謝謝，謝謝', '還有還有', '最後一點點', '我記得那年'];
const CF = [[1, .45, .55], [1, .85, .35], [.55, .85, .75], [1, 1, 1], [.55, .65, 1]];
function art() {
  word('serve37', '上菜！', { font: 'DelaGothicOne', px: 120, c: '#ffffff', c2: '#ffb03a', ol: '#5a1408', grow: .08 }); word('cl37', '啪啪', { font: 'Iansui', px: 76, c: '#ffffff', c2: '#ffd0a0', ol: '#4a1a10', rise: .04 });
  SAY.forEach((t, i) => word('say37_' + i, t, { font: 'Iansui', px: 54, c: '#fff8ea', c2: '#ffe0b0', ol: '#4a1a14', rise: .03 }));
}
export default (basic) => ({
  set: 's37', song: 37, spr: art, lanes: ['hail', 'yuon', 'yung', 'mos'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '辦桌喜宴', mv: '第三十七樂章', tune: '孟德爾頌〈婚禮進行曲〉', amb: 'cine', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'mew' || k === 'fan' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.42, .74, 0], bpm: 132,
  dreams: { yuon: ['yuon_37z'], yung: ['yung_37z'], mos: ['mos_37z'] },
  dreamRamp: (b) => sm(196, 201, b) * sm(400, 390, b),
  singer: (b, m) => m < 66 ? 0 : m < 72 ? 1 : m < 78 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.M = set.by.mew; st.MB = set.C.body_mew; st.F = set.by.fan; st.FB = set.C.body_fan; st.D = [0, 1, 2, 3].map((i) => set.C['dish' + i]); st.film = null; st.fx = 1.9; st.on = [0, 0, 0, 0]; st.sv = -9; st.cp = -9; st.sy = 0; st.st_ = -9; st.ci = -1; st.di = -1;
    for (const k of [st.M, st.F]) { k.wake = 1; k.lidT = .8; k.wT = 0; } for (const [k, p] of [[st.M, [...SP, .9]], [st.F, [0, FY, 1]]]) { const inv = new T.Matrix4().copy(k.h.M0).invert(); k.h.pv = new T.Vector3(...p).applyMatrix4(inv); k.h.pv.y = -.9; }
  },
  burst(st, n = 26) { for (let i = 0; i < n; i++) { const x = (Math.random() - .5) * .9; emit({ k: 'white', x, y: .62 + Math.random() * .12, vx: (Math.random() - .5) * .2, vy: -.05 - Math.random() * .12, g: -.05, dr: .5, s: .007 + Math.random() * .006, r: Math.random() * 6, vr: (Math.random() - .5) * 8, life: 2.4, a: .95, c: CF[i % 5] }); } },
  onMash(g, n, x, y) { if (Math.random() < .6) this.burst(this, 3); if (Math.random() < .5) sfx('clap1', .25, .9 + Math.random() * .5); this.vol = Math.min(1.2, (this.vol || 0) + .2); },
  onMashEnd(g, n, r) { if (r >= 1) { this.burst(this, 30); sfx('gold', .4); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}; st.vol = (st.vol || 0) * Math.exp(-dt * 2);
    // 范統送菜
    let to = 1.95; if (play) { DISH.forEach((b, i) => { const r = bt - b; if (r > -6 && r < 1.6) to = DX[i] * .4; else if (r >= 1.6 && r < 9) to = -1.95; if (r >= .1 && st.di < i) { st.di = i; st.sv = t; } st.on[i] = r > 1.5 ? 1 : 0; }); } else if (F.fan !== undefined) to = F.fan; if (F.dish !== undefined) st.on = st.on.map((_, i) => i < F.dish ? 1 : 0); if (!play && !g) st.di = -1;
    if (st.fx < -1.9 && to > 0) st.fx = 1.95; const dx = to - st.fx, sp = Math.min(Math.abs(dx), .95 * dt); st.fx += Math.sign(dx) * sp; const wk = cl(Math.abs(dx) * 8), sw = Math.sin(t * 10) * wk, hop = Math.abs(sw) * .016, yaw = cl(dx * 2, -.5, .5) * wk, f = st.F, vis = real && Math.abs(st.fx) < 1.85; f.h.mesh.visible = vis; if (st.FB) { st.FB.mesh.visible = vis; st.FB.u.M.value.copy(_a.makeTranslation(st.fx, FY, hop)).multiply(_b.makeRotationZ(-yaw)).multiply(_b.makeTranslation(0, -FY, 0)); } (f.wo || (f.wo = new T.Vector3())).set(st.fx, 0, hop); f.yaw = f.yT = -yaw; f.yv = 0; f.rT = sw * .03; f.feel = .7;
    st.D.forEach((c, i) => { if (!c) return; c.mesh.visible = real && !!st.on[i]; if (st.on[i] && !(st.ow || (st.ow = [0, 0, 0, 0]))[i]) { st.ow[i] = t; if (real && play) sfx('tock', .25, .8); } if (!st.on[i] && st.ow) st.ow[i] = 0; const e = t - (st.ow?.[i] || -9); c.u.M.value.copy(_a.makeTranslation(0, 0, .09 * Math.exp(-e * 7) * Math.abs(Math.cos(e * 14)))); if (real && st.on[i] && Math.random() < dt * 1.6) { const o = plate(Q.set(DX[i] + (Math.random() - .5) * .1, DY[i], .80), {}); emit({ k: 'puff', x: o.x, y: o.y, vx: (Math.random() - .5) * .02, vy: .06, g: -.01, dr: .4, s: .008, s1: .03, r: Math.random() * 6, vr: .3, life: 1.4, a: .22, fi: .3, c: [1, .98, .94] }); } });
    // 梅完
    const m = st.M, talk = play ? TALK.some(([a, b]) => bt > a && bt < b) : !!F.talk; m.h.mesh.visible = real; if (st.MB) st.MB.mesh.visible = real; const s0 = Math.sin(t * 1.3) * .012, ty = talk ? Math.sin(t * 5.2) * .03 + Math.sin(t * 2.1) * .05 : .01 * Math.sin(t); m.yT = ty * 1.6; m.rT = ty * .5; m.nd = talk ? .04 * Math.sin(t * 6.4) : .03; m.feel = .8; if (talk) m.puff?.(.25 + .25 * Math.abs(Math.sin(t * 7))); if (!F.keep) m.look = [Math.sin(t * .8) * .7, -.1]; if (st.MB) st.MB.u.M.value.copy(_a.makeTranslation(s0 * .2, 0, 0)); (m.wo || (m.wo = new T.Vector3())).set(s0 * .2, 0, 0);
    if (talk && t - st.st_ > 2.6) { st.st_ = t; st.sy = (st.sy + 1) % SAY.length; }
    if (play) CLAP.forEach((b, i) => { if (bt > b && bt < b + 1 && st.ci !== i) { st.ci = i; st.cp = t; } });
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * .8), c = t - st.cp; p.rT = s * .018 + (i === 1 ? .03 : i === 2 ? -.03 : 0) + .05 * Math.exp(-c * 6) * Math.sin(c * 28) * (i % 2 ? 1 : -1); if (!p.wake) p.nd = .05 + .03 * Math.abs(Math.sin(bt * Math.PI)) * (talk ? .3 : 1); });
    if (!real) return;
    { const u = t - st.st_; if (talk && u < 2.3) { const o = plate(m.top(Q), {}); im({ k: 'say37_' + st.sy, x: cl(o.x - .02, -.30, .3), y: o.y + .032, s: .027, a: sm(0, .12, u) * sm(2.3, 1.9, u), r: -.03 }); } }
    { const u = t - st.sv; if (u < 1.3) im({ k: 'serve37', x: 0, y: .50, s: .074 * (1 + .4 * Math.exp(-u * 11)), a: sm(0, .04, u) * sm(1.3, .95, u), r: Math.sin(t * 40) * .03 * sm(.7, 0, u) }); }
    { const u = t - st.cp; if (u < .8) for (const q of [-1, 1]) im({ k: 'cl37', x: q * .27, y: -.02 + u * .03, s: .028, a: sm(0, .04, u) * sm(.8, .5, u), r: q * .12 }); }
  },
  ev: (g) => [[14, () => g.ui.tip('上菜了：<em>一直點</em>，越大聲越好', 1.8)], [50, () => g.ui.say('mew_37b', 'mew')], [57, () => g.ui.tip('講完一段，<em>兩指一起鼓掌</em>', 1.6)], [74, () => g.ui.zz(1)], [114, () => g.ui.say('mew_37c', 'mew')], [136, () => g.ui.zz(2)], [150, () => g.ui.zz(3)], [166, () => g.ui.say('mew_37d', 'mew')]],
});
