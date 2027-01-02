// 第七十五關 日照中心：大家坐成一排不說話。聽到這首歌，腳先開始打拍子；第三遍，最安靜的古力拿起湯匙，一拍一下。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['cai', 'jbh', 'kgl', 'gul'], SPOON = 132; // 跟 tour/s75.py 一樣
const FX = [-.945, -.325, .300, .925];
function art() {
  word('tp75', '咚', { font: 'Huninn', px: 56, c: '#ffffff', c2: '#ffe2a8', ol: '#6a4420' }); word('kk75', '叩', { font: 'DelaGothicOne', px: 76, c: '#ffffff', c2: '#ffd060', ol: '#7a3a14', grow: .05 });
  slot('ar75', 60, 60, (x) => { x.strokeStyle = '#fff4dc'; x.lineWidth = 7; x.lineCap = 'round'; for (const r of [12, 24]) { x.beginPath(); x.arc(0, 8, r, Math.PI * 1.2, Math.PI * 1.8); x.stroke(); } });
}
export default (basic) => ({
  set: 's75', song: 75, spr: art, lanes: KEYS, tx: [-.385, -.135, .125, .380], co: [0, .05], ly: -.08,
  name: '日照中心', mv: '第七十五樂章', tune: '畢夏普〈甜蜜的家庭〉', amb: 'hut', ambG: .2, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'gul' ? [C.body_gul, C.up_gul, C.dn_gul] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.1, .95, 0], bpm: 104,
  dreams: { kgl: ['kgl_75z'] },
  dreamRamp: (b) => sm(200, 206, b) * sm(500, 490, b),
  singer: (b, m) => m < 67 ? 1 : m < 74 ? 2 : 0,
  init(st, set) { basic(st, set); st.S = set; st.HL = [set.by.hail, set.C.body_hail]; st.GB = [set.C.body_gul, set.C.up_gul, set.C.dn_gul]; st.film = null; st.ft = [-9, -9, -9]; st.kt = -9; st.hn = 0; st.HL[0].wT = 0; st.HL[0].wake = 1; st.HL[0].lidT = .8; },
  knock(g = .4) { this.kt = this.tt; sfx('knock', g, 1.35); },
  onHit(g, n) { if (n.l < 3) { this.ft[n.l] = this.tt; } else if (g.mini || this.bt >= SPOON - .5) this.knock(.3); },
  tick(st, t, dt, bt, g) {
    st.tt = t; st.bt = bt; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    const sp = F.spoon || (play && bt > SPOON - 3) || (g && g.mini && g.spoon), k = t - st.kt; const pose = !sp || !real ? 0 : k < .16 ? 2 : 1;
    st.GB.forEach((m, i) => { if (m) m.mesh.visible = i === pose; }); { const [p, b] = st.HL, v = real && !!F.hail; p.h.mesh.visible = v; if (b) b.mesh.visible = v; if (v) { p.rT = .012 * Math.sin(t * .8); p.nd = .03; } }
    st.P.forEach((p, i) => { if (i > 3) return; const q = bt > 68 ? 1 : .5, s = Math.sin(bt * Math.PI / 2 + i * .6); p.rT = s * .024 * q; if (!p.wake) p.nd = .05 + .035 * Math.abs(s) * q + (i === 3 && k < .2 ? .03 : 0); });
    if (!real || (!g && !st.film)) return;
    // 腳打拍子
    st.ft.forEach((a, i) => { const u = t - a; if (u > .5) return; const o = plate(Q.set(FX[i] + .07, -.50, .02), {}); im({ k: 'ar75', x: o.x, y: o.y - .006, s: .020 + .02 * u, a: .9 * sm(.45, .1, u) }); if (bt > 20 || g?.mini) im({ k: 'tp75', x: o.x + .035, y: o.y + .008 + u * .02, s: .014, a: sm(0, .04, u) * sm(.5, .3, u) }); });
    // 湯匙
    if (k < .5 && sp) { const o = plate(Q.set(FX[3] + .03, -.46, .76), {}); im({ k: 'kk75', x: o.x + .01, y: o.y + .050 + k * .03, s: .024 * (1 + .5 * Math.exp(-k * 14)), a: sm(0, .03, k) * sm(.5, .3, k), r: (st.hn++ % 2 ? .1 : -.1) * 0 }); im({ k: 'dot', x: o.x, y: o.y, s: .05, a: .5 * sm(.25, 0, k), c: [1, .85, .5], add: 1 }); }
    if (play && bt > SPOON - 2.5 && bt < SPOON) { const o = plate(st.P[3].top(Q), {}); im({ k: 'dot', x: o.x, y: o.y - .10, s: .14, a: .25 * sm(SPOON - 2.5, SPOON - 1, bt), c: [1, .85, .5], add: 1 }); }
  },
  ev: (g) => [[3, () => g.ui.tip('都不說話。<em>慢慢來</em>', 1.6)], [19, () => g.ui.tip('腳，<em>動了一下</em>', 1.3)], [34, () => g.ui.zz(0)], [64, () => g.ui.zz(1)], [90, () => g.ui.zz(2)], [128, () => g.ui.tip('古力拿起湯匙了<br><em>最右邊，一拍一下</em>', 2.2)], [150, () => g.ui.zz(0)], [164, () => g.ui.light([0, .35, .8])], [180, () => g.ui.zz(1)]],
});
