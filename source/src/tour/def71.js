// 第七十一關 錄音室：這裡連心跳都錄得到。點錯一下，帶子倒回去一點點，黎音就把「第幾次」加一。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['cheng', 'hu', 'yan', 'cai'], N_ = 44;
function art() {
  slot('reel71', 200, 200, (x) => { x.strokeStyle = 'rgba(240,244,255,.9)'; x.lineWidth = 9; x.lineCap = 'round'; for (let i = 0; i < 3; i++) { x.save(); x.rotate(i * 2.094); x.beginPath(); x.moveTo(0, -32); x.lineTo(0, -84); x.stroke(); x.restore(); } x.fillStyle = '#e84a4a'; x.beginPath(); x.arc(0, -84, 9, 0, 7); x.fill(); });
  slot('bar71', 14, 60, (x) => { x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(-4, -28, 8, 56, 4); x.fill(); });
  for (let i = 0; i < 10; i++) word('t71' + i, String(i), { font: 'Huninn', px: 62, c: '#fff4e0', c2: '#ffd9a0', ol: '#3a2a20' }); word('ta71', '第', { font: 'Huninn', px: 54, c: '#fff4e0', c2: '#ffd9a0', ol: '#3a2a20' }); word('tb71', '次', { font: 'Huninn', px: 54, c: '#fff4e0', c2: '#ffd9a0', ol: '#3a2a20' });
  word('re71', '重來', { font: 'DelaGothicOne', px: 72, c: '#ffffff', c2: '#ffb0a0', ol: '#7a2420', grow: .06 }); word('ok71', '可以', { font: 'Huninn', px: 66, c: '#ffffff', c2: '#c8ffd8', ol: '#1f4a34' });
}
export default (basic) => ({
  set: 's71', song: 71, spr: art, lanes: KEYS, tx: [-.385, -.135, .135, .385], co: [0, .05], ly: -.08,
  name: '錄音室', mv: '第七十一樂章', tune: '李斯特〈愛之夢〉', amb: 'lib', ambG: .12, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.75, .35, 0], bpm: 142,
  dreams: { yan: ['yan_71z'] },
  dreamRamp: (b) => sm(257, 262, b) * sm(500, 490, b),
  singer: (b, m) => m < 66 ? 1 : m < 72 ? 2 : m < 79 ? 0 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.E_ = set.by.liy; st.EB = set.C.body_liy; st.film = null; st.tk = 1; st.rw = -9; st.rr = 0; st.wv = new Array(N_).fill(0); st.wt = 0; st.lv = 0; st.okT = -9; st.cb = 0; const e = st.E_; e.wT = 0; e.wake = 1; e.lidT = .75;
    st.P.forEach((p, i) => { if (i > 3) return; const m = p.miss.bind(p); p.miss = () => { m(); if (st.tt - st.rw > 1.2 && st.pl) { st.tk++; st.rw = st.tt; st.cb = 0; } }; });
  },
  onHit(g, n) { this.lv = Math.min(1, this.lv + .55); if (++this.cb % 40 === 0) this.okT = this.tt; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, E = st.E_; st.pl = play;
    E.h.mesh.visible = real; if (st.EB) st.EB.mesh.visible = real;
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 6 + i * .9); p.rT = s * .020; if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    const re = t - st.rw < 1.1; if (!st.film) { E.lidT = re ? .95 : .62; E.feel = re ? -.3 : cl(st.cb / 50); E.look = [Math.sin(t * .5) * .5, re ? -.2 : -.45]; E.nd = .04 + .02 * Math.sin(bt * Math.PI / 3); }
    st.lv = Math.max(0, st.lv - dt * 2.6); st.rr += dt * (F.stop ? 0 : re ? -14 : 2.6);
    if (!real) return;
    // 兩捲帶子
    for (const q of [-1, 1]) { const o = plate(Q.set(q * .46, 2.80, 2.20), {}), a = plate(Q.set(q * .46 + .165, 2.80, 2.20), {}); im({ k: 'reel71', x: o.x, y: o.y, s: (a.x - o.x) * 1.05, r: -st.rr + q, a: .92 }); }
    if (!g && !F.rec) return;
    // 波形：沿著地毯前面
    st.wt += dt; if (st.wt > .055) { st.wt = 0; st.wv.shift(); const hb = Math.pow(Math.max(0, Math.sin(t * 6.6)), 24) * .22; st.wv.push(Math.max(.05 + hb, st.lv * (.6 + Math.random() * .4))); }
    for (let i = 0; i < N_; i++) { const v = st.wv[i], x = -.40 + .80 * i / (N_ - 1); im({ k: 'bar71', x, y: -.455, s: .004 + .030 * v, sx: .0038 / (.004 + .030 * v) * 1.5, a: .25 + .6 * i / N_, c: re ? [1, .5, .45] : [1, .85, .6] }); }
    im({ k: 'dot', x: .425, y: -.455, s: .009, a: .5 + .5 * Math.sin(t * 5), c: [1, .25, .25], add: 1 });
    // 第幾次
    { const str = String(Math.min(999, st.tk)), w = .017, y = .315, W = .05 + str.length * w; im({ k: 'ta71', x: -W / 2, y, s: .016, a: .95 }); [...str].forEach((c, i) => im({ k: 't71' + c, x: -W / 2 + .027 + i * w, y, s: .0175 * (re ? 1 + .4 * Math.exp(-(t - st.rw) * 8) : 1), a: .95 })); im({ k: 'tb71', x: W / 2, y, s: .016, a: .95 }); }
    { const u = t - st.rw; if (u < 1.1 && play) { const o = plate(E.top(Q), {}); im({ k: 're71', x: o.x + .10, y: o.y + .005, s: .024, a: sm(0, .05, u) * sm(1.1, .8, u), r: -.06 }); } const v = t - st.okT; if (v < 1.5 && play) { const o = plate(E.top(Q), {}); im({ k: 'ok71', x: o.x + .10, y: o.y + .005, s: .022, a: sm(0, .1, v) * sm(1.5, 1.1, v) }); } }
  },
  ev: (g) => [[3, () => g.ui.tip('漏一個，<em>就重錄一次</em>', 1.7)], [40, () => g.ui.zz(0)], [70, () => g.ui.zz(3)], [100, () => g.ui.zz(1)], [116, () => g.ui.light([.25, .9, 0])], [144, () => g.ui.zz(2)], [180, () => g.ui.zz(0)], [214, () => g.ui.zz(3)], [240, () => g.ui.zz(1)]],
});
