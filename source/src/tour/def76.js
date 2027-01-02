// 第七十六關 失眠互助會：同一間教室，晚上借給睡不著的人。一開始四個人都醒著，點一下，眼皮就掉一點；全部睡著以後，才是真正的月光。
import { T } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word, slot } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), KEYS = ['jxa', 'zhg', 'ray', 'mian'];
// 第幾拍睡著、第幾拍爬到最高（跟 tour/s76.py 的 SLEEP、HIT 同一份）。醫師要唸規則，最後一個睡
const SLEEP = [28, 16, 40, 54], HIT = [67, 75, 83, 91, 147, 155], STORM = 60;
function art() {
  word('sl76', '睡著了', { font: 'Huninn', px: 60, c: '#ffffff', c2: '#d4dcff', ol: '#28305c' });
  slot('ray76', 120, 260, (x) => { const g = x.createLinearGradient(0, -130, 0, 130); g.addColorStop(0, 'rgba(210,222,255,.0)'); g.addColorStop(.25, 'rgba(210,222,255,.55)'); g.addColorStop(1, 'rgba(210,222,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(-22, -130); x.lineTo(22, -130); x.lineTo(58, 130); x.lineTo(-58, 130); x.closePath(); x.fill(); });
}
export default (basic) => ({
  set: 's76', song: 76, spr: art, lanes: KEYS, tx: [-.385, -.135, .125, .380], co: [0, .05], ly: -.08,
  name: '失眠互助會', mv: '第七十六樂章', tune: '貝多芬〈月光奏鳴曲〉', amb: 'hut', ambG: .2, ap: 1.15,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => [C['body_' + k]], side: [-1, 1, -1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.35, .75, 0], bpm: 62,
  dreams: { jxa: ['jxa_76z'] },
  dreamRamp: (b) => sm(180, 186, b) * sm(500, 490, b),
  singer: (b, m) => m < 62 ? 3 : m < 69 ? 1 : m < 76 ? 0 : 2,
  init(st, set) { basic(st, set); st.S = set; st.film = null; st.up = [1, 1, 1, 1]; st.tap = [0, 0, 0, 0]; st.zt = [-9, -9, -9, -9]; st.hp = [-9, -9, -9, -9]; st.fm = [1, 1, 1]; },
  // 點一下，眼皮就掉一點
  onHit(g, n) { if (n.l > 3) return; this.hp[n.l] = this.tt; this.tap[n.l]++; if (this.up[n.l]) { const o = plate(this.P[n.l].top(Q), {}); emit({ k: 'n1', x: o.x, y: o.y + .02, vx: (Math.random() - .5) * .08, vy: .10, g: 0, s: .012, life: .8, a: .8, c: [.8, .86, 1] }); } },
  drop(st, i) { const p = st.P[i]; st.up[i] = 0; p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.9); st.zt[i] = st.tt; },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45;
    const storm = play ? sm(STORM - .5, STORM + 1, bt) : 0;
    st.P.forEach((p, i) => {
      if (i > 3) return; const h = t - st.hp[i];
      if (play) {
        const up = bt < SLEEP[i];
        if (up) { const q = cl(bt / SLEEP[i]), miss = cl(.95 - .55 * q - .03 * st.tap[i], .30, .95); st.up[i] = 1; p.wake = 1; p.lidT = cl(miss - (h < .5 ? .22 * (1 - h / .5) : 0) - (q > .7 ? .14 * Math.abs(Math.sin(t * 1.2 + i)) : 0), .16, .95); p.look = [Math.sin(t * .5 + i * 1.7) * .35, -.25 - .3 * q]; }
        else if (st.up[i]) st.drop(st, i);
      } else if (live && g.mini && st.lull) { if (st.tap[i] < 2) { st.up[i] = 1; p.wake = 1; p.lidT = .9 - .38 * st.tap[i]; } else if (st.up[i]) st.drop(st, i); }
      const s = Math.sin(bt * Math.PI / 2 + i * .8); p.rT = s * mix(.010, .024, storm); if (!p.wake) p.nd = .05 + .03 * Math.abs(s) * (1 + storm) + (h < .18 ? .02 : 0);
    });
    // 爬到最高，月光跟著閃一下
    let fl = 0; if (play) for (const h of HIT) for (const e of [0, .5]) { const u = bt - h - e; if (u > 0 && u < 1.2) fl = Math.max(fl, Math.exp(-u * 4)); }
    st.fm = [1 + .45 * fl, 1, 1 + .35 * fl];
    if (!real || (!g && !st.film)) return;
    const a = (play ? mix(.10, .22, storm) : .10) + .30 * fl; for (let i = 0; i < 3; i++) { const o = plate(Q.set(-.95 + .95 * i, 1.2, 1.62), {}); im({ k: 'ray76', x: o.x - .02, y: o.y - .20, s: .26, r: .16, a: a * (.8 + .2 * Math.sin(t * .7 + i * 2)), add: 1 }); }
    st.P.forEach((p, i) => { const u = t - st.zt[i]; if (i < 4 && u < 1.5) { const o = plate(p.top(Q), {}); im({ k: 'sl76', x: cl(o.x, -.36, .36), y: o.y + .04 + u * .01, s: .024, a: sm(0, .1, u) * sm(1.5, 1.1, u) }); } });
  },
  ev: (g) => [[1, () => g.ui.tip('大家都還醒著。<em>輕輕哄</em>', 1.8)], [24, () => g.ui.zz(1)], [46, () => g.ui.tip('只剩<em>主持人</em>了', 1.4)], [54, () => g.ui.light([.95, .10, .1])], [57, () => g.ui.tip('全部睡著了，<em>要變快了！</em>', 1.5)], [60, () => { g.ui.light([.95, 0, .25]); g.kick = .6; }], [84, () => g.ui.zz(0)], [108, () => g.ui.zz(2)], [116, () => g.ui.light([.7, 0, .55])], [132, () => g.ui.zz(3)], [140, () => g.ui.light([.4, 0, .9])], [156, () => g.ui.zz(0)], [172, () => g.ui.zz(1)]],
});
