// 第二十四關 端午河岸：點一下開一小朵，按住就升上去，唱完放開才爆開；水裡也有一場。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4(), _m = new T.Matrix4();
const W = 620, H = 440, X0 = -2.05, SW = 4.10, Z0 = 2.62, SH = 2.91, LX = [.17, .40, .60, .83];
const C_ = [['#ff6a5a', '#ffd0a0'], ['#ffd24a', '#fff4c0'], ['#6ad0ff', '#e0f8ff'], ['#ff8ad0', '#ffe0f0'], ['#8af0a0', '#f0ffd8'], ['#c89aff', '#f0e4ff']];
function art() { for (let i = 1; i <= 10; i++) word('n24_' + i, '十九八七六五四三二一'[10 - i], { font: 'DelaGothicOne', px: 150, c: '#ffffff', c2: '#ffb04a', ol: '#2a1040', grow: .05 }); }
function sky(st, t, dt) {
  const c = st.sk.c; c.globalCompositeOperation = 'destination-out'; c.fillStyle = `rgba(0,0,0,${1 - Math.exp(-dt * 7)})`; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (const r of st.rk) { const u = cl((t - r.t) / r.d), y = mix(H + 6, r.y, 1 - (1 - u) ** 1.7), x = r.x + Math.sin(u * 9) * 2.5; c.strokeStyle = '#ffdc90'; c.lineWidth = 3; c.beginPath(); c.moveTo(r.px ?? x, r.py ?? y); c.lineTo(x, y); c.stroke(); c.fillStyle = '#fff6d8'; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); r.px = x; r.py = y; }
  st.bs = st.bs.filter((b) => t - b.t < b.life); for (const b of st.bs) { const u = (t - b.t) / b.life, e = 1 - Math.exp(-u * 4.6), a = sm(1, .45, u), [k1, k2] = C_[b.c]; for (const q of b.q) { const R = b.r * q[1] * e, x = b.x + Math.cos(q[0]) * R, y = b.y + Math.sin(q[0]) * R * .96 + b.g * u * u * 60, tw = u > .55 && (Math.floor(t * 24 + q[2] * 9) % 3 === 0) ? .2 : 1; c.globalAlpha = a * tw; c.strokeStyle = u < .25 ? k2 : k1; c.lineWidth = b.w * (1 - u * .55); c.beginPath(); c.moveTo(q[3] ?? b.x, q[4] ?? b.y); c.lineTo(x, y); c.stroke(); q[3] = x; q[4] = y; } if (u < .12) { c.globalAlpha = 1 - u / .12; const g = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * .8); g.addColorStop(0, '#ffffff'); g.addColorStop(.3, k2); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2); } }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; st.sk.done();
  // 水面：上下顛倒、一條一條左右搖
  const w = st.wt.c, h2 = 220; w.clearRect(0, 0, W, h2); w.globalAlpha = .50; for (let i = 0; i < 44; i++) { const y = i * 5, s = H - 4 - (i / 44) * H * .96; w.drawImage(st.sk.cv, 0, Math.max(0, s - 10), W, 10, Math.sin(i * .9 + t * 3.1) * (2 + i * .22) + Math.sin(i * 2.3 - t * 2) * 2, y, W, 4.4); } w.globalAlpha = 1; st.wt.done();
}
export default (basic) => ({
  set: 's24', song: 24, spr: art, lanes: ['mkf', 'cha', 'kle', 'gul'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '端午河岸', mv: '第二十四樂章', tune: '韓德爾〈皇家煙火〉', amb: 'river', ambG: .5, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => ['shl', 'mo', 'ao', 'kma'].includes(k) ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, -1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [1.0, .12, 0], bpm: 108, mercy: .74,
  dreams: { mkf: ['mkf_24z'], cha: ['cha_24z'], gul: ['gul_24z'] },
  dreamRamp: (b) => 0 * b,
  singer: (b, m) => m < 64 ? 3 : m < 69 ? 2 : m < 75 ? 1 : 0,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.R2 = ['shl', 'mo', 'ao', 'kma'].map((k) => [set.by[k], set.C['body_' + k]]); st.M = set.by.mo; st.O = set.by.ao; st.film = null; st.bs = []; st.rk = []; st.lit = 0; st.lc = [1, .8, .5]; st.sl = [0, 0]; st.cn = 0; st.hn = [null, null, null, null];
    for (const [p] of st.R2) { const w = p === st.M || p === st.O; p.wake = w ? 1 : 0; p.lidT = w ? .95 : 0; p.wT = 0; if (w) p.look = [0, .45]; }
    st.sk = st.sk || new Sheet(0, 3.0, Z0, SW, SH, W, H, 0); st.wt = st.wt || new Sheet(0, -.90, -1.62, 3.7, 1.46, W, 220, 0); st.sk.c.clearRect(0, 0, W, H); for (const s of [st.sk, st.wt]) { s.mesh.visible = false; scene.add(s.mesh); } st.sk.mesh.renderOrder = -1;
  },
  burst(st, t, l, big, c) {
    const x = W * ((typeof l === 'number' ? LX[l] : .5) + (Math.random() - .5) * (big ? .06 : .16)), y = H * (big ? .34 + Math.random() * .12 : .40 + Math.random() * .34), r = big === 2 ? 190 : big ? 118 + Math.random() * 24 : 34 + Math.random() * 20, n = big === 2 ? 74 : big ? 46 : 16, k = c ?? Math.floor(Math.random() * 6), will = big && Math.random() < .3;
    st.bs.push({ x, y, r, t, c: k, life: big === 2 ? 2.6 : big ? 1.9 : .85, w: big ? 3.2 : 2.2, g: will ? 1.5 : .55, q: Array.from({ length: n }, (_, i) => [i / n * 6.283 + Math.random() * .1, i % 3 === 0 ? .58 + Math.random() * .1 : .9 + Math.random() * .16, Math.random()]) }); if (st.bs.length > 26) st.bs.shift();
    st.lit = Math.max(st.lit, big ? 1 : .42); st.lc = [[1, .55, .45], [1, .85, .45], [.5, .85, 1], [1, .6, .85], [.6, 1, .7], [.8, .65, 1]][k]; if (big) sfx('boom0', big === 2 ? .5 : .26, .8 + Math.random() * .3);
  },
  rocket(st, t, l, d) { const r = { x: W * LX[l], y: H * .40, t, d }; st.rk.push(r); return r; },
  onHit(g, n, q) { if (n.ty === 'hold') return; this.burst(this, this.tt, n.l, 0); },
  onMash(g, n) { if (Math.random() < .6) this.burst(this, this.tt, Math.floor(Math.random() * 4), 0); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 按住＝升空；唱完＝爆開
    if (live) g.lanes.forEach((l, i) => { const h = l.hold && l.hold.ty === 'hold' ? l.hold : null; if (h && !st.hn[i]) { const d = Math.max(.3, h.e - t); st.hn[i] = { n: h, r: st.rocket(st, t, i, d), d }; } else if (!h && st.hn[i]) { const q = st.hn[i]; st.rk = st.rk.filter((r) => r !== q.r); const ok = t - q.r.t > q.d * .72; if (ok) { const both = st.hn.filter(Boolean).length > 1 || t - (st.lb || -9) < .12; st.lb = t; st.burst(st, t, i, both && q.d > 1.3 ? 2 : 1); } st.hn[i] = null; } });
    else if (st.rk.length && !F.rk) { st.rk = []; st.hn = [null, null, null, null]; }
    if (F.auto && t > (st.na || 0)) { st.na = t + F.auto * (.6 + Math.random() * .8); st.burst(st, t, Math.floor(Math.random() * 4), Math.random() < .5 ? 1 : 0); }
    if (play && bt > 197.9 && !st.fin) { st.fin = 1; for (let i = 0; i < 4; i++) st.burst(st, t, i, i % 2 ? 1 : 2); } if (bt < 5) st.fin = 0;
    st.sk.mesh.visible = st.wt.mesh.visible = real && (st.bs.length > 0 || st.rk.length > 0 || t - (st.ls || -9) < 1); if (st.bs.length || st.rk.length) st.ls = t; if (st.sk.mesh.visible) sky(st, t, Math.min(dt, .05));
    st.lit *= Math.exp(-dt * 3.2); if (real && st.lit > .03) { const c = st.lc; im({ k: 'dot', x: 0, y: .05, s: 1.5, a: .13 * st.lit, c, add: 1 }); }
    // 前排：跟著拍子晃，爆開的時候縮一下脖子，還是沒有醒
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI + i * .8), d = s * .004; (p.wo || (p.wo = new T.Vector3())).set(d, 0, -st.lit * .006 + Math.abs(s) * .002); p.rT = s * .020; if (!p.wake) p.nd = .05 + s * .02; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d * .5, 0, 0)); });
    // 後排：莫眠和敖葉在看；敖葉慢慢靠過去
    const lean = F.lean || 0; st.le = (st.le || 0) + (lean - (st.le || 0)) * (1 - Math.exp(-dt * 1.3)); st.R2.forEach(([p, b], i) => {
      const s = Math.sin(bt * Math.PI * .5 + i * 1.7); let a = s * .006, dx = 0; if (p === st.O) { a = st.le * .20; } if (p === st.M) a = st.le * -.02; const piv = p.hx ?? (p.hx = [-1.00, -.235, .235, 1.00][i]), hz = 1.10, hh = .62;
      _a.makeTranslation(piv, 0, hz); _b.makeRotationY(-a); _a.multiply(_b); _b.makeTranslation(-piv, 0, -hz); _a.multiply(_b); if (b) { b.u.M.value.copy(_a); b.mesh.visible = !!real; } p.h.mesh.visible = !!real; (p.wo || (p.wo = new T.Vector3())).set(-Math.sin(a) * hh + dx, 0, (Math.cos(a) - 1) * hh); p.rT = a * 1.35 + (i === 0 || i === 3 ? s * .018 : 0);
      if (p.wake && !F.still) p.look = [Math.sin(t * .6 + i) * .25, .30 + .2 * st.lit]; });
    if (F.n && real) { const u = t - F.nt; im({ k: 'n24_' + F.n, x: 0, y: .50, s: .11 * (1 + .5 * Math.exp(-u * 9)), a: sm(0, .05, u) * sm(1.0, .7, u) }); }
  },
  ev: (g) => [[2.8, () => g.ui.tip('點一下開一朵；<em>按住</em>，它會升上去', 1.8)], [30, () => g.ui.zz(0)], [66, () => g.ui.zz(1)], [109.5, () => g.ui.say('me_24x')], [134, () => g.ui.zz(3)], [165, () => g.ui.zz(0)]],
});
