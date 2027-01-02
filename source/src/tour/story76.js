// 第七十六關：日照中心那間教室，晚上借給睡不著的人。規則只有一條，睡著的人可以先回家。全部的人都睡著了，只剩莫眠和敖葉醒著。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(76); const d = DEF[76], a = P('jxa'), b = P('zhg'), c = P('ray'), e = P('mian'); d.film = {}; d.lull = 0; A.amb('hut', .25); G.lt = [.25, .85, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .88; p.look = [0, -.1]; } a.feel = -.3; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_76a', null, { gap: .5 }); await face(s, e, 1.45, .9, .8); await line('mian_76a', e, { gap: .3 }); await line('mian_76b', e, { gap: .5 }); await face(s, c, 1.5, .9, .8); c.look = [.6, 0]; await line('ray_76a', c, { gap: .5 }); await face(s, a, 1.5, .9, .8); a.lidT = 1; a.look = [0, .05]; await line('jxa_76a', a, { gap: .4 }); await line('me_76b', null, { gap: .5 }); await face(s, b, 1.5, .9, .8); await line('zhg_76a', b, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('mian_76c', e, { gap: .4 }); for (const p of [b, a, c, e]) { p.lidT = .7; await s.sleep(.15); } await line('me_76c', null, { gap: .4 }); G.lt = [.35, .75, 0]; await s.sleep(.3);
    if (!sv.t76) {
      await drill(76, [async (g, s) => {
        d.tap = [0, 0, 0, 0]; d.up = [1, 1, 1, 1]; d.lull = 1; tip('點他兩下<br><em>他就睡著了</em>'); const q = [1, 1, 0, 0, 2, 2, 3, 3].map((l, i) => note(g, 'tap', l, 2.6 + i * .85, { m: [64, 64, 68, 68, 73, 73, 56, 56][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 12); const ok = q.filter((n) => n.s === 1).length >= 6; if (!ok) tip('再一次，<em>慢慢哄</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        d.lull = 0; for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; } tip('都睡著了，就會變快<br>最高的地方，<em>兩下都是兩指一起</em>'); const M = [64, 68, 73, 76], q = [3, 1, 0, 2].map((l, i) => note(g, 'tap', l, 2.8 + i * .32, { m: 56 + i * 5 })).concat([0, 3].map((l) => note(g, 'tap', l, 4.1, { m: M[l] })), [1, 2].map((l) => note(g, 'tap', l, 4.5, { m: M[l] }))); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 6; if (!ok) tip('外面兩個，<em>再來裡面兩個</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t76 = 1; save(); tip();
    }
    d.film = null; d.lull = 0;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('jxa'), b = P('zhg'), c = P('ray'), e = P('mian');
    d.film = {}; G.lt = [1, 0, 0]; A.amb('hut', .2); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1);
    snore('zhg', 52, { g: .2, pan: -.2 }); await s.sleep(1.2); await face(s, e, 1.45, .9, .9); awake(e, .1); e.lidT = .5; await s.sleep(.4); await line('mian_76d', e, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.2); e.look = [-.8, 0]; await s.sleep(.8); snore('jxa', 64, { g: .2, pan: -.4 }); await s.sleep(.9); snore('ray', 68, { g: .2, pan: .2 }); await s.sleep(.9);
    e.lidT = .25; e.look = [0, -.4]; await s.sleep(.7); e.wake = 0; e.lidT = 0; e.look = [0, 0]; e.puff(1); snore('mian', 49, { g: .25, pan: .4 }); await s.sleep(1.1);
    await line('ao_76a', null, { gap: .5 }); await line('me_76d', null, { gap: .9 }); camTo({ z: 1.06, x: 0, y: .05 }, 8); await line('ao_76b', null, { gap: .9 }); await line('me_76e', null, { gap: .5 }); await line('ao_76c', null, { gap: .8 }); snore('zhg', 52, { g: .2, pan: -.2 }); await s.sleep(1.0); await line('ao_76d', null, { gap: .4 }); await line('ao_76e', null, { gap: .5 }); await line('me_76f', null, { gap: .9 });
  },
};
