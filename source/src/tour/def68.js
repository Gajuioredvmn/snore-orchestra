// 第六十八關 鋼琴比賽：同一首曲子，四個參賽者——太小心、太快、太用力，最後是敖葉樓上那個小孩。鈴一響就換人，速度也跟著換。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['bjn', 'klx', 'xyy', 'ake'];
// 換人的拍（跟 tour/s68.py 的 NO 同一份）
const NO = [0, 39, 90, 138], SAY = ['太小心', '太快', '太用力', '剛剛好'];
function art() {
  [37, 38, 39, 40].forEach((n, i) => slot('no68' + i, 250, 190, (x) => { x.fillStyle = '#fffaf0'; x.strokeStyle = '#c8963a'; x.lineWidth = 9; x.beginPath(); x.roundRect(-104, -74, 208, 148, 16); x.fill(); x.stroke(); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#8a2632'; x.font = '92px DelaGothicOne'; x.fillText(String(n), 0, -10); x.fillStyle = '#5a4a3a'; x.font = '34px Huninn'; x.fillText(SAY[i], 0, 50); }));
  word('dn68', '叮', { font: 'DelaGothicOne', px: 72, c: '#ffffff', c2: '#ffe08a', ol: '#7a4a10', grow: .08 }); slot('nt68', 70, 90, (x) => { x.fillStyle = '#3a2a3a'; x.beginPath(); x.ellipse(-8, 24, 17, 12, -.4, 0, 7); x.fill(); x.fillRect(5, -34, 6, 58); x.beginPath(); x.moveTo(5, -34); x.quadraticCurveTo(30, -22, 24, 4); x.quadraticCurveTo(22, -12, 5, -16); x.fill(); });
}
export default (basic) => ({
  set: 's68', song: 68, spr: art, lanes: KEYS, tx: [-.385, -.135, .13, .385], co: [0, .05], ly: -.08,
  name: '鋼琴比賽', mv: '第六十八樂章', tune: '蕭邦〈小狗圓舞曲〉', amb: 'hall', ambG: .35, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1, 1, -1], bl: .5, rm: .52, fab: () => 1 },
  light: [.55, .55, 0], bpm: 180,
  dreams: { ake: ['ake_68z'] },
  dreamRamp: (b) => sm(257, 262, b) * sm(500, 490, b),
  singer: (b, m) => m < 70 ? 0 : m < 75 ? 1 : m < 80 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.GK = [[set.by.tqn, set.C.body_tqn], [set.by.zju, set.C.body_zju]]; st.film = null; st.ring = -9; st.ni = -1; st.hk = 0; for (const [p] of st.GK) if (p) { p.wT = 0; p.wake = 1; p.lidT = .9; } },
  onHit(g, n) { this.hk = 1; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    const ni = play ? NO.filter((b) => bt >= b - .05).length - 1 : F.no ?? -1;
    if (play && ni !== st.ni && ni >= 0) { st.ring = t; sfx('bell2', .4, 1.5); } st.ni = ni; const u = t - st.ring;
    st.GK.forEach(([p, b], i) => { const v = real && !!(F.walk && F.walk[i]); if (p) { p.h.mesh.visible = v; if (v) { p.rT = .012 * Math.sin(t * .8 + i); p.nd = .03; } } if (b) b.mesh.visible = v; });
    st.hk = Math.max(0, st.hk - dt * 5);
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / (ni === 1 ? 3 : 3) + i * .9); p.rT = s * (ni === 2 ? .034 : .018) + (ni === 1 ? Math.sin(t * 17 + i) * .004 : 0); if (!p.wake) { p.nd = .05 + .03 * Math.abs(s) + (ni === 2 ? .03 * st.hk : 0); p.lidT = play && u < .9 ? .35 * sm(.9, .5, u) : 0; } });
    if (!real || (!g && !st.film)) return;
    // 號碼牌、鈴
    if (ni >= 0) { const o = plate(Q.set(0, 1.6, 2.02), {}), k = u < .5 ? 1 + .25 * Math.exp(-u * 9) : 1, fl = Math.min(1, u * 6); im({ k: 'no68' + ni, x: o.x, y: o.y + .01, s: .052 * k, sx: play ? Math.max(.05, Math.abs(Math.cos((1 - fl) * 1.57))) : 1, a: .97, r: Math.sin(t * .9) * .012 }); }
    if (u < .9 && g) { const o = plate(Q.set(-.01, -.50, .78), {}); im({ k: 'dn68', x: o.x + .03, y: o.y + .045 + u * .02, s: .026, a: sm(0, .05, u) * sm(.9, .6, u) }); im({ k: 'dot', x: o.x, y: o.y, s: .05, a: .5 * sm(.5, 0, u), c: [1, .9, .5], add: 1 }); }
    // 琴聲從台上飄過來：慢的一顆一顆，快的一大串，用力的會跳
    if (play && ni >= 0) { const R = [1.2, 6, 3, 2][ni]; if (Math.random() < dt * R) emit({ k: 'nt68', x: (Math.random() - .5) * .8, y: -.44, vx: (Math.random() - .5) * .08, vy: [.10, .34, .30, .12][ni], g: ni === 2 ? .35 : 0, s: [.014, .010, .020, .015][ni], r: (Math.random() - .5) * .5, vr: ni === 1 ? 3 : .5, life: [2.4, 1.0, 1.3, 2.8][ni], a: .55, sway: [2, .03, Math.random() * 6] }); if (ni === 2 && st.hk > .6) { for (const x of [-.945, -.325, .315, .945]) { const o = plate(Q.set(x + .20, -.44, .76), {}); im({ k: 'dot', x: o.x, y: o.y, s: .02, a: .4 * st.hk, c: [.8, .95, 1], add: 1 }); } } if (ni === 3) { const o = plate(Q.set(0, -.3, 1.1), {}); im({ k: 'dot', x: o.x, y: o.y, s: .62, a: .10 * sm(141, 150, bt), c: [1, .85, .55], add: 1 }); } }
  },
  ev: (g) => [[4, () => g.ui.tip('三十七號，<em>太小心</em>', 1.5)], [24, () => g.ui.zz(0)], [41, () => g.ui.tip('三十八號，<em>太快</em>！', 1.3)], [66, () => g.ui.zz(2)], [92, () => g.ui.tip('三十九號，<em>太用力</em>！', 1.3)], [114, () => g.ui.zz(3)], [140, () => g.ui.tip('四十號，<em>跟著他就好</em>', 2)], [156, () => g.ui.zz(1)], [180, () => g.ui.light([.25, .95, 0])], [200, () => g.ui.zz(0)], [230, () => g.ui.zz(2)]],
});
