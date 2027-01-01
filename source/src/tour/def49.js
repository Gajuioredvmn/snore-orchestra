// 第四十九關 升旗典禮：重拍一起拍手；校長說「最後一點」，曲子停一下，又開始。旗子跟著曲子升。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Board } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4();
const KD = ['heh', 'jhu', 'ji', 'ais'], ST = [[68, 'lch_49x'], [136, 'lch_49y'], [172, 'lch_49w']], FLX = 0, FLY = 4.68;
function flag() { const b = new Board(.66, .43), cv = document.createElement('canvas'); cv.width = 330; cv.height = 216; const x = cv.getContext('2d'); x.fillStyle = '#fffaf0'; x.fillRect(0, 0, 330, 216); x.fillStyle = '#3a7ab0'; x.fillRect(0, 0, 330, 30); x.fillRect(0, 186, 330, 30); x.fillStyle = '#ffd24a'; x.beginPath(); x.arc(165, 108, 62, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(118, 82, 94, 52, 20); x.fill(); x.strokeStyle = '#3a5a8a'; x.lineWidth = 5; x.stroke(); x.fillStyle = '#3a5a8a'; x.font = '40px Huninn'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('眠', 165, 109); const t = new T.CanvasTexture(cv); t.flipY = true; t.premultiplyAlpha = true; b.u.t.value = t; return b; }
function art() {
  word('last49', '最後一點。', { font: 'Huninn', px: 78, c: '#ffffff', c2: '#ffe6b0', ol: '#2a2c48', rise: 0 }); word('pa49', '啪！', { font: 'DelaGothicOne', px: 72, c: '#ffffff', c2: '#ffd060', ol: '#4a2a10', grow: .06 }); word('sal49', '立正！', { font: 'DelaGothicOne', px: 68, c: '#ffffff', c2: '#a8d8ff', ol: '#1a3050', grow: .05 }); word('q49', '？', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffc0a0', ol: '#4a2a20' });
}
export default (basic) => ({
  set: 's49', song: 49, spr: art, lanes: KD, tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '升旗典禮', mv: '第四十九樂章', tune: '老約翰・史特勞斯〈拉德茨基進行曲〉', amb: 'hut', ambG: .30, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => KD.includes(k) ? [C['body_' + k], C['c0_' + k], C['c1_' + k], C['sa_' + k]].filter(Boolean) : [], side: [-1, 1, -1, 1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [0, 1.0, 0], bpm: 126,
  dreams: { heh: ['heh_49z'], jhu: ['jhu_49z'] },
  dreamRamp: (b) => sm(203, 207, b) * sm(500, 490, b),
  singer: (b, m) => m < 64 ? 0 : m < 69 ? 1 : m < 76 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.X = ['lch', 'mo', 'ao', 'xin'].map((k) => [set.by[k], set.C['body_' + k]]); st.VB = KD.map((k) => [set.C['body_' + k], set.C['c0_' + k], set.C['c1_' + k], set.C['sa_' + k]]); st.cl = -9; st.sa = [-9, -9, -9, -9]; st.film = null; st.fz = 0; st.stop = -1; st.say = { t: -9, k: 'last49' };
    st.X.forEach(([p], i) => { p.wake = i < 3 ? 1 : 0; p.lidT = i < 3 ? .85 : 0; p.wT = 0; }); if (!st.FG) st.FG = flag();
  },
  clap(st, n = 1) { st.cl = st.tt; st.cn = n; },
  onHit(g, n) { if (n.ty === 'fl') { this.sa[n.l] = this.tt; sfx('stamp', .25, 1.3); return; } const k = Math.round(n.t * 20); if (this.lk === k && this.ll !== n.l && n.ty === 'tap') { this.clap(this); sfx('clap1', .5, 1.1); } this.lk = k; this.ll = n.l; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, [[C0], [M], [O]] = st.X;
    // 手勢：立正、拍手、敬禮
    const u = t - st.cl, k = u >= 0 && u < .30 * (st.cn || 1) ? (Math.floor(u / .10) % 2 ? 1 : 2) : 0;
    st.VB.forEach((v, i) => { const s = t - st.sa[i] < 1.1 && v[3] ? 3 : k; v.forEach((c, j) => { if (c) c.mesh.visible = j === s; }); });
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * .7), a = s * .016; p.rT = a; if (!p.wake) p.nd = .05 + .035 * Math.abs(s); });
    // 台上的人
    st.X.forEach(([p, c], i) => { p.h.mesh.visible = real; if (c) c.mesh.visible = real; const s = Math.sin(t * 1.1 + i * 1.4); p.rT = s * .010; if (!p.wake) p.nd = .05 + s * .03; });
    let hold = 0; if (play) { st.stop = ST.findIndex(([b]) => bt > b + .6 && bt < b + 4); hold = st.stop >= 0 ? 1 : 0; const talk = hold || (bt % 8 < 6); C0.nd = hold ? 0 : Math.abs(Math.sin(bt * Math.PI)) * .03; C0.to = talk ? .25 + .30 * Math.abs(Math.sin(t * 9) * Math.sin(t * 5.3)) : 0; M.look = hold ? [.6, .1] : [Math.sin(t * .4) * .3, -.1]; O.look = hold ? [-.6, .1] : [Math.sin(t * .5 + 2) * .3, -.1]; if (hold && st.hs !== st.stop) { st.hs = st.stop; st.say = { t, k: 'last49' }; } if (!hold) st.hs = -1; } else if (!C0.talk) C0.to = 0;
    // 旗子
    const fz = F.flag ?? (play ? cl(bt / 252, 0, 1) : st.fz); st.fz += (fz - st.fz) * (1 - Math.exp(-dt * 4)); st.FG.mesh.visible = real; { const l = L.wN.value * .8 + L.wL.value * .95 + L.wM.value; st.FG.u.c.value.set(l, l, l); st.FG.at(FLX + .37, FLY - .04, mix(2.72, 3.56, st.fz), 1, Math.sin(t * 2.3) * .22); }
    if (!real) return;
    { const s = st.say, v = t - s.t; if (v < 1.9) { const o = plate(Q.set(0, 1.7, 2.20), {}); im({ k: s.k, x: 0, y: o.y + .02, s: .050 * (1 + .25 * Math.exp(-v * 12)), a: sm(0, .06, v) * sm(1.9, 1.5, v) }); if (v > .9) [0, 2, 3].forEach((i) => { const q = plate(st.P[i].top(Q), {}); im({ k: 'q49', x: q.x + .03, y: q.y + .035, s: .020, a: sm(.9, 1.0, v) * sm(1.9, 1.6, v) }); }); } }
    if (u < .5 && g) { const o = plate(Q.set(0, -.3, 1.18), {}); [-.27, .27].forEach((x, i) => im({ k: 'pa49', x: x, y: o.y + .03 + u * .02, s: .030 * (1 + .5 * Math.exp(-u * 14)), a: sm(0, .03, u) * sm(.5, .3, u), r: i ? .12 : -.12 })); }
    st.sa.forEach((a, i) => { const v = t - a; if (v < .8) { const o = plate(st.P[i].top(Q), {}); im({ k: 'sal49', x: o.x, y: o.y + .035, s: .030 * (1 + .4 * Math.exp(-v * 13)), a: sm(0, .03, v) * sm(.8, .5, v) }); } });
  },
  ev: (g) => [[17, () => g.ui.tip('往上撥，<em>敬禮</em>', 1.4)], [33.4, () => g.ui.tip('重拍，<em>兩手一起拍</em>', 1.8)], [68.7, () => g.ui.say('lch_49x', 'lch')], [98, () => g.ui.zz(0)], [136.7, () => g.ui.say('lch_49y', 'lch')], [156, () => g.ui.zz(3)], [172.6, () => g.ui.say('lch_49w', 'lch')], [198, () => g.ui.zz(1)], [226, () => g.ui.zz(2)]],
});
