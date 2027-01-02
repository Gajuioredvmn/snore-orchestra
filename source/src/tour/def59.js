// 第五十九關 製茶廠：一家四口輪流翻茶。醒著的那個不打呼（那一道沒有音符）；換班時滑過去、再滑回來，茶就翻面。
import { T } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), XS = [-.885, -.300, .300, .885], TURN = [25, 52, 79, 106, 133], SH = [[0, 1], [27, 2], [54, 1], [81, 0], [108, 0], [135, -1]], KEYS = ['wlg', 'tgy', 'bzg', 'wya'];
const who = (b) => { let w = SH[0][1]; for (const [s, k] of SH) if (b >= s - .3) w = k; return w; };
function art() {
  word('tu59', '翻！', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#c8f08a', ol: '#1f4020' }); word('sw59', '換班', { font: 'Huninn', px: 64, c: '#ffffff', c2: '#ffe08a', ol: '#3a2c14', grow: .05 }); word('wk59', '醒著', { font: 'Iansui', px: 52, c: '#ffffff', c2: '#ffe6b0', ol: '#3a2a18' }); word('dt59', '……', { font: 'DelaGothicOne', px: 80, c: '#ffffff', c2: '#f0e0c0', ol: '#3a2a18' });
  slot('tl59', 60, 30, (x) => { x.fillStyle = '#5f8a44'; x.beginPath(); x.moveTo(-24, 2); x.quadraticCurveTo(-4, -13, 24, -2); x.quadraticCurveTo(0, 12, -24, 2); x.fill(); x.strokeStyle = '#3a5a2c'; x.lineWidth = 2; x.beginPath(); x.moveTo(-20, 1); x.lineTo(19, -1); x.stroke(); });
  slot('jm59', 44, 44, (x) => { x.fillStyle = '#fffdf4'; x.strokeStyle = 'rgba(120,110,80,.5)'; x.lineWidth = 2; for (let i = 0; i < 5; i++) { x.save(); x.rotate(i * 1.257); x.beginPath(); x.ellipse(0, -11, 6, 9, 0, 0, 7); x.fill(); x.stroke(); x.restore(); } x.fillStyle = '#f4dc80'; x.beginPath(); x.arc(0, 0, 4.5, 0, 7); x.fill(); });
}
export default (basic) => ({
  set: 's59', song: 59, spr: art, lanes: KEYS, tx: [-.375, -.128, .128, .375], co: [0, .05], ly: -.08,
  name: '製茶廠', mv: '第五十九樂章', tune: '江蘇民歌〈茉莉花〉', amb: 'hut', ambG: .4, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k], C['tn_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.45, .65, 0], bpm: 96,
  dreams: { wlg: ['wlg_59z'], bzg: ['bzg_59z'] },
  dreamRamp: (b) => sm(136, 142, b) * sm(500, 490, b),
  singer: (b, m) => { const l = m < 64 ? 0 : m < 70 ? 2 : m < 77 ? 1 : 3, w = who(b); return l === w ? (l + 1) % 4 : l; },
  init(st, set) { basic(st, set); st.S = set; st.VB = KEYS.map((k) => [set.C['body_' + k], set.C['tn_' + k]]); st.film = null; st.aw = -2; st.ti = -1; st.t0 = -9; st.s0 = -9; },
  turn(st) { st.t0 = st.tt; sfx('swish', .5, .8); setTimeout(() => sfx('swish', .4, 1.0), 520); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    const w = F.up ?? (play ? who(bt) : g && g.mini ? st.mw ?? -1 : -1);
    if (play) { const k = TURN.findIndex((b) => bt > b - .04 && bt < b + 2); if (k >= 0 && k !== st.ti) { st.ti = k; st.turn(st); } }
    if (!st.film && w !== st.aw) { st.P.forEach((p, i) => { if (i > 3) return; const on = i === w; p.wake = on ? 1 : 0; p.lidT = on ? .55 : 0; p.look = [0, on ? -.7 : 0]; p.feel = 0; }); if (st.aw >= 0 && w >= 0 && play) st.s0 = t; } st.aw = w;
    const u = t - st.t0, work = (i) => real && i === w && !F.rest; st.VB.forEach((v, i) => { if (v[0]) v[0].mesh.visible = !work(i); if (v[1]) v[1].mesh.visible = work(i); });
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * .9), on = i === w; p.rT = on ? Math.sin(t * 2.6) * .025 : s * .022; p.nd = on ? .10 + .025 * Math.sin(t * 5.2) : .05 + .03 * Math.abs(s); });
    if (w === 0 && play && bt > 105.5 && bt < 109.5) { st.P[0].look = [.95, 0]; st.P[0].lidT = .8; } else if (w === 0 && play && !st.film) { st.P[0].look = [0, -.7]; st.P[0].lidT = .55; }
    if (!real || (!g && !st.film)) return;
    if (u < 1.5) { const all = play || F.toss || (g && g.mini); [0, 1, 2, 3].forEach((i) => { if (!all) return; const o = plate(Q.set(XS[i], -.60, .54), {}); if (u < .5 || (u > .6 && u < .9)) for (let k = 0; k < 2; k++) if (Math.random() < dt * 40) emit({ k: Math.random() < .3 ? 'jm59' : 'tl59', x: o.x + (Math.random() - .5) * .12, y: o.y, vx: (u < .55 ? 1 : -1) * (.08 + Math.random() * .12), vy: .26 + Math.random() * .16, g: .9, s: .008, r: Math.random() * 6, vr: 7, life: .62, a: 1 }); }); im({ k: 'tu59', x: u < .6 ? .1 * sm(0, .5, u) : .1 - .2 * sm(.6, 1.1, u), y: .25, s: .046 * (1 + .4 * Math.exp(-u * 10)), a: sm(0, .05, u) * sm(1.5, 1.2, u), r: u < .6 ? .1 : -.1 }); }
    if (w >= 0) { const o = plate(st.P[w].top(Q), {}); im({ k: 'wk59', x: o.x, y: o.y + .030 + Math.sin(t * 2) * .002, s: .020, a: .9 }); if (Math.random() < dt * 7) { const e = plate(Q.set(XS[w], -.60, .54), {}); emit({ k: Math.random() < .25 ? 'jm59' : 'tl59', x: e.x + (Math.random() - .5) * .10, y: e.y, vx: (Math.random() - .5) * .08, vy: .12 + Math.random() * .06, g: .7, s: .006, r: Math.random() * 6, vr: 5, life: .4, a: 1 }); } }
    { const v = t - st.s0; if (v < 1.1 && w >= 0) { const o = plate(st.P[w].top(Q), {}); im({ k: bt > 107 && bt < 110 ? 'dt59' : 'sw59', x: o.x, y: o.y + .075, s: .028 * (1 + .4 * Math.exp(-v * 12)), a: sm(0, .05, v) * sm(1.1, .8, v) }); } }
  },
  ev: (g) => [[3, () => g.ui.tip('<em>醒著的那個不打呼</em>，點另外三個', 2)], [22.4, () => g.ui.tip('換班：<em>往右滑，再往左滑</em>', 1.8)], [36, () => g.ui.zz(0)], [62, () => g.ui.zz(3)], [92, () => g.ui.zz(1)], [118, () => g.ui.zz(3)], [133.6, () => g.ui.tip('翻完了，<em>四個一起</em>', 1.6)], [150, () => g.ui.zz(0)]],
});
