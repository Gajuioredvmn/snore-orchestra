// 第四十關 搶頭香：這一章學過的全部用上。門開的時候，沒有人醒著；掃地的阿姨插了第一炷香。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx, loadFx } from '../audio.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], WD = .64, DY = .62, MX = .02, MY = 1.72, AX = .50, AY = 2.35;
const GONG = [12, 20, 28, 36, 44, 52, 60, 68, 148, 156, 164, 172, 180, 198, 206, 214, 222, 230, 238], DRUM = [72, 186], TIME = [[40, '還有十分鐘'], [84, '還有五分鐘'], [146, '還有三分鐘'], [190, '最後一分鐘'], [238, '十、九、八…']]; // 跟 tour/s40.py 一樣
function art() {
  word('gong40', '鐺！', { font: 'DelaGothicOne', px: 120, c: '#fff6c8', c2: '#ffb42a', ol: '#5a2408', grow: .08 }); word('drum40', '咚咚咚！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#ff7a4a', ol: '#5a1008', grow: .07 });
  TIME.forEach((x, i) => word('time40_' + i, x[1], { font: 'Huninn', px: 76, c: '#fff6e0', c2: '#ffd070', ol: '#4a1410', rise: .03 })); word('jump40', '跨過去！', { font: 'Iansui', px: 70, c: '#ffffff', c2: '#a8e8ff', ol: '#10304a', rise: .04 });
}
export default (basic) => ({
  set: 's40', song: 40, spr: art, lanes: ['hpa', 'luo', 'jyz', 'zyu'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '搶頭香', mv: '第四十樂章', tune: '奧芬巴哈〈天堂與地獄〉', amb: 'hut', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'man' || k === 'ao' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.66, .48, 0], bpm: 150, mercy: .80,
  dreams: { hpa: ['hpa_40z'], jyz: ['jyz_40z'], zyu: ['zyu_40z'] },
  dreamRamp: (b) => sm(198, 204, b) * sm(500, 490, b),
  singer: (b, m) => m < 64 ? 1 : m < 69 ? 3 : m < 74 ? 2 : 0,
  init(st, set) {
    basic(st, set); loadFx('gong'); st.S = set; st.M = set.by.man; st.M0 = set.C.body_man; st.M1 = set.C.up_man; st.A = set.by.ao; st.AB = set.C.body_ao; st.D = [set.C.doorL, set.C.doorR]; st.film = null; st.op = 0; st.mx = MX; st.gt = -9; st.gi = -1; st.dr = -9; st.ti = -1; st.tt0 = -9; st.sk = 0; st.ju = { t: -9, l: 0 }; st.jp = [0, 0, 0, 0];
    for (const k of [st.M, st.A]) { k.wake = 1; k.lidT = .8; k.wT = 0; const p = k === st.M ? [MX, MY, 1.15] : [AX, AY, 1.15], inv = new T.Matrix4().copy(k.h.M0).invert(); k.h.pv = new T.Vector3(...p).applyMatrix4(inv); k.h.pv.y = -.9; }
  },
  onMash(g) { this.dr = this.tt; this.sk = Math.min(1.3, this.sk + .25); if (Math.random() < .7) sfx('boom0', .16, 1.4 + Math.random() * .3); for (let i = 0; i < 2; i++) emit({ k: 'puff', x: (Math.random() - .5) * .9, y: -.42, vx: (Math.random() - .5) * .2, vy: .05, g: 0, dr: 1, s: .012, s1: .04, r: Math.random() * 6, vr: .5, life: .8, a: .4, c: [.85, .8, .76] }); },
  onHit(g, n) { if (n.ty === 'fl') { this.ju = { t: this.tt, l: n.l }; this.jp[n.l] = 1; sfx('swish', .3, 1.2); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}; st.sk *= Math.exp(-dt * 2.6); st.jp = st.jp.map((v) => v * Math.exp(-dt * 4.5));
    // 門：往裡面開
    st.op += ((F.open ?? 0) - st.op) * (1 - Math.exp(-dt * 1.5)); const sh = play ? Math.sin(t * 46) * .010 * st.sk : 0; st.D.forEach((c, i) => { if (!c) return; const q = i ? 1 : -1; c.mesh.visible = real; c.u.M.value.copy(_a.makeTranslation(q * WD, DY, 0)).multiply(_b.makeRotationZ(-q * st.op * 1.42 + (st.op < .02 ? sh * q : 0))).multiply(_b.makeTranslation(-q * WD, -DY, 0)); });
    // 滿姨、敖葉
    const see = real && st.op > .03; { const m = st.M, up = !!F.pray; m.h.mesh.visible = see; if (st.M0) st.M0.mesh.visible = see && !up; if (st.M1) st.M1.mesh.visible = see && up; const to = F.mx ?? MX + .0, dx = to - st.mx; st.mx += Math.sign(dx) * Math.min(Math.abs(dx), .32 * dt); const wk = cl(Math.abs(dx) * 10), hop = Math.abs(Math.sin(t * 7)) * .010 * wk, sw = F.sweep ? Math.sin(t * 3.4) * .012 : 0, d = st.mx - MX + sw, bow = F.pray ? .05 + .10 * Math.max(0, Math.sin((t - (st.pt ||= t)) * 1.5)) : 0; if (!F.pray) st.pt = 0; (m.wo || (m.wo = new T.Vector3())).set(d, -bow * .25, hop - bow * .06); m.nd = (F.sweep ? .12 : .03) + bow * 1.6; m.rT = sw * 1.2; if (F.sweep) m.look = [Math.sin(t * .9) * .3, -.7]; _a.makeTranslation(d, 0, hop); for (const c of [st.M0, st.M1]) if (c) c.u.M.value.copy(_a); }
    { const a = st.A; a.h.mesh.visible = see && !!F.ao; if (st.AB) st.AB.mesh.visible = see && !!F.ao; a.rT = .02 * Math.sin(t * .8); a.nd = .03; if (F.ao) a.look = F.al || [-.8, -.1]; }
    // 鑼、鼓、倒數
    if (play) { GONG.forEach((b, i) => { if (bt >= b && bt < b + .8 && st.gi !== i) { st.gi = i; st.gt = t; sfx('gong', .7, .97); } }); TIME.forEach(([b], i) => { if (bt >= b && bt < b + 1 && st.ti !== i) { st.ti = i; st.tt0 = t; } }); } else if (!g) { st.gi = -1; st.ti = -1; }
    const ge = t - st.gt; st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI + i * .8), j = st.jp[i]; (p.wo || (p.wo = new T.Vector3())).set(0, 0, j * .05 + Math.abs(Math.sin(t * 22 + i)) * .010 * st.sk); p.rT = s * .022 + .05 * Math.exp(-ge * 6) * Math.sin(ge * 28 + i) + j * .25 * (i % 2 ? 1 : -1); if (!p.wake) p.nd = .05 + .03 * Math.abs(s); }); if (play) g.kick = Math.max(g.kick || 0, st.sk * .05);
    if (!real) return;
    if (ge < .9) { const o = plate(Q.set(-.30, -.28, .48), {}); im({ k: 'gong40', x: o.x - .01, y: o.y + .05 + ge * .03, s: .046 * (1 + .5 * Math.exp(-ge * 12)), a: sm(0, .03, ge) * sm(.9, .55, ge), r: Math.sin(t * 46) * .05 * Math.exp(-ge * 3) }); if (st.gr !== st.gt) { st.gr = st.gt; for (let i = 0; i < 2; i++) emit({ k: 'ring', x: o.x, y: o.y, s: .03, s1: .13 + i * .07, life: .5 + i * .15, a: .5, c: [1, .84, .4] }); } }
    { const u = t - st.dr; if (u < .4) im({ k: 'drum40', x: 0, y: .46, s: .066 * (1 + .10 * Math.sin(t * 30)), a: sm(.4, .2, u), r: Math.sin(t * 38) * .03 }); }
    { const u = t - st.tt0; if (u < 2 && st.ti >= 0) im({ k: 'time40_' + st.ti, x: 0, y: .64, s: .040, a: sm(0, .12, u) * sm(2, 1.6, u) }); }
    { const u = t - st.ju.t; if (u < .9) { const o = plate(st.P[st.ju.l].top(Q), {}); im({ k: 'jump40', x: cl(o.x, -.33, .33), y: o.y + .035, s: .030, a: sm(0, .05, u) * sm(.9, .6, u), r: st.ju.l % 2 ? .06 : -.06 }); } }
  },
  ev: (g) => [[8, () => g.ui.tip('鑼響，<em>兩指一起</em>', 1.5)], [66, () => g.ui.tip('擂鼓：<em>一直點</em>', 1.4)], [80, () => g.ui.tip('一個接一個，<em>從左到右</em>', 1.4)], [106, () => g.ui.say('luo_40b', 'luo')], [150, () => g.ui.zz(0)], [170, () => g.ui.zz(2)], [212, () => g.ui.zz(3)]],
});
