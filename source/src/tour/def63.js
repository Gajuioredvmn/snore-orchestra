// 第六十三關 高山氣象站：三個長音報三個數字（溫度、風速、積雪），接著左右左右的鼓是添柴火。外面越來越冷，爐子要顧著；最後太陽出來。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['lum', 'zhg', 'zgo', 'hxs'];
// 六次報天氣（拍，跟 tour/s63.py 的 call 同一份）：溫度、風、雪
const CALL = [[4, '零下三度', '風　七級', '雪　十公分'], [36, '零下五度', '風　九級', '雪　三十'], [68, '零下八度', '風　十一級', '雪　五十'], [100, '零下十度', '風　十二級', '雪　八十'], [116, '零下十二度', '風　停了', '雪　一公尺'], [148, '零下九度', '風　兩級', '雪　停了']];
const DEG = [-1, -3, -5, -8, -10, -12, -9], X0 = 1.16, Y0 = 1.72;
function art() {
  slot('tube63', 90, 420, (x) => { x.fillStyle = '#dfe6ee'; x.strokeStyle = '#48505c'; x.lineWidth = 7; x.beginPath(); x.roundRect(-15, -198, 30, 360, 15); x.fill(); x.stroke(); x.fillStyle = '#e2382e'; x.beginPath(); x.arc(0, 172, 28, 0, 7); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.arc(-9, 163, 7, 0, 7); x.fill(); x.fillStyle = '#48505c'; for (let i = 0; i < 9; i++) x.fillRect(20, -180 + i * 38, i % 2 ? 11 : 20, 5); });
  slot('red63', 20, 100, (x) => { x.fillStyle = '#e2382e'; x.fillRect(-8, -50, 16, 100); });
  slot('fk63', 50, 50, (x) => { const g = x.createRadialGradient(0, 0, 0, 0, 0, 22); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(240,246,255,.85)'); g.addColorStop(1, 'rgba(230,240,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 22, 0, 7); x.fill(); });
  CALL.forEach((c, i) => c.slice(1).forEach((s, j) => word('c63' + i + j, s, { font: 'Huninn', px: 62, c: '#eafff0', c2: '#9af0c0', ol: '#123a34' })));
  word('sun63', '天亮了', { font: 'Iansui', px: 92, c: '#ffffff', c2: '#ffd98a', ol: '#7a3a1a', grow: .05 }); word('fire63', '添柴', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#ffc46a', ol: '#6a2410' }); word('yes63', '有。', { font: 'Huninn', px: 72, c: '#eafff0', c2: '#9af0c0', ol: '#123a34' });
}
export default (basic) => ({
  set: 's63', song: 63, spr: art, lanes: KEYS, tx: [-.385, -.185, .185, .385], co: [0, .05], ly: -.08,
  name: '高山氣象站', mv: '第六十三樂章', tune: '理查・史特勞斯〈查拉圖斯特拉如是說〉', amb: 'wind', ambG: .5, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'zhg' ? [C.body_zhg, C.alt_zhg] : [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.9, .2, 0], bpm: 88,
  dreams: { zhg: ['zhg_63z'] },
  dreamRamp: (b) => sm(186, 192, b) * sm(500, 490, b),
  singer: (b, m) => m < 62 ? 0 : m < 69 ? 1 : m < 75 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.MB = [set.C.body_zhg, set.C.alt_zhg]; st.film = null; st.fr = .5; st.fb = -9; st.deg = -1; st.cs = []; st.done = -1; st.sun = -9; },
  onHit(g, n) { this.fr = Math.min(1, this.fr + .05); if ((n.l === 1 || n.l === 2) && n.ty === 'tap' && CALL.some(([a]) => this.bt > a + 9.5 && this.bt < a + 16)) { this.fb = this.tt; this.fr = Math.min(1, this.fr + .1); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; st.bt = bt; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    const ci = play ? CALL.findIndex(([a]) => bt > a - 1.2 && bt < a + 10) : -1, mic = ci >= 0 || !!F.mic;
    st.MB.forEach((m, i) => { if (m) m.mesh.visible = real ? i === (mic ? 1 : 0) : i === 0; });
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 4 + i * .9); p.rT = s * (i === 1 && mic ? .008 : .022); if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    st.fr = Math.max(.25, st.fr - dt * .05); if (!real) return;
    // 溫度計
    const n = play ? CALL.filter(([a]) => bt > a + 1.5).length : 0, want = F.deg ?? (play ? DEG[n] : -1); st.deg += (want - st.deg) * Math.min(1, dt * 1.4);
    { const o = plate(Q.set(X0, Y0, 2.26), {}), a = plate(Q.set(X0, Y0, 1.90), {}), b = plate(Q.set(X0, Y0, 2.56), {}), u = cl((st.deg + 16) / 20), h = (b.y - a.y) * u; im({ k: 'tube63', x: o.x, y: o.y, s: (b.y - a.y) * .66, a: 1 }); im({ k: 'red63', x: o.x, y: a.y - .004 + h / 2, s: h / 2 + .004, sx: .016 / (h + .008) * 2.1, a: 1 }); }
    // 爐火
    { const u = t - st.fb, k = (u < .5 ? .5 * (1 - u / .5) : 0) + st.fr * (.8 + .2 * Math.sin(t * 11) * Math.sin(t * 7.3)), o = plate(Q.set(0, .40, .44), {}); im({ k: 'dot', x: o.x, y: o.y, s: .075 + .05 * k, a: .30 + .35 * k, c: [1, .55, .2], add: 1 }); if ((g || st.film) && Math.random() < dt * (1 + k * 5)) emit({ k: 'dot', x: o.x + (Math.random() - .5) * .04, y: o.y + .01, vx: (Math.random() - .5) * .05, vy: .07, g: -.02, s: .0035, life: .8, a: .8, c: [1, .7, .3], add: 1 }); }
    // 窗外的雪
    { const A = plate(Q.set(-.70, 1.78, 2.68), {}), B = plate(Q.set(.70, 1.78, 1.90), {}), str = F.calm || (play && bt > 126) ? .5 : 1, N = play && bt > 158 || F.calm ? 10 : 26, w = B.x - A.x, h = A.y - B.y; for (let i = 0; i < N; i++) { const q = (i * .618 + t * .32 * str * (.7 + i % 3 * .2)) % 1, v = (i * .377 + t * .25 * (.7 + i % 4 * .15)) % 1, x = A.x + w * q, y = A.y - h * v; if (Math.abs(x) < .030) continue; im({ k: 'fk63', x, y, s: .004 + .003 * (i % 3), a: .8 }); } }
    if (!g && !st.film) return;
    // 報出去的數字
    if (ci >= 0) { const c = CALL[ci]; [0, 2, 4].forEach((d, j) => { const u = bt - c[0] - d, e = j === 2 ? 5 : 3.2; if (u > 0 && u < e) { const y = .235 - j * .050; im({ k: 'c63' + ci + j, x: 0, y: y + .01 * sm(.4, 0, u), s: .024 * (1 + .3 * Math.exp(-u * 8)), a: sm(0, .15, u) * sm(e, e - .6, u) }); } }); }
    if (mic) { const o = plate(Q.set(-1.18, 1.30, 1.0), {}); for (let i = 0; i < 3; i++) { const v = (t * .9 + i / 3) % 1; im({ k: 'dot', x: o.x - .016 + .016 * i, y: o.y, s: .006 + .006 * Math.abs(Math.sin(t * 9 + i * 2)), a: .8, c: [.5, 1, .7], add: 1 }); } }
    { const u = t - st.fb; if (u < .5 && play) { const o = plate(Q.set(0, .4, .98), {}); im({ k: 'fire63', x: .0, y: o.y + .02 + u * .03, s: .020, a: sm(.5, .25, u) }); } }
    if (F.yes) { const u = t - F.yes; if (u < 1.6) { const o = plate(Q.set(-1.18, 1.30, 1.2), {}); im({ k: 'yes63', x: o.x + .03, y: o.y + .03 + u * .01, s: .030, a: sm(0, .08, u) * sm(1.6, 1.1, u) }); } }
    { const u = t - st.sun; if (u < 3 && play) im({ k: 'sun63', x: 0, y: .26, s: .050, a: sm(0, .3, u) * sm(3, 2.2, u) }); }
  },
  ev: (g) => [[2.5, () => g.ui.tip('三個長音，<em>報三個數字</em>', 1.6)], [13, () => g.ui.tip('左右左右，<em>添柴火</em>', 1.5)], [24, () => g.ui.zz(0)], [56, () => g.ui.zz(3)], [88, () => g.ui.zz(2)], [136, () => g.ui.zz(0)], [147, () => g.ui.light([.45, .15, .5], 3)], [163, () => { g.ui.light([0, .1, 1], 5); g.st.sun = g.st.tt; }]],
});
