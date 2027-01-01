// 第四十七關 礦坑：燈關掉，只剩一盞頭燈；照到誰，就輪到誰。誰突然沒聲音，就一直點，把他搖起來。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _a = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], CART = [[30.5, 1], [70, -1], [108, 1], [152, -1], [196, 1], [236, -1]], SHAKE = [[88, 1], [172, 2]];
function art() {
  slot('dark47', 256, 256, (x) => { const g = x.createRadialGradient(0, 0, 9, 0, 0, 62); g.addColorStop(0, 'rgba(4,4,12,0)'); g.addColorStop(.42, 'rgba(4,4,12,.10)'); g.addColorStop(.72, 'rgba(4,4,12,.62)'); g.addColorStop(1, 'rgba(4,4,12,1)'); x.fillStyle = g; x.fillRect(-128, -128, 256, 256); });
  word('quiet47', '……', { font: 'Huninn', px: 76, c: '#dfe6f4', c2: '#8a9ac0', ol: '#10131f' }); word('shake47', '搖他！', { font: 'DelaGothicOne', px: 80, c: '#ffffff', c2: '#ffb040', ol: '#4a1a08', grow: .06 }); word('ok47', '……齁！', { font: 'DelaGothicOne', px: 76, c: '#fff6c8', c2: '#ffc050', ol: '#3a2208', grow: .10 });
}
export default (basic) => ({
  set: 's47', song: 47, spr: art, lanes: ['shk', 'mtn', 'kdo', 'dlg'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '礦坑', mv: '第四十七樂章', tune: '穆索斯基〈荒山之夜〉', amb: 'hut', ambG: .30, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [1.0, .06, 0], bpm: 168,
  dreams: { mtn: ['mtn_47z'], dlg: ['dlg_47z'] },
  dreamRamp: (b) => sm(178, 184, b) * sm(500, 490, b),
  singer: (b, m) => m < 62 ? 0 : m < 67 ? 1 : m < 73 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.CT = set.C.cart47; st.film = null; st.lx = 0; st.dk = 0; st.cx = -2.4; st.cg = null; st.sh = [0, 0, 0, 0]; st.okk = { t: -9, i: 0 }; st.ms = null; },
  run(st, d) { st.cg = { t: st.tt, d }; sfx('grind', .25, 1.1); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 頭燈：跟著下一個要唱的人
    let to = F.at ?? Math.sin(t * .5) * .8; if (live) { let n = null; for (const l of g.lanes) { if (l.hold) { n = l.hold; break; } for (let j = l.h; j < l.a.length; j++) { const q = l.a[j]; if (q.s) continue; if (!n || q.t < n.t) n = q; break; } } if (n) to = n.l < 4 ? XS[n.l] : 0; }
    st.lx += (to - st.lx) * (1 - Math.exp(-dt * (live ? 9 : 2.6)));
    // 台車
    if (play) for (const [b, d] of CART) if (bt > b - 1.6 && bt < b - 1 && (!st.cg || t - st.cg.t > 2)) st.run(st, d); if (st.CT) { const u = st.cg ? (t - st.cg.t) / 1.9 : 9, on = u < 1 && real; st.CT.mesh.visible = on; if (on) { const x = st.cg.d * mix(-2.1, 2.1, u); st.CT.u.M.value.copy(_a.makeTranslation(x, 0, Math.abs(Math.sin(u * 46)) * .004)); } }
    // 誰沒有聲音
    let who = F.quiet ?? -1, mash = 0; if (play) for (const [b, i] of SHAKE) { if (bt > b - 5 && bt < b + 4) who = i; if (bt > b - .1 && bt < b + 4) mash = 1; if (bt > b + 4 && bt < b + 4.5 && t - st.okk.t > 2) { st.okk = { t, i }; st.P[i].puff(1.2); } }
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * .9), q = i === who; st.sh[i] += ((q && mash ? 1 : 0) - st.sh[i]) * (1 - Math.exp(-dt * 12)); p.rT = s * (q ? .003 : .020) + Math.sin(t * 34) * .09 * st.sh[i]; if (!p.wake) p.nd = q ? .12 : .05 + .03 * Math.abs(s); });
    const dk = real ? (F.dark ?? (live ? .86 : st.dk)) * sm(.45, .8, L.wN.value + L.wL.value * .2) : 0; st.dk += (dk - st.dk) * (1 - Math.exp(-dt * 4)); if (!real) st.dk = 0;
    if (!real) return;
    if (st.dk > .02) { const o = plate(Q.set(st.lx, -.12, .66), {}), y2 = mash ? 1.25 : 1; im({ k: 'dark47', x: o.x, y: o.y, s: 2.45 * y2 * (1 + .012 * Math.sin(t * 3.1)), a: st.dk }); }
    { const c = st.dk; for (let i = 0; i < 4; i++) { const o = plate(st.P[i].at ? st.P[i].top(Q) : Q.set(XS[i], -.2, 1.02), {}), n = Math.exp(-Math.pow((st.lx - XS[i]) / .3, 2)); im({ k: 'dot', x: o.x, y: o.y - .020, s: .018 + .030 * n, a: (.14 + .5 * n) * c, c: [1, .92, .66] }); } if (Math.random() < dt * 6 * c) { const o = plate(Q.set(st.lx + (Math.random() - .5) * .5, -.5, .5 + Math.random() * .7), {}); emit({ k: 'dot', x: o.x, y: o.y, vx: (Math.random() - .5) * .03, vy: .01, g: 0, s: .0024, life: 1.8, a: .5, c: [1, .95, .8] }); } }
    if (who >= 0) { const o = plate(st.P[who].top(Q), {}); im({ k: mash ? 'shake47' : 'quiet47', x: cl(o.x, -.34, .34), y: o.y + .045, s: mash ? .046 * (1 + .10 * Math.sin(t * 22)) : .034, a: .95, r: mash ? Math.sin(t * 30) * .05 : 0 }); }
    { const u = t - st.okk.t; if (u < 1.1) { const o = plate(st.P[st.okk.i].top(Q), {}); im({ k: 'ok47', x: cl(o.x, -.32, .32), y: o.y + .045 + u * .012, s: .042 * (1 + .6 * Math.exp(-u * 12)), a: sm(0, .03, u) * sm(1.1, .8, u) }); } }
  },
  ev: (g) => [[12, () => g.ui.tip('頭燈照到誰，<em>就輪到誰</em>', 1.8)], [27, () => g.ui.tip('台車來了，<em>跟著滑</em>', 1.5)], [46, () => g.ui.zz(0)], [84, () => g.ui.tip('他沒有聲音了。<em>一直點，搖他</em>', 2)], [118, () => g.ui.zz(3)], [140, () => g.ui.zz(0)], [168.4, () => g.ui.tip('又一個！<em>搖他！</em>', 1.5)], [206, () => g.ui.zz(1)], [244, () => g.ui.zz(3)]],
});
