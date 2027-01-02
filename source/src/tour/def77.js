// 第七十七關 便利商店大夜班：敖葉站在櫃檯後面，最後一個大夜班。自動門一開，鈴聲就會叫，按住它才會小聲。坐下來一個人，就多一道。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['jca', 'lia', 'jia', 'man'];
// 跟 tour/s77.py 的 JOIN、BELL 同一份
const JOIN = [-9, 34.5, -9, 82.5], BELL = [[16, 2], [32, 2], [46, 2], [64, 2], [76, 4], [134, 2], [152, 2], [164, 4]];
const DOOR = [1.10, 1.70];
function art() {
  word('bs77', '叮……', { font: 'Huninn', px: 54, c: '#ffffff', c2: '#c8f0e4', ol: '#1f5a4e' }); word('bl77', '叮咚！', { font: 'DelaGothicOne', px: 88, c: '#ffffff', c2: '#ffd060', ol: '#b0481c', grow: .07 });
  word('j177', '我帶樹來。', { font: 'Huninn', px: 60, c: '#ffffff', c2: '#d8f0c0', ol: '#2a5a34' }); word('j377', '我來了。', { font: 'Huninn', px: 60, c: '#ffffff', c2: '#e4d8ff', ol: '#4a3a7a' });
  slot('st77', 60, 60, (x) => { x.strokeStyle = '#ffffff'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(-6, 22); x.bezierCurveTo(-18, 8, 14, 2, 0, -22); x.stroke(); });
}
export default (basic) => ({
  set: 's77', song: 77, spr: art, lanes: KEYS, tx: [-.385, -.135, .125, .380], co: [0, .05], ly: -.08,
  name: '便利商店大夜班', mv: '第七十七樂章', tune: '蕭邦〈離別曲〉', amb: 'store', ambG: .5, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1, 1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.35, .75, 0], bpm: 74,
  dreams: { jca: ['jca_77z'] },
  dreamRamp: (b) => sm(174, 180, b) * sm(500, 490, b),
  singer: (b, m) => b < 36 ? (m < 68 ? 0 : 2) : b < 84 ? (m < 66 ? 0 : m < 72 ? 1 : 2) : m < 65 ? 0 : m < 70 ? 1 : m < 76 ? 2 : 3,
  init(st, set) { basic(st, set); st.S = set; st.B7 = [...KEYS, 'ao', 'jis', 'aos'].map((k) => [set.by[k], set.C['body_' + k]]); st.film = null; st.here = [1, 0, 1, 0]; st.jt = [-9, -9, -9, -9]; st.bq = null; st.dr = 0; st.loud = -9; st.soft = -9; const a = set.by.ao; a.wake = 1; a.lidT = .7; a.wT = 0; },
  come(i) { this.here[i] = 1; this.jt[i] = this.tt; const p = this.P[i]; p.wake = 1; p.lidT = .8; p.look = [0, -.1]; },
  ring(ok) { if (ok) { this.soft = this.tt; sfx('knock', .12, 2.6); } else { this.loud = this.tt; sfx('ring', .35); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (play) JOIN.forEach((b, i) => { if (b > 0 && !st.here[i] && bt > b) st.come(i); if (b > 0 && st.here[i] && bt > b + 1.6 && st.P[i].wake) { const p = st.P[i]; p.wake = 0; p.lidT = 0; p.puff(.8); } });
    // 結局換位子：賈班站櫃檯，敖葉坐下來
    const sw = !!F.swap, H = F.here || (real ? st.here : [1, 1, 1, 1]), V = [H[0], H[1], H[2] && !sw, H[3], real && !sw, real && sw, sw && real];
    st.B7.forEach(([p, b], i) => { const v = !!V[i]; if (b) b.mesh.visible = v; p.h.mesh.visible = v; });
    // 自動門
    let open = F.door || 0; if (play) { st.bn = -1; BELL.forEach(([b, l], i) => { if (bt > b - .3 && bt < b + l + .3) { open = 1; if (bt > b + .12 && st.bq !== i) { st.bq = i; const q = g.N.find((n) => Math.abs(n.b - b) < .12 && n.ty === 'hold'); st.ring(q && (q.s === 1 || q.s === 3)); } } }); } else if (g && g.mini && g.bellT && t > g.bellT - .2 && t < g.bellT + 2) open = 1;
    st.dr += (open - st.dr) * Math.min(1, dt * 5);
    st.P.forEach((p, i) => { if (i > 3) return; const s = Math.sin(bt * Math.PI / 2 + i * .9), v = t - st.jt[i], l = t - st.loud; p.rT = s * .020 + (v < .5 ? .08 * Math.sin(v * 12) * (1 - v * 2) : 0) + (l < .5 ? .05 * Math.sin(l * 26) * (1 - l * 2) : 0); if (!p.wake) p.nd = .05 + .03 * Math.abs(s); });
    // 敖葉：越後面眼皮越重，鈴聲一大就嚇醒
    if (!F.ao) { const a = st.S.by.ao, l = t - st.loud, q = play ? cl(bt / 170) : .1; a.wake = 1; a.lidT = l < 1.2 ? 1.1 : cl(.80 - .48 * q - .14 * (.5 + .5 * Math.sin(t * .9)) * (.4 + q), .2, 1); a.look = [st.dr > .4 ? .7 : Math.sin(t * .35) * .4, st.dr > .4 ? 0 : -.25 - .2 * q]; a.nd = .02 + .05 * q * (.5 + .5 * Math.sin(t * .9)); }
    if (!real || (!g && !st.film)) return;
    const o = plate(Q.set(DOOR[0], DOOR[1], 1.2), {});
    if (st.dr > .03) { im({ k: 'dot', x: o.x, y: o.y - .04, s: .30, a: .34 * st.dr, c: [1, .88, .62], add: 1 }); const f = plate(Q.set(DOOR[0] - .1, 1.0, .01), {}); im({ k: 'dot', x: f.x, y: f.y, s: .16, a: .22 * st.dr, c: [1, .88, .62], add: 1 }); }
    const w = plate(Q.set(DOOR[0], DOOR[1], 2.35), {}), ws = t - st.soft, wl = t - st.loud; if (ws < 1.5) im({ k: 'bs77', x: Math.min(w.x, .36), y: w.y + .030 + ws * .01, s: .019, a: .9 * sm(0, .1, ws) * sm(1.5, .9, ws) }); if (wl < 1.1) im({ k: 'bl77', x: Math.min(w.x, .32) + (wl < .4 ? Math.sin(wl * 70) * .004 : 0), y: w.y + .03, s: .040 * (1 + .4 * Math.exp(-wl * 12)), a: sm(0, .04, wl) * sm(1.1, .8, wl) });
    // 咖啡機的熱氣
    for (let i = 0; i < 3; i++) { const u = (t * .28 + i / 3) % 1, c = plate(Q.set(-.635, .73, 1.06 + u * .26), {}); im({ k: 'st77', x: c.x + Math.sin(u * 5 + i) * .004, y: c.y, s: .016 + .010 * u, a: .30 * Math.sin(u * Math.PI) }); }
    [[1, 'j177'], [3, 'j377']].forEach(([i, k]) => { const u = t - st.jt[i]; if (u > 2) return; const c = plate(st.P[i].top(Q), {}); im({ k, x: cl(c.x, -.34, .33), y: c.y + .045 + u * .01, s: .025, a: sm(0, .12, u) * sm(2, 1.4, u) }); });
  },
  ev: (g) => [[1, () => g.ui.tip('半夜一點。<em>小聲一點</em>', 1.5)], [13.5, () => g.ui.tip('門要開了，<em>按住鈴聲</em>', 1.5)], [40, () => g.ui.zz(0)], [58, () => g.ui.zz(1)], [84, () => g.ui.light([.55, .5, 0])], [90, () => g.ui.zz(3)], [108, () => g.ui.zz(2)], [124, () => g.ui.light([.85, .25, 0])], [142, () => g.ui.zz(0)], [158, () => g.ui.zz(3)]],
});
