// 第十一關 大考考場：全場跟著秒針打呼。辛苦老師走到誰旁邊，誰就裝醒；後來鐘沒電了，打呼聲自己把拍子走完。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const AX = [0, 1.62], BOARD = [0, 5.495, 1.44, 2.70, .98], CLOCK = [0, 5.485, 3.33, .285];
// 老師站在誰旁邊：起、迄、第幾個人（跟 tour/s11.py 的 HAZ 同一份）
export const HAZ = [[21, 24.6, 1], [29, 32.6, 2], [37, 40.6, 0], [45, 48.4, 3], [57, 60.6, 2], [70, 73.6, 1], [78, 81.6, 2], [90, 93.6, 0],
  [103, 106.6, 3], [111, 114.6, 0], [119, 122.6, 2], [127, 130.2, 1], [131.4, 134.6, 3], [139.4, 142.2, 0], [151, 154.6, 2],
  [180, 184, 1], [190, 193.6, 2], [196, 200, 0], [206, 209.6, 3], [212, 214.6, 1], [219.6, 222.6, 2], [228, 232, 0], [236, 239.6, 3]];
const DIE = 170; // 秒針最後一次往前走
function art() {
  word('hush11', '噓', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ffb52e', ol: '#3a2008' });
  word('stop11', '先停手', { font: 'DelaGothicOne', px: 70, c: '#fff6d8', c2: '#ff8a5a', ol: '#3a1408', grow: .04 });
  word('dead11', '鐘停了', { font: 'Iansui', px: 84, c: '#ffffff', c2: '#ffe6a0', ol: '#1c3a30', grow: .03 });
}
function chalk(s, list) {
  const key = list.map((a) => a[0] + Math.round(a[3] * 40)).join(); if (key === s.key) return; s.key = key;
  const { c, cv } = s, W = cv.width, H = cv.height; c.clearRect(0, 0, W, H); c.textBaseline = 'middle'; c.lineCap = 'round';
  for (const [t, x, y, u, px, col] of list) {
    if (u <= 0) continue; c.font = `${px}px Iansui`; const w = c.measureText(t).width, x0 = x * W - w / 2;
    c.save(); c.beginPath(); c.rect(x0 - 12, y * H - px, (w + 24) * u, px * 2); c.clip(); c.fillStyle = col; c.globalAlpha = .93; c.fillText(t, x0, y * H); c.strokeStyle = col; c.globalAlpha = .28; c.lineWidth = 2.5; c.strokeText(t, x0 + 1.5, y * H + 1); c.restore();
  }
  c.save(); c.globalCompositeOperation = 'destination-out'; let q = 7; const R = () => (q = q * 16807 % 2147483647) / 2147483647; c.fillStyle = '#000'; for (let i = 0; i < 2600; i++) { c.globalAlpha = .25 + .5 * R(); c.fillRect(R() * W, R() * H, 2 + 3 * R(), 1.6); } c.restore(); s.done();
}
// 時、分、秒：都用「幾秒」算，十一點四十分開始
function hands(s, sec, shake) {
  const key = (sec + shake).toFixed(2); if (key === s.key) return; s.key = key; const { c, cv } = s, R = cv.width / 2; c.clearRect(0, 0, R * 2, R * 2); c.save(); c.translate(R, R);
  const arm = (a, len, back, w, col) => { c.save(); c.rotate(a); c.shadowColor = 'rgba(40,30,20,.28)'; c.shadowBlur = 5; c.shadowOffsetX = 4; c.shadowOffsetY = 5; c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, back * R); c.lineTo(0, -len * R); c.stroke(); c.restore(); };
  const A = Math.PI * 2, h = sec / 43200, mn = sec / 3600 % 1, ss = sec / 60 % 1; arm(h * A, .48, .08, R * .070, '#26242c'); arm(mn * A, .74, .10, R * .048, '#26242c'); arm(ss * A + shake, .80, .18, R * .022, '#e0322c'); c.fillStyle = '#e0322c'; c.beginPath(); c.arc(0, 0, R * .055, 0, 7); c.fill(); c.restore(); s.done();
}
export const START = 11 * 3600 + 41 * 60 + 35; // 走到停下來剛好十一點四十三分
export default (basic) => ({
  set: 's11', song: 11, spr: art, lanes: ['du', 'bui', 'tug', 'tih'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '大考考場', mv: '第十一樂章', tune: '沃克〈古老的大鐘〉', amb: 'lib', ambG: .45, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'xin' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [1.0, .22, 0], bpm: 120,
  dreams: { du: ['du_11z'] },
  dreamRamp: (b) => sm(240, 247, b) * sm(300, 290, b),
  singer: (b, m) => m < 76 ? 0 : m < 80 ? 1 : m < 83 ? 2 : 3,
  haz: () => HAZ,
  init(st, set) {
    basic(st, set); st.S = set; st.J = set.by.xin; st.JB = set.C.body_xin; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.write = 0; st.jx = 0; st.stepAt = 0; st.sec = START; st.tickAt = -1; st.shake = 0;
    st.board = st.board || new Sheet(...BOARD, 1330, 483); st.clock = st.clock || new Sheet(CLOCK[0], CLOCK[1], CLOCK[2] - CLOCK[3], CLOCK[3] * 2, CLOCK[3] * 2, 384, 384, 1);
    scene.add(st.board.mesh, st.clock.mesh); const j = st.J; j.wake = 1; j.lidT = .8; j.wT = 0; j.feel = -.05; st.was = -1; st.awake = [0, 0, 0, 0];
    const inv = new T.Matrix4().copy(j.h.M0).invert(); j.h.pv = new T.Vector3(AX[0], AX[1], 1.0).applyMatrix4(inv); j.h.pv.y = -.9;
  },
  tick(st, t, dt, bt, g) {
    const j = st.J, live = g && !g.dead && !g.mini, mini = g?.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, PI = Math.PI;
    j.h.mesh.visible = real; if (st.JB) st.JB.mesh.visible = real; st.board.mesh.visible = st.clock.mesh.visible = real;
    const w = L.wN.value * .52 + L.wL.value * .80 + L.wM.value * .96; st.board.u.c.value.set(w, w, w * .98); st.clock.u.c.value.set(w, w, w);
    chalk(st.board, st.write > 0 ? [['第三節　數學', .5, .14, 1, 60, '#ffe9a8'], ['延長七分鐘', .5, .56, st.write, 150, '#ffffff']] : [['第三節　數學', .5, .24, 1, 92, '#ffe9a8'], ['10:10 ～ 11:50', .5, .54, 1, 88, '#ffffff'], ['手機請關機', .5, .82, 1, 62, '#ffd3dc']]);
    // 秒針：兩拍一格，剛好一秒。快沒電的時候只會原地抖
    if (live) { const n = Math.floor(Math.min(bt, DIE) / 2); st.sec = START + Math.max(0, n); if (n !== st.tickAt) { st.tickAt = n; st.shake = bt < DIE ? .05 : 0; } if (bt > DIE) { const u = (bt - DIE) % 2; st.shake = .07 * Math.exp(-u * 5) * Math.sin(u * 30); } else st.shake *= Math.exp(-dt * 18); }
    else if (st.film?.run) { st.acc = (st.acc || 0) + dt; if (st.acc > 1) { st.acc -= 1; st.sec++; st.shake = .05; sfx('tock', .22, 1.3); } st.shake *= Math.exp(-dt * 18); }
    else if (st.film?.dead) { const u = t % 1; st.shake = .07 * Math.exp(-u * 9) * Math.sin(u * 60); }
    hands(st.clock, st.sec, st.shake);
    // 老師走到誰旁邊
    let H = null, next = null; if (g && !g.dead) for (const h of g.haz) { if (t > h.t0 - .05 && t < h.t1) { H = h; break; } if (h.t0 > t && (!next || h.t0 < next.t0)) next = h; }
    if (live && bt > 241) next = null;
    const aim = H || next, doze = live && bt > 244;
    let tx = st.film?.x ?? (aim && aim.l < 4 ? st.P[aim.l].X ?? 0 : 0); if (aim && aim.l < 4 && !st.film) tx = [-.845, -.28, .28, .84][aim.l] * .97;
    if (!aim && !st.film) tx = live ? 0 : Math.sin(t * .35) * .5;
    // 剛好在時間到之前走到
    const dx = tx - st.jx, left = next && !H ? Math.max(.12, next.t0 - t - .15) : 1, sp = next && !H ? cl(Math.abs(dx) / left, .25, 2.6) : 1.1; st.jx += Math.sign(dx) * Math.min(Math.abs(dx), sp * dt); const walk = cl(Math.abs(dx) * 8);
    if (walk > .5 && t - st.stepAt > .30 && real) { st.stepAt = t; if (g || st.film) { st.foot = st.foot ? 0 : 1; sfx('foot0' + st.foot, .13, 1.15); }; }
    const dy = st.film?.dy || 0, half = st.film?.back ? PI : 0; const sway = Math.sin(t * PI / .30) * walk, hop = Math.abs(sway) * .016;
    (j.wo || (j.wo = new T.Vector3())).set(st.jx, dy, hop); const yaw = cl(dx * 1.6, -.45, .45) * walk; st.yw = (st.yw || 0) + (yaw - (st.yw || 0)) * (1 - Math.exp(-dt * 9)); j.yaw = j.yT = half - st.yw + (H ? 0 : Math.sin(t * .6) * .08); j.yv = 0; j.rT = sway * .03;
    if (st.JB) st.JB.u.M.value.makeTranslation(AX[0] + st.jx, AX[1] + dy, hop).multiply(_r.makeRotationZ(half - st.yw * .8)).multiply(_m.makeTranslation(-AX[0], -AX[1], 0));
    if (!st.film?.xin) {
      if (doze) { const u = sm(244, 250, bt); j.wake = u > .9 ? 0 : 1; j.lidT = .7 * (1 - u); j.look = [0, -.4]; j.nd = .10 * u + .05 * u * Math.sin(t * 1.1); } // 她自己也站著睡著了
      else { j.wake = 1; j.nd = H ? .12 : 0; j.look = H ? [0, -.75] : [cl(dx * 2, -.7, .7), -.25]; j.lidT = H ? .62 : .82; if (live && bt > DIE - 4 && bt < DIE + 8) { j.lidT = .35; } }
    }
    // 被看到的人裝醒：抬頭、瞇著眼睛、假裝在寫
    const at = H ? H.l : -1;
    st.P.forEach((p, i) => {
      const s = Math.sin(bt * PI / 2 + i * .7), d = s * .004; (p.wo || (p.wo = new T.Vector3())).set(d, 0, 0); p.rT = s * .018; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d, 0, 0));
      if (!g) return; const on = at === i || at === 9;
      if (on) { p.wake = 1; p.lidT = .62; p.look = [Math.sin(t * 7) * .25, -.8]; p.wT = 0; p.nd = .05 + .025 * Math.sin(t * 9); p.rT = 0; st.awake[i] = 1; }
      else if (st.awake[i]) { st.awake[i] = 0; p.wake = 0; p.lidT = null; p.look = [0, 0]; p.nd = 0; }
    });
    if (!g || !real && !mini) return;
    const C = H || (next && next.t0 - t < .75 ? next : null);
    if (C && C.l < 4) {
      const o = plate(j.top(Q), {}), oy = o.y, ox = plate(st.P[C.l].top(Q), {}).x, u = C.t0 - t, a = sm(.75, .5, u) * sm(C.t1, C.t1 - .2, t); im({ k: 'hush11', x: cl(ox, -.40, .40), y: oy + .045 + Math.max(0, u) * .05, s: .056 * (1 + .06 * Math.sin(t * 14)), a });
      if (H) im({ k: 'stop11', x: cl(ox, -.355, .355), y: plate(this.path(C.l, 1, Q), {}).y - .060, s: .042, a: a * .95 });
    }
    if (live) { const u = bt - DIE - 2; if (u > 0 && u < 5) { const o = plate(Q.set(CLOCK[0], CLOCK[1], CLOCK[2]), {}); im({ k: 'dead11', x: 0, y: Math.min(o.y - .10, .70), s: .070 * (1 + .2 * Math.exp(-u * 4)), a: sm(0, .4, u) * sm(5, 4, u) }); } }
  },
  onSw(g, n) { if (n.k === 0) sfx('paper', .5, 1.1); const o = plate(this.path(n.l, .8, Q), {}); emit({ k: 'leaf', x: o.x, y: o.y + .04, vx: (Math.random() - .5) * .25, vy: .2, g: .5, dr: 1., s: .016, r: Math.random() * 6, vr: 4, life: .8 }); },
  onCaught(g, l) { g.ui.shout('這位同學！'); g.ui.say('xin_11h', 'xin'); sfx('tock', .8); this.P[l]?.frown(.5, g.t); g.kick = .9; },
  ev: (g) => [[6, () => g.ui.zz(0)], [18.4, () => g.ui.tip('老師站到誰旁邊，<em>誰就先停手</em>', 2)], [42, () => g.ui.zz(1)], [75, () => g.ui.zz(3)], [109, () => g.ui.zz(2)], [147, () => g.ui.zz(0)], [164, () => g.ui.tip('鐘變慢了，<em>跟著大家的打呼聲</em>', 2)], [203, () => g.ui.zz(1)], [225, () => g.ui.zz(3)]],
});
