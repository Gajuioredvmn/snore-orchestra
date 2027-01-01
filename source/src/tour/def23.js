// 第二十三關 龍舟隊集訓：喊兩聲，划一槳。往下撥的時候，四支槳一起下水。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const XS = [-.8525, -.3875, .3875, .8525], SIDE = [-1, 1, -1, 1], HY = -.105, HZ = .33, NH = .62;
function art() {
  word('hey23', '嘿！', { font: 'DelaGothicOne', px: 100, c: '#ffffff', c2: '#ffb04a', ol: '#3a1408', grow: .06 });
  word('yo23', '呦！', { font: 'DelaGothicOne', px: 100, c: '#ffffff', c2: '#7ad0ff', ol: '#0c2048', grow: .06 });
}
function flag(s, n) { // 隊旗當棉被：上緣有皺摺，蓋到肩膀
  const { c, cv } = s, W = cv.width, H = cv.height; c.clearRect(0, 0, W, H); const top = (x) => 26 + 12 * Math.sin(x * .021 + n * 2) + 8 * Math.sin(x * .05 + n), bot = (x) => H - 20 + 7 * Math.sin(x * .03 + n * 3);
  const P = () => { c.beginPath(); c.moveTo(10, top(10)); for (let x = 10; x <= W - 10; x += 8) c.lineTo(x, top(x)); for (let x = W - 10; x >= 10; x -= 8) c.lineTo(x, bot(x)); c.closePath(); };
  P(); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e8483a'); g.addColorStop(.5, '#d0342a'); g.addColorStop(1, '#8e1e1c'); c.fillStyle = g; c.fill(); c.save(); P(); c.clip();
  for (let i = 0; i < 9; i++) { const x = W * (i + .5) / 9 + 14 * Math.sin(i * 2.3 + n), q = c.createLinearGradient(x - 34, 0, x + 34, 0); q.addColorStop(0, 'rgba(60,4,8,0)'); q.addColorStop(.45, 'rgba(60,4,8,.22)'); q.addColorStop(.6, 'rgba(255,190,150,.16)'); q.addColorStop(1, 'rgba(255,190,150,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(x - 30, 0); c.lineTo(x + 26, 0); c.lineTo(x + 44, H); c.lineTo(x - 20, H); c.fill(); }
  c.fillStyle = '#ffd24a'; c.font = `${H * .52}px DelaGothicOne`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.save(); c.translate(W / 2, H * .55); c.rotate(n ? .03 : -.04); c.fillText(n ? '舟隊' : '鄉龍', 0, 0); c.restore(); c.restore();
  c.strokeStyle = '#ffd24a'; c.lineWidth = 9; c.beginPath(); for (let x = 10; x <= W - 10; x += 8) (x === 10 ? c.moveTo : c.lineTo).call(c, x, top(x) + 5); c.stroke(); s.done();
}
// 一槳：先往後拉、抬起來，拍子上壓下去，再慢慢回來。r＝還有幾秒下水
const pose = (r) => r > .62 ? 0 : r > 0 ? -.115 * sm(.62, .22, r) + .30 * sm(.20, 0, r) : .185 * Math.exp(r * 3.4);
export default (basic) => ({
  set: 's23', song: 23, spr: art, lanes: ['kle', 'shl', 'kzh', 'yyu'], tx: [-.385, -.175, .175, .385], co: [0, .05], ly: -.08,
  name: '龍舟隊集訓', mv: '第二十三樂章', tune: '俄國民歌〈伏爾加船夫曲〉', amb: 'river', ambG: .55, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'gul' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.60, .66, 0], bpm: 96,
  dreams: { kle: ['kle_23z'], kzh: ['kzh_23z'] },
  dreamRamp: (b) => sm(164, 169, b) * sm(400, 390, b),
  singer: (b, m) => m < 56 ? 0 : m < 62 ? 1 : m < 68 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.G = set.by.gul; st.C5 = set.C.body_gul; st.film = null; st.str = [-9, -9, -9, -9]; st.hitG = -9; st.cv = [0, 0]; st.sp = -9;
    st.G.wake = 0; st.G.lidT = 0; st.G.wT = 0; st.fl = st.fl || [0, 1].map((n) => { const s = new Sheet(n ? .62 : -.62, -.70, .26, .90, .50, 600, 330, 0); flag(s, n); s.mesh.visible = false; return s; }); st.fl.forEach((s) => scene.add(s.mesh));
  },
  lean(c, p, a, y, z, h, dx, dz) { const s = Math.sin(a), k = Math.cos(a); if (c) { _a.makeTranslation(dx, y, z + dz); _b.makeRotationX(a); _a.multiply(_b); _b.makeTranslation(0, -y, -z); c.u.M.value.copy(_a.multiply(_b)); } (p.wo || (p.wo = new T.Vector3())).set(dx, -s * h, (k - 1) * h + dz); },
  drum(st, t, g = .3) { st.hitG = t; sfx('boom0', g, 1.5); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    // 每個人下一槳什麼時候：自己那一道有箭頭就是自己的；其他人跟著最近的那一槳
    const nx = [9, 9, 9, 9]; let any = 9; if (g && !g.dead) g.lanes.forEach((l, i) => { for (let j = Math.max(0, l.h - 3); j < l.a.length; j++) { const q = l.a[j], r = q.t - t; if (r > 1) break; if (q.ty !== 'fl') continue; if (Math.abs(r) < Math.abs(nx[i]) && r > -1) nx[i] = r; } any = Math.abs(nx[i]) < Math.abs(any) ? nx[i] : any; });
    if (F.row) { const per = F.row, u = ((t - (F.t0 || 0)) % per + per) % per; any = u < per * .6 ? -u : per - u; nx.fill(any); }
    if (any < .02 && any > -.06 && t - st.sp > .4 && real) { st.sp = t; st.hitG = t; if (F.row) sfx('boom0', .16, 1.5); for (let i = 0; i < 4; i++) { const own = Math.abs(nx[i]) < .2, o = plate(Q.set(XS[i] + SIDE[i] * .33, -.52, .02), {}); for (let k = 0; k < (own ? 9 : 4); k++) emit({ k: 'drop', x: o.x + (Math.random() - .5) * .04, y: o.y, vx: (Math.random() - .5) * .34, vy: .22 + Math.random() * (own ? .42 : .2), g: -1.5, dr: .6, s: .007 + Math.random() * .008, r: 0, vr: 0, life: .55, c: [.75, .90, 1] }); emit({ k: 'ring', x: o.x, y: o.y - .004, vx: 0, vy: 0, g: 0, dr: 0, s: .020, gr: .10, r: 0, vr: 0, life: .7, a: .5, c: [.7, .86, 1] }); } }
    if (live) { const w = Math.floor(bt / 2); if (w !== st.dw) { st.dw = w; if (bt > 3.9 && bt < 201 && !(bt > 116 && bt < 123.5)) st.hitG = t; } }
    const cov = F.cover || 0;
    st.P.forEach((p, i) => {
      if (i > 3) return; const r = Math.abs(nx[i]) < .9 ? nx[i] : Math.abs(any) < .9 ? any : 9, k = Math.abs(nx[i]) < .9 ? 1 : .62, s = Math.sin(bt * Math.PI + i * .5), a = cov ? .02 * Math.sin(t * 1.2 + i) : (r < 9 ? pose(r) * k : .018 * s) + (live ? .010 * s : .006 * Math.sin(t * 1.5 + i)), dz = .006 * Math.sin(t * 1.3 + (i >> 1) * 2);
      st.lean(st.C4[i], p, a, HY, HZ, NH, .003 * Math.sin(t * .9 + (i >> 1) * 2), 0); if (!p.wake) { p.nd = .06 + a * .7; p.rT = s * .012; }
    });
    // 鼓手：閉著眼睛，每兩拍打一下
    { const u = t - st.hitG, a = -.05 + .16 * Math.exp(-u * 7) * sm(-.01, .03, u), p = st.G, h = .30; st.lean(st.C5, p, a, 2.97, 1.02, h, 0, 0); if (!p.wake) p.nd = .05 + a * .5; const o = u < .5 && real ? plate(Q.set(0, 2.55, 1.10), {}) : null; if (o) im({ k: 'ring', x: o.x, y: o.y + .004, s: .030 + u * .10, a: .5 * sm(.5, 0, u), c: [1, .9, .6] }); }
    st.G.h.mesh.visible = !!real; if (st.C5) st.C5.mesh.visible = !!real;
    st.fl.forEach((s, n) => { st.cv[n] += ((cov > n ? 1 : 0) - st.cv[n]) * (1 - Math.exp(-dt * 3)); const v = st.cv[n]; s.mesh.visible = real && v > .02; s.mesh.position.set(0, 0, -.34 * (1 - v)); const q = .55 + .40 * L.wM.value + .18 * L.wL.value; s.u.c.value.set(q, q * .97, q * .95); });
    if (live && real) { const r = any; if (r < .02 && r > -.34) { const e = Math.floor(bt / 4) % 2, u = -r; im({ k: e ? 'yo23' : 'hey23', x: e ? .24 : -.24, y: .50, s: .062 * (1 + .35 * Math.exp(-u * 14)), a: sm(0, .03, u) * sm(.34, .2, u), r: e ? .06 : -.06 }); } }
  },
  ev: (g) => [[2.2, () => g.ui.say('gul_23b')], [5.0, () => g.ui.tip('喊兩聲，<em>往下撥</em>一槳', 1.8)], [36, () => g.ui.zz(0)], [64, () => g.ui.say('gul_23c')], [88, () => g.ui.zz(2)], [121, () => g.ui.say('gul_23d')], [140, () => g.ui.zz(1)], [163, () => g.ui.say('gul_23c')], [183, () => g.ui.zz(3)]],
});
