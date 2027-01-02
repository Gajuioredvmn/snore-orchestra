// 第三十一關 自助洗衣店：滾筒跟著拍子轉；一脫水，整排椅子跟著震，要一直點。三號機從頭到尾都是空的。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4();
const SPIN = [48, 64, 152, 180], W = 1160, H = 200, CX = [100, 420, 740, 1060], R = 92; // 跟 tour/s31.py 一樣
const CLO = [['#ffb8c8', '#c89a6a', '#ffffff', '#8fc8f0', '#ffe08a'], ['#f4f4ee', '#a8d8d0', '#e8883a'], null, ['#ffffff', '#ff8fa8', '#7ab0e0', '#ffe08a']];
function art() {
  word('spin31', '脫水！', { font: 'DelaGothicOne', px: 110, c: '#ffffff', c2: '#7ad0ff', ol: '#0c2048', grow: .06 });
  word('ding31', '叮！', { font: 'DelaGothicOne', px: 100, c: '#ffffff', c2: '#ffe07a', ol: '#3a2410', grow: .06 });
}
function drums(s, a, sp, wet) {
  const { c } = s; c.clearRect(0, 0, W, H);
  CX.forEach((x, i) => { c.save(); c.translate(x, H / 2); c.beginPath(); c.arc(0, 0, R, 0, 7); c.clip(); const g = c.createRadialGradient(-20, -30, 10, 0, 0, R); g.addColorStop(0, '#5a6a78'); g.addColorStop(1, '#1e2730'); c.fillStyle = g; c.fillRect(-R, -R, R * 2, R * 2); const r = a + i * 1.3;
    c.fillStyle = 'rgba(200,216,228,.20)'; for (let k = 0; k < 3; k++) for (let j = 0; j < 12; j++) { const q = r + j / 12 * 6.283 + k * .2, d = 34 + k * 22; c.beginPath(); c.arc(Math.cos(q) * d, Math.sin(q) * d, 4, 0, 7); c.fill(); }
    if (wet[i] > 0) { c.fillStyle = 'rgba(150,214,240,.55)'; c.beginPath(); const y = R - wet[i] * 92; c.moveTo(-R, y); for (let q = -R; q <= R; q += 12) c.lineTo(q, y + 5 * Math.sin(q * .08 + a * 3)); c.lineTo(R, R); c.lineTo(-R, R); c.fill(); }
    const L_ = CLO[i]; if (L_) L_.forEach((k, j) => { const f = cl(sp / 3), q = r * (1 - f * 0) + j / L_.length * 6.283, d = mix(40, 66, f), fall = (1 - f) * Math.max(0, -Math.sin(q)) * 46; c.save(); c.translate(Math.cos(q) * d, Math.sin(q) * d + fall); c.rotate(q * 1.6); c.fillStyle = k; c.globalAlpha = .96; c.beginPath(); c.moveTo(-26, -6); c.bezierCurveTo(-24, -26, 20, -24, 26, -4); c.bezierCurveTo(30, 16, 4, 26, -12, 20); c.bezierCurveTo(-30, 18, -32, 4, -26, -6); c.fill(); c.globalAlpha = .18; c.strokeStyle = '#1a2430'; c.lineWidth = 3; c.beginPath(); c.moveTo(-16, -6); c.quadraticCurveTo(2, 6, 18, -6); c.stroke(); c.restore(); });
    c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.ellipse(-34, -38, 40, 20, -.7, 0, 7); c.fill(); c.restore(); }); s.done();
}
export default (basic) => ({
  set: 's31', song: 31, spr: art, lanes: ['ke', 'sin', 'jan', 'sju'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '自助洗衣店', mv: '第三十一樂章', tune: '林姆斯基－高沙可夫〈大黃蜂的飛行〉', amb: 'hut', ambG: .3, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.55, .58, 0], bpm: 106, mercy: .78,
  dreams: { ke: ['ke_31z'], sin: ['sin_31z'], jan: ['jan_31z'] },
  dreamRamp: (b) => sm(164, 168, b) * sm(300, 290, b),
  singer: (b, m) => m < 66 ? 0 : m < 71 ? 2 : m < 77 ? 3 : 1,
  init(st, set) { basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.a = 0; st.v = .9; st.wet = [0, 0, 0, 0]; st.sh = 0; st.si = -1; st.sc = st.sc || new Sheet(0, 1.268, 1.37, 2.90, .50, W, H, 1); scene.add(st.sc.mesh); },
  onMash(g, n, x, y) { this.sh = Math.min(1.3, this.sh + .22); if (Math.random() < .4) sfx('knock', .12, .7 + Math.random() * .2); emit({ k: 'bubble' in {} ? 'dot' : 'ring', x: (Math.random() - .5) * .8, y: .15 + Math.random() * .2, vx: (Math.random() - .5) * .1, vy: .12 + Math.random() * .1, g: -.02, dr: .6, s: .008 + Math.random() * .014, r: 0, vr: 0, life: 1.1, a: .7, c: [.75, .92, 1] }); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    const sp = play ? SPIN.findIndex((b) => bt > b - .1 && bt < b + 4.3) : F.spin ? 9 : -1, water = play && bt > 108.5 && bt < 115; if (sp >= 0 && st.si !== sp) { st.si = sp; st.sh = 1; st.st_ = t; if (real) sfx('boom0', .22, .7); } else if (sp < 0) st.si = -1;
    const v = F.v ?? (sp >= 0 ? 9 : water ? .25 : play ? 1.8 + 1.6 * cl(bt / 200) : 1.5); st.v += (v - st.v) * (1 - Math.exp(-dt * 3.5)); st.a += st.v * dt * 2.2; for (let i = 0; i < 4; i++) st.wet[i] += ((i === 2 ? 0 : water ? 1 : F.wet ?? .28) * (sp >= 0 ? 0 : 1) - st.wet[i]) * (1 - Math.exp(-dt * 1.4));
    st.sc.mesh.visible = real; const w = L.wN.value * .62 + L.wL.value * .86 + L.wM.value * .95; st.sc.u.c.value.set(w, w, w); if (real) drums(st.sc, st.a, st.v, st.wet);
    st.sh *= Math.exp(-dt * (sp >= 0 ? .6 : 3)); const q = sp >= 0 ? .6 + .5 * st.sh : st.sh; if (play && real && q > .05) g.kick = Math.max(g.kick || 0, .10 * q);
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI + i * .8), jx = Math.sin(t * 57 + i * 2) * .0032 * q, jz = Math.abs(Math.sin(t * 49 + i * 1.3)) * .0075 * q, d = s * .004 + jx; (p.wo || (p.wo = new T.Vector3())).set(d, 0, jz); p.rT = s * .020 + Math.sin(t * 43 + i) * .030 * q; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d * .6, 0, jz * .8)); });
    if (!real) return; if (sp >= 0 && play) { const u = t - st.st_; im({ k: 'spin31', x: Math.sin(t * 50) * .004, y: .43, s: .068 * (1 + .3 * Math.exp(-u * 8)), a: sm(0, .05, u) * sm(SPIN[sp] + 4.3, SPIN[sp] + 3.6, bt), r: Math.sin(t * 46) * .025 }); }
    if (F.ding) { const u = t - F.ding; if (u < 1.4) im({ k: 'ding31', x: 0, y: .43, s: .060 * (1 + .3 * Math.exp(-u * 9)), a: sm(0, .05, u) * sm(1.4, 1, u) }); }
  },
  ev: (g) => [[42, () => g.ui.tip('要脫水了：<em>一直點！</em>', 1.8)], [30, () => g.ui.zz(1)], [88, () => g.ui.zz(0)], [110, () => g.ui.say('sju_31b')], [130, () => g.ui.zz(2)], [170, () => g.ui.zz(3)]],
});
