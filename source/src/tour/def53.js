// 第五十三關 圍棋對局：每四拍落一子，兩個人睡著了也會伸手；一句下完，手指滑過去按鐘，換對面。牆上的大盤會一顆一顆多起來。
import { T, scene } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3();
const MOVE = [[3,3],[9,9],[9,3],[3,9],[10,6],[10,8],[7,10],[8,8],[5,9],[5,10],[6,10],[4,8],[2,6],[2,8],[4,6],[6,8],[6,9],[5,8],[7,6],[9,6],[9,5],[8,6],[8,5],[7,7],[6,6],[5,7],[4,7],[3,7],[3,6],[2,7],[10,5]];
const CLK = [27, 51, 75, 99];
function goban(s, n, seal) {
  const k = n + '|' + seal; if (s.key === k) return; s.key = k; const c = s.c, W = 560, m = 46, g = (W - 2 * m) / 12; c.clearRect(0, 0, W, W); c.strokeStyle = '#3a2a1a'; c.lineWidth = 2.6; for (let i = 0; i < 13; i++) { c.beginPath(); c.moveTo(m + i * g, m); c.lineTo(m + i * g, W - m); c.moveTo(m, m + i * g); c.lineTo(W - m, m + i * g); c.stroke(); } c.fillStyle = '#3a2a1a'; for (const [x, y] of [[3, 3], [9, 3], [3, 9], [9, 9], [6, 6]]) { c.beginPath(); c.arc(m + x * g, m + y * g, 5.5, 0, 7); c.fill(); }
  for (let i = 0; i < n; i++) { const [x, y] = MOVE[i], X = m + x * g, Y = m + y * g, r = g * .465; c.fillStyle = 'rgba(40,20,0,.35)'; c.beginPath(); c.arc(X + 2.5, Y + 4, r, 0, 7); c.fill(); const h = c.createRadialGradient(X - r * .35, Y - r * .4, 1, X, Y, r); if (i % 2) { h.addColorStop(0, '#ffffff'); h.addColorStop(1, '#dcd8cc'); } else { h.addColorStop(0, '#6a6a78'); h.addColorStop(1, '#16161c'); } c.fillStyle = h; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); if (i === n - 1) { c.fillStyle = '#e0483a'; c.beginPath(); c.arc(X, Y, 5.5, 0, 7); c.fill(); } }
  if (seal) { c.save(); c.translate(W / 2, W / 2); c.rotate(-.10); c.fillStyle = 'rgba(200,50,40,.94)'; c.beginPath(); c.roundRect(-150, -80, 300, 160, 18); c.fill(); c.strokeStyle = '#fff4e0'; c.lineWidth = 7; c.stroke(); c.fillStyle = '#fff4e0'; c.font = '112px DelaGothicOne'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('封棋', 0, 4); c.restore(); } s.done();
}
function timer(s, sec, on, stop) { const k = sec + '|' + on + stop; if (s.key === k) return; s.key = k; const c = s.c; c.clearRect(0, 0, 220, 110); c.fillStyle = '#5a3a22'; c.beginPath(); c.roundRect(2, 2, 216, 106, 14); c.fill(); c.fillStyle = '#1a1c24'; c.beginPath(); c.roundRect(14, 14, 192, 82, 8); c.fill(); c.fillStyle = stop ? '#8ae0a0' : on ? '#ffcf5a' : '#6a6a78'; c.font = '58px DelaGothicOne'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`, 110, 58); s.done(); }
function art() { word('pa53', '啪', { font: 'Iansui', px: 84, c: '#ffffff', c2: '#ffe6b0', ol: '#3a2414' }); word('clk53', '換對面', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#a8e8d0', ol: '#153a30', grow: .04 }); word('th53', '嗯……', { font: 'Iansui', px: 64, c: '#ffffff', c2: '#d8dcf0', ol: '#2a2c44', rise: .05 }); }
export default (basic) => ({
  set: 's53', song: 53, spr: art, lanes: ['sbd', 'chp', 'jil', 'chk'], tx: [-.34, -.118, .118, .34], co: [0, .05], ly: -.08,
  name: '圍棋對局', mv: '第五十三樂章', tune: '巴赫〈G 弦之歌〉', amb: 'lib', ambG: .4, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => C['pl_' + k] ? [C['body_' + k], C['pl_' + k]] : [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [0, 1, 0], bpm: 69,
  dreams: { sbd: ['sbd_53z'], chk: ['chk_53z'] },
  dreamRamp: (b) => sm(100, 105, b) * sm(500, 490, b),
  singer: (b, m) => m < 62 ? 0 : m < 69 ? 1 : m < 77 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.R = [[set.C.body_sbd, set.C.pl_sbd], [set.C.body_chk, set.C.pl_chk]]; st.film = null; st.n = 0; st.pt = -9; st.pw = 0; st.cs = -9; st.ci = -1; if (!st.BD) { st.BD = new Sheet(0, 1.522, 1.63, 1.10, 1.10, 560, 560, 1); st.TA = new Sheet(-.79, 1.54, 1.225, .34, .17, 220, 110, 1); st.TB = new Sheet(.79, 1.54, 1.225, .34, .17, 220, 110, 1); } else for (const q of [st.BD, st.TA, st.TB]) scene.add(q.mesh); },
  place(st, w) { st.pt = st.tt; st.pw = w; sfx('tock', .55, w ? 1.25 : 1.05); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    let n = F.n ?? 0, near = 9, who = F.who ?? 0;
    if (play) { n = bt < 4 ? 0 : Math.min(MOVE.length, Math.floor((bt - 4) / 4) + 1); if (n !== st.n && n > 0) st.place(st, (n - 1) % 2); const nx = 4 + n * 4; if (n < MOVE.length && nx < 124) { near = nx - bt; who = n % 2; } const q = CLK.findIndex((b) => bt > b - .03 && bt < b + 1); if (q >= 0 && q !== st.ci) { st.ci = q; st.cs = t; } } st.n = n;
    const u = t - st.pt, rch = [0, 0]; if (near < .55) rch[who] = 1; if (u < .42) rch[st.pw] = 1; if (F.reach !== undefined) rch[F.reach] = 1;
    st.R.forEach(([a, b], i) => { const on = real && rch[i]; if (a) a.mesh.visible = !on; if (b) b.mesh.visible = !!on; });
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 4 + i * .9); p.rT = s * .016; if (!p.wake) p.nd = .05 + .035 * Math.abs(s) + ((i === 0 && rch[0]) || (i === 3 && rch[1]) ? .03 : 0); });
    for (const q of [st.BD, st.TA, st.TB]) q.mesh.visible = real; const l = L.wN.value * .70 + L.wL.value * .95 + L.wM.value * .95; for (const q of [st.BD, st.TA, st.TB]) q.u.c.value.set(l, l * .98, l * .94);
    goban(st.BD, n, F.seal || 0); const el = play ? Math.max(0, Math.floor(bt * .9)) : F.el ?? 0, act = play ? st.ci % 2 === 0 ? 1 : 0 : F.act ?? 0; timer(st.TA, Math.max(0, 1800 - el * 7 - (act ? 0 : 0)), !act, F.stop || 0); timer(st.TB, Math.max(0, 1800 - Math.floor(el * 6.4)), act, F.stop || 0);
    if (!real || (!g && !st.film)) return;
    if (u < .7) im({ k: 'pa53', x: st.pw ? .065 : -.065, y: .0 + plate(Q.set(0, -.30, .80), {}).y, s: .030 * (1 + .5 * Math.exp(-u * 14)), a: sm(0, .03, u) * sm(.7, .35, u) });
    { const w = t - st.cs; if (w > 0 && w < 1.1) im({ k: 'clk53', x: (st.ci % 2 ? .1 : -.1) + (st.ci % 2 ? -1 : 1) * .2 * sm(0, .8, w), y: .135, s: .034, a: sm(0, .08, w) * sm(1.1, .8, w) }); }
    if (play && near < 2.6 && near > .8) { const p = st.P[who ? 3 : 0], o = plate(p.top(Q), {}), v = 2.6 - near; if (n % 5 === 2) im({ k: 'th53', x: o.x, y: o.y + .03 + v * .004, s: .028, a: sm(0, .3, v) * sm(.8, 1.1, near) }); }
  },
  ev: (g) => [[2.2, () => g.ui.tip('很慢。長的音，<em>按住</em>', 2)], [24.6, () => g.ui.tip('下完一手：<em>手指滑過去</em>，按鐘', 2)], [40, () => g.ui.zz(0)], [58, () => g.ui.zz(3)], [82, () => g.ui.zz(1)], [94, () => g.ui.zz(0)], [112, () => g.ui.zz(2)]],
});
