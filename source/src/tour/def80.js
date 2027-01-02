// 第八十關 當年的音樂廳：一開始只有莫眠自己的呼吸。走過的每一關，那些人一個一個進來坐下、打呼，換大家指揮他。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { pull } from '../net.js';
const Q = new T.Vector3(), KEYS = ['ba', 'mo', 'ao', 'man'];
const JOIN = [59, -9, 23, 83]; // 跟 tour/s80.py 的 JOIN 同一份，早一點點
// 觀眾：a/crowd80.webp 裡的順序，一排十二個
const CROWD = 'fan zhen xia lai du cai ke hu meng yao fang yan ma jie baby jing wen bao lun tong yu mi lei bian hou gan guo liu hao mian cheng jia gong qian kai hail yuon yung zhou dai lin heh jhu ais ji bui xin zhj mei an guy sng lia ray sin jan gza mkf cha kle kma zgn gul tuf tjn jch fei mba sju oak jca jpi luo hpa shr huq nai hye bgn wlx pdu shd shk sui chk gzn jxa yay lgt mrs wlg ydm xxn zhg lum syi ttg bjn qxi liy yxy jbh'.split(' ');
// 座位（跟 art/s80.py 的 SEAT 同一份）。前面中間先坐，再往旁邊、往後
const ST = []; for (let j = 0; j < 10; j++) for (let i = 0; i < 11 - j % 2; i++) ST.push([-(11 - j % 2 - 1) * .135 + .27 * i, 1.55 + .36 * j, 1.30 + .215 * j, j]);
ST.sort((a, b) => a[3] * .34 + Math.abs(a[0]) - b[3] * .34 - Math.abs(b[0])); ST.length = CROWD.length;
const MAN = ST.map((s, i) => { const h = ((i * 7919) % 997) / 997, at = i < 46 ? mix(30, 104, Math.pow(i / 46, .8)) : mix(98, 126, (i - 46) / 56); return { x: s[0], y: s[1], z: s[2], j: s[3], i, h, at: at + h * 1.5, d: s[0] < 0 ? -1 : 1 }; }).sort((a, b) => b.j - a.j);
let HEADS = null;
const COAT = ['#7a4a5a', '#3f5f7a', '#5a6a4a', '#8a6a3a', '#5a4a78', '#3a6a6a', '#8a4a3a', '#4a4a5a'];
function art() {
  CROWD.forEach((k, i) => slot('p80' + i, 96, 116, (x) => { x.fillStyle = COAT[(i * 5) % 8]; x.beginPath(); x.moveTo(-44, 58); x.bezierCurveTo(-44, 24, -24, 16, 0, 16); x.bezierCurveTo(24, 16, 44, 24, 44, 58); x.closePath(); x.fill(); x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.moveTo(-9, 17); x.lineTo(0, 34); x.lineTo(9, 17); x.closePath(); x.fill(); if (HEADS) x.drawImage(HEADS, (i % 12) * 112, Math.floor(i / 12) * 112, 112, 112, -46, -58, 92, 92); }));
  word('z80', 'z', { font: 'DelaGothicOne', px: 54, c: '#ffffff', c2: '#ffe6b8', ol: '#4a1c1c' });
  [['ba80', '電視關了。'], ['ao80', '換我坐這裡。'], ['ma80', '門沒有鎖。']].forEach(([k, s]) => word(k, s, { font: 'Huninn', px: 60, c: '#ffffff', c2: '#ffe2b0', ol: '#5a2a20' }));
  slot('jb80', 260, 300, (x) => { x.save(); x.rotate(-.03); x.fillStyle = 'rgba(20,16,30,.35)'; x.fillRect(-116, -132, 240, 276); x.fillStyle = '#fffaf0'; x.fillRect(-120, -138, 240, 276); x.fillStyle = '#e0483a'; x.fillRect(-120, -138, 240, 54); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.font = '34px DelaGothicOne'; x.fillText('徵　人', 0, -110); x.fillStyle = '#2a2430'; x.font = '44px Huninn'; x.fillText('大夜班', 0, -44); x.font = '24px Huninn'; x.fillText('需要很會失眠的人。', 0, 6); x.fillStyle = '#7a7f8c'; x.font = '27px Iansui'; x.save(); x.translate(18, 82); x.rotate(-.08); x.fillText('我不行了。', 0, 0); x.restore(); for (const q of [-1, 1]) { x.fillStyle = 'rgba(255,230,140,.85)'; x.save(); x.translate(q * 92, -134); x.rotate(q * .5); x.fillRect(-26, -9, 52, 18); x.restore(); } x.restore(); });
}
export default (basic) => ({
  set: 's80', song: 80, spr: art, lanes: KEYS, tx: [-.385, -.135, .125, .380], co: [0, .05], ly: -.08,
  pre: async () => { if (!HEADS) HEADS = await createImageBitmap(await pull('a/crowd80.webp')); },
  name: '當年的音樂廳', mv: '第八十樂章', tune: '布拉姆斯〈搖籃曲〉', amb: 'hall', ambG: .4, ap: 1.2,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [1, 0, 0], bpm: 76,
  dreams: { ba: ['ba_80z'] },
  dreamRamp: () => 0,
  singer: (b, m) => b < 24 ? 1 : b < 60 ? (m < 69 ? 1 : 2) : b < 84 ? (m < 65 ? 0 : m < 71 ? 1 : 2) : b > 176 ? 1 : m < 67 ? 0 : m < 72 ? 1 : m < 79 ? 3 : 2,
  init(st, set) { basic(st, set); st.S = set; st.B8 = KEYS.map((k) => set.C['body_' + k]); st.film = null; st.here = [0, 1, 0, 0]; st.jt = [-9, -9, -9, -9]; st.fr = 0; st.lt = 1; st.done = 0; },
  come(i) { this.here[i] = 1; this.jt[i] = this.tt; const p = this.P[i]; p.wake = 1; p.lidT = .8; p.look = [i < 1 ? .6 : -.6, 0]; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, wN = L.wN.value, wL = L.wL.value, wM = L.wM.value, real = wN + wL + wM > .001 || st.film, F = st.film || {};
    if (play) JOIN.forEach((b, i) => { if (b > 0 && !st.here[i] && bt > b) { st.come(i); sfx('door', .3); } if (b > 0 && st.here[i] && bt > b + 2.4 && st.P[i].wake && !st.up80) { const p = st.P[i]; p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.8); } });
    const HR = F.here || st.here; st.B8.forEach((m, i) => { const v = !!HR[i]; if (m) m.mesh.visible = v; st.P[i].h.mesh.visible = v; });
    // 莫眠：還醒著，眼皮一遍一遍往下掉；最後一個音才真的閉上
    if (!F.mo) { const m = st.P[1]; if (play) { if (bt < 176) { const q = cl(bt / 176); m.wake = 1; m.lidT = cl(.92 - .62 * q - .10 * q * (.5 + .5 * Math.sin(t * .8)), .16, 1); m.look = [Math.sin(t * .3) * .35 * (1 - q), mix(.1, -.4, q)]; m.feel = bt > 108 && bt < 156 ? .4 : 0; } else if (m.wake) { m.wake = 0; m.lidT = 0; m.look = [0, 0]; } } else if (g && g.mini) { m.wake = 1; m.lidT = .7; m.look = [0, -.2]; } }
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 3 + i * .7), v = t - st.jt[i]; p.rT = s * .020 + (v < .5 ? .08 * Math.sin(v * 12) * (1 - v * 2) : 0); if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    if (!real) return;
    // 觀眾
    const lum = cl(.34 * wN + .86 * wL + 1.0 * wM, 0, 1.06), c = [lum * mix(.86, 1, cl(wL + wM)), lum * mix(.74, .97, cl(wL + wM)), lum * mix(.66, .92, cl(wL + wM))], big = play && bt > 108 && bt < 156;
    for (const m of MAN) {
      const u = F.full ? 9 : play ? (bt - m.at) / 3.2 : -1; if (u < 0) continue;
      const w = cl(u), k = w * w * (3 - 2 * w), x = mix(m.x + m.d * 1.1, m.x, k), step = w < 1 ? Math.abs(Math.sin(w * 15 + m.h * 6)) * .035 : 0, br = Math.sin(t * (1.5 + m.h * .4) + m.h * 20), o = plate(Q.set(x, m.y - .05, m.z + .205 + (1 - k) * .03 + step + .004 * br), {}); if (Math.abs(o.x) > .62) continue;
      const a = plate(Q.set(x + .1, m.y - .05, m.z + .205), {}), s = (a.x - o.x) * 1.45; im({ k: 'p80' + m.i, x: o.x, y: o.y, s: s * (1 + .012 * br), r: (w < 1 ? Math.sin(w * 15 + m.h * 6) * .07 : Math.sin(t * .6 + m.h * 9) * .035 + (m.h - .5) * .10), a: w < 1 ? cl(u * 6) : 1, c });
      if (w >= 1 && m.h < (big ? .55 : .26) && lum > .2) { const q = (t * (.30 + .18 * m.h) + m.h * 7) % 1; im({ k: 'z80', x: o.x + s * .5 + q * .010, y: o.y + s * .5 + q * .030, s: (.007 + .005 * q) * (big ? 1.3 : 1), a: sm(0, .15, q) * sm(1, .7, q) * .85, r: Math.sin(q * 5 + m.h * 9) * .2 }); }
    }
    // 守夜燈的光暈
    { const o = plate(Q.set(-.012, -.62, .595), {}), q = wN * (1 - .5 * cl(wL + wM)); if (q > .01) { im({ k: 'dot', x: o.x, y: o.y, s: .16 + .006 * Math.sin(t * 2.3), a: .42 * q, c: [1, .78, .42], add: 1 }); im({ k: 'dot', x: o.x, y: o.y, s: .05, a: .75 * q, c: [1, .9, .66], add: 1 }); } }
    if (!play) return;
    [[2, 'ao80'], [0, 'ba80'], [3, 'ma80']].forEach(([i, k]) => { const u = t - st.jt[i]; if (u > 2.2) return; const o = plate(st.P[i].top(Q), {}); im({ k, x: cl(o.x, -.32, .32), y: o.y + .045 + u * .01, s: .025, a: sm(0, .12, u) * sm(2.2, 1.6, u) }); });
    if (big && Math.random() < dt * 9) emit({ k: 'dot', x: (Math.random() - .5) * .95, y: .52, vx: (Math.random() - .5) * .05, vy: -.10, g: 0, s: .004 + Math.random() * .004, life: 5, a: .8, c: [1, .85, .5], sway: [1.6, .05, Math.random() * 6], add: 1 });
  },
  ev: (g) => [[.2, () => g.ui.tip('他吸氣，<em>按住</em>；吐氣，<em>放開</em>', 2)], [20, () => g.ui.light([1, .08, 0])], [44, () => g.ui.light([.9, .25, 0])], [58, () => g.ui.say('ba_80a')], [64, () => g.ui.light([.7, .5, 0])], [70, () => g.ui.zz(0)], [84, () => g.ui.light([.4, .75, .1])], [96, () => g.ui.zz(2)], [104, () => g.ui.say('fan_80a')], [108, () => { g.ui.light([.1, .25, .95]); g.kick = .5; }], [116, () => g.ui.zz(3)], [128, () => g.ui.zz(0)], [142, () => g.ui.zz(2)], [155, () => g.ui.light([.7, .45, .1])], [162, () => g.ui.light([1, .18, 0])], [170, () => g.ui.light([1, .05, 0])], [177, () => g.ui.tip('最後一個音。<em>按到完</em>', 2)]],
});
