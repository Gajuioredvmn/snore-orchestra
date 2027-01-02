// 第七十九關 深夜電台（第十章大合奏）：一區一區睡著。地圖上亮一盞，窗外的燈就暗一片，最後只剩當年那間音樂廳還亮著。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), R = new T.Vector3(), KEYS = ['kai', 'hail', 'dai', 'shr'], WY = 1.60;
// 第幾拍睡著（跟 tour/s79.py 的 JOIN 同一份）、地名、經度、緯度
const AREA = [[12, '山屋', 121.08, 23.47], [20, '公司', 121.50, 25.02], [28, '離島的船', 120.03, 23.52], [36, '巷子', 120.66, 24.16], [44, '廟口', 120.30, 23.60], [56, '學校', 120.97, 24.66], [64, '醫院', 120.42, 22.78], [80, '動物園', 121.44, 24.72], [96, '夜市', 120.28, 23.10], [112, '牧場', 121.18, 24.16], [128, '漁港', 121.55, 23.92], [144, '便利商店', 121.04, 22.92]];
const MP = (lo, la) => [-.72 + (lo - 120.95) * .916 * .47, WY - .10, 2.14 + (la - 23.62) * .47];
// 窗外的樓（跟 art/sl79.py 的 TB 同一份）：x、高、寬
const TB = [[-.06, 1.95, .30], [.14, 2.20, .26], [.34, 1.80, .30], [1.10, 1.90, .28], [1.30, 2.28, .28], [1.52, 2.02, .32], [.02, 1.62, .34], [.52, 1.66, .26], [.94, 1.70, .26], [1.42, 1.64, .30]];
const WN = []; TB.forEach(([x, h, w], i) => { const n = Math.floor((w - .05) / .062); for (let a = 0; a < n; a++) for (let z = h - .08; z > 1.58; z -= .088) { const X = x + (a - (n - 1) / 2) * .062; if (X < .02 || X > 1.47) continue; if (i % 2 && TB.some(([u, v, s], j) => j % 2 === 0 && Math.abs(X - u) < s / 2 + .03 && z < v + .03)) continue; if (i % 2 === 0 && TB.some(([u, v, s], j) => j % 2 === 0 && j > i && Math.abs(X - u) < s / 2 + .02 && z < v + .02)) continue; if (Math.abs(X - .73) < .33 && z < 1.60) continue; if (Math.hypot(X - .73, z - 1.56) < .24) continue; const r = ((i * 7919 + a * 1049 + Math.round(z * 100) * 6151) % 997) / 997; if (r > .74) continue; WN.push([X, WY + (i % 2 ? 1.17 : .97), z, ((r * 91.7) % 1), r]); } });
function art() {
  AREA.forEach(([, s], i) => word('a79' + i, s, { font: 'Huninn', px: 60, c: '#ffffff', c2: '#ffe08a', ol: '#1c3a5e' })); word('s79', '睡著了', { font: 'Huninn', px: 48, c: '#ffffff', c2: '#c8e0ff', ol: '#1c3a5e' }); word('z79', 'z', { font: 'DelaGothicOne', px: 54, c: '#ffffff', c2: '#cfe0ff', ol: '#1c2454' });
  slot('w79', 40, 50, (x) => { x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(-13, -18, 26, 36, 4); x.fill(); });
}
export default (basic) => ({
  set: 's79', song: 79, spr: art, lanes: KEYS, tx: [-.385, -.135, .125, .380], co: [0, .05], ly: -.08,
  name: '深夜電台', mv: '第七十九樂章', tune: '韓德爾〈哈利路亞〉', amb: 'lib', ambG: .2, ap: 1.1,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.3, .85, 0], bpm: 100,
  dreams: { dai: ['dai_79z'] },
  dreamRamp: (b) => sm(238, 244, b) * sm(500, 490, b),
  singer: (b, m) => m < 65 ? 0 : m < 72 ? 1 : m < 79 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.HO = [set.by.mkf, set.C.body_mkf]; st.film = null; st.on = AREA.map(() => 0); st.at = AREA.map(() => -9); st.cr = 0; st.hw = 1; const p = st.HO[0]; p.wT = 0; p.wake = 1; p.lidT = .85; },
  area(i, quiet) { if (this.on[i]) return; this.on[i] = 1; this.at[i] = quiet ? -9 : this.tt; if (!quiet) sfx('spark', .25, 1 + i * .04); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (play) AREA.forEach(([b], i) => { if (bt > b - .05) st.area(i, bt > b + 1); });
    { const [p, b] = st.HO; p.h.mesh.visible = real; if (b) b.mesh.visible = real; if (!F.host) { const up = !play || bt < 160; if (up) { const q = play ? cl(bt / 160) : 0; p.wake = 1; p.lidT = .9 - .45 * q - .15 * q * Math.abs(Math.sin(t)); p.look = [Math.sin(t * .5) * .5, -.2]; st.hw = 1; } else if (st.hw) { st.hw = 0; p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.9); } } p.rT = .016 * Math.sin(bt * Math.PI / 4 + 1); if (!p.wake) p.nd = .06 + .03 * Math.sin(t * 1.4); }
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 4 + i * .9); p.rT = s * .024; if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    const want = F.cr ?? (play ? cl(st.on.reduce((a, b) => a + b, 0) / 12) : 0); st.cr += (want - st.cr) * Math.min(1, dt * 1.2); if (!real) return;
    // 窗外：還沒睡的窗戶
    for (const [x, y, z, h, r] of WN) { const k = sm(-.03, .03, h * .96 + .02 - st.cr); if (k <= 0) continue; const o = plate(Q.set(x, y, z), {}); im({ k: 'w79', x: o.x, y: o.y, s: .0105, a: .92 * k, c: r < .25 ? [1, .78, .5] : r < .5 ? [1, .92, .7] : [.84, .92, 1] }); }
    // 音樂廳那一棟，一直亮著
    for (let i = 0; i < 6; i++) { const o = plate(Q.set(.73 - .20 + .08 * i, WY + .76, 1.44), {}); im({ k: 'w79', x: o.x, y: o.y, s: .014, a: .95, c: [1, .84, .52] }); } { const o = plate(Q.set(.73, WY + .76, 1.52), {}); im({ k: 'dot', x: o.x, y: o.y, s: .13, a: .12 + .40 * sm(.75, 1, st.cr) * (.85 + .15 * Math.sin(t * 1.3)), c: [1, .8, .45], add: 1 }); }
    // 地圖上的燈
    AREA.forEach(([, , lo, la], i) => { const o = plate(Q.set(...MP(lo, la)), {}), u = t - st.at[i]; if (!st.on[i]) { im({ k: 'dot', x: o.x, y: o.y, s: .007, a: .8, c: [.25, .22, .3] }); return; } const q = 1 + 1.6 * Math.exp(-Math.max(0, u) * 4); im({ k: 'dot', x: o.x, y: o.y, s: .030 * q, a: .55, c: [1, .75, .3], add: 1 }); im({ k: 'dot', x: o.x, y: o.y, s: .010, a: 1, c: [1, .95, .7] }); const v = (t * .4 + i * .37) % 1; im({ k: 'z79', x: o.x + .008 + v * .012, y: o.y + .010 + v * .030, s: .007 + .004 * v, a: sm(0, .15, v) * sm(1, .7, v) * .9 }); if (u < 2.1) { const a = sm(0, .1, u) * sm(2.1, 1.6, u); im({ k: 'a79' + i, x: cl(o.x + .01, -.34, .2), y: o.y + .050 + u * .006, s: .027, a }); im({ k: 's79', x: cl(o.x + .01, -.34, .2), y: o.y + .018 + u * .006, s: .018, a }); } });
  },
  ev: (g) => [[1, () => g.ui.tip('一區一區來，<em>山屋先</em>', 1.7)], [34, () => g.ui.zz(0)], [50, () => g.ui.zz(1)], [62, () => { g.ui.light([.75, .35, 0]); g.ui.say('mkf_79c'); }], [79, () => g.ui.light([.2, .95, .1])], [96, () => g.ui.tip('一手<em>按住長音</em>，一手點', 1.7)], [118, () => g.ui.zz(3)], [144, () => g.ui.light([.1, .6, .6])], [160, () => { g.ui.light([0, .3, 1]); g.kick = .8; }], [176, () => g.ui.zz(2)], [200, () => g.ui.zz(0)], [214, () => g.ui.zz(1)], [221, () => g.ui.tip('停一下，<em>再一起</em>', 1.5)]],
});
