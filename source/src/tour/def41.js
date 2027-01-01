// 第四十一關 夜間動物園：樹懶永遠慢半拍；滑過去的時候，四隻天鵝跟著過湖。
import { T, V } from '../gl.js';
import { sm, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Board } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
const BACK = 104; // 從音樂廳回到動物園，籠子裡就多了一個人
function art() {
  word('wait41', '等等…', { font: 'Iansui', px: 62, c: '#f2f8d0', c2: '#b8d470', ol: '#26351a', rise: .05 });
  word('now41', '…到！', { font: 'DelaGothicOne', px: 62, c: '#fff6c8', c2: '#9fd04a', ol: '#26351a', grow: .08 });
  word('swan41', '天鵝過湖', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#a8c8ff', ol: '#14244a', grow: .03 });
}
export default (basic) => ({
  set: 's41', song: 41, spr: art, lanes: ['xiang', 'hema', 'shi', 'lan'], tx: [-.37, -.125, .125, .37], co: [0, .05], ly: -.08,
  name: '夜間動物園', mv: '第四十一樂章', tune: '柴可夫斯基〈天鵝湖〉', amb: 'hut', ambG: .55, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'guan' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .54, fab: () => 1 },
  light: [1.0, .36, 0], bpm: 44,
  dreamRamp: (b) => sm(64, 73, b) * sm(BACK + 2, BACK - 3, b) + sm(136, 142, b) * sm(159, 155, b),
  singer: (b, m) => m < 57 ? 0 : m < 64 ? 1 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.film = null; st.inside = 0; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.G = set.by.guan; st.C5 = set.C.body_guan; st.cage = set.C.cage; st.cue = 0;
    st.G.wake = 0; st.G.lidT = 0; st.G.wT = 0; st.sw = [0, 1, 2, 3].map(() => { const a = new Board(.98, .80), r = new Board(.98, .80); r.u.mi.value = 1; a.load('a/swan.webp'); r.load('a/swan.webp'); return [r, a]; }); st.pass = [];
  },
  glide(t, dir, dur = 3.8) { this.pass = [{ t, dir, dur }]; },
  tick(st, t, dt, bt, g) {
    st.now = t;
    const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45;
    const inside = live ? bt > BACK - 2 : st.inside;
    st.G.h.mesh.visible = !!(real && inside); if (st.C5) st.C5.mesh.visible = !!(real && inside); if (st.cage) st.cage.mesh.visible = real;
    if (inside && real) { st.G.nd = Math.sin(t * .9) * .05 + .05; }
    // 天鵝：跟著一筆滑的方向過湖
    if (g && !g.dead) for (const w of g.SW) { const r = w.t - t; if (r < .55 && r > -.3 && st.cue !== w) { st.cue = w; st.glide(t, w.dir); } }
    const ps = st.pass[0]; st.sw.forEach(([r, a], i) => {
      const u = ps ? (t - ps.t) / ps.dur - i * .15 : -1, on = ps && u > 0 && u < 1 && real; r.mesh.visible = a.mesh.visible = !!on; if (!on) return;
      const x = ps.dir * mix(-1.9, 1.9, u), y = 2.75 + .10 * Math.sin(i * 2.1), bob = Math.sin(t * 2.4 + i) * .012, k = Math.sin(t * 2.4 + i * .8) * .03, c = [.50 + .55 * L.wL.value + .5 * L.wM.value, .58 + .42 * L.wL.value + .44 * L.wM.value, .82 + .16 * L.wL.value + .2 * L.wM.value];
      for (const q of [r, a]) { q.at(x, y, -.13 + (q === a ? bob : -bob), ps.dir, q === a ? k : -k); q.u.c.value.set(...c); q.u.al.value = sm(0, .06, u) * sm(1, .94, u); }
    });
    if (ps && t - ps.t > ps.dur * 1.6) st.pass = [];
    // 動物：跟著四拍輕輕晃，樹懶晃得比別人晚
    st.P.forEach((p, i) => {
      if (i > 3) return; const late = i === 3 ? .5 : 0, s = Math.sin((bt - late) * Math.PI / 2 + i * .3), dx = s * [.008, .006, .010, .012][i];
      (p.wo || (p.wo = new T.Vector3())).set(dx, 0, 0); p.rT = s * .022; if (!p.wake) p.yT = s * .05; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(dx, 0, 0));
    });
    if (live) {
      for (const n of g.lanes[3].a) { const r = n.t - t; if (r > .7) break; if (n.ty !== 'tap' || n.voice) continue; const o = plate(st.P[3].top(Q), {}); if (r > .02 && !n.s) im({ k: 'wait41', x: o.x, y: o.y + .055, s: .040, a: .9 * sm(.7, .5, r), r: -.06 }); else if (r <= .02 && r > -.32) im({ k: 'now41', x: o.x, y: o.y + .06 - r * .05, s: .042, a: sm(-.32, -.2, r), r: .05 }); }
      const u = bt - 72.2; if (u > 0 && u < 3.2) im({ k: 'swan41', x: 0, y: .06, s: .086 * (1 + .2 * Math.exp(-u * 4)), a: sm(0, .25, u) * sm(3.2, 2.6, u) });
    }
  },
  onSw(g, n) { if (n.k === 0) sfx('swish', .4, .7); const o = plate(this.path(n.l, .8, Q), {}); emit({ k: 'feather', x: o.x, y: o.y + .05, vx: (Math.random() - .5) * .3, vy: .15 + Math.random() * .2, g: .2, dr: 1.3, s: .018, r: Math.random() * 6, vr: 3, life: .9 }); },
  ev: (g) => [[9, () => g.ui.zz(0)], [19.6, () => g.ui.tip('樹懶<em>慢半拍</em>，等他', 1.8)], [30, () => g.ui.zz(1)], [48, () => g.ui.zz(2)], [60, () => g.ui.zz(3)], [112, () => g.ui.zz(0)], [128, () => g.ui.zz(1)], [162, () => g.ui.zz(3)]],
});
