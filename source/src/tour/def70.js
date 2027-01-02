// 第七十關 睡覺直播：一百萬人看他們打呼，燈太亮，沒有人睡得著。彈幕從右邊飛過去，越來越多、越來越快，會擋住音符。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['fan', 'zhen', 'xia', 'du'];
const SAY = ['睡了沒？', '好可愛喔', '那個阿伯在裝睡', '加一', '我也要睡了', '左邊那個會笑', '髮捲哪裡買', '我爸也這樣', '哈哈哈哈哈', '不要吵他們啦', '現在幾點', '好療癒', '翻身！翻身！', '打呼聲好準'];
const COL = [['#ffffff', '#e8f0ff'], ['#ffe08a', '#fff4c8'], ['#9ae8c8', '#d8fff0'], ['#ffb0cc', '#ffe0ea'], ['#a8c8ff', '#e0ecff']];
// 每一條彈幕：幾拍出來、第幾條字、高度
const DM = []; { let b = 26, i = 0; while (b < 166) { DM.push([b, (i * 5 + 2) % SAY.length, ((i * .618) % 1)]); b += b < 56 ? 3.2 : b < 88 ? 2.2 : b < 128 ? 1.35 : b < 140 ? 1.1 : .8; i++; } }
function art() {
  SAY.forEach((s, i) => word('dm70' + i, s, { font: 'Huninn', px: 58, c: COL[i % 5][0], c2: COL[i % 5][1], ol: '#28304e' }));
  for (let i = 0; i < 10; i++) word('n70' + i, String(i), { font: 'Huninn', px: 60, c: '#ffffff', c2: '#ffd0dc', ol: '#a8203c' }); word('ren70', '人在看', { font: 'Huninn', px: 54, c: '#ffffff', c2: '#ffd0dc', ol: '#a8203c' }); word('com70', '，', { font: 'Huninn', px: 54, c: '#ffffff', c2: '#ffd0dc', ol: '#a8203c' });
  slot('ht70', 90, 90, (x) => { x.fillStyle = '#ff5a7a'; x.strokeStyle = '#ffffff'; x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath(); x.moveTo(0, 30); x.bezierCurveTo(-46, -4, -26, -38, 0, -14); x.bezierCurveTo(26, -38, 46, -4, 0, 30); x.closePath(); x.stroke(); x.fill(); });
  slot('off70', 420, 130, (x) => { x.fillStyle = 'rgba(20,24,44,.86)'; x.beginPath(); x.roundRect(-196, -50, 392, 100, 26); x.fill(); x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '46px Huninn'; x.fillText('直播已經結束', 0, 2); });
}
export default (basic) => ({
  set: 's70', song: 70, spr: art, lanes: KEYS, tx: [-.370, -.125, .125, .370], co: [0, .05], ly: -.08,
  name: '睡覺直播', mv: '第七十樂章', tune: '李斯特〈匈牙利狂想曲第二號〉', amb: 'store', ambG: .25, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.1, 1, 0], bpm: 108,
  dreams: { fan: ['fan_70z'] },
  dreamRamp: (b) => sm(172, 178, b) * sm(500, 490, b),
  singer: (b, m) => m < 66 ? 0 : m < 72 ? 1 : m < 79 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.film = null; st.cnt = 12; st.pe = [9, 4, 14, 22]; st.pw = [0, 0, 0, 0]; },
  onHit(g, n) { if (!g.mini && Math.random() < .3) { const o = plate(this.P[n.l].top(Q), {}); emit({ k: 'ht70', x: o.x + (Math.random() - .5) * .06, y: o.y + .02, vx: (Math.random() - .5) * .08, vy: .16, g: -.02, s: .012, life: 1.1, a: .95, vr: .5 }); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 4 + i * .9); p.rT = s * .022; if (!p.wake) p.nd = .05 + .03 * Math.abs(s);
      if (play) { st.pe[i] -= dt; if (st.pe[i] < 0) { st.pw[i] = .9; st.pe[i] = 9 + Math.random() * 8; } st.pw[i] = Math.max(0, st.pw[i] - dt); p.lidT = st.pw[i] > 0 ? .30 : 0; p.look = st.pw[i] > 0 ? [0, .1] : [0, 0]; } });
    if (!real) return; if (F.off) { const u = t - F.off, o = plate(Q.set(0, 1.5, 2.1), {}); im({ k: 'off70', x: o.x, y: o.y, s: .036, a: sm(.2, .6, u) * sm(4.2, 3.4, u) }); return; }
    if (!g && !F.live) return;
    // 人數
    const want = play ? mix(1, 1038204, sm(0, 168, bt) ** 2) + 812 : F.n ?? 1200; st.cnt += (want - st.cnt) * Math.min(1, dt * 3); { const str = String(Math.round(st.cnt)).replace(/\B(?=(\d{3})+(?!\d))/g, ','), w = .0155; let x = -(str.length * w + .07) / 2; const y = .345; for (const c of str) { im({ k: c === ',' ? 'com70' : 'n70' + c, x: x + w / 2, y, s: .0155, a: .95 }); x += c === ',' ? w * .7 : w; } im({ k: 'ren70', x: x + .045, y, s: .0155, a: .95 }); }
    // 彈幕
    if (play) for (const [b, k, h] of DM) { const sp = b < 56 ? 7 : b < 88 ? 6.2 : b < 128 ? 5.6 : 5, u = (bt - b) / sp; if (u < 0 || u > 1) continue; im({ k: 'dm70' + k, x: mix(.66, -.66, u), y: mix(-.02, .29, h), s: b >= 140 ? .026 : .022, a: .88 }); }
    else if (F.dm) for (let i = 0; i < 7; i++) { const u = (t * .16 + i * .3) % 1; im({ k: 'dm70' + (i * 3 + Math.floor(t * .16 + i * .3) * 5) % SAY.length, x: mix(.66, -.66, u), y: .02 + .045 * i, s: .022, a: .88 }); }
  },
  ev: (g) => [[3, () => g.ui.tip('燈好亮。<em>慢慢來</em>', 1.5)], [25, () => g.ui.tip('彈幕會擋住，<em>聽節奏</em>', 1.8)], [50, () => g.ui.zz(0)], [76, () => g.ui.zz(3)], [88, () => g.ui.tip('越來越多了，<em>看縫</em>！', 1.4)], [112, () => g.ui.zz(1)], [139, () => { g.ui.light([0, .55, .55]); g.ui.tip('一百萬人！', 1.2); }], [154, () => g.ui.zz(2)]],
});
