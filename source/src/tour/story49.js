// 第四十九關：校長每次說「最後一點」，都沒有結束。今天是他退休前最後一次。他宣布解散，沒有人動。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(49); const d = DEF[49], c = P('lch'), M = P('mo'), O = P('ao'), j = P('ji'); d.film = { flag: 0 }; d.fz = 0; d.cl = -9; d.say = { t: -9, k: 'last49' }; A.amb('hut', .30); G.lt = [.9, .15, 0]; G.li = [...G.lt];
    for (const p of d.P) { p.wake = 0; p.lidT = 0; } awake(j, 0); j.lidT = .8; j.look = [.3, -.4]; for (const p of [c, M, O]) { p.wake = 1; p.lidT = .85; p.look = [0, -.1]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); G.lt = [0, 1.0, 0]; await s.sleep(1.0); camTo({ z: 1.35, x: 0, y: .30 }, 1.5); await s.sleep(1.2); c.feel = .6; await line('lch_49a', c, { gap: .6 }); await line('lch_49b', c, { gap: .4 }); M.look = [.3, -.2]; await line('me_49a', M, { gap: .5 }); await line('lch_49c', c, { gap: .3 }); O.look = [-.7, 0]; await line('ao_49a', O, { gap: .6 });
    await face(s, j, 1.55, .9, 1.0); await line('ji_49a', j, { gap: .3 }); await line('ji_49b', j, { gap: .2 }); j.lidT = .3; await s.sleep(.4); j.lidT = 0; j.wake = 0; j.look = [0, 0]; j.puff(.9); snore('tong', 72, { g: .6 }); pop(j, 'ji', 1.1); await s.sleep(.8); camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('me_49b', M, { gap: .4 });
    for (const [i, id] of ['heh', 'jhu', 'ais'].entries()) { const p = P(id); p.puff(.9); snore(['fan', 'lun', 'zhen'][i], [50, 67, 74][i], { g: .6 }); pop(p, id, 1.1); await s.sleep(.5); }
    if (!sv.t49) {
      await drill(49, [async (g, s) => {
        d.film = { flag: 0 }; tip('重拍，兩手一起拍<br><em>外面兩個，裡面兩個</em>'); const q = []; [[0, 3], [1, 2], [0, 3]].forEach((a, i) => a.forEach((l) => q.push(note(g, 'tap', l, 2.6 + i * 1.3, { m: [55, 62, 67, 71][l] })))); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('再一次<br>兩根手指<em>同時</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('看到往上的箭頭<br><em>往上撥，敬禮</em>'); const q = [note(g, 'fl', 1, 2.6, { k: 0, m: 67 }), note(g, 'fl', 2, 4.6, { k: 0, m: 71 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.some((n) => n.s === 1); if (!ok) tip('按住，<em>往上一撥</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t49 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore } = k; const c = P('lch'), M = P('mo'), O = P('ao');
    d.film = { flag: 1 }; G.lt = [0, 1, 0]; A.amb('hut', .28); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } for (const p of [c, M, O]) { p.wake = 1; p.lidT = .8; p.look = [0, -.3]; } camTo({ z: 1.35, x: 0, y: .30 }, .1); await s.sleep(1.4); await line('lch_49d', c, { gap: .8 }); await line('lch_49e', c, { gap: 1.0 }); camTo({ z: 1.0, x: 0, y: 0 }, 1.6); await s.sleep(1.6); await line('me_49c', M, { gap: .9 });
    camTo({ z: 1.35, x: 0, y: .30 }, 1.5); c.look = [0, -.6]; c.feel = -.1; await s.sleep(1.0); await line('lch_49f', c, { gap: .5 }); await line('lch_49g', c, { gap: .9 }); M.look = [.7, 0]; await line('me_49d', M, { gap: .4 }); c.look = [-.7, 0]; await line('me_49e', M, { gap: 1.0 }); c.feel = .8; c.look = [0, -.4]; await s.sleep(.6); d.clap(d, 4); for (let i = 0; i < 4; i++) { sfx('clap1', .35, 1.1); await s.sleep(.26); } await s.sleep(1.0);
    await line('lch_49h', c, { gap: .5 }); await line('lch_49i', c, { gap: 1.2 }); camTo({ z: 1.0, x: 0, y: .03 }, 2.0); snore('fan', 50, { g: .4 }); await s.sleep(.8); snore('tong', 67, { g: .35 }); await s.sleep(1.4); sfx('bell2', .3, 1.4); await s.sleep(.8); await line('ao_49b', O, { gap: .4 }); await line('ao_49c', O, { gap: .9 });
  },
};
