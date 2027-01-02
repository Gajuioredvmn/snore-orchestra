// 第六十四關 醫院大夜（第八章大合奏）：慢的那首歌，滿姨的長音要按住——敖葉在握她的手，心跳機上的數字會慢慢降下來。快的地方，救護車的燈滑過去。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['sin', 'man', 'hu', 'an'];
// 握手的長音（拍，跟 tour/s64.py 的 HAND 同一份）、救護車的燈
const HAND = [90, 102, 114, 126, 138, 150, 189], ROLL = [4, 5, 153, 155, 157, 159, 161, 163];
const HP = [-.325, -.31, .71], MON = [-.300, .53, 1.61];
const YES = [[182, '漁港', -.62], [186, '山上', -.26], [190, '消防隊', .10], [194, '夜市', .46], [198, '便利商店', -.44], [201, '大家', .26]];
function art() {
  slot('ecg64', 30, 30, (x) => { x.fillStyle = '#7dffb0'; x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill(); });
  for (let i = 0; i < 10; i++) word('n64' + i, String(i), { font: 'Huninn', px: 60, c: '#a8ffc8', c2: '#7dffb0', ol: '#0e2a20' });
  slot('ht64', 90, 90, (x) => { x.fillStyle = '#ff7a8a'; x.strokeStyle = '#ffffff'; x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath(); x.moveTo(0, 30); x.bezierCurveTo(-46, -4, -26, -38, 0, -14); x.bezierCurveTo(26, -38, 46, -4, 0, 30); x.closePath(); x.stroke(); x.fill(); });
  YES.forEach(([, s], i) => word('y64' + i, s, { font: 'Huninn', px: 56, c: '#fff8e0', c2: '#ffd98a', ol: '#2a2448' }));
  word('z64', 'Z', { font: 'DelaGothicOne', px: 60, c: '#ffffff', c2: '#d8e4ff', ol: '#2a2448' }); word('hold64', '握住', { font: 'Huninn', px: 62, c: '#ffffff', c2: '#ffc8d0', ol: '#5a2038' });
}
export default (basic) => ({
  set: 's64', song: 64, spr: art, lanes: KEYS, tx: [-.400, -.045, .195, .400], co: [0, .05], ly: -.08,
  name: '醫院大夜', mv: '第六十四樂章', tune: '霍爾斯特〈木星〉', amb: 'clinic', ambG: .25, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'man' ? [C.body_man, C.qt_man, C.alt_man] : [C['body_' + k]], side: [-1, -1, 1, 1, -1], bl: .5, rm: .52, fab: () => 1 },
  light: [.55, .55, 0], bpm: 76,
  dreams: { man: ['man_64z'] },
  dreamRamp: (b) => sm(209, 215, b) * sm(500, 490, b),
  singer: (b, m) => (b >= 80 && b < 129) || b >= 177 ? (HAND.some((a) => b >= a && b < a + 2) || b < 105 ? 1 : m < 69 ? 3 : m < 76 ? 1 : 0) : m < 62 ? 3 : m < 70 ? 2 : m < 79 ? 1 : 0,
  init(st, set) { basic(st, set); st.S = set; st.A_ = set.by.ao; st.AB = set.C.body_ao; st.MB = [set.C.body_man, set.C.alt_man]; st.film = null; st.hr = 92; st.hd = -9; st.ok = 0; st.rl = -9; st.ph = 0; st.ec = []; st.A_.wT = 0; st.A_.wake = 1; st.A_.lidT = .8; },
  onHit(g, n) { if (n.ty === 'hold' && n.l === 1 && (g.mini || HAND.some((a) => Math.abs(this.bt - a) < .8))) { this.hd = this.tt; this.ok++; } },
  onGes() { this.rl = this.tt; },
  tick(st, t, dt, bt, g) {
    st.tt = t; st.bt = bt; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, A_ = st.A_;
    st.MB.forEach((m, i) => { if (m) m.mesh.visible = i === (F.pat && real ? 1 : 0); }); A_.h.mesh.visible = real; if (st.AB) st.AB.mesh.visible = real;
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 6 + i * .9); p.rT = s * .020; if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    const hold = t - st.hd < 1.6; A_.rT = .012 * Math.sin(t * .7); A_.nd = .05; if (!st.film) { A_.wake = 1; A_.lidT = .75; A_.look = [.95, hold ? -.3 : .1]; A_.feel = cl(.1 + st.ok * .12); }
    const want = F.hr ?? (play ? 92 - Math.min(28, st.ok * 4) - 2 * sm(80, 84, bt) : 88); st.hr += (want - st.hr) * Math.min(1, dt * .8); st.ph += dt * st.hr / 60;
    if (!real) return;
    // 心跳機：一條線一直往右畫
    { const o = plate(Q.set(MON[0] - .155, MON[1], MON[2] - .02), {}), e = plate(Q.set(MON[0] + .155, MON[1], MON[2] - .02), {}), W = e.x - o.x, sc = W / .31, N = 46, head = (t * .45) % 1; for (let i = 0; i < N; i++) { const u = i / N, ago = (head - u + 1) % 1; if (ago > .92) continue; const q = ((st.ph - ago / .45 * st.hr / 60) % 1 + 1) % 1, y = q < .06 ? -.02 * (q / .06) : q < .12 ? .085 * (1 - Math.abs(q - .09) / .03) : q < .16 ? -.028 : q > .30 && q < .44 ? .018 * Math.sin((q - .30) / .14 * Math.PI) : 0; im({ k: 'ecg64', x: o.x + W * u, y: o.y + (y - .025) * sc, s: .0042 * (ago < .04 ? 1.6 : 1), a: .95 * (1 - ago * .8), add: 1 }); } const h = Math.round(st.hr), a = plate(Q.set(MON[0] + .085, MON[1], MON[2] + .060), {}); String(h).split('').forEach((c, i) => im({ k: 'n64' + c, x: a.x + i * .019, y: a.y, s: .0135, a: .95 })); }
    // 點滴
    { const v = (t * .55) % 1, a = plate(Q.set(.378, .49, 1.44), {}), b = plate(Q.set(.375, .47, 1.34), {}); im({ k: 'dot', x: a.x, y: mix(a.y, b.y, v * v), s: .0035, a: .8 * sm(1, .8, v), c: [.75, .92, 1] }); }
    if (!g && !st.film) return;
    // 救護車的燈：紅、藍，從左邊滑到右邊
    { const r = play ? ROLL.find((b) => bt > b - .1 && bt < b + 1.9) : -1, u = play && r !== undefined ? (bt - r) / 1.6 : t - st.rl < .8 ? (t - st.rl) / .8 : -1; if (u >= 0 && u <= 1.2) for (const [q, c] of [[0, [1, .25, .25]], [.16, [.35, .5, 1]]]) { const v = u - q; if (v > 0 && v < 1) im({ k: 'dot', x: mix(-.55, .55, v), y: .20, s: .20, a: .34 * Math.sin(v * Math.PI), c, add: 1 }); } }
    // 握手
    { const near = play ? HAND.find((b) => bt > b - 2 && bt < b + 2) : undefined, o = plate(Q.set(...HP), {}); if (near !== undefined && bt < near) im({ k: 'hold64', x: o.x, y: o.y + .045, s: .021, a: sm(near - 2, near - 1.6, bt) }); if (hold) { const u = (t - st.hd) / 1.6; im({ k: 'dot', x: o.x, y: o.y, s: .09, a: .40 * Math.sin(Math.min(1, u) * Math.PI), c: [1, .75, .55], add: 1 }); if (Math.random() < dt * 5) emit({ k: 'ht64', x: o.x + (Math.random() - .5) * .04, y: o.y + .02, vx: (Math.random() - .5) * .05, vy: .10, g: -.01, s: .010, life: 1.3, a: .95, vr: .4 }); } }
    // 最後：城市裡一個一個回答
    if (play && bt > 181) YES.forEach(([b, , x], i) => { const u = bt - b; if (u < 0 || u > 7) return; const o = plate(Q.set(x, 1.85, 2.36 + .10 * (i % 2)), {}), a = sm(0, .5, u) * sm(7, 6, u); im({ k: 'dot', x: o.x, y: o.y, s: .05, a: a * .5, c: [1, .85, .5], add: 1 }); im({ k: 'y64' + i, x: cl(o.x, -.38, .38), y: o.y + .012 * Math.min(1, u) + .004 * Math.sin(t * 2 + i), s: .021 * (1 + .3 * Math.exp(-u * 6)), a }); if (Math.random() < dt * 1.2) emit({ k: 'z64', x: o.x + .02, y: o.y + .02, vx: .02, vy: .05, g: 0, s: .010, life: 1.8, a: .9 }); });
  },
  ev: (g) => [[3, () => g.ui.tip('救護車的燈，<em>滑過去</em>', 1.3)], [34, () => g.ui.zz(2)], [60, () => g.ui.zz(3)], [78, () => { g.ui.light([.95, .15, 0]); g.ui.zz(1); }], [86, () => g.ui.tip('她的長音，<em>按住，像握著手</em>', 2.2)], [118, () => g.ui.zz(1)], [152, () => g.ui.light([.5, .6, 0])], [170, () => g.ui.zz(0)], [179, () => g.ui.light([.95, .2, 0])], [196, () => g.ui.zz(3)]],
});
