// 第十五關 面試等候室：霧玻璃拉門一開，睡著的人全部坐直微笑；門一關，臉就垮下來。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Board } from './board.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const XS = [-.835, -.280, .275, .830], DX = .30, DW = .94, DH = 2.02, RP = [.30, 2.95];
// 門開著的拍子
const OPEN = [[50, 52], [68, 77.6], [79.9, 85.8], [87.9, 93.8], [95.9, 101.8], [103.9, 107.6], [140, 142], [146, 999]];
function glass() { // 霧玻璃拉門：木框、霧面、把手、貼紙
  const c = document.createElement('canvas'); c.width = 470; c.height = 1010; const x = c.getContext('2d'); x.fillStyle = '#b98a56'; x.fillRect(0, 0, 470, 1010); const g = x.createLinearGradient(0, 40, 470, 900); g.addColorStop(0, '#f2f7f4'); g.addColorStop(.5, '#dfeae6'); g.addColorStop(1, '#cfdeda'); x.fillStyle = g; x.fillRect(34, 34, 402, 900); x.save(); x.beginPath(); x.rect(34, 34, 402, 900); x.clip();
  // 門裡的人影
  const h = x.createRadialGradient(232, 480, 10, 232, 480, 150); h.addColorStop(0, 'rgba(96,58,72,.34)'); h.addColorStop(.6, 'rgba(96,58,72,.22)'); h.addColorStop(1, 'rgba(96,58,72,0)'); x.fillStyle = h; x.beginPath(); x.arc(232, 480, 150, 0, 7); x.fill(); const b = x.createRadialGradient(232, 730, 20, 232, 730, 190); b.addColorStop(0, 'rgba(178,58,84,.26)'); b.addColorStop(1, 'rgba(178,58,84,0)'); x.fillStyle = b; x.fillRect(34, 560, 402, 374);
  x.fillStyle = 'rgba(255,255,255,.34)'; for (const [a, w] of [[90, 46], [160, 16], [300, 30]]) { x.beginPath(); x.moveTo(a + 120, 34); x.lineTo(a + 120 + w, 34); x.lineTo(a + w - 60, 934); x.lineTo(a - 60, 934); x.fill(); } x.restore();
  x.strokeStyle = 'rgba(70,40,16,.45)'; x.lineWidth = 4; x.strokeRect(34, 34, 402, 900); x.strokeStyle = 'rgba(255,230,190,.5)'; x.strokeRect(4, 4, 462, 1002); x.fillStyle = '#5a3a1c'; x.beginPath(); x.roundRect(50, 560, 20, 130, 10); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(126, 196, 218, 84, 10); x.fill(); x.fillStyle = '#c0392b'; x.font = '50px Huninn'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('面試中', 235, 240); return c;
}
function art() {
  word('open15', '門開了！', { font: 'DelaGothicOne', px: 96, c: '#ffffff', c2: '#ffc24a', ol: '#3a2008', grow: .05 });
  word('shut15', '關上了', { font: 'DelaGothicOne', px: 84, c: '#eaf6ff', c2: '#7fb8e0', ol: '#12283a', grow: .03 });
  slot('form15', 200, 260, (x) => { x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(-88, -116, 184, 244); x.fillStyle = '#fffdf6'; x.fillRect(-94, -122, 184, 244); x.fillStyle = '#39495c'; x.font = '26px Huninn'; x.textAlign = 'center'; x.fillText('面試紀錄表', -2, -88); x.fillStyle = '#9fb0c2'; for (let i = 0; i < 5; i++) x.fillRect(-76, -62 + 22 * i, 148 - (i % 3) * 26, 5); x.strokeStyle = '#9fb0c2'; x.lineWidth = 3; x.strokeRect(-78, 52, 40, 46); });
  slot('seal15', 190, 120, (x) => { x.rotate(-.10); x.strokeStyle = '#d8302a'; x.fillStyle = '#d8302a'; x.lineWidth = 7; x.beginPath(); x.roundRect(-74, -38, 148, 76, 10); x.stroke(); x.font = '56px DelaGothicOne'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('錄取', 0, 3); });
}
export default (basic) => ({
  set: 's15', song: 15, spr: art, lanes: ['gong', 'lia', 'zho', 'dye'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '面試等候室', mv: '第十五樂章', tune: '艾爾加〈威風凜凜進行曲〉', amb: 'lib', ambG: .35, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'ray' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.30, 1.0, 0], bpm: 92, mercy: .78,
  dreams: { gong: ['gong_15z'] },
  dreamRamp: (b) => sm(146, 152, b) * sm(300, 290, b),
  singer: (b, m) => m < 69 ? 3 : m < 74 ? 1 : m < 79 ? 0 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.W = set.by.ray; st.WB = set.C.body_ray; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.door = 0; st.was = false; st.at = -9; st.rx = 0; st.ry = 0; st.form = 0; st.pose = 0;
    if (!st.dr) { st.dr = new Board(DW, DH); const t = new T.CanvasTexture(glass()); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; st.dr.u.t.value = t; } scene.add(st.dr.mesh);
    const w = st.W; w.wake = 1; w.lidT = .9; w.wT = .1; w.h.mesh.visible = false; st.WB.mesh.visible = false; const inv = new T.Matrix4().copy(w.h.M0).invert(); w.h.pv = new T.Vector3(RP[0], RP[1], 1.0).applyMatrix4(inv); w.h.pv.y = -.9;
  },
  tick(st, t, dt, bt, g) {
    st.tt = t;
    const live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, PI = Math.PI, F = st.film || {}, ex = 1 - Math.exp(-dt * 9);
    const open = live ? OPEN.some(([a, b]) => bt > a - .35 && bt < b) : !!F.open;
    if (open !== st.was) { st.was = open; st.at = t; st.sh = open ? 1 : 0; if (live || F.snd) { sfx('door', .32, open ? 1.5 : 1.2); if (live && real) g.kick = Math.max(g.kick || 0, .2); } }
    st.door += ((open ? 1 : 0) - st.door) * (1 - Math.exp(-dt * (open ? 13 : 10)));
    const u = st.dr; u.mesh.visible = real; u.at(DX + st.door * (DW - .03), 2.535, .015); const lw = L.wN.value * .62 + L.wL.value * .80 + L.wM.value * .95; u.u.c.value.set(lw, lw * .97, lw * .92);
    // 雷姐：門開的時候探頭看一眼；結局自己走出來
    const rv = real && (st.door > .03 || F.rx !== undefined); st.W.h.mesh.visible = st.WB.mesh.visible = rv && !!st.rvW; st.rvW = rv; { const tx = F.rx ?? 0, ty = F.ry ?? 0, dx = tx - st.rx, dy = ty - st.ry, d = Math.hypot(dx, dy), k = d > 1e-4 ? Math.min(1, .80 * dt / d) : 0; st.rx += dx * k; st.ry += dy * k; const walk = cl(d * 8), s = Math.sin(t * 9) * walk, hop = Math.abs(s) * .013, yaw = F.yaw ?? cl(dx * 1.3, -.6, .6) * walk; st.yw = (st.yw || 0) + (yaw - (st.yw || 0)) * ex * .7; (st.W.wo || (st.W.wo = new T.Vector3())).set(st.rx, st.ry, hop); st.W.yaw = st.W.yT = -st.yw; st.W.yv = 0; st.W.nd = (F.nod || 0) * .35; st.WB.u.M.value.makeTranslation(RP[0] + st.rx, RP[1] + st.ry, hop).multiply(_r.makeRotationZ(-st.yw * .8)).multiply(_m.makeTranslation(-RP[0], -RP[1], 0)); if (rv && walk > .5 && t - (st.stepAt || 0) > .34) { st.stepAt = t; st.foot = st.foot ? 0 : 1; sfx('foot0' + st.foot, .14, 1.5); } if (live) { st.W.look = [Math.sin(t * .9) * .5, -.45]; } }
    // 坐直／垮掉
    const want = open && !F.calm ? 1 : 0; st.pose += (want - st.pose) * (1 - Math.exp(-dt * (want ? 16 : 7)));
    st.P.forEach((p, i) => { const s = Math.sin(bt * PI / 2 + i * .7), a = st.pose, j = a * Math.exp(-(t - st.at) * 5) * .020, z = mix(-.018, .016, a) + j, d = s * .004 * (1 - a * .6); (p.wo || (p.wo = new T.Vector3())).set(d, mix(-.012, 0, a), z); p.rT = s * .018 + (1 - a) * (i % 2 ? .05 : -.05); p.nd = mix(.085, -.03, a); if (!p.wake) { p.sT = a; p.feel = a > .5 ? .8 : -.5; } const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d, 0, (z > 0 ? z : 0) * .3)); });
    if (st.form && real) { const v = t - st.form, o = plate(Q.set(-.345, -.50, .415), {}), e = sm(0, .35, v), y = o.y + (1 - e) * .10; im({ k: 'form15', x: o.x, y, s: .058, r: .10, a: sm(0, .15, v) }); if (st.seal) { const w = t - st.seal; im({ k: 'seal15', x: o.x + .012, y: y - .010, s: .031 * (1 + 1.4 * Math.exp(-w * 22)), r: .02, a: sm(0, .05, w) }); } }
    if (!live || !real) return;
    const v = t - st.at; if (v < .9 && bt > 2) im({ k: st.sh ? 'open15' : 'shut15', x: 0, y: .46, s: (st.sh ? .074 : .056) * (1 + .3 * Math.exp(-v * 10)), a: sm(0, .08, v) * sm(.9, .6, v) });
  },
  ev: (g) => [[1.0, () => g.ui.tip('門關著：<em>短音，點</em>', 1.8)], [31, () => g.ui.zz(0)], [44, () => g.ui.zz(3)], [66.5, () => g.ui.tip('門開了：<em>按住，撐住微笑</em>', 2)], [97, () => g.ui.zz(2)], [108, () => g.ui.say('ray_15b')], [120, () => g.ui.zz(1)], [132, () => g.ui.zz(0)], [165, () => g.ui.zz(3)], [190, () => g.ui.zz(2)]],
});
