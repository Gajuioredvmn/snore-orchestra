// 第四十五關 露營區：風一直推同一個音的時候，兩根手指按住帳篷；沒按住，整頂就往下趴。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _a = new T.Matrix4();
const HW = 1.50, HZ = 1.72, Y0 = -.86, FLASH = [6, 48, 81, 105, 134, 177, 203, 217.6], KO = ['kle', 'kaa', 'kac', 'kma'];
function art() {
  slot('rain45', 14, 130, (x) => { const g = x.createLinearGradient(0, -62, 0, 62); g.addColorStop(0, 'rgba(200,220,255,0)'); g.addColorStop(1, 'rgba(225,238,255,.85)'); x.strokeStyle = g; x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -60); x.lineTo(0, 60); x.stroke(); });
  slot('spl45', 90, 40, (x) => { x.strokeStyle = 'rgba(225,240,255,.9)'; x.lineWidth = 3; x.beginPath(); x.ellipse(0, 6, 38, 10, 0, 0, 7); x.stroke(); x.fillStyle = 'rgba(225,240,255,.9)'; for (const [a, b] of [[-14, -8], [0, -14], [15, -7]]) { x.beginPath(); x.arc(a, b, 2.6, 0, 7); x.fill(); } });
  slot('bolt45', 120, 300, (x) => { x.shadowColor = '#cfe0ff'; x.shadowBlur = 16; x.fillStyle = '#ffffff'; x.beginPath(); [[6, -140], [-26, -40], [-4, -44], [-34, 40], [-10, 32], [-22, 136], [34, 2], [8, 8], [40, -66], [14, -60], [30, -140]].forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.fill(); });
  word('wind45', '呼———', { font: 'Iansui', px: 84, c: '#eef6ff', c2: '#a8c8ec', ol: '#1a2a48', rise: .04 }); word('held45', '頂住！', { font: 'DelaGothicOne', px: 76, c: '#ffffff', c2: '#ffb060', ol: '#4a1e08', grow: .06 }); word('fall45', '趴——', { font: 'DelaGothicOne', px: 76, c: '#f0f4ff', c2: '#8fa8d8', ol: '#141c38', grow: -.04 });
}
export default (basic) => ({
  set: 's45', song: 45, spr: art, lanes: KO, tx: [-.385, -.14, .11, .36], co: [0, .05], ly: -.08,
  name: '露營區', mv: '第四十五樂章', tune: '韋瓦第《四季・夏》暴風雨', amb: 'river', ambG: .55, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'kab' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .46, fab: () => 1 },
  light: [1.0, .22, 0], bpm: 130, mercy: .78,
  dreams: { kaa: ['kaa_45z'], kma: ['kma_45z'] },
  dreamRamp: (b) => sm(175, 181, b) * sm(400, 390, b),
  singer: (b, m) => m < 63 ? 0 : m < 69 ? 3 : m < 75 ? 2 : 1,
  init(st, set) {
    basic(st, set); st.S = set; st.K2 = [set.by.kab, set.C.body_kab]; st.TN = set.C.tent; st.TB = set.C.tentb; st.FT = set.C.flat; st.film = null; st.a = 0; st.v = 0; st.q = 0; st.dir = 1; st.nq = null; st.bad = -9; st.say = { t: -9, k: 0 }; st.was = 0; st.fl = -9; st.fk = -1; st.K2[0].wake = 0; st.K2[0].lidT = 0;
    st.rn = [...Array(46)].map((_, i) => ({ x: Math.random() * 3 - 1.5, p: Math.random(), v: 1.9 + Math.random() * .8, d: i % 3 }));
  },
  bolt(st, g = 1) { st.fl = st.tt; st.fx = (Math.random() - .5) * 1.5; sfx('boom0', .30 * g, .5 + Math.random() * .15); },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, [p2, c2] = st.K2;
    p2.h.mesh.visible = true; if (c2) c2.mesh.visible = true; { const s = Math.sin(t * 1.5); p2.rT = s * .02; if (!p2.wake) p2.nd = .03 + s * .02; if (play && Math.random() < dt * .25) p2.puff(.5); }
    // 帳篷：風一陣一陣推；兩指按住就站直，沒按住就往下趴
    let on = 0, push = .25, near = 9; if (live) { const H = g.lanes.filter((l) => l.hold && l.hold.ty === 'hold').length; let n = null; for (const l of g.lanes) for (let j = Math.max(0, l.h - 1); j < l.a.length; j++) { const q = l.a[j]; if (q.t - t > 2.2) break; if (q.ty === 'hold' && (q.e ?? q.t) > t - .05) { if (!n || q.t < n.t) n = q; break; } } on = H > 1 ? 1 : 0; if (n) { if (Math.abs((st.nq || 0) - n.t) > .01) { st.nq = n.t; st.dir = -st.dir; } near = n.t - t; push = sm(1.9, .1, near); if (near < -.28 && !H && t - st.bad > 2) { st.bad = t; st.say = { t, k: 2 }; sfx('curtain', .35, .8); } } }
    if (on && !st.was) { st.say = { t, k: 1 }; sfx('snap', .2, .8); } st.was = on; if (push > .5 && !on && near < 1.2 && t - st.say.t > 2.2 && near > .5) { st.say = { t, k: 0 }; }
    const down = Math.max(sm(0, .25, t - st.bad) * sm(1.9, 1.3, t - st.bad) * .26, F.down ?? 0), to = (F.lean ?? st.dir * push * .17) * (on ? .12 : 1) + Math.sin(t * 7.3) * .010 * (on ? 1.8 : 1 + push), d = Math.min(dt, .03); st.v += ((to - st.a) * 90 - st.v * 9) * d; st.a += st.v * d; st.q += (down - st.q) * (1 - Math.exp(-dt * (F.down ? 3.5 : 7)));
    const sh = st.a, sq = 1 - st.q; _a.set(1, 0, sh, 0, 0, 1, Math.sin(t * 5.1) * .01, 0, 0, 0, sq, 0, 0, 0, 0, 1); if (st.TN) { st.TN.u.M.value.copy(_a); st.TN.mesh.visible = real && !F.blue; } if (st.TB) { st.TB.u.M.value.set(1, 0, Math.sin(t * .9) * .006, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1); st.TB.mesh.visible = real && !!F.blue; } if (st.FT) st.FT.mesh.visible = real && !!F.blue;
    st.P.forEach((p, i) => { const s = Math.sin(bt * Math.PI / 2 + i); p.rT = s * .020 + sh * .25; if (!p.wake) p.nd = .03 + .02 * Math.abs(s); });
    // 閃電
    if (play) { const k = FLASH.findIndex((b) => bt > b && bt < b + .6); if (k >= 0 && k !== st.fk) { st.fk = k; if (real) st.bolt(st, .9); } } const u = t - st.fl, f = u < .6 ? Math.max(Math.exp(-u * 16), .75 * Math.exp(-Math.pow((u - .17) / .05, 2)), .4 * sm(.6, .2, u)) : 0; st.fm = [1 + 2.1 * f, 1 + 1.1 * f, 1];
    if (!real) return;
    const wet = F.dry ? 0 : sm(.2, .8, L.wN.value) * (F.rain ?? 1); if (f > .25) { const o = plate(Q.set(st.fx, 9, 4.9), {}); im({ k: 'bolt45', x: cl(o.x, -.36, .36), y: Math.max(.52, o.y), s: .17, a: cl(f * 1.3, 0, 1), r: .1 }); }
    if (wet > .02) for (const r of st.rn) { // 雨：只下在帳篷外面
      r.p += dt * r.v * .62; if (r.p > 1) { r.p -= 1; if (Math.random() < .7) { const o = plate(Q.set(r.x, -1.05 - Math.random() * .9, .01), {}); emit({ k: 'spl45', x: o.x, y: o.y, vx: 0, vy: 0, g: 0, s: .007, s1: .012, life: .28, a: .6 * wet }); } r.x = Math.random() * 3.2 - 1.5; }
      const z = mix(3.9, -.35, r.p), x = r.x - r.p * .35; if (z < HZ * sq * (1 - Math.abs(x - sh * z) / HW) + .22 && z > -.02) continue; const o = plate(Q.set(x, Y0, z), {}); im({ k: 'rain45', x: o.x, y: o.y, s: .034 + r.d * .007, r: -.14, a: (.34 + .16 * r.d) * wet });
    }
    { const o = plate(Q.set(st.a * 1.35, -.2, 1.34 * sq), {}), l = (L.wN.value * .9 + L.wL.value * .5) * (F.blue ? 0 : 1); im({ k: 'dot', x: o.x + Math.sin(t * 2.2) * .004, y: o.y, s: .09, a: .30 * l, c: [1, .76, .42] }); im({ k: 'dot', x: o.x + Math.sin(t * 2.2) * .004, y: o.y, s: .026, a: .9 * l, c: [1, .93, .72] }); }
    { const s = st.say, v = t - s.t, o = plate(Q.set(0, Y0, HZ + .25), {}); if (v < 1.2) im({ k: ['wind45', 'held45', 'fall45'][s.k], x: o.x + (s.k ? 0 : st.dir * (v - .5) * .12), y: o.y + .02, s: .043 * (1 + (s.k ? .5 : .1) * Math.exp(-v * 13)), a: sm(0, .08, v) * sm(1.2, .85, v), r: s.k ? 0 : st.dir * -.05 }); }
  },
  ev: (g) => [[11, () => g.ui.tip('風來了：<em>兩根手指按住帳篷</em>', 2.2)], [28, () => g.ui.say('kle_45x', 'kle')], [54, () => g.ui.zz(0)], [69.4, () => g.ui.tip('竿子要倒了！<em>一直點</em>', 1.6)], [90, () => g.ui.zz(3)], [112, () => g.ui.zz(1)], [138, () => g.ui.say('kma_45x', 'kma')], [166, () => g.ui.zz(2)], [200, () => g.ui.zz(0)]],
});
