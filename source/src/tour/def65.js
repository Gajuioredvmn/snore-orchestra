// 第六十五關 夜班工廠：底下同一段節奏從頭到尾不變。一開始只有第一個人睡著，唱完一段，多睡一個。最後整面牆的鬧鐘一起響，沒有人醒。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['syi', 'zbi', 'fat', 'sit'];
// 第幾拍睡著（跟 tour/s65.py 的 JOIN 同一份）
const JOIN = [-9, 5.5, 53.5, 92.5], RING = 158.8;
const COL = [['#e85a4a', '#b83a30'], ['#f0b83a', '#c08a20'], ['#5a9ad0', '#3a70a0'], ['#e88ab0', '#b85a84'], ['#6ab08a', '#408a64']];
function art() {
  COL.forEach(([a, b], i) => slot('ck65' + i, 150, 170, (x) => { x.lineJoin = x.lineCap = 'round'; x.strokeStyle = '#2a2430'; x.lineWidth = 7; x.fillStyle = '#d8dce4'; for (const q of [-1, 1]) { x.save(); x.translate(q * 32, -48); x.rotate(q * .5); x.beginPath(); x.arc(0, 0, 21, Math.PI, 0); x.closePath(); x.fill(); x.stroke(); x.restore(); x.beginPath(); x.moveTo(q * 30, 44); x.lineTo(q * 42, 64); x.stroke(); } x.beginPath(); x.moveTo(0, -46); x.lineTo(0, -66); x.stroke(); x.fillStyle = a; x.beginPath(); x.arc(0, 6, 50, 0, 7); x.fill(); x.stroke(); x.fillStyle = b; x.beginPath(); x.arc(0, 6, 50, .3, 2.84); x.arc(0, -4, 48, 2.7, .44, true); x.fill(); x.fillStyle = '#fffdf4'; x.beginPath(); x.arc(0, 6, 36, 0, 7); x.fill(); x.lineWidth = 6; x.beginPath(); x.moveTo(-15, -6); x.lineTo(0, 6); x.lineTo(20, -6); x.stroke(); }));
  word('dg65', '鈴——', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffe08a', ol: '#a83020', grow: .08 }); word('dn65', '叮', { font: 'DelaGothicOne', px: 62, c: '#ffffff', c2: '#ffe9a8', ol: '#6a4a10' }); word('sl65', '睡著了', { font: 'Huninn', px: 60, c: '#ffffff', c2: '#c8e8dc', ol: '#1f4a40' });
}
export default (basic) => ({
  set: 's65', song: 65, spr: art, lanes: KEYS, tx: [-.385, -.135, .13, .385], co: [0, .05], ly: -.08,
  name: '夜班工廠', mv: '第六十五樂章', tune: '拉威爾〈波麗露〉', amb: 'store', ambG: .3, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.5, .6, 0], bpm: 78,
  dreams: { fat: ['fat_65z'] },
  dreamRamp: (b) => sm(169, 175, b) * sm(500, 490, b),
  singer: (b, m) => b < 6 ? 0 : b < 54 ? (m < 67 ? 0 : 1) : b < 93 ? (m < 72 ? 1 : 2) : m < 69 ? 0 : m < 76 ? 1 : m < 82 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.film = null; st.up = [0, 0, 0, 0]; st.zt = [-9, -9, -9, -9]; st.belt = 0; st.hp = [-9, -9, -9, -9]; st.rg = 0; },
  onHit(g, n) { if (n.l < 4) this.hp[n.l] = this.tt; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.P.forEach((p, i) => { if (i > 3) return; if (play) { const up = bt < JOIN[i] ? 1 : 0; if (up) { p.wake = 1; const q = JOIN[i] - bt; p.lidT = q < 8 ? .55 - .35 * Math.abs(Math.sin(t * 1.3)) : .8; p.look = [Math.sin(t * .6 + i) * .4, -.5]; } else if (st.up[i]) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.9); st.zt[i] = t; } st.up[i] = up; } const s = Math.sin(bt * Math.PI / 3 + i * .9), h = t - st.hp[i]; p.rT = s * .018; if (!p.wake) p.nd = .05 + .03 * Math.abs(s) + (h < .2 ? .02 : 0); });
    if (!real) return;
    // 輸送帶上的鬧鐘：一拍走一小步
    const on = g || st.film, beat = play ? bt : t * 1.25, fr = beat % 1, pos = Math.floor(beat) + sm(0, .45, fr), rg = F.ring ? 1 : play ? sm(RING, RING + .2, bt) * (bt < 166 ? 1 : 0) : 0;
    for (let i = -1; i < 7; i++) { const u = (i + .5 * pos) % 1, k = Math.floor(.5 * pos) - i, x = -1.50 + .52 * (i + (.5 * pos - Math.floor(.5 * pos))), o = plate(Q.set(x, -.52, .835), {}); let hop = 0, near = -1; st.P.forEach((p, l) => { if (l < 4 && Math.abs(x - [-.945, -.325, .320, .940][l]) < .26) near = l; }); if (near >= 0) { const h = t - st.hp[near]; if (h < .28) hop = Math.sin(h / .28 * Math.PI) * .016; } im({ k: 'ck65' + (((k % 5) + 5) % 5), x: o.x + (rg ? Math.sin(t * 60 + i) * .003 : 0), y: o.y + hop, s: .040, r: rg ? Math.sin(t * 50 + i * 2) * .12 : hop * 3, a: 1 }); if (hop > .012 && g && Math.random() < dt * 14) emit({ k: 'star', x: o.x, y: o.y + .035, vx: (Math.random() - .5) * .2, vy: .2, g: .6, s: .010, life: .4, a: 1 }); }
    if (!on) return;
    st.P.forEach((p, i) => { const u = t - st.zt[i]; if (i < 4 && u < 1.4) { const o = plate(p.top(Q), {}); im({ k: 'sl65', x: cl(o.x, -.36, .36), y: o.y + .04 + u * .01, s: .024, a: sm(0, .1, u) * sm(1.4, 1.0, u) }); } });
    // 整面牆一起響
    if (rg) { for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const o = plate(Q.set(-1.18 + .295 * i, 1.38, 1.36 + .38 * j + .26), {}), b = Math.abs(Math.sin(t * 30 + i * 2 + j)); im({ k: 'dot', x: o.x + (b - .5) * .006, y: o.y, s: .018 + .010 * b, a: .5 * b * rg, c: [1, .85, .4], add: 1 }); } if (Math.random() < dt * 9) { const o = plate(Q.set(-1.18 + .295 * Math.floor(Math.random() * 9), 1.38, 1.62 + .38 * Math.floor(Math.random() * 4)), {}); emit({ k: 'dn65', x: o.x, y: o.y, vx: 0, vy: .06, g: 0, s: .016, life: .6, a: 1 }); } im({ k: 'dg65', x: Math.sin(t * 50) * .003, y: .30, s: .050 * (1 + .04 * Math.sin(t * 40)), a: rg }); }
    if (play && rg && !st.rg) { st.rg = 1; sfx('ring', .5); }
  },
  ev: (g) => [[1, () => g.ui.tip('達、達達達。<em>同一段節奏</em>', 1.6)], [13, () => g.ui.tip('旋律停下來，<em>手不要停</em>', 1.5)], [36, () => g.ui.zz(0)], [72, () => g.ui.zz(2)], [108, () => g.ui.zz(3)], [126, () => g.ui.zz(1)], [141, () => g.ui.light([.25, .95, 0])], [150, () => g.ui.zz(0)], [162, () => sfx('ring', .5)]],
});
