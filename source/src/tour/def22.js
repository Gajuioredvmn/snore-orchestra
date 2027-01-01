// 第二十二關 末班飛機：亂流一來，頭全部彈起來；落下的時候，旁邊的手會自己找過來。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], AX = [-.54, 0, .54];
function art() {
  word('air22', '亂流！', { font: 'DelaGothicOne', px: 100, c: '#ffffff', c2: '#8ac4ff', ol: '#0c2048', grow: .05 });
  slot('held22', 190, 130, (x) => { // 兩隻握在一起的手
    x.lineJoin = 'round'; const H = (s, c, c2) => { x.save(); x.scale(s, 1); const g = x.createLinearGradient(0, -40, 0, 46); g.addColorStop(0, c); g.addColorStop(1, c2); x.fillStyle = g; x.strokeStyle = 'rgba(110,60,36,.55)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-82, -20); x.quadraticCurveTo(-44, -36, -16, -30); x.quadraticCurveTo(22, -28, 26, -6); x.quadraticCurveTo(30, 22, 6, 32); x.quadraticCurveTo(-30, 44, -82, 26); x.closePath(); x.fill(); x.stroke(); x.restore(); };
    H(1, '#ffdfc2', '#eeb890'); H(-1, '#f6cfa8', '#dca074'); x.fillStyle = '#ffdfc2'; x.strokeStyle = 'rgba(110,60,36,.5)'; x.lineWidth = 3.5; for (let i = 0; i < 4; i++) { x.beginPath(); x.roundRect(-4 + i * 1.5, -26 + i * 14, 34 - i * 2, 15, 7.5); x.fill(); x.stroke(); }
  });
  slot('warm22', 160, 160, (x) => { const g = x.createRadialGradient(0, 0, 4, 0, 0, 76); g.addColorStop(0, 'rgba(255,214,140,.9)'); g.addColorStop(1, 'rgba(255,180,90,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 76, 0, 7); x.fill(); });
}
export default (basic) => ({
  set: 's22', song: 22, spr: art, lanes: ['zgn', 'mza', 'adi', 'jna'], tx: [-.38, -.125, .125, .38], co: [0, .05], ly: -.08,
  name: '末班飛機', mv: '第二十二樂章', tune: '華格納〈女武神的騎行〉', amb: 'train', ambG: .30, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.60, .66, 0], bpm: 84, mercy: .78,
  dreams: { adi: ['adi_22z'], jna: ['jna_22z'], zgn: ['zgn_22z'] },
  dreamRamp: (b) => sm(129, 133, b) * sm(300, 290, b),
  singer: (b, m) => m < 70 ? 3 : m < 75 ? 0 : m < 80 ? 1 : 2,
  init(st, set) { basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.y = 0; st.vy = 0; st.held = [0, 0, 0]; st.nb = -9; st.shake = 0; st.wa = -9; },
  bump(st, v) { st.vy += v; st.shake = 1; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 下一次兩個人一起按的長音：往上彈，落下來剛好在拍子上
    let nx = null; if (g && !g.dead) for (const l of g.lanes) for (let j = l.h; j < l.a.length; j++) { const q = l.a[j]; if (q.ty !== 'hold' || q.s) continue; if (!nx || q.t < nx.t) nx = q; break; }
    if (nx && nx.t - t < .42 && nx.t !== st.nb) { st.nb = nx.t; st.bump(st, .30); if (real && (live || g?.mini)) { sfx('boom0', .16, 1.3); if (t - st.wa > 9) st.wa = t; } }
    if (F.bump && F.bump !== st.fb) { st.fb = F.bump; st.bump(st, .34); sfx('boom0', .25, 1.2); }
    st.vy += (-st.y * 46 - st.vy * 5.5) * dt; st.y += st.vy * dt; st.shake *= Math.exp(-dt * 1.8); const q_ = (F.shake ?? 0) + st.shake, sx = (Math.sin(t * 31) + Math.sin(t * 23.7)) * .0016 * q_, tilt = Math.sin(t * .7) * .010 + Math.sin(t * 27) * .004 * q_;
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI * 2 / 3 + i * .8), up = Math.max(-.012, st.y) * (1 + .18 * Math.sin(i * 2.4)), d = s * .004 + sx; (p.wo || (p.wo = new T.Vector3())).set(d, 0, up); p.rT = s * .018 + tilt + st.vy * .10 * (i % 2 ? 1 : -1); const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d * .5, 0, Math.max(0, up) * .18)); });
    if (live && real) g.kick = Math.max(g.kick || 0, st.shake * .12);
    if (!real) { for (let i = 0; i < 3; i++) if (st.S.C['hh' + i]) st.S.C['hh' + i].mesh.visible = false; return; }
    // 牽著的手：相鄰兩個人都按住才會出現
    const on = (i) => F.hold ? F.hold[i] : g && g.lanes && g.lanes[i] && g.lanes[i].hold && g.lanes[i + 1] && g.lanes[i + 1].hold || g && g.lanes && g.lanes[0]?.hold && g.lanes[3]?.hold ? 1 : 0;
    for (let i = 0; i < 3; i++) { st.held[i] += ((on(i) ? 1 : 0) - st.held[i]) * (1 - Math.exp(-dt * (on(i) ? 16 : 5))); const a = st.held[i]; if (a < .03) continue; const o = plate(Q.set(AX[i], -.36, .585), {}); im({ k: 'warm22', x: o.x, y: o.y, s: .11 * (1 + .06 * Math.sin(t * 4)), a: .30 * a }); }
    for (let i = 0; i < 3; i++) { const c = st.S.C['hh' + i]; if (c) { c.mesh.visible = st.held[i] > .25; c.u.M.value.copy(_m.makeTranslation(sx * .5, 0, .010 * (1 - st.held[i]))); } }
    if (live) { const u = t - st.wa; if (u < 1) im({ k: 'air22', x: 0, y: .47, s: .066 * (1 + .3 * Math.exp(-u * 9)), a: sm(0, .08, u) * sm(1, .7, u), r: Math.sin(t * 44) * .02 * sm(.6, 0, u) }); }
  },
  onFail() {},
  ev: (g) => [[.6, () => g.ui.say('cpt_22a')], [5.2, () => g.ui.tip('長音，<em>兩個人一起按住</em>', 1.8)], [22.4, () => g.ui.zz(1)], [40.2, () => g.ui.zz(0)], [58.2, () => g.ui.say('cpt_22b')], [76.2, () => g.ui.zz(3)], [94, () => g.ui.zz(2)], [109.2, () => g.ui.zz(0)], [132, () => g.ui.zz(2)]],
});
