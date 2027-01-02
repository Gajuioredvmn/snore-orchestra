// 第三十九關 守歲麻將桌：東南西北輪流，按一下打一張；「碰！」要兩個人一起。
import { T, V } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _a = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], TY = -.62, TZ = .65, F4 = ['東', '南', '西', '北'];
const FACE = [['東', '#1a1a24'], ['南', '#1a1a24'], ['西', '#1a1a24'], ['北', '#1a1a24'], ['中', '#d8282a'], ['發', '#1f8a4a'], ['萬', '#d8282a', '三'], ['萬', '#d8282a', '八'], ['o', 5], ['o', 2], ['|', 6], ['|', 3]];
function art() {
  FACE.forEach((f, i) => slot('mj39_' + i, 84, 108, (x) => { // 一張牌：白面、綠背的厚度
    x.fillStyle = '#1f7a4c'; x.beginPath(); x.roundRect(-33, -44, 66, 96, 11); x.fill(); const g = x.createLinearGradient(0, -48, 0, 40); g.addColorStop(0, '#fffdf4'); g.addColorStop(1, '#efe6cf'); x.fillStyle = g; x.beginPath(); x.roundRect(-33, -50, 66, 90, 11); x.fill(); x.strokeStyle = '#c8b890'; x.lineWidth = 2; x.stroke(); x.textAlign = 'center'; x.textBaseline = 'middle';
    if (f[0] === 'o') { const P = f[1] === 5 ? [[-15, -28], [15, -28], [0, -5], [-15, 18], [15, 18]] : [[0, -24], [0, 14]], r = f[1] === 5 ? 9.5 : 14; P.forEach(([a, b], k) => { x.strokeStyle = ['#1f6ab0', '#1f8a4a', '#d8282a', '#1f8a4a', '#1f6ab0'][k]; x.lineWidth = r * .42; x.beginPath(); x.arc(a, b, r * .76, 0, 7); x.stroke(); x.fillStyle = '#d8282a'; x.beginPath(); x.arc(a, b, r * .26, 0, 7); x.fill(); }); }
    else if (f[0] === '|') { const P = f[1] === 6 ? [[-16, -25], [0, -25], [16, -25], [-16, 14], [0, 14], [16, 14]] : [[0, -25], [-12, 14], [12, 14]]; x.lineCap = 'round'; P.forEach(([a, b], k) => { x.strokeStyle = k % 3 === 1 && f[1] === 6 ? '#d8282a' : '#1f8a4a'; x.lineWidth = 6.5; x.beginPath(); x.moveTo(a, b - 12); x.lineTo(a, b + 12); x.stroke(); }); }
    else if (f[2]) { x.fillStyle = '#1a1a24'; x.font = '32px Huninn'; x.fillText(f[2], 0, -25); x.fillStyle = f[1]; x.font = '40px Huninn'; x.fillText(f[0], 0, 12); }
    else { x.fillStyle = f[1]; x.font = '56px Huninn'; x.fillText(f[0], 0, -4); }
  }));
  word('pong39', '碰！', { font: 'DelaGothicOne', px: 120, c: '#ffffff', c2: '#ffb03a', ol: '#5a1408', grow: .08 }); word('hu39', '胡了！', { font: 'DelaGothicOne', px: 120, c: '#fff6c8', c2: '#ff5a3a', ol: '#5a0808', grow: .08 });
  F4.forEach((t, i) => word('wind39_' + i, t, { font: 'Huninn', px: 62, c: '#fff6e0', c2: '#ffd070', ol: '#5a1a10', rise: 0 }));
}
export default (basic) => ({
  set: 's39', song: 39, spr: art, lanes: ['ba', 'ma', 'jie', 'nai'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '守歲麻將桌', mv: '第三十九樂章', tune: '莫札特〈土耳其進行曲〉', amb: 'home', ambG: .4, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'baby' || k === 'dog' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.62, .56, 0], bpm: 118, mercy: .78,
  dreams: { ma: ['ma_39z'], jie: ['jie_39z'], nai: ['nai_39z'] },
  dreamRamp: (b) => sm(152, 158, b) * sm(400, 390, b),
  singer: (b, m) => m < 64 ? 0 : m < 70 ? 1 : m < 77 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.PT = ['baby', 'dog'].map((k) => [set.by[k], set.C['body_' + k]]); st.film = null; st.fly = []; st.po = { t: -9, k: 0 }; st.tn = [0, 0, 0, 0]; for (const [p] of st.PT) { p.wake = 0; p.lidT = 0; } },
  toss(st, i) { st.fly.push({ i, t: st.tt, k: Math.floor(Math.random() * FACE.length), x: (Math.random() - .5) * .8, y: TY + (Math.random() - .5) * .16, r: (Math.random() - .5) * .7 }); if (st.fly.length > 14) st.fly.shift(); },
  onHit(g, n) { this.toss(this, n.l); const k = Math.round(n.t * 20); if (this.lk === k && n.ty === 'tap' && this.ll !== n.l) { this.po = { t: this.tt, k: 0 }; sfx('tock', .4, .7); } this.lk = k; this.ll = n.l; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.PT.forEach(([p, c], i) => { p.h.mesh.visible = real; if (c) c.mesh.visible = real; const s = Math.sin(t * (1.5 - i * .3) + i); p.rT = s * .012; p.nd = .03 + s * .015; if (play && Math.random() < dt * .25) p.puff(.5); if (c) c.u.M.value.identity(); });
    // 下一張輪到誰：燈亮
    let nx = -1, nt = 9; if (live) g.lanes.forEach((l, i) => { for (let j = l.h; j < l.a.length; j++) { const q = l.a[j]; if (q.s) continue; if (q.t - t < nt && q.t - t > -.1) { nt = q.t - t; nx = i; } break; } }); if (F.turn !== undefined) { nx = F.turn; nt = 0; }
    st.P.forEach((p, i) => { st.tn[i] += ((nx === i && nt < 1.2 ? 1 : 0) - st.tn[i]) * (1 - Math.exp(-dt * 16)); const s = Math.sin(bt * Math.PI + i * .8); p.rT = s * .020; if (!p.wake) p.nd = .05 + .03 * Math.abs(s) + .03 * st.tn[i]; });
    if (!real) return;
    st.P.forEach((p, i) => { const o = plate(Q.set(XS[i], TY - .345, .60), {}), a = st.tn[i]; im({ k: 'dot', x: o.x, y: o.y, s: .075, a: .55 * a, c: [1, .72, .3] }); im({ k: 'wind39_' + i, x: o.x, y: o.y, s: .019 * (1 + .25 * a), a: .55 + .45 * a }); });
    for (const f of st.fly) { const e = (t - f.t) / .30, u = cl(e, 0, 1), q = u * u * (3 - 2 * u); if (t - f.t > 6) continue; Q.set(mix(XS[f.i] + .10, f.x, q), mix(-.45, f.y, q), TZ + .05 + Math.sin(Math.PI * u) * .20 * (1 - u * .3)); const o = plate(Q, {}), back = 1 - sm(0, .5, t - f.t - .32); im({ k: 'mj39_' + f.k, x: o.x, y: o.y + .006, s: mix(.014, .034, Math.max(Math.sin(Math.PI * u) * .9 + .1, 0) * back + .001), sx: 1, r: f.r * q * (1 + back * .5), a: sm(6, 5, t - f.t) * (e < 0 ? 0 : 1) * mix(0, 1, back > .02 ? 1 : 0) }); if (e >= 1 && !f.d) { f.d = 1; for (let i = 0; i < 2; i++) emit({ k: 'white', x: o.x, y: o.y, vx: (Math.random() - .5) * .15, vy: .04 + Math.random() * .08, g: .4, s: .004, life: .25, a: .8 }); } }
    { const u = t - st.po.t; if (u < .9) im({ k: st.po.k ? 'hu39' : 'pong39', x: 0, y: .10, s: (st.po.k ? .074 : .056) * (1 + .5 * Math.exp(-u * 12)), a: sm(0, .03, u) * sm(.9, .6, u), r: Math.sin(t * 40) * .03 * sm(.5, 0, u) }); }
  },
  ev: (g) => [[13, () => g.ui.tip('東南西北，<em>從左邊輪到右邊</em>', 1.8)], [18.4, () => g.ui.tip('有人喊<em>「碰」</em>：兩指一起', 1.6)], [39.6, () => g.ui.say('jie_39b', 'jie')], [62, () => g.ui.zz(1)], [84, () => g.ui.say('nai_39b', 'nai')], [107.6, () => g.ui.say('jie_39b', 'jie')], [126, () => g.ui.say('ma_39b', 'ma')], [148, () => g.ui.zz(2)], [170, () => g.ui.zz(3)]],
});
