// 第三十三關 香客大樓：羅大聲睡著了還在敲鑼，鑼落下的那一拍，兩個人一起打呼把它蓋過去。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx, loadFx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4(), _q = new T.Quaternion(), D0 = new T.Vector3(.50, -.42, .76).normalize(), D1 = new T.Vector3(.921, .199, .335).normalize(), DW = new T.Vector3(.22, -.46, .86).normalize(), D = new T.Vector3();
const PV = [.0691, .1174, .6833], GG = [.42, .13, .80];
export const GONG = [12, 28, 44, 52, 60, 68, ...Array.from({ length: 10 }, (_, i) => 90 + 4 * i), 140, 148, 156, 164, ...Array.from({ length: 8 }, (_, i) => 186 + 4 * i), 218, 220, 222, 224]; // 跟 tour/s33.py 一樣
function art() {
  word('gong33', '鐺！', { font: 'DelaGothicOne', px: 130, c: '#fff6c8', c2: '#ffb42a', ol: '#5a2408', grow: .08 });
  word('shh33', '蓋住了', { font: 'Iansui', px: 64, c: '#f4fff0', c2: '#a8e0c0', ol: '#12301a', rise: .04 });
}
function face(s, m) { // 門上面的鐘
  if (s.key === m) return; s.key = m; const c = s.c; c.clearRect(0, 0, 200, 200); c.fillStyle = '#6a3a1c'; c.beginPath(); c.arc(100, 100, 98, 0, 7); c.fill(); c.fillStyle = '#fff6e0'; c.beginPath(); c.arc(100, 100, 84, 0, 7); c.fill(); c.strokeStyle = '#4a3020'; c.lineCap = 'round';
  for (let i = 0; i < 12; i++) { c.lineWidth = i % 3 ? 4 : 9; c.beginPath(); c.moveTo(100 + Math.sin(i * .5236) * 68, 100 - Math.cos(i * .5236) * 68); c.lineTo(100 + Math.sin(i * .5236) * 76, 100 - Math.cos(i * .5236) * 76); c.stroke(); }
  for (const [a, l, w] of [[m / 720 * 6.2832, 42, 12], [m / 60 * 6.2832, 62, 7]]) { c.lineWidth = w; c.beginPath(); c.moveTo(100, 100); c.lineTo(100 + Math.sin(a) * l, 100 - Math.cos(a) * l); c.stroke(); } c.fillStyle = '#d8342a'; c.beginPath(); c.arc(100, 100, 8, 0, 7); c.fill(); s.done();
}
export default (basic) => ({
  set: 's33', song: 33, spr: art, lanes: ['dai', 'hpa', 'jyz', 'mtk'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '香客大樓', mv: '第三十三樂章', tune: '威爾第〈鐵砧大合唱〉', amb: 'hut', ambG: .4, ap: 1.0,
  o: { safe: [-.462, .462, -.93, .88], amp0: .15, wid: .28, lw: 1.5, own: (k, C) => k === 'luo' ? [] : [C['quilt_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .54 },
  light: [.80, .30, 0], bpm: 134,
  dreams: { dai: ['dai_33z'], hpa: ['hpa_33z'], jyz: ['jyz_33z'], mtk: ['mtk_33z'] },
  dreamRamp: (b) => sm(186, 191, b) * sm(400, 390, b),
  singer: (b, m) => m < 57 ? 0 : m < 65 ? 2 : m < 70 ? 1 : 3,
  init(st, set) {
    basic(st, set); loadFx('gong'); st.S = set; st.K = set.by.luo; st.KB = set.C.body_luo; st.MB = set.C.mallet; st.film = null; st.ht = -9; st.gi = -1; st.ok = {}; st.cov = -9; st.bad = -9; st.sw = 0; const k = st.K; k.wake = 0; k.lidT = 0;
    if (!st.CK) { st.CK = new Sheet(0, 1.965, 1.990, .190, .190, 200, 200, 1); } else scene.add(st.CK.mesh);
  },
  strike(st, t, g = 1) { st.ht = t; sfx('gong', .5 * g, .97); },
  onHit(g, n) { if (n.ty === 'hold') return; const k = Math.round(n.t * 20); this.ok[k] = (this.ok[k] || 0) + 1; if (this.ok[k] === 2 && this.tt - this.ht < .35) this.cov = this.tt; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, k = st.K;
    // 鑼槌：舉起來 → 落下 → 彈回來
    let a = 0, w = 0; if (play) { for (let i = 0; i < GONG.length; i++) { const r = GONG[i] - bt; if (r > 1.6 || r < -1.2) continue; const hi = i && GONG[i] - GONG[i - 1] < 3 ? .8 : 1.4; if (r > 0) { w = Math.max(w, sm(hi, .45, r)); a = Math.max(a, sm(.22, 0, r)); } else { a = Math.max(a, Math.exp(r * 4.5)); if (st.gi !== i) { st.gi = i; st.strike(st, t, .8); } } } } else if (F.raise) { w = F.raise; }
    if (F.hitAt) { const r = t - F.hitAt; if (r < 0) { w = sm(-.6, -.12, r); a = sm(-.10, 0, r); } else { a = Math.exp(-r * 9); if (!F.hd) { F.hd = 1; st.strike(st, t, 1); } } }
    st.w = (st.w || 0) + (w - (st.w || 0)) * (1 - Math.exp(-dt * 16)); D.copy(D0).lerp(DW, st.w).lerp(D1, a).normalize(); _q.setFromUnitVectors(D0, D);
    k.h.mesh.visible = real; if (st.KB) st.KB.mesh.visible = real; if (st.MB) { st.MB.mesh.visible = real; st.MB.u.M.value.copy(_a.makeTranslation(...PV)).multiply(_b.makeRotationFromQuaternion(_q)).multiply(_b.makeTranslation(-PV[0], -PV[1], -PV[2])); }
    const e = t - st.ht; k.rT = Math.sin(t * .9) * .02 + .05 * Math.exp(-e * 5) * Math.sin(e * 26); if (!k.wake) k.nd = F.nd ?? .05 + .04 * Math.sin(t * 1.5) - .10 * st.w; if (play) { k.lidT = 0; k.wake = 0; if (e < .2) k.puff(.5); }
    { const m = st.CK.mesh; m.visible = real; const l = L.wN.value * .62 + L.wL.value * .85 + L.wM.value; st.CK.u.c.value.set(l, l * .95, l * .86); face(st.CK, F.clock ?? (play ? Math.round(750 + cl(bt, 0, 226) / 226 * 149) : 750)); }
    // 沒蓋住：大家眼皮動一下
    if (play && e > .32 && e < 2 && st.gi >= 0 && st.ck !== st.gi) { st.ck = st.gi; if (st.cov < st.ht) { st.bad = t; } }
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI + i * .8); p.rT = (p.rT || 0) * 0 + s * .022 + .03 * Math.exp(-e * 6) * Math.sin(e * 30 + i); if (play && !p.wake) { const b = t - st.bad; p.feel = b < .9 ? -.6 : 0; } });
    if (!real) return;
    if (e < 1.2) { const o = plate(Q.set(...GG), {}), c = st.cov >= st.ht, q = c ? sm(0, .22, t - st.cov) : 0; im({ k: 'gong33', x: cl(o.x + .01, -.34, .36), y: o.y + .085 + e * .02, s: mix(.060 * (1 + .5 * Math.exp(-e * 12)), .030, q), a: sm(0, .03, e) * sm(1.2, .8, e) * (1 - q * .85), r: Math.sin(t * 46) * .05 * Math.exp(-e * 3) });
      if (e < .05 && st.rg !== st.ht) { st.rg = st.ht; for (let i = 0; i < 3; i++) emit({ k: 'ring', x: o.x, y: o.y, s: .03 + i * .012, s1: .13 + i * .06, life: .5 + i * .15, a: .55, c: [1, .84, .4] }); }
      if (c && st.cv !== st.cov) { st.cv = st.cov; for (let i = 0; i < 7; i++) emit({ k: 'puff', x: o.x + (Math.random() - .5) * .10, y: o.y + (Math.random() - .5) * .08, vx: (Math.random() - .5) * .10, vy: .05 + Math.random() * .05, g: 0, dr: 1, s: .020, s1: .055, r: Math.random() * 6, vr: .4, life: .9, a: .62, c: [.93, .95, 1] }); } }
  },
  ev: (g) => [[8, () => g.ui.tip('他要敲鑼了：<em>兩根手指一起按</em>，蓋過去', 2.2)], [32, () => g.ui.zz(1)], [55, () => g.ui.zz(2)], [80, () => g.ui.say('luo_33z', 'luo')], [126, () => g.ui.zz(3)], [151, () => g.ui.zz(0)], [181, () => g.ui.say('luo_33y', 'luo')]],
});
