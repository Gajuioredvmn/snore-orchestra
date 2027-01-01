// 第十九關 進香遊覽車：麥克風一個傳一個。拿著的人唱，唱完撥給隔壁。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const XS = [-.985, -.420, .420, .985], C = ['#ff5a8a', '#ffd25a', '#5ad0ff', '#a88aff'];
function art() {
  slot('mic19', 110, 210, (x) => { x.save(); x.rotate(.16); const g = x.createLinearGradient(-20, 0, 20, 0); g.addColorStop(0, '#b8862a'); g.addColorStop(.35, '#ffe9a0'); g.addColorStop(1, '#a87020'); x.fillStyle = g; x.beginPath(); x.moveTo(-17, -24); x.lineTo(17, -24); x.lineTo(11, 84); x.quadraticCurveTo(0, 94, -11, 84); x.closePath(); x.fill(); x.fillStyle = '#4a2c10'; x.beginPath(); x.roundRect(-5, 4, 10, 20, 5); x.fill(); x.fillStyle = '#7a5418'; x.fillRect(-21, -32, 42, 12); const b = x.createRadialGradient(-10, -66, 4, 0, -56, 36); b.addColorStop(0, '#ffffff'); b.addColorStop(.5, '#d8c078'); b.addColorStop(1, '#8a6420'); x.fillStyle = b; x.beginPath(); x.arc(0, -56, 31, 0, 7); x.fill(); x.save(); x.beginPath(); x.arc(0, -56, 31, 0, 7); x.clip(); x.strokeStyle = 'rgba(90,60,14,.45)'; x.lineWidth = 2; for (let i = -5; i < 6; i++) { x.beginPath(); x.moveTo(i * 8 - 30, -92); x.lineTo(i * 8 + 30, -20); x.stroke(); x.beginPath(); x.moveTo(i * 8 + 30, -92); x.lineTo(i * 8 - 30, -20); x.stroke(); } x.restore(); x.fillStyle = '#d8203a'; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, 30); x.quadraticCurveTo(s * 34, 12, s * 30, 38); x.quadraticCurveTo(s * 22, 52, 0, 34); x.fill(); } x.beginPath(); x.arc(0, 33, 7, 0, 7); x.fill(); x.restore(); });
  word('all19', '全車一起！', { font: 'DelaGothicOne', px: 96, c: '#ffffff', c2: '#ff7ab0', ol: '#3a0c2a', grow: .05 });
  slot('beam19', 200, 420, (x) => { const g = x.createLinearGradient(0, -200, 0, 200); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(-14, -205); x.lineTo(14, -205); x.lineTo(92, 200); x.lineTo(-92, 200); x.fill(); });
}
export default (basic) => ({
  set: 's19', song: 19, spr: art, lanes: ['cai', 'zhen', 'xia', 'mkf'], tx: [-.40, -.17, .17, .40], co: [0, .05], ly: -.08,
  name: '進香遊覽車', mv: '第十九樂章', tune: '登札〈登山纜車〉', amb: 'train', ambG: .28, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C_) => [C_['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.62, .62, 0], bpm: 116, mercy: .78,
  dreams: { zhen: ['zhen_19z'], xia: ['xia_19z'], cai: ['cai_z2'], mkf: ['mkf_19z'] },
  dreamRamp: (b) => sm(200, 206, b) * sm(300, 290, b),
  init(st, set) { basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.mic = 0; st.from = 0; st.pa = -9; st.show = 1; st.hop = 0; },
  singer(b, m) { return b >= 98 && b < 162 || b >= 200 ? (m < 68 ? 3 : m < 72 ? 1 : m < 75 ? 0 : 2) : [0, 1, 2, 3][Math.max(0, Math.min(3, Math.floor((b - 26) / 18)))] ?? 0; },
  pass(st, t, l) { if (l === st.mic) return; st.from = st.mic; st.mic = l; st.pa = t; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, all = live ? (bt > 97.4 && bt < 161 || bt > 199.4) : !!F.all;
    if (live) { const i = bt < 25 ? 0 : bt < 98 ? Math.floor((bt - 26 + 1.2) / 18) : bt < 182.8 ? 3 : bt < 199 ? 2 : 1; if (bt > 42 && st.sec !== undefined && st.sec !== i) { st.pass(st, t, [0, 1, 2, 3][cl(i, 0, 3)]); } st.sec = i; } else if (F.mic !== undefined) st.pass(st, t, F.mic);
    if (all && !st.wa) st.aa = t; st.wa = all; st.hop += ((all ? 1 : 0) - st.hop) * (1 - Math.exp(-dt * 4));
    st.P.forEach((p, i) => { const on = !all && st.mic === i && F.show !== 0 ? 1 : 0; p.lit = (p.lit || 0) + (on - (p.lit || 0)) * (1 - Math.exp(-dt * 6)); const s = Math.sin(bt * Math.PI + (all ? (i % 2) * Math.PI : i * .8)), bump = Math.abs(Math.sin(t * 5.1 + i)) * .0016, d = s * (.004 + .007 * st.hop); (p.wo || (p.wo = new T.Vector3())).set(d, 0, bump + Math.abs(s) * .006 * st.hop); p.rT = s * (.018 + .030 * st.hop); const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d * .5, 0, bump)); });
    if (!real) return;
    // 追光
    const A = (i) => plate(Q.set(XS[i], -.35, 1.0), {}); if (!all) { const o = A(st.mic), e = sm(0, .4, t - st.pa); im({ k: 'beam19', x: o.x, y: .36, s: .52, a: .16 * e * (F.show === 0 ? 0 : 1), c: [1, .92, .74] }); } else for (let i = 0; i < 4; i++) { const h = C[(i + Math.floor(bt)) % 4], o = A(i); im({ k: 'beam19', x: o.x + Math.sin(t * 1.3 + i) * .05, y: .36, s: .50, r: Math.sin(t * 1.7 + i * 1.4) * .10, a: .17, c: [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255] }); }
    // 麥克風：停在嘴巴旁邊，傳的時候畫一條弧線
    if (F.show !== 0) { const u = sm(0, .38, t - st.pa), a = plate(Q.set(XS[st.from] + .17, -.62, .86), {}), ax = a.x, ay = a.y, b = plate(Q.set(XS[st.mic] + .17, -.62, .86), {}), x = mix(ax, b.x, u), y = mix(ay, b.y, u) + Math.sin(u * Math.PI) * .09; im({ k: 'mic19', x: cl(x, -.45, .46), y, s: .060 * (1 + .25 * Math.sin(u * Math.PI)) * (1 + .03 * Math.sin(bt * Math.PI * 2)), r: (u < 1 ? (st.mic > st.from ? -1 : 1) * Math.PI * 2 * u : Math.sin(bt * Math.PI) * .06), a: 1 }); }
    if (live) { const v = t - (st.aa || -9); if (all && v < 1.3) im({ k: 'all19', x: 0, y: .47, s: .068 * (1 + .3 * Math.exp(-v * 8)), a: sm(0, .1, v) * sm(1.3, .9, v) }); }
  },
  onFlick(g, n, D) { this.pass(this, g.t, cl(n.l + (n.k === 3 ? 1 : -1), 0, 3)); sfx('swish', .5, 1.1); const o = plate(Q.set(XS[n.l] + .17, -.62, .86), {}); for (let i = 0; i < 6; i++) emit({ k: 'white', x: o.x, y: o.y, vx: (D?.[0] || 1) * (.1 + Math.random() * .25), vy: .1 + Math.random() * .2, g: .5, s: .005 + Math.random() * .005, life: .6, c: [1, .88, .45] }); },
  ev: (g) => [[.8, () => g.ui.say('mkf_19c')], [24.4, () => g.ui.tip('唱完，<em>照箭頭往隔壁撥</em>', 1.8)], [50, () => g.ui.zz(0)], [70, () => g.ui.zz(1)], [90, () => g.ui.zz(2)], [120, () => g.ui.zz(0)], [150, () => g.ui.zz(1)], [176, () => g.ui.zz(3)], [212, () => g.ui.zz(2)]],
});
