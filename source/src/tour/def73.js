// 第七十三關 颱風夜停電：整間黑的，只有一根蠟燭。閃電一亮，就是兩個一起按；亮的那一下，才看得清楚大家。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['nai', 'ba', 'ma', 'jie'];
const FLASH = [0, 24, 36, 48, 60, 84, 99, 114, 120, 132, 144, 156, 168, 180, 192, 204, 216, 228]; // 跟 tour/s73.py 一樣
function art() {
  slot('bolt73', 130, 300, (x) => { x.lineJoin = x.lineCap = 'round'; for (const [w, c] of [[16, 'rgba(140,180,255,.45)'], [8, '#eaf2ff']]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(14, -142); x.lineTo(-22, -60); x.lineTo(12, -48); x.lineTo(-26, 34); x.lineTo(8, 42); x.lineTo(-14, 138); x.stroke(); x.lineWidth = w * .6; x.beginPath(); x.moveTo(12, -48); x.lineTo(44, 4); x.lineTo(30, 40); x.stroke(); } });
  slot('rn73', 16, 120, (x) => { const g = x.createLinearGradient(0, -56, 0, 56); g.addColorStop(0, 'rgba(200,220,255,0)'); g.addColorStop(1, 'rgba(220,234,255,.9)'); x.fillStyle = g; x.fillRect(-2, -56, 4, 112); });
  word('bm73', '轟隆', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#a8c8ff', ol: '#1a2448', grow: .08 });
}
export default (basic) => ({
  set: 's73', song: 73, spr: art, lanes: KEYS, tx: [-.370, -.125, .125, .370], co: [0, .05], ly: -.08,
  name: '颱風夜停電', mv: '第七十三樂章', tune: '貝多芬〈暴風雨〉', amb: 'wind', ambG: .8, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1, -1], bl: .5, rm: .52, fab: () => 1 },
  light: [.92, .05, 0], bpm: 154,
  dreams: { ba: ['ba_73z'] },
  dreamRamp: (b) => sm(245, 250, b) * sm(500, 490, b),
  singer: (b, m) => m < 67 ? 1 : m < 73 ? 2 : m < 79 ? 3 : 0,
  init(st, set) { basic(st, set); st.S = set; st.DG = [set.by.dog, set.C.body_dog]; st.film = null; st.fl = -9; st.fk = -1; st.bx = .1; st.DG[0].wT = 0; st.rn = Array.from({ length: 34 }, () => [Math.random(), Math.random(), .7 + Math.random() * .6]); },
  zap(g = .6) { this.fl = this.tt; this.bx = (Math.random() < .5 ? -1 : 1) * (.08 + Math.random() * .12); sfx('boom0', g, .7 + Math.random() * .2); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .35, F = st.film || {};
    if (play) { const k = FLASH.findIndex((b) => bt > b - .04 && bt < b + .8); if (k >= 0 && k !== st.fk) { st.fk = k; if (real) st.zap(.5); } }
    const u = t - st.fl, f = u < .7 ? Math.max(Math.exp(-u * 15), .8 * Math.exp(-Math.pow((u - .19) / .05, 2)), .45 * sm(.7, .22, u)) : 0; st.fm = F.calm ? null : [1 - .5 * f, 1 + 16 * f, 1];
    const [D, DB] = st.DG; D.h.mesh.visible = real; if (DB) DB.mesh.visible = real; { D.rT = (u < 1 ? Math.sin(t * 46) * .012 : 0); D.nd = .03 + .02 * Math.sin(t * 1.6); if (!st.film) { D.lidT = u < 1.2 ? .9 : 0; D.wake = u < 1.2 ? 1 : 0; } }
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 3 + i * .9); p.rT = s * .020 + (u < .5 ? Math.sin(t * 40 + i) * .010 * (1 - u * 2) : 0); if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    if (!real) return;
    // 窗外的雨：橫著下
    const A = plate(Q.set(-.80, 1.25, 2.86), {}), B = plate(Q.set(.80, 1.25, 1.90), {}), W = B.x - A.x, H = A.y - B.y, k = F.calm ? .25 : 1; st.rn.forEach((r, i) => { if (i > 34 * k) return; r[1] += dt * (1.9 * r[2]); r[0] += dt * 1.1 * r[2]; if (r[1] > 1) { r[1] = 0; r[0] = Math.random() * 1.2 - .3; } const x = A.x + W * (((r[0] % 1) + 1) % 1), y = A.y - H * r[1]; if (Math.abs(x) < .012 || r[1] < .06 || r[1] > .93) return; im({ k: 'rn73', x, y, s: .022, r: .52, a: .5 }); });
    if (f > .25) { const o = plate(Q.set(0, 1.25, 2.38), {}); im({ k: 'bolt73', x: o.x + st.bx, y: o.y, s: H * .46, a: cl(f * 1.3) }); im({ k: 'dot', x: o.x + st.bx, y: o.y, s: .2, a: .5 * f, c: [.7, .82, 1], add: 1 }); }
    // 蠟燭
    { const o = plate(Q.set(.34, -.99, .41), {}), fl = .8 + .2 * Math.sin(t * 11) * Math.sin(t * 6.3) - (u < 1 ? .25 * Math.sin(t * 30) ** 2 : 0); im({ k: 'dot', x: o.x, y: o.y, s: .10 * fl, a: .34 * fl, c: [1, .68, .32], add: 1 }); }
    if (g && u < 1 && u > .05) im({ k: 'bm73', x: st.bx * 1.4 + Math.sin(t * 50) * .002, y: .30, s: .040, a: sm(.05, .12, u) * sm(1, .7, u) });
  },
  ev: (g) => [[2, () => g.ui.tip('閃電一亮，<em>兩個一起按</em>', 1.7)], [30, () => g.ui.zz(0)], [62, () => g.ui.zz(2)], [90, () => g.ui.zz(1)], [126, () => g.ui.zz(3)], [150, () => g.ui.zz(0)], [178, () => g.ui.tip('最大的一陣，<em>靠近一點</em>', 1.5)], [200, () => g.ui.zz(1)], [232, () => g.ui.zz(2)]],
});
