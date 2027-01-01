// 第五十一關 牙醫：鑽子一響，大家嚇醒，按住姚亞左右搓；鑽子一停，全部又睡著。漱口：兩指一起。
import { T } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3();
const DR = [52, 56, 60, 88, 92, 96], SPIT = [51, 87, 99];
const TIP = [.545, -.33, .905];
function art() {
  word('zz51', '滋——', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffd24a', ol: '#3a3010' }); word('gr51', '喀喀喀', { font: 'Iansui', px: 60, c: '#ffffff', c2: '#a8c8f0', ol: '#1a2a4a' });
  word('gu51', '咕嚕咕嚕', { font: 'Huninn', px: 56, c: '#ffffff', c2: '#a8ecf4', ol: '#124048', grow: .05 }); word('pu51', '呸！', { font: 'Huninn', px: 66, c: '#ffffff', c2: '#a8ecf4', ol: '#124048' });
  word('ok51', '補好了', { font: 'DelaGothicOne', px: 76, c: '#ffffff', c2: '#8af0c8', ol: '#0f4a3a', grow: .05 });
  slot('br51', 90, 120, (x) => { x.lineCap = 'round'; x.strokeStyle = '#e8b83a'; x.lineWidth = 7; x.beginPath(); x.moveTo(-26, -6); x.quadraticCurveTo(-26, 30, -34, 34); x.lineTo(34, 34); x.quadraticCurveTo(26, 30, 26, -6); x.stroke(); x.fillStyle = '#ffd86a'; x.beginPath(); x.moveTo(-26, 0); x.quadraticCurveTo(-26, -40, 0, -40); x.quadraticCurveTo(26, -40, 26, 0); x.lineTo(34, 30); x.lineTo(-34, 30); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.arc(0, 44, 7, 0, 7); x.fillStyle = '#c8902a'; x.fill(); x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(-12, -10, 5, 16, .2, 0, 7); x.fill(); });
}
export default (basic) => ({
  set: 's51', song: 51, spr: art, lanes: ['zjg', 'qjn', 'fdg', 'yad'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '牙醫', mv: '第五十一樂章', tune: '帕格尼尼〈鐘〉', amb: 'clinic', ambG: .32, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'sya' ? [C.body_sya, C.dr_sya] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.25, .80, 0], bpm: 106,
  dreams: { yad: ['yad_51z'], fdg: ['fdg_51z'] },
  dreamRamp: (b) => sm(124, 132, b) * sm(500, 490, b),
  singer: (b, m) => m < 62 ? 2 : m < 68 ? 3 : m < 77 ? 1 : 0,
  init(st, set) { basic(st, set); st.S = set; st.DOC = set.by.sya; st.B0 = set.C.body_sya; st.B1 = set.C.dr_sya; st.rub = set.by.yad; st.film = null; st.on = 0; st.sp = -9; st.si = -1; st.bell = []; const j = st.DOC; j.wake = 1; j.lidT = .9; j.wT = 0; },
  onRub(g, i, s) { const p = this.rub; p.yv += s * 1.0; const o = plate(p.mouth(Q), {}); emit({ k: 'white', x: o.x + (Math.random() - .5) * .04, y: o.y, vx: s * .18, vy: .12, g: .7, s: .0035, life: .35, c: [1, 1, .9] }); },
  onHit(g, n) { if (n.ty === 'tap' && this.bell.length < 5 && Math.random() < .5) this.bell.push({ l: n.l, t: this.tt, r: Math.random() * .4 - .2 }); },
  spit(st) { st.sp = st.tt; sfx('drip', .5, .7); setTimeout(() => sfx('pa', .35, .8), 420); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    const dr = F.drill ?? (play ? DR.some((b) => bt > b - .35 && bt < b + 2.9) : g && g.mini ? st.rubNow : 0), scare = play ? DR.some((b) => bt > b - .25 && bt < b + 3.1) : F.scare;
    if (dr && !st.on) sfx('buzz', .16, 2.4); st.on = dr; if (dr && real && t - (st.bz || 0) > .42) { st.bz = t; sfx('buzz', .10, 2.3 + Math.random() * .3); }
    if (play) { const k = SPIT.findIndex((b) => bt > b - .03 && bt < b + 1); if (k >= 0 && k !== st.si) { st.si = k; st.spit(st); } }
    const pose = dr && real; if (st.B0) { st.B0.mesh.visible = real && !pose; st.B1.mesh.visible = real && !!pose; } const D = st.DOC; D.h.mesh.visible = real; D.nd = dr ? .12 : .03 * Math.sin(t * .8); D.rT = .012 * Math.sin(t * .7); D.look = [-.7, -.2]; if (!st.film) { D.lidT = dr ? 1 : .72; D.feel = 0; }
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 1.5 + i * .9); if (i > 3) return; if (play) { const w = scare && i < 3 ? 1 : 0; if (w !== p.w51) { p.w51 = w; p.wake = w; p.lidT = w ? 1 : 0; p.look = [i === 0 ? .3 : .6, .05]; p.feel = w ? -.35 : 0; if (w) p.yv += (Math.random() - .5) * .6; } } p.rT = s * .020 + (i === 3 && dr ? Math.sin(t * 60) * .006 : 0); if (!p.wake) p.nd = (i === 3 ? -.04 : .05) + .03 * Math.abs(s); });
    if (!real || (!g && !st.film)) { st.bell.length = 0; return; }
    if (dr) { const o = plate(Q.set(...TIP), {}); im({ k: 'zz51', x: o.x + .055 + Math.sin(t * 50) * .002, y: o.y + .115, s: .034, a: .95, r: .05 + Math.sin(t * 41) * .03 }); if (Math.random() < dt * 30) emit({ k: 'white', x: o.x, y: o.y, vx: (Math.random() - .5) * .25, vy: .05 + Math.random() * .12, g: .5, s: .0028, life: .4, a: .8 }); if (st.rub.gT > .8) { const h = plate(st.rub.top(Q), {}); im({ k: 'gr51', x: h.x - .05, y: h.y + .025 + Math.sin(t * 30) * .002, s: .024, a: .9, r: -.06 }); } }
    { const u = t - st.sp; if (u > 0 && u < 1.05) { const o = plate(st.P[3].top(Q), {}); if (u < .5) im({ k: 'gu51', x: o.x, y: o.y + .035 + Math.sin(t * 30) * .003, s: .028, a: sm(0, .04, u) * sm(.5, .42, u) }); else im({ k: 'pu51', x: o.x, y: o.y + .035, s: .032 * (1 + .4 * Math.exp(-(u - .5) * 14)), a: sm(1.05, .8, u) }); } }
    for (const q of st.bell) { const v = t - q.t; if (v > .6) continue; const o = plate(st.P[q.l].top(Q), {}); im({ k: 'br51', x: cl(o.x + q.r * .1, -.44, .44), y: o.y + .035 + v * .05, s: .020, a: sm(0, .04, v) * sm(.6, .35, v), r: Math.sin(v * 26) * .4 }); } st.bell = st.bell.filter((q) => t - q.t < .6);
    if (F.ok) im({ k: 'ok51', x: .17, y: .27, s: .05, a: 1, r: -.05 });
  },
  ev: (g) => [[47.5, () => g.ui.tip('漱口：<em>兩指一起</em>。然後鑽子來了，<em>按住左右搓</em>', 2.4)], [64, () => g.ui.zz(0)], [84.5, () => g.ui.tip('又要漱口了', 1.4)], [106, () => g.ui.zz(2)], [126, () => g.ui.zz(1)], [146, () => g.ui.zz(3)], [160, () => g.ui.zz(0)]],
});
