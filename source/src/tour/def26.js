// 第二十六關 理髮店：頭一睡就歪，剪刀落下之前撥回來；林太太的嘴和手都不會停。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], LY = .80;
function art() {
  word('ok26', '扶正！', { font: 'DelaGothicOne', px: 80, c: '#ffffff', c2: '#8fe0c8', ol: '#123a34', grow: .05 });
  word('no26', '剪歪了…', { font: 'Iansui', px: 70, c: '#ffe0e0', c2: '#ff9a9a', ol: '#3a1018', rise: .05 });
  for (const [k, a] of [['sci26a', .42], ['sci26b', .06]]) slot(k, 150, 190, (x) => { // 剪刀：刀尖朝上
    for (const q of [-1, 1]) { x.save(); x.rotate(q * a); const g = x.createLinearGradient(-10, 0, 10, 0); g.addColorStop(0, '#f6fafe'); g.addColorStop(1, '#a8b6c6'); x.fillStyle = g; x.strokeStyle = '#4a5668'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-9, 10); x.lineTo(q * 3, -84); x.lineTo(9, 10); x.closePath(); x.fill(); x.stroke(); x.strokeStyle = '#8a1c18'; x.lineWidth = 15; x.beginPath(); x.ellipse(q * -13, 50, 17, 22, 0, 0, 7); x.stroke(); x.strokeStyle = '#e2483d'; x.lineWidth = 10; x.beginPath(); x.ellipse(q * -13, 50, 17, 22, 0, 0, 7); x.stroke(); x.restore(); } x.fillStyle = '#5a6678'; x.beginPath(); x.arc(0, 6, 6, 0, 7); x.fill();
  });
}
export default (basic) => ({
  set: 's26', song: 26, spr: art, lanes: ['tuf', 'tjn', 'lhi', 'dai'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '理髮店', mv: '第二十六樂章', tune: '羅西尼〈塞維亞理髮師〉序曲', amb: 'store', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'lin' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.52, .66, 0], bpm: 154, mercy: .76,
  dreams: { tjn: ['tjn_26z'], lhi: ['lhi_26z'], dai: ['dai_26z'] },
  dreamRamp: (b) => sm(224, 229, b) * sm(400, 390, b),
  singer: (b, m) => m < 56 ? 3 : m < 63 ? 0 : m < 70 ? 1 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.W = set.by.lin; st.WB = set.C.body_lin; st.film = null; st.tl = [0, 0, 0, 0]; st.tv = [0, 0, 0, 0]; st.bad = [-9, -9, -9, -9]; st.sn = { t: -9, l: 1 }; st.mx = 0; st.sl_ = -1;
    st.W.wake = 1; st.W.lidT = .9; st.W.wT = 0; st.W.look = [0, -.3]; for (const p of st.P) p.h.mesh.visible = true;
  },
  snip(st, t, l, ok) { st.sn = { t, l, ok }; sfx('snap', .30, 1.5 + Math.random() * .2); const o = plate(st.P[l].top(Q), {}); for (let i = 0; i < (ok ? 7 : 16); i++) emit({ k: 'dash', x: o.x + (Math.random() - .5) * .10, y: o.y - .01, vx: (Math.random() - .5) * .28, vy: .10 + Math.random() * .2, g: .8, dr: .8, s: .004 + Math.random() * .005, r: Math.random() * 6, vr: (Math.random() - .5) * 9, life: .9, c: [[.25, .2, .22], [.45, .28, .24], [.16, .15, .2], [.8, .8, .8]][l] }); },
  onHit(g, n, q) { if (n.ty !== 'fl') return; this.snip(this, this.tt, n.l, 1); this.tv[n.l] = (n.k === 2 ? 1 : -1) * 5.2; },
  onMiss(g, n) { if (!n || n.ty !== 'fl') return; this.bad[n.l] = this.tt; this.snip(this, this.tt, n.l, 0); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 下一次誰的頭要歪
    const go = [0, 0, 0, 0]; let nx = null; if (live) g.lanes.forEach((l, i) => { for (let j = l.h; j < l.a.length; j++) { const q = l.a[j], r = q.t - t; if (r > 2.2) break; if (q.ty !== 'fl' || q.s) continue; go[i] = (q.k === 2 ? -1 : 1) * sm(1.5, .35, r); if (!nx || q.t < nx.t) nx = q; break; } });
    if (F.tilt) F.tilt.forEach((v, i) => { go[i] = v; }); st.bad.forEach((b, i) => { if (t - b < 1.1) go[i] = (i % 2 ? 1 : -1) * .7; });
    st.P.forEach((p, i) => {
      st.tv[i] += ((go[i] - st.tl[i]) * 90 - st.tv[i] * 13) * dt; st.tl[i] += st.tv[i] * dt; const a = cl(st.tl[i], -1.15, 1.15), s = Math.sin(bt * Math.PI + i * .8), d = s * .003 - a * .075;
      (p.wo || (p.wo = new T.Vector3())).set(d, 0, -Math.abs(a) * .030); p.rT = a * .40 + s * .016; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(s * .0015, 0, 0));
    });
    // 林太太走到下一個要歪的人後面
    const w = st.W, hide = !!F.sit, to = F.mx ?? (nx ? XS[nx.l] * .92 + (nx.l < 2 ? .13 : -.13) : play ? Math.sin(t * .35) * .5 : 0), dx = to - st.mx, sp = Math.min(Math.abs(dx), 1.5 * dt); st.mx += Math.sign(dx) * sp; const wk = cl(Math.abs(dx) * 8), hop = Math.abs(Math.sin(t * 9)) * .012 * wk; w.h.mesh.visible = !!real; if (st.WB) { st.WB.mesh.visible = !!real && !hide; st.WB.u.M.value.copy(_m.makeTranslation(st.mx, 0, hop)); }
    if (hide) { const h0 = w.h.M0.elements, h1 = st.P[1].h.M0.elements; (w.wo || (w.wo = new T.Vector3())).set(h1[12] - h0[12], h1[13] - h0[13], h1[14] - h0[14]); w.rT = F.roll || 0; } else { (w.wo || (w.wo = new T.Vector3())).set(st.mx, 0, hop); w.rT = Math.sin(t * 9) * .03 * wk; if (w.wake) { w.look = [nx ? cl((XS[nx.l] - st.mx) * 2, -.5, .5) : Math.sin(t) * .3, -.45]; w.nd = .04 + .03 * Math.sin(t * 6.5); } }
    for (const i of [0, 1, 2, 3]) { const on = !(F.gone && (F.gone === 2 || i === 1)); st.P[i].h.mesh.visible = !!real && on || L.wD.value > .5; if (st.C4[i]) st.C4[i].mesh.visible = (!!real || L.wD.value > .5) && (on || i === 1); }
    if (!real) return;
    // 剪刀：跟著下一個人，拍子上合起來
    const s = st.sn, u = t - s.t, l = nx ? nx.l : s.l, r = nx ? nx.t - t : 9; if (live || u < .5) { const k = u < .5 ? s.l : l; if (u < .5 || r < 1.3) { const o = plate(st.P[k].top(Q), {}), a = u < .5 ? sm(.5, .3, u) : sm(1.3, 1.0, r), cut = u < .12 || (u > .5 && Math.sin(t * 16) > .55); im({ k: cut ? 'sci26b' : 'sci26a', x: o.x + .055, y: o.y + .050 - (u < .12 ? .012 : 0), s: .050, r: .55, a }); if (u < .6) im({ k: s.ok ? 'ok26' : 'no26', x: o.x, y: o.y + .115, s: .036, a: sm(0, .05, u) * sm(.6, .4, u) }); } }
  },
  ev: (g) => [[3.2, () => g.ui.say('lin_26b', 'lin')], [9.6, () => g.ui.tip('頭歪了，<em>撥回來</em>', 1.8)], [33, () => g.ui.say('lin_26c', 'lin')], [64, () => g.ui.say('lin_26d', 'lin')], [90, () => g.ui.zz(0)], [110, () => g.ui.say('lin_26e', 'lin')], [134, () => g.ui.say('lin_26f', 'lin')], [166, () => g.ui.zz(3)], [205, () => g.ui.zz(1)], [221, () => g.ui.say('lin_26g', 'lin')], [246, () => g.ui.zz(2)]],
});
