// 第十二關 補習班：螢幕上的名師一段比一段快；最後一排那件外套下面，睡的就是他。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
import { pull } from '../net.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const TV = [0, 4.475, 1.635, 1.62, .93];
// 從第幾拍開始、幾倍速
export const SPEED = [[0, '1.0'], [51, '1.25'], [83, '1.5'], [131, '1.75'], [163, '2.0']];
const TITLE = ['第 1 題　這題會考', '第 7 題　這題也會考', '第 15 題　去年考過', '第 28 題　前年也考過', '第 46 題　反正都會考'];
const TALK = [['各位同學，看這邊。', '這題，一定會考。', '重點，畫起來。'], ['這個也會考。', '不要睡，這題很簡單。', '答案是三，懂嗎？'], ['抄！', '快抄！', '這題去年考過！'], ['沒時間了，下一題！', '前年也考過！', '再下一題！'], ['這題那題都會考！', '抄抄抄抄抄！', '下一題下一題下一題！']];
let HEAD = null; const loadHead = async () => { if (!HEAD) HEAD = await createImageBitmap(await pull('a/tv12.webp')); };
function art() {
  word('copy12', '抄！', { font: 'DelaGothicOne', px: 130, c: '#fff6d8', c2: '#ff8a3a', ol: '#3a1408', grow: .08 });
  for (const [, s] of SPEED) word('sp' + s, s + ' 倍速', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#8fd0ff', ol: '#10203c', grow: .03 });
  word('pass12', '講義往後傳', { font: 'Iansui', px: 76, c: '#ffffff', c2: '#ffe6a0', ol: '#2a2f4a', grow: .03 });
}
// 電視畫面：左邊是名師，右邊是越寫越滿的白板
function screen(s, o) {
  const k = [!!HEAD, o.on, o.n, o.fr, o.p.toFixed(2), o.say, o.end].join(); if (k === s.key) return; s.key = k; const { c, cv } = s, W = cv.width, H = cv.height;
  if (!o.on) { c.fillStyle = '#0c0e14'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.05)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(W * .4, 0); c.lineTo(W * .1, H); c.lineTo(0, H); c.fill(); c.fillStyle = '#e03a30'; c.beginPath(); c.arc(W - 26, H - 20, 6, 0, 7); c.fill(); s.done(); return; }
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b5fa8'); g.addColorStop(1, '#163a72'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#f8fafc'; c.beginPath(); c.roundRect(W * .37, H * .07, W * .60, H * .66, 14); c.fill(); c.textBaseline = 'middle'; c.textAlign = 'left';
  c.fillStyle = '#d8322c'; c.font = 'bold 54px Huninn'; c.fillText(TITLE[o.n], W * .395, H * .155, W * .55);
  // 算式一行一行冒出來，倍速越高寫得越多
  const rows = ['3x + 5 = 17', '3x = 12', 'x = 4　　……所以？', 'y = 2x² − 8x + 1', '= 2(x − 2)² − 7', 'sin²θ + cos²θ = 1', '∴ 選 (C)', '( 背起來 )'], N = 3 + o.n * 1.25, n = Math.min(rows.length, Math.ceil(o.p * N)); c.font = `bold ${o.n > 2 ? 36 : 46}px Iansui`; c.fillStyle = '#182238'; c.strokeStyle = '#182238'; c.lineWidth = 1.6;
  for (let i = 0; i < n; i++) { const col = o.n > 2 ? i % 2 : 0, r = o.n > 2 ? i >> 1 : i; if (r > 3) continue; c.save(); c.beginPath(); c.rect(W * (.395 + col * .29), 0, W * .6 * (i === n - 1 ? o.p * N - i : 1), H); c.clip(); const tx = rows[(i + o.n * 2) % 8]; c.fillText(tx, W * (.395 + col * .29), H * (.290 + r * .125), W * .55); c.strokeText(tx, W * (.395 + col * .29), H * (.290 + r * .125), W * .55); c.restore(); }
  if (HEAD) { const h = H * .80; c.drawImage(HEAD, o.fr * 256, 0, 256, 256, W * .185 - h / 2, H * .03, h, h); }
  c.fillStyle = '#a3283f'; c.beginPath(); c.moveTo(W * .07, H * .84); c.quadraticCurveTo(W * .185, H * .66, W * .30, H * .84); c.fill(); c.fillStyle = '#e6b450'; c.beginPath(); c.moveTo(W * .135, H * .84); c.lineTo(W * .165, H * .735); c.lineTo(W * .205, H * .735); c.lineTo(W * .235, H * .84); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(W * .155, H * .84); c.lineTo(W * .185, H * .74); c.lineTo(W * .215, H * .84); c.fill(); c.fillStyle = '#e23a4a'; for (const q of [-1, 1]) { c.beginPath(); c.ellipse(W * .185 + q * 22, H * .765, 20, 13, q * .3, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(8,16,36,.82)'; c.fillRect(0, H * .80, W, H * .20); c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = 'bold 60px Huninn'; c.fillText(o.say, W * .5, H * .875, W * .9);
  c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(W * .04, H * .955, W * .80, 7); c.fillStyle = '#ff5a4a'; c.fillRect(W * .04, H * .955, W * .80 * o.end, 7); c.textAlign = 'right'; c.font = '44px DelaGothicOne'; c.fillStyle = '#ffe14a'; c.fillText('×' + SPEED[o.n][1], W * .985, H * .945); s.done();
}
export default (basic) => ({
  set: 's12', song: 12, spr: art, lanes: ['wen', 'bui', 'tug', 'jiy'], tx: [-.38, -.13, .13, .38], co: [0, .05], ly: -.08,
  name: '補習班', mv: '第十二樂章', tune: '莫札特〈土耳其進行曲〉', amb: 'lib', ambG: .4, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'zhj' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.80, .42, 0], bpm: 100,
  dreams: { wen: ['wen_12z'], bui: ['bui_12z'], tug: ['tug_12z'] },
  dreamRamp: (b) => sm(176, 183, b) * sm(300, 290, b),
  singer: (b, m) => m < 74 ? 0 : m < 79 ? 1 : m < 83 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.Z = set.by.zhj; st.ZB = set.C.body_zhj; st.CO = set.C.coat_zhj; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.coat = 0; st.sp = -1; st.spAt = -99; st.mash = 0; st.gone = 0; loadHead().catch(() => {});
    st.tv = st.tv || new Sheet(...TV, 1120, 643, 1); scene.add(st.tv.mesh); st.tv.key = ''; const z = st.Z; z.wake = 0; z.lidT = 0; z.wT = 0; z.h.mesh.visible = false;
  },
  tick(st, t, dt, bt, g) {
    st.now = t; const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, PI = Math.PI, F = st.film || {};
    let n = 0; if (live) SPEED.forEach(([b], i) => { if (bt >= b - .5) n = i; }); else n = F.n || 0;
    const a = SPEED[n][0], z = SPEED[n + 1]?.[0] || 242, p = live ? cl((bt - a) / (z - a)) : F.p ?? (t * .05) % 1, rate = [3, 4.2, 5.6, 7.2, 9.5][n], f = Math.floor(t * rate), fr = [1, 2, 3, 0, 2, 5, 1, 3, 5, 4][(f * 7 + (f >> 2)) % 10];
    st.tv.mesh.visible = real; screen(st.tv, { on: !F.off, n, fr: F.mute ? 0 : fr, p, say: F.say || TALK[n][Math.min(2, Math.floor(p * 3))], end: live ? cl(bt / 242) : F.end ?? .35 }); const w = F.off ? .5 : 1.25; st.tv.u.c.value.set(w, w, w);
    if (live && n !== st.sp) { if (st.sp >= 0) { st.spAt = t; sfx('swish', .4, 1.1 + n * .15); } st.sp = n; }
    { const u = t - st.spAt; if (live && u < 1.7 && real) im({ k: 'sp' + SPEED[n][1], x: 0, y: .30, s: .078 * (1 + .25 * Math.exp(-u * 8)), a: sm(0, .12, u) * sm(1.7, 1.3, u) }); }
    // 外套跟著呼吸一起一落
    const br = Math.sin(t * 1.5), on_ = !st.coat; if (st.ZB) st.ZB.mesh.visible = real; if (st.CO) { st.CO.mesh.visible = real && on_; st.CO.u.M.value.makeTranslation(0, 0, br * .006).multiply(_m.makeTranslation(0, 2.15, .9)).multiply(_r.makeScale(1 + br * .006, 1 + br * .010, 1)).multiply(_m.makeTranslation(0, -2.15, -.9)); } st.Z.h.mesh.visible = real && !on_;
    (st.Z.wo || (st.Z.wo = new T.Vector3())).set(0, 0, br * .003); st.Z.rT = Math.sin(t * .75) * .02;
    st.P.forEach((q, i) => {
      const s = Math.sin(bt * PI / 2 + i * .7), d = s * .004; (q.wo || (q.wo = new T.Vector3())).set(d, 0, 0); q.rT = s * .018; const o = st.C4[i]; if (o) o.u.M.value.copy(_m.makeTranslation(d, 0, 0));
      const on = real && !(st.gone > i); if (!g || st.gone) { q.h.mesh.visible = on || !real; if (o) o.mesh.visible = on || !real; if (q.bub) q.bub.mesh.visible = on && q.bub.mesh.visible; }
    });
    if (!live || !real) return;
    if (t - st.mash < .5) { const u = t - st.mash; im({ k: 'copy12', x: 0, y: .16, s: .15 * (1 + .12 * Math.sin(t * 40)), a: sm(.5, .2, u), r: Math.sin(t * 31) * .06 }); }
    // 講義：跟著一筆滑的方向傳過去
    for (const s of g.SW) { const r = t - s.t, L_ = s.a[3].t - s.t; if (r < -.35 || r > L_ + .3) continue; const q = cl(r / L_) * 3, i = Math.min(2, Math.floor(q)), h = q - i, A = plate(st.P[s.a[i].l].mouth(Q), {}), ax = A.x, ay = A.y, B = plate(st.P[s.a[i + 1].l].mouth(Q), {}); im({ k: 'page', x: mix(ax, B.x, h), y: mix(ay, B.y, h) - .03 + Math.sin(h * PI) * .05, s: .052, r: Math.sin(t * 12) * .25, a: sm(-.35, -.15, r) * sm(L_ + .3, L_ + .1, r) }); }
    const u = bt - 70.6; if (u > 0 && u < 3.4) im({ k: 'pass12', x: 0, y: .10, s: .080 * (1 + .2 * Math.exp(-u * 4)), a: sm(0, .25, u) * sm(3.4, 2.7, u) });
  },
  onMash(g, n, x, y) { this.mash = g.t; if (Math.random() < .7) sfx('tick', .22, 1.4 + Math.random() * .6); emit({ k: 'leaf', x: (Math.random() - .5) * .8, y: -.12 + Math.random() * .12, vx: (Math.random() - .5) * .5, vy: .45 + Math.random() * .3, g: .7, dr: .8, s: .016 + Math.random() * .012, r: Math.random() * 6, vr: (Math.random() - .5) * 10, life: .9 }); },
  onSw(g, n) { if (n.k === 0) sfx('paper', .5, 1.1); const o = plate(this.path(n.l, .8, Q), {}); emit({ k: 'leaf', x: o.x, y: o.y + .04, vx: (Math.random() - .5) * .25, vy: .2, g: .5, dr: 1., s: .016, r: Math.random() * 6, vr: 4, life: .8 }); },
  ev: (g) => [[4.5, () => g.ui.say('zhj_12a')], [22, () => g.ui.zz(0)], [36, () => g.ui.zz(1)], [49.5, () => g.ui.say('zhj_12d')], [86.5, () => g.ui.tip('他喊抄，<em>兩手一直點</em>', 1.5)], [87.6, () => g.ui.say('zhj_12b')], [101, () => g.ui.zz(2)], [116, () => g.ui.say('zhj_12c')], [133, () => g.ui.zz(3)], [148, () => g.ui.zz(1)], [161, () => g.ui.say('zhj_12e')]],
});
