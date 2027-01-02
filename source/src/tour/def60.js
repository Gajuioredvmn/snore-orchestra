// 第六十關 漁港：別人打一段節奏，蘇迪馬上照樣打一遍。頭上的點點會把節奏記下來，照著點最右邊那一道。
import { T } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), ECH = [[36, 0], [44, 1], [52, 2], [92, 0], [100, 1], [108, 2]];
function art() {
  word('ur60', '換你！', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffd24a', ol: '#123a4a', grow: .05 }); word('hr60', '聽……', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#a8e4f0', ol: '#123a4a' });
  slot('nt60', 70, 70, (x) => { x.fillStyle = '#ffd24a'; x.strokeStyle = '#123040'; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 24, 0, 7); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.arc(-8, -8, 7, 0, 7); x.fill(); }); slot('ne60', 70, 70, (x) => { x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 22, 0, 7); x.stroke(); });
  slot('ph60', 90, 110, (x) => { x.strokeStyle = '#bfe8ff'; x.lineWidth = 7; x.lineCap = 'round'; for (const r of [20, 36, 50]) { x.globalAlpha = 1 - r / 70; x.beginPath(); x.arc(-26, 0, r, -.7, .7); x.stroke(); } x.globalAlpha = 1; });
}
export default (basic) => ({
  set: 's60', song: 60, spr: art, lanes: ['ydm', 'wbu', 'wjq', 'ady'], tx: [-.385, -.18, .025, .38], co: [0, .05], ly: -.08,
  name: '漁港', mv: '第六十樂章', tune: '〈水手號角舞〉', amb: 'river', ambG: .6, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'ady' ? [C.body_ady, C.ph_ady] : [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.80, .30, 0], bpm: 126,
  dreams: { ydm: ['ydm_60z'], wbu: ['wbu_60z'] },
  dreamRamp: (b) => sm(149, 157, b) * sm(500, 490, b),
  singer: (b, m) => { const e = ECH.find(([a]) => b >= a - .01 && b < a + 8); if (e) return b < e[0] + 4 - .01 ? e[1] : 3; return m < 64 ? 0 : m < 71 ? 1 : m < 78 ? 2 : 3; },
  init(st, set) { basic(st, set); st.S = set; st.AB = [set.C.body_ady, set.C.ph_ady]; st.film = null; st.ph = 0; st.ek = -1; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    st.AB.forEach((m, i) => { if (m) m.mesh.visible = (real && !!F.phone) === (i === 1); });
    const sway = Math.sin(t * 1.15) * .020; st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i * .9); p.rT = sway + s * .018; if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    if (!real) return;
    // 燈塔
    { const o = plate(Q.set(1.45, 5.7, 2.45), {}), a = t * .9, c = Math.cos(a); if (Math.sin(a) < .3) im({ k: 'dot', x: o.x, y: o.y, s: .05 + .05 * Math.max(0, -Math.sin(a)), a: .5 * Math.max(0, -Math.sin(a)) + .15, c: [1, .94, .7], add: 1 }); im({ k: 'dot', x: o.x + c * .16, y: o.y, s: .030, sx: 6, a: .16 * sm(.05, .6, Math.abs(c)), c: [1, .94, .7], add: 1 }); }
    if (!g && !st.film) return;
    if (F.sound) { const o = plate(Q.set(.90, -.38, .78), {}); im({ k: 'ph60', x: o.x + .045, y: o.y + .015, s: .030 + .003 * Math.sin(t * 5), a: .6 + .4 * Math.sin(t * 5) }); }
    // 學舌：上面一排圈圈，打過的會亮，然後搬到蘇迪頭上
    const E = play ? ECH.find(([a]) => bt > a - .6 && bt < a + 8.3) : null; if (E && play) {
      const [a, l] = E, ns = g.N.filter((n) => n.l === l && n.b > a - .1 && n.b < a + 3.9), u = bt - a; if (!ns.length) return;
      const A = plate(st.P[l].top(Q), {}), B = plate(st.P[3].top(Q), {}), mv = sm(3.5, 4.0, u), x = A.x + (B.x - A.x) * mv, y = A.y + .065 + Math.sin(mv * Math.PI) * .05, n = 8, w = .021; im({ k: 'dot', x: cl(x, -.33, .33), y, s: .024, sx: 4.6, a: .45, c: [.05, .14, .22] });
      for (const q of ns) { const k = (q.b - a) * 2, on = u < 4 ? u > q.b - a : u - 4 > q.b - a ? 2 : 1, px = cl(x, -.33, .33) + (k - 3.5) * w, now = Math.abs((u < 4 ? u : u - 4) - (q.b - a)) < .22; im({ k: on ? 'nt60' : 'ne60', x: px, y, s: .012 * (now ? 1.5 : 1), a: on === 2 ? .35 : 1 }); }
      if (u > 3.3 && u < 4.9) im({ k: 'ur60', x: cl(B.x, -.34, .33), y: B.y + .125, s: .034 * (1 + .4 * Math.exp(-(u - 3.3) * 6)), a: sm(3.3, 3.5, u) * sm(4.9, 4.4, u) }); else if (u < 1.4) im({ k: 'hr60', x: cl(A.x, -.34, .34), y: A.y + .115, s: .026, a: sm(-.5, -.2, u) * sm(1.4, 1.0, u) });
    }
  },
  ev: (g) => [[32.6, () => g.ui.tip('先點他的節奏，<em>再照樣點蘇迪</em>', 2)], [20, () => g.ui.zz(0)], [70, () => g.ui.zz(1)], [88.6, () => g.ui.tip('又要學了', 1.3)], [126, () => g.ui.zz(2)], [160, () => g.ui.zz(3)], [194, () => g.ui.zz(0)]].sort((a, b) => a[0] - b[0]),
});
