// 第五十關 調解室：一句來一句去；槌子落下，兩指一起，然後安靜一拍。吵到最後，全部睡著。
import { T, scene } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const GX = -.045, GY = -.80, GZ = .695, GAV = [12, 32, 52, 80, 100, 112, 132, 172, 188, 204, 220];
const SAY = [['太大聲！', '十點了！', '每天！', '我睡不著！'], [], ['才八點！', '要考試！', '小聲彈了！', '我也不想！'], ['房租！', '都有道理！', '不要拍桌！']];
function clock(s, m) { if (s.key === m) return; s.key = m; const c = s.c; c.clearRect(0, 0, 200, 200); c.strokeStyle = '#3a3a44'; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { c.lineWidth = i % 3 ? 4 : 9; c.beginPath(); c.moveTo(100 + Math.sin(i * .5236) * 80, 100 - Math.cos(i * .5236) * 80); c.lineTo(100 + Math.sin(i * .5236) * 90, 100 - Math.cos(i * .5236) * 90); c.stroke(); } for (const [a, l, w] of [[m / 720 * 6.2832, 46, 11], [m / 60 * 6.2832, 70, 7]]) { c.lineWidth = w; c.beginPath(); c.moveTo(100, 100); c.lineTo(100 + Math.sin(a) * l, 100 - Math.cos(a) * l); c.stroke(); } c.fillStyle = '#c8403a'; c.beginPath(); c.arc(100, 100, 8, 0, 7); c.fill(); s.done(); }
function paper(s, n, ok) { const k = n + '|' + ok; if (s.key === k) return; s.key = k; const c = s.c; c.clearRect(0, 0, 300, 220); c.fillStyle = '#fffdf4'; c.beginPath(); c.roundRect(4, 4, 292, 212, 8); c.fill(); c.strokeStyle = '#c8b890'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#c8403a'; c.fillRect(4, 4, 292, 44); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.font = '30px Huninn'; c.fillText('今天四十件', 150, 27); c.fillStyle = '#2a2c36'; c.font = '30px Huninn'; c.fillText('第', 52, 134); c.fillText('件', 248, 134); c.font = '104px DelaGothicOne'; c.fillText(String(n), 150, 132); if (ok) { c.save(); c.translate(206, 176); c.rotate(-.22); c.strokeStyle = c.fillStyle = '#d8382e'; c.lineWidth = 5; c.strokeRect(-46, -24, 92, 48); c.font = '36px Huninn'; c.fillText('和解', 0, 2); c.restore(); } s.done(); }
function art() {
  slot('gav50', 220, 220, (x) => { x.save(); x.rotate(-.5); x.lineJoin = 'round'; x.fillStyle = '#b8764a'; x.strokeStyle = '#3a1e10'; x.lineWidth = 6; x.beginPath(); x.roundRect(-8, -6, 20, 104, 9); x.fill(); x.stroke(); x.fillStyle = '#8a4a2a'; x.beginPath(); x.roundRect(-62, -62, 126, 62, 14); x.fill(); x.stroke(); x.fillStyle = '#e0b04a'; x.fillRect(-44, -60, 13, 58); x.fillRect(32, -60, 13, 58); x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.roundRect(-54, -56, 110, 14, 7); x.fill(); x.restore(); });
  word('hush50', '肅靜！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#ffcf6a', ol: '#4a1a10', grow: .05 }); word('bang50', '砰', { font: 'DelaGothicOne', px: 90, c: '#ffffff', c2: '#ff9a5a', ol: '#4a1a10' });
  SAY.forEach((a, i) => a.forEach((t, j) => word(`sy50_${i}${j}`, t, { font: 'Huninn', px: 60, c: '#ffffff', c2: ['#ffb8b0', '#fff', '#ffc8e0', '#a8e4e4'][i], ol: ['#5a1f1a', '#000', '#6a1f44', '#123f40'][i], grow: .04 })));
}
export default (basic) => ({
  set: 's50', song: 50, spr: art, lanes: ['zjg', 'bqx', 'qjn', 'fdg'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '調解室', mv: '第五十樂章', tune: '莫札特《安魂曲》震怒之日', amb: 'clinic', ambG: .30, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.72, .40, 0], bpm: 146,
  dreams: { zjg: ['zjg_50z'], fdg: ['fdg_50z'] },
  dreamRamp: (b) => sm(190, 196, b) * sm(500, 490, b),
  singer: (b, m) => m < 62 ? 1 : m < 67 ? 3 : m < 73 ? 2 : 0,
  init(st, set) { basic(st, set); st.S = set; st.GV = set.C.gavel; st.g0 = -9; st.sy = []; st.film = null; st.gi = -1; st.lk = -1; if (!st.CK) { st.CK = new Sheet(-.02, 1.665, 1.632, .336, .336, 200, 200, 1); st.PP = new Sheet(-.78, 1.738, 1.66, .46, .337, 300, 220, 1); } else { scene.add(st.CK.mesh); scene.add(st.PP.mesh); } },
  bang(st) { st.g0 = st.tt; sfx('knock', .7, .7); sfx('stamp', .3, .8); },
  onHit(g, n) { const i = n.l, a = SAY[i]; if (!a || !a.length || n.ty !== 'tap') return; const k = Math.round(n.t * 20); if (this.lk === k) { this.lk = k; return; } this.lk = k; if (Math.random() < (i === 0 || i === 2 ? .30 : .12)) { this.sy = this.sy.filter((s) => s.i !== i); this.sy.push({ i, j: Math.floor(Math.random() * a.length), t: this.tt }); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (play) { const k = GAV.findIndex((b) => bt > b - .03 && bt < b + 1); if (k >= 0 && k !== st.gi) { st.gi = k; st.bang(st); st.sy.length = 0; } }
    const u = t - st.g0, near = play ? GAV.reduce((m, b) => bt < b ? Math.min(m, b - bt) : m, 9) : 9, lift = near < 1.2 ? sm(1.2, .25, near) * sm(0, .12, near) : 0, kick = u > 0 && u < .5 ? Math.exp(-u * 9) * Math.sin(u * 32) * .12 : 0;
    if (st.GV) { st.GV.mesh.visible = real; _a.makeTranslation(GX, GY, GZ); _a.multiply(_b.makeRotationY((lift * 1.15 + Math.max(0, kick)))); _a.multiply(_b.makeTranslation(-GX, -GY, -GZ)); st.GV.u.M.value.copy(_a); }
    const still = u < .75 ? 1 : 0; st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * .9), y = st.sy.find((q) => q.i === i && t - q.t < .7), jolt = u < .3 ? Math.exp(-u * 12) * .05 : 0; p.rT = still ? 0 : s * .020 + (y ? Math.sin(t * 22) * .02 : 0); if (!p.wake) p.nd = .05 + (still ? 0 : .03 * Math.abs(s)) - jolt - (y ? .05 : 0); });
    st.CK.mesh.visible = st.PP.mesh.visible = real; const l = L.wN.value * .66 + L.wL.value * .95 + L.wM.value * .95; st.CK.u.c.value.set(l, l * .97, l * .92); st.PP.u.c.value.set(l, l * .97, l * .92); clock(st.CK, F.clock ?? (play ? Math.round(840 + cl(bt / 240, 0, 1) * 180) : 840)); paper(st.PP, F.no ?? 40, F.ok || 0);
    if (!real || (!g && !st.film)) return;
    if (u < .9) { const e = Math.min(1, u / .07); im({ k: 'gav50', x: .17, y: .30 - (1 - Math.exp(-u * 20)) * .02, s: .088, r: .9 * (1 - e) - .30 * e + .1 * Math.exp(-u * 10) * Math.sin(u * 40), a: sm(0, .02, u) * sm(.9, .65, u) }); im({ k: 'hush50', x: -.06, y: .28, s: .058 * (1 + .5 * Math.exp(-u * 14)), a: sm(.04, .08, u) * sm(.9, .65, u), r: -.06 }); if (st.eb !== st.g0) { st.eb = st.g0; const o = plate(Q.set(-.235, -.80, .69), {}); for (let i = 0; i < 9; i++) emit({ k: 'white', x: o.x, y: o.y, vx: (Math.random() - .5) * .6, vy: .05 + Math.random() * .25, g: .6, s: .006, life: .4, a: .9, c: [1, .9, .6] }); } }
    for (const s of st.sy) { const v = t - s.t; if (v > .85) continue; const o = plate(st.P[s.i].top(Q), {}); im({ k: `sy50_${s.i}${s.j}`, x: cl(o.x, -.34, .34), y: o.y + .04 + v * .015, s: .030 * (1 + .5 * Math.exp(-v * 13)), a: sm(0, .03, v) * sm(.85, .55, v), r: (s.i < 2 ? -.05 : .05) }); }
  },
  ev: (g) => [[8.4, () => g.ui.tip('槌子舉起來了：<em>兩指一起，然後安靜</em>', 2)], [38, () => g.ui.tip('一句來，<em>一句去</em>', 1.5)], [62, () => g.ui.zz(1)], [92, () => g.ui.zz(0)], [118, () => g.ui.zz(3)], [150, () => g.ui.zz(2)], [182, () => g.ui.zz(0)], [214, () => g.ui.zz(1)]],
});
