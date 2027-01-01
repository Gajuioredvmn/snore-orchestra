// 第二十七關 視障按摩：長音是師傅的手按下去，放開的那一下剛好是痛點；快板是兩手輪流敲。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], LY = .74;
function art() {
  word('ow27', '痛！', { font: 'DelaGothicOne', px: 100, c: '#ffffff', c2: '#ff7a5a', ol: '#3a1010', grow: .07 });
  word('ah27', '啊～', { font: 'Iansui', px: 76, c: '#fff6dc', c2: '#ffcf8a', ol: '#3a2410', rise: .05 });
  slot('hand27', 130, 130, (x) => { // 從肩膀後面伸過來的手，拇指在後
    x.lineJoin = 'round'; const g = x.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, '#f4c8a0'); g.addColorStop(1, '#dea274'); x.fillStyle = g; x.strokeStyle = 'rgba(110,60,36,.6)'; x.lineWidth = 4; x.beginPath(); x.roundRect(-46, -56, 92, 46, 20); x.fill(); x.stroke(); for (let i = 0; i < 4; i++) { const h = [52, 62, 60, 48][i]; x.beginPath(); x.roundRect(-46 + i * 23, -34, 23, h, 11); x.fill(); x.stroke(); } x.fillStyle = 'rgba(255,240,224,.7)'; for (let i = 0; i < 4; i++) { x.beginPath(); x.roundRect(-40 + i * 23, [4, 14, 12, 0][i], 11, 9, 4); x.fill(); }
  });
}
export default (basic) => ({
  set: 's27', song: 27, spr: art, lanes: ['jch', 'jpn', 'wso', 'fan'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '視障按摩', mv: '第二十七樂章', tune: '蒙悌〈查爾達斯舞曲〉', amb: 'home', ambG: .4, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'hto' || k === 'ao' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, -1], bl: .5, rm: .52, fab: () => 1 },
  light: [.60, .62, 0], bpm: 104,
  dreams: { jch: ['jch_27z'], jpn: ['jpn_27z'], wso: ['wso_27z'] },
  dreamRamp: (b) => sm(148, 153, b) * sm(300, 290, b),
  singer: (b, m) => m < 60 ? 3 : m < 66 ? 0 : m < 73 ? 1 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.W = set.by.hto; st.WB = set.C.body_hto; st.O = set.by.ao; st.OB = set.C.body_ao; st.film = null; st.mx = 0; st.pr = [0, 0, 0, 0]; st.ow = [-9, -9, -9, -9]; st.tp = [-9, -9, -9, -9]; st.stm = 0; st.was = [0, 0, 0, 0];
    st.W.wake = 0; st.W.lidT = 0; st.W.wT = 0; st.O.wake = 1; st.O.lidT = .8; st.O.wT = 0; st.O.look = [.4, -.1];
  },
  onHit(g, n, q) { if (n.ty !== 'hold') { this.tp[n.l] = this.tt; if (Math.random() < .5) sfx('pa' in {} ? 'pa' : 'knock', .10, 1.5 + n.l * .1); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 師傅：先走到下一個長音後面；快板就在中間跑
    let to = F.mx ?? null, hold = -1; if (live) { g.lanes.forEach((l, i) => { if (l.hold && l.hold.ty === 'hold') hold = i; }); if (hold >= 0) to = XS[hold]; else { let n = null; for (const l of g.lanes) for (let j = l.h; j < l.a.length; j++) { const q = l.a[j]; if (q.s) continue; if (q.t - t > 2.4) break; if (q.ty === 'hold' && (!n || q.t < n.t)) { n = q; break; } } to = n ? XS[n.l] : Math.sin(t * 1.1) * .55; } }
    if (to === null) to = 0; to = cl(to * .80, -.66, .66); const dx = to - st.mx, sp = Math.min(Math.abs(dx), 1.7 * dt); st.mx += Math.sign(dx) * sp; const wk = cl(Math.abs(dx) * 7), hop = Math.abs(Math.sin(t * 9)) * .011 * wk;
    st.P.forEach((p, i) => {
      const on = (live && g.lanes[i].hold && g.lanes[i].hold.ty === 'hold') || F.press === i ? 1 : 0; if (st.was[i] && !on && real) { st.ow[i] = t; sfx('boing', .14, 1.3); } st.was[i] = on; st.pr[i] += (on - st.pr[i]) * (1 - Math.exp(-dt * (on ? 9 : 14))); const u = t - st.ow[i], j = u < .7 ? Math.exp(-u * 5) * Math.sin(u * 26) : 0, k = Math.exp(-(t - st.tp[i]) * 12), s = Math.sin(bt * Math.PI * .5 + i * .8), down = st.pr[i] * (.016 + .004 * Math.sin(t * 9)) + k * .006 - (u < .5 ? .016 * Math.exp(-u * 7) : 0);
      (p.wo || (p.wo = new T.Vector3())).set(s * .003 + j * .010, 0, -down); p.rT = s * .016 + j * .10; if (!p.wake) { p.nd = .05 + st.pr[i] * .07; p.mood = u < .5 ? -.9 : st.pr[i] > .5 ? .5 : 0; } const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(j * .004, 0, -down * .30));
    });
    { const w = st.W, pr = Math.max(...st.pr), y = -.03 * pr; w.h.mesh.visible = !!real; (w.wo || (w.wo = new T.Vector3())).set(st.mx, y, hop - pr * .020); w.nd = .05 + pr * .08 + (play ? Math.abs(Math.sin(bt * Math.PI)) * .02 : 0); w.rT = Math.sin(t * 9) * .03 * wk; if (st.WB) { st.WB.mesh.visible = !!real; st.WB.u.M.value.copy(_m.makeTranslation(st.mx, y, hop - pr * .018)); } }
    // 敖葉：坐著等；最後換她坐下來（坐魏頌那張）
    { const o = st.O, sit = !!F.sit; o.h.mesh.visible = !!real; if (st.OB) st.OB.mesh.visible = !!real && !sit; st.P[2].h.mesh.visible = !(sit && real); if (sit) { const a = o.h.M0.elements, b = st.P[2].h.M0.elements; (o.wo || (o.wo = new T.Vector3())).set(b[12] - a[12], b[13] - a[13], b[14] - a[14] - (F.press === 2 ? .014 : 0)); o.nd = .03; } else { (o.wo || (o.wo = new T.Vector3())).set(0, 0, 0); if (!F.still) o.look = [.45 + st.mx * .3, -.15]; } }
    if (!real) return;
    // 肩膀上的兩隻手
    st.P.forEach((p, i) => { const a = st.pr[i], k = play ? Math.exp(-(t - st.tp[i]) * 9) : 0, v = Math.max(a, k > .06 ? Math.min(1, k * 2) : 0); if (v < .04) return; for (const q of [-1, 1]) { const o = plate(Q.set(XS[i] + q * .135, -.10, .80), {}), alt = k > .06 && a < .1 ? ((Math.floor(st.tp[i] * 8) % 2 ? 1 : -1) === q ? .016 * k : -.004) : 0; im({ k: 'hand27', x: o.x, y: o.y + (1 - v) * .03 - a * .006 + alt + (a > .5 ? Math.sin(t * 14) * .0015 : 0), s: .034, r: q * -.16, sx: q, a: v }); } if (a > .7) { const o = plate(p.top(Q), {}), u = (t * 1.1) % 1; im({ k: 'ah27', x: o.x + .05, y: o.y + .03 + u * .03, s: .026, a: sm(0, .2, u) * sm(1, .6, u) * .9, r: .06 }); } });
    st.ow.forEach((w, i) => { const u = t - w; if (u < .6) { const o = plate(st.P[i].top(Q), {}); im({ k: 'ow27', x: o.x, y: o.y + .045 + u * .03, s: .040 * (1 + .5 * Math.exp(-u * 12)), a: sm(0, .03, u) * sm(.6, .35, u), r: Math.sin(t * 40) * .05 * Math.exp(-u * 4) }); } });
    // 木桶的熱氣
    if (t > st.stm) { st.stm = t + .22; const i = Math.floor(Math.random() * 4), o = plate(Q.set(XS[i] + (Math.random() - .5) * .22, -.52, .24), {}); emit({ k: 'puff', x: o.x, y: o.y, vx: (Math.random() - .5) * .02, vy: .06 + Math.random() * .03, g: -.01, dr: .3, s: .012, s1: .034, r: Math.random() * 6, vr: .3, life: 1.8, a: .20, fi: .4, c: [1, 1, 1] }); }
  },
  ev: (g) => [[2.0, () => g.ui.tip('<em>按住</em>，唱到尾巴放開：那裡就是痛點', 1.8)], [17, () => g.ui.say('hto_27b', 'hto')], [34, () => g.ui.say('hto_27c', 'hto')], [64.5, () => g.ui.say('hto_27d', 'hto')], [90, () => g.ui.zz(0)], [130.5, () => g.ui.say('hto_27e', 'hto')], [142, () => g.ui.zz(1)], [165, () => g.ui.zz(2)], [190, () => g.ui.zz(0)]],
});
