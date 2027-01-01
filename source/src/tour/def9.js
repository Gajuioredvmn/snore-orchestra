// 第九關 公司會議室：四個人照抄前一個人的打呼；老闆椅轉過來，全體坐直喊沒問題。
import { T, over } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), Q1 = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const AXIS = [0, 2.55];
export const LOOKS = [40, 68, 104];
const ASK = [['kai_q1', 'all_q1'], ['kai_q2', 'all_q2'], ['kai_q3', 'all_q3']];
const SAY = [['沒', '問', '題', '！'], ['快', '好', '了', '！'], ['都', '沒', '睡', '！']];

export function pages() { // 投影片頁碼、坐直時四個人各喊一個字
  for (let i = 0; i < 14; i++) word('pg' + i, '第 ' + (214 + i) + ' 頁', { font: 'Huninn', px: 54, c: '#ffffff', c2: '#cfe4ff', ol: '#16233f' });
  SAY.flat().forEach((c, i) => word('ok' + i, c, { font: 'DelaGothicOne', px: 84, c: '#fff6c8', c2: '#ffb21e', ol: '#3a1f08', rise: .02 }));
  slot('shine9', 128, 128, (x) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 0, 62, 0, 7); x.fill(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(150,200,245,.55)'; x.beginPath(); x.moveTo(-20, 64); x.lineTo(40, -64); x.lineTo(64, -64); x.lineTo(4, 64); x.fill(); });
  word('sit', '坐好！', { font: 'DelaGothicOne', px: 86, c: '#ffffff', c2: '#9fd0ff', ol: '#10203c', grow: .08 });
  word('no9', '先別打！', { font: 'DelaGothicOne', px: 72, c: '#ffd9cc', c2: '#ff6a4a', ol: '#3a0d08' });
}
export default (basic) => ({
  set: 's9', song: 9, spr: pages, lanes: ['cheng', 'jia', 'gong', 'qian'], tx: [-.37, -.125, .125, .37], co: [0, .05], ly: -.08,
  name: '公司會議室', mv: '第九樂章', tune: '帕海貝爾〈卡農〉', amb: 'lib', ambG: .55, ap: 1.0,
  o: { safe: [-.462, .462, -.70, .86], amp0: .075, wid: .13, own: (k, C) => k === 'kai' ? [] : [C['body_' + k]], side: [1, -1, 1, -1, 1], bl: .45, rm: .5, fab: () => 1 },
  light: [.62, .95, .10], bpm: 72,
  dreamRamp: (b) => sm(30, 41, b) * (1 - .0 * b),
  singer: (b, m) => m < 66 ? 0 : m < 71 ? 1 : m < 77 ? 2 : 3,
  haz: () => LOOKS.map((b) => [b + 1.0, b + 3.45, 9]),
  init(st, set) {
    basic(st, set); st.S = set; st.K = set.by.kai; st.bust = set.C.bust_kai;
    st.yw = Math.PI; st.yv = 0; st.rz = 0; st.fL = .95; st.page = 0; st.pageAt = -9; st.up = 0; st.film = 0; st.seen = -1; st.glare = 0;
    const k = st.K; k.yaw = k.yT = Math.PI; k.yv = 0; k.wake = 0; k.lidT = 0; k.mood = .3; k.wT = 0;
    // 頭繞著椅柱轉：把椅柱換算到頭自己的座標
    const inv = new T.Matrix4().copy(k.h.M0).invert(); k.h.pv = new T.Vector3(AXIS[0], AXIS[1], 1.4).applyMatrix4(inv);
    k.h.pv.y = -.85;
  },
  tick(st, t, dt, bt, g) {
    const k = st.K, PI = Math.PI; let look = -1, u = 0;
    if (g && !g.mini && !g.dead) LOOKS.forEach((b, i) => { if (bt > b - .05 && bt < b + 4) { look = i; u = bt - b; } });
    // 椅子：第一拍轉過來，第四拍轉回去；沒事的時候跟著他的呼吸輕輕晃
    const facing = st.up || (look >= 0 && u > .08 && u < 3.35) ? 1 : 0;
    const rest = PI + Math.sin(t * .7) * .07;
    const ty = facing ? 0 : rest;
    st.yv += ((ty - st.yw) * (facing ? 95 : 60) - st.yv * (facing ? 13.5 : 12)) * dt; st.yw += st.yv * dt;
    k.yaw = k.yT = st.yw; k.yv = 0;
    const rise = .30 * sm(.2, 1, Math.cos(st.yw)) * (st.film ? .5 : 1); st.rz += (rise - st.rz) * (1 - Math.exp(-dt * 7)); (k.wo || (k.wo = new T.Vector3())).set(0, 0, st.rz); // 氣壓椅升上來
    if (st.bust) st.bust.u.M.value.makeTranslation(AXIS[0], AXIS[1], st.rz).multiply(_r.makeRotationZ(st.yw)).multiply(_m.makeTranslation(-AXIS[0], -AXIS[1], 0));
    if (facing && !st.was) sfx('door', .35, 1.5); st.was = facing;
    // 眼鏡反光：看不出他其實閉著眼睛
    const front = sm(.72, .97, Math.cos(st.yw)), gl = st.film ? 0 : front; st.glare += (gl - st.glare) * (1 - Math.exp(-dt * 18));
    if (st.glare > .02) {
// 直接用鏡片在頭上的座標，轉頭、升降都跟著走
      const M = k.h.u.M.value, at = (x, y) => plate(Q.set(x, y, .945).applyMatrix4(M), {});
      for (const q of [-1, 1]) {
        const c = at(q * .395, -.06), cx = c.x, cy = c.y, e = at(q * .395 + .235, -.06), rx = Math.hypot(e.x - cx, e.y - cy), f = at(q * .395, .125), ry = Math.hypot(f.x - cx, f.y - cy);
        im({ k: 'shine9', x: cx, y: cy, s: ry * .97, sx: rx / ry, a: .94 * st.glare, c: [.90, .97, 1] });
        im({ k: 'dot', x: cx, y: cy, s: ry * 2.3, a: .32 * st.glare, c: [.7, .88, 1], add: 1 });
      }
    }
    // 四個人：坐直、睜眼、同時點頭
    const sit = look >= 0 ? sm(.15, .55, u) * sm(3.75, 3.35, u) : 0;
    if (look >= 0 || st.sat) {
      st.P.forEach((p, i) => {
        if (sit > .3) { p.wake = 1; p.lidT = 1.12; p.look = [0, .1]; p.wT = .1; p.mood = 0; p.nd = Math.max(0, Math.sin(PI * cl((u - 1.95 - i * .06) / .5))) * .16 + Math.max(0, Math.sin(PI * cl((u - 2.75 - i * .06) / .5))) * .16; }
        else { p.wake = 0; p.lidT = null; p.nd = 0; p.look = [0, 0]; }
      });
      st.sat = sit > .3 ? 1 : 0;
    }
    if (look >= 0 && g) {
      if (st.seen !== look && u > .02) { st.seen = look; g.kick = .7; }
      if (u > .85 && st.asked !== look) { st.asked = look; g.ui.say(ASK[look][0], 'kai'); }
      if (u > 1.9 && st.answered !== look) { st.answered = look; g.ui.say(ASK[look][1]); g.kick = .8; }
      const a = sm(.05, .22, u) * sm(1.0, .85, u); if (a > .01) im({ k: 'sit', x: 0, y: -.02, s: .10 * (1 + .25 * Math.exp(-u * 9)), a });
      const w = sm(1.0, 1.15, u) * sm(3.45, 3.3, u); if (w > .01) im({ k: 'no9', x: 0, y: plate(st.P[1].nose(Q), {}).y - .30, s: .052 * (1 + .04 * Math.sin(t * 9)), a: w * .95 });
      st.P.forEach((p, i) => { const v = u - 1.95 - i * .22; if (v > 0 && u < 3.3) { const o = plate(p.top(Q), {}), z = 1 + .5 * Math.exp(-v * 10); im({ k: 'ok' + (look * 4 + i), x: o.x, y: o.y + .07 + .02 * Math.abs(Math.sin(u * PI)), s: .056 * z, a: sm(3.3, 3.05, u) }); } });
    }
    // 投影片的光：換頁時閃一下
    const age = t - st.pageAt; if (g && !g.dead && age >= 0 && age < 1.5) { const a = sm(0, .08, age) * sm(1.5, 1.1, age); im({ k: 'pg' + Math.min(13, st.page), x: .0 + .05 * Math.exp(-age * 9), y: .66, s: .060, a }); }
  },
  // 一頁一頁跳過去
  onFlick(g, n) {
    this.page++; this.pageAt = g.t; g.kick = Math.max(g.kick || 0, .28);
    for (let i = 0; i < 4; i++) emit({ k: 'leaf', x: -.3 + Math.random() * .6, y: -.40 + Math.random() * .1, vx: .5 + Math.random() * .4, vy: .35 + Math.random() * .4, g: .5, dr: .8, s: .022 + Math.random() * .012, r: Math.random() * 6, vr: (Math.random() - .5) * 9, life: 1. + Math.random() * .5 });
  },
  onCaught(g, l) { g.ui.shout('被點名了！'); g.ui.say('kai_got', 'kai'); sfx('stamp', .8); this.P[l]?.frown(.55, g.t); g.kick = 1.1; },
  ev: (g) => [[6.2, () => g.ui.zz(0)], [23.0, () => g.ui.zz(1)], [23.4, () => g.ui.tip('照抄前一個人的節奏', 1.8)], [39.2, () => g.ui.tip('椅子轉過來，<em>先停手</em>', 1.7)], [43.1, () => g.ui.tip('紫羊<em>往右撥</em>，翻頁', 1.5)], [57, () => g.ui.zz(3)], [86, () => g.ui.zz(2)], [118, () => g.ui.zz(0)]],
});
