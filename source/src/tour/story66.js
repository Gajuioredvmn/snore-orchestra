// 第六十六關：巡演第一站，四個人睡到一半，一個一個回家。最後只剩莫眠，他想起以前打呼，不是為了表演。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(66); const d = DEF[66], a = P('fan'), b = P('zhen'), c = P('xia'), e = P('du'); d.film = {}; d.gone = [0, 0, 0, 0]; A.amb('lib', .35); G.lt = [.2, .95, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .8; p.look = [0, -.1]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_66a', null, { gap: .4 }); await face(s, a, 1.6, .9, .8); await line('fan_66a', a, { gap: .4 }); await face(s, b, 1.6, .9, .8); await line('zhen_66a', b, { gap: .4 }); await face(s, e, 1.6, .9, .8); await line('du_66a', e, { gap: .4 }); await face(s, c, 1.6, .9, .8); c.look = [-.7, .1]; await line('xia_66a', c, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('me_66b', null, { gap: .4 }); await line('fan_66b', a, { gap: .5 }); for (const p of [a, b, e, c]) { p.lidT = .3; await s.sleep(.25); p.wake = 0; p.lidT = 0; p.puff(.8); } G.lt = [.6, .5, 0]; await s.sleep(.6);
    if (!sv.t66) {
      await drill(66, [async (g, s) => {
        d.film = null; tip('再、見、了<br>前兩下點，<em>最後一個按住</em>'); d.film = { bye: d.tt + 2.6 }; const q = [note(g, 'tap', 0, 2.6, { m: 67 }), note(g, 'tap', 0, 3.3, { m: 65 }), note(g, 'hold', 0, 4.0, { d: 1.6, m: 63 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 10); const ok = q.filter((n) => n.s === 1).length >= 2; d.film = null; if (!ok) tip('點、點、<em>按住</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        d.leave(0); sfx('door', .4); tip('范統走了，<em>他那一道就沒有音符</em><br>顧剩下的三個'); const q = [1, 3, 2, 1, 2, 3].map((l, i) => note(g, 'tap', l, 2.8 + i * .5, { m: [70, 79, 75, 70, 74, 79][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; d.gone = [0, 0, 0, 0]; if (!ok) tip('看<em>還有人的床</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t66 = 1; save(); tip();
    }
    d.film = null; d.gone = [0, 0, 0, 0]; d.wk = [0, 0, 0, 0]; d.dt = -9;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, sfx } = k;
    d.gone = [1, 1, 1, 1]; d.film = { gone: [1, 1, 1, 1] }; d.dt = -9; G.lt = [.95, .1, 0]; A.amb('lib', .45); camTo({ z: 1.02, x: 0, y: .05 }, .1); await s.sleep(2.2); await line('me_66c', null, { gap: 1.0 }); sfx('door', .2); await s.sleep(.8); await line('me_66d', null, { gap: .9 });
    camTo({ z: 1.35, x: -.25, y: -.03 }, 5); await line('me_66e', null, { gap: .7 }); await line('me_66f', null, { gap: 1.1 }); camTo({ z: 1, x: 0, y: 0 }, 2.0); G.lt = [.1, .1, .85]; await s.sleep(1.6); sfx('knock', .4); await s.sleep(.5); d.dt = d.tt; d.fi = 1; d.dt = -9; sfx('door', .4); await line('ao_66a', null, { gap: .5 }); await line('me_66g', null, { gap: .5 }); await line('ao_66b', null, { gap: .5 }); await line('me_66h', null, { gap: .5 }); await line('ao_66c', null, { gap: .9 });
  },
};
