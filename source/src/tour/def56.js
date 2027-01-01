// 第五十六關 第二次教召：新班長小聲喊報數，四床睡著了還會答一二三四：滑過去；喊立正，兩指一起。櫃子上的鋼盔跟著進行曲跳。
import { T } from '../gl.js';
import { sm, cl } from '../rig.js';
import { plate, im, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4();
const COUNT = [56, 96, 136], BX = .10, BY = -3.55;
function art() {
  ['一', '二', '三', '四'].forEach((t, i) => word('n56' + i, t, { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: ['#ffd24a', '#a8e08a', '#a8d8ff', '#ffb0a0'][i], ol: '#26301c' })); word('up56', '立正！', { font: 'DelaGothicOne', px: 86, c: '#ffffff', c2: '#ffe08a', ol: '#3a2a10', grow: .05 }); word('q56', '報、報數……', { font: 'Iansui', px: 58, c: '#ffffff', c2: '#d8ecb8', ol: '#26341c' }); word('shk56', '抖抖', { font: 'Huninn', px: 48, c: '#ffffff', c2: '#c8dcf0', ol: '#1c2a3a' });
  slot('beam56', 200, 400, (x) => { const g = x.createLinearGradient(0, 200, 0, -200); g.addColorStop(0, 'rgba(255,236,170,.9)'); g.addColorStop(1, 'rgba(255,236,170,.10)'); x.fillStyle = g; x.filter = 'blur(6px)'; x.beginPath(); x.moveTo(-8, 196); x.lineTo(8, 196); x.lineTo(80, -186); x.lineTo(-80, -186); x.fill(); x.filter = 'none'; });
  slot('qlt56', 800, 400, (x, w, h) => { const g = x.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#9aa57e'); g.addColorStop(.12, '#7f8b66'); g.addColorStop(1, '#4a5440'); x.fillStyle = g; x.beginPath(); x.moveTo(-w / 2, h / 2); x.lineTo(-w / 2, -h / 2 + 40); x.quadraticCurveTo(-w / 4, -h / 2 + 4, 0, -h / 2 + 16); x.quadraticCurveTo(w / 4, -h / 2 + 4, w / 2, -h / 2 + 40); x.lineTo(w / 2, h / 2); x.fill(); x.strokeStyle = 'rgba(40,48,30,.35)'; x.lineWidth = 7; for (let i = -3; i < 4; i++) { x.beginPath(); x.moveTo(i * 118, -h / 2 + 58); x.quadraticCurveTo(i * 118 + 22, 30, i * 118 - 14, h / 2); x.stroke(); } x.strokeStyle = '#d8dcc4'; x.lineWidth = 15; x.beginPath(); x.moveTo(-w / 2, -h / 2 + 46); x.quadraticCurveTo(-w / 4, -h / 2 + 12, 0, -h / 2 + 24); x.quadraticCurveTo(w / 4, -h / 2 + 12, w / 2, -h / 2 + 46); x.stroke(); });
}
export default (basic) => ({
  set: 's56', song: 56, spr: art, lanes: ['yay', 'meng', 'fang', 'yad'], tx: [-.37, -.125, .125, .37], co: [0, .05], ly: -.08,
  name: '第二次教召', mv: '第五十六樂章', tune: '耶瑟爾〈玩具兵進行曲〉', amb: 'barrack', ambG: .9, ap: 1.0, moonAt: [-.157, .799, .045],
  o: { safe: [-.462, .462, -.93, .88], amp0: .16, wid: .32, lw: 1.7, own: (k, C) => k === 'zhd' || k === 'yaz' ? [] : [C['quilt_' + k]], side: [1, -1, 1, -1, 1, 1], rm: .54, fab: () => 1 },
  light: [1.1, .35, 0], bpm: 122,
  dreams: { yay: ['yay_56z'], fang: ['meng_56z'] },
  dreamRamp: (b) => sm(145, 152, b) * sm(500, 490, b),
  singer: (b, m) => m < 64 ? 0 : m < 71 ? 2 : m < 78 ? 1 : 3,
  init(st, set) { basic(st, set); st.S = set; st.Z = set.by.zhd; st.ZB = set.C.bust_zhd; st.Y = set.by.yaz; st.YB = set.C.bust_yaz; st.HA = [set.C.hmA, set.C.hmB]; st.own = ['yay'].flatMap(() => Object.keys(set.C).filter((n) => n.endsWith('_yay')).map((n) => set.C[n])); st.film = null; st.cn = -1; st.nt = [-9, -9, -9, -9]; st.ut = -9; st.qt = -9; st.sp = new T.Vector3(0, -.4, .5); st.zx = 0; st.zy = 0; st.yx = 0; st.Z.wake = 1; st.Z.lidT = 1; st.Z.wT = 0; st.Y.wT = 0; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {}, Z = st.Z, Y = st.Y;
    if (play) { const c = COUNT.find((b) => bt > b - 1.2 && bt < b + 8); if (c !== undefined) { const u = bt - c; if (u < 0 && st.qc !== c) { st.qc = c; st.qt = t; } [0, 2].forEach((i) => { for (let j = 0; j < 4; j++) if (u > 2 * i + .25 * j - .03 && u < 2 * i + .25 * j + .2 && t - st.nt[j] > .5) st.nt[j] = t; }); [1, 3].forEach((i) => { if (u > 2 * i - .03 && u < 2 * i + .3 && t - st.ut > .8) { st.ut = t; sfx('stamp', .5, 1.2); } }); } }
    // 鋼盔：一邊一拍，輪流跳
    const pw = play ? cl(.35 + bt / 200 * .9, 0, 1.2) * (COUNT.some((b) => bt > b && bt < b + 8) ? .2 : 1) : F.hop || 0; st.HA.forEach((h, i) => { if (!h) return; const v = (bt + i) % 2, y = v < 1 ? 4 * v * (1 - v) : 0; h.u.M.value.copy(_a.makeTranslation(0, 0, y * .085 * pw)); });
    // 鄭定：背對我們照床，手一直抖
    const showZ = real && !F.noz, showY = real && !!F.yaz; Z.h.mesh.visible = showZ; if (st.ZB) st.ZB.mesh.visible = showZ; Y.h.mesh.visible = showY; if (st.YB) st.YB.mesh.visible = showY;
    const bed = F.bed ?? (play ? Math.floor(bt / 8) % 4 : Math.floor(t / 2.4) % 4), tp = st.P[bed].nose(Q), ner = play ? 1 + bt / 200 : .8, jx = (Math.sin(t * 31) + Math.sin(t * 23.3)) * .010 * ner; st.sp.lerp(Q.set(tp.x, tp.y - .25, tp.z), 1 - Math.exp(-dt * 3.4));
    const wx = cl(st.sp.x * .30, -.30, .30), ty = F.face ? Math.PI * .98 : cl(-st.sp.x * .30, -.30, .30); st.zx += (wx - st.zx) * (1 - Math.exp(-dt * 2.4)); st.zy += (ty - st.zy) * (1 - Math.exp(-dt * 6)); const zz = F.up || 0; st.zz = (st.zz || 0) + (zz - (st.zz || 0)) * (1 - Math.exp(-dt * 4)); const bob = Math.abs(Math.sin(t * 5)) * .010;
    (Z.wo || (Z.wo = new T.Vector3())).set(st.zx, 0, st.zz + bob); Z.h.pv = Z.h.pv || new T.Vector3(0, 0, 0); Z.yT = Z.yaw = st.zy; Z.yv = 0; Z.rT = jx * .8; Z.nd = 0; if (st.ZB) { _a.makeTranslation(BX + st.zx, BY, st.zz + bob); _a.multiply(_b.makeRotationZ(st.zy)); _a.multiply(_b.makeTranslation(-BX, -BY, 0)); st.ZB.u.M.value.copy(_a); }
    if (showY) { const x = F.yx ?? 0; st.yx += (x - st.yx) * (1 - Math.exp(-dt * 1.8)); (Y.wo || (Y.wo = new T.Vector3())).set(st.yx, 0, .012 * Math.sin(t * 1.3)); if (st.YB) st.YB.u.M.value.copy(_a.makeTranslation(st.yx, 0, .012 * Math.sin(t * 1.3))); Y.rT = .05 * Math.sin(t * .9); Y.nd = .05 + .04 * Math.sin(t * 1.1); }
    // 光
    const on = showZ && !F.off && st.zy > -.5 && st.zy < .6 ? 1 : 0; st.bm = (st.bm || 0) + (on - (st.bm || 0)) * (1 - Math.exp(-dt * 9)); L.spot.value.set(st.sp.x + jx * 3, st.sp.y, st.sp.z, .38); L.spotC.value.set(1.25, .98, .60, .70 * st.bm * (real ? 1 : 0));
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 2 + i * .9), u = t - st.ut; if (!p.wake) p.nd = .03 * Math.abs(s) - (u < .5 ? .07 * Math.exp(-u * 7) : 0); });
    const gone = !!F.yaz; if (gone !== st.gn) { st.gn = gone; st.P[0].h.mesh.visible = !gone; for (const c of st.own) if (!c.n?.startsWith('quilt')) c.mesh.visible = !gone; }
    if (!real || (!g && !st.film)) return;
    if (st.bm > .03) { const a = plate(Q.set(BX + st.zx - .46, BY + .95, 1.18 + st.zz), {}), b = plate(st.sp, {}), x = b.x + jx, dx = x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy); im({ k: 'beam56', x: a.x + dx * .52, y: a.y + dy * .52, s: len * .53, sx: cl(.30 / len, .5, 2), r: -Math.atan2(dx, dy), a: .36 * st.bm, add: 1 }); im({ k: 'dot', x, y: b.y, s: .12, a: .12 * st.bm, c: [1, .88, .55], add: 1 }); }
    st.nt.forEach((n, i) => { const v = t - n; if (v < .9) { const o = plate(st.P[i].top(Q), {}); im({ k: 'n56' + i, x: o.x, y: o.y + .045 + v * .01, s: .036 * (1 + .6 * Math.exp(-v * 14)), a: sm(0, .03, v) * sm(.9, .6, v) }); } });
    { const v = t - st.ut; if (v < .8) im({ k: 'up56', x: 0, y: .22, s: .050 * (1 + .5 * Math.exp(-v * 14)), a: sm(0, .03, v) * sm(.8, .5, v), r: -.04 }); }
    { const v = t - st.qt; if (v < 1.6) { const o = plate(Q.set(BX + st.zx, BY, 1.95), {}); im({ k: 'q56', x: cl(o.x + .05, -.26, .26), y: o.y + .05, s: .030, a: sm(0, .1, v) * sm(1.6, 1.2, v), r: Math.sin(t * 30) * .02 }); } }
    if (F.quilt !== undefined) { st.ql = (st.ql ?? 0) + (F.quilt - (st.ql ?? 0)) * (1 - Math.exp(-dt * 2.2)); if (st.ql > .01) im({ k: 'qlt56', x: 0, y: -1.02 + st.ql * .52, s: .36, a: 1 }); } else st.ql = 0;
  },
  ev: (g) => [[53.6, () => g.ui.tip('報數：<em>一路滑過去</em>。立正：<em>兩指一起</em>', 2.2)], [20, () => g.ui.zz(0)], [46, () => g.ui.zz(2)], [72, () => g.ui.zz(1)], [93.6, () => g.ui.tip('又要報數了', 1.4)], [116, () => g.ui.zz(3)], [133.6, () => g.ui.tip('最後一次報數', 1.4)], [156, () => g.ui.zz(0)], [186, () => g.ui.zz(2)]].sort((a, b) => a[0] - b[0]),
});
