// 第三十九關：莫念說夢話，贏的錢，給莫眠買枕頭。莫吵的牌，早就可以胡，一直沒有喊。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(39); const d = DEF[39], a = P('ba'), b = P('ma'), c = P('jie'), e = P('nai'); d.film = {}; d.fly = []; A.amb('home', .4); G.lt = [.10, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(.9); await line('ao_39a', null, { gap: .5 }); await face(s, b, 1.5, .9, .9); b.feel = .7; await line('ma_39a', b, { gap: .4 }); await face(s, c, 1.5, .9, .7); c.feel = .7; await line('jie_39a', c, { gap: .3 }); await face(s, e, 1.5, .9, .7); e.feel = .5; await line('nai_39a', e, { gap: .5 });
    camTo({ z: 1.06, x: 0, y: .0 }, 1.2); await line('ao_39b', null, { gap: .3 }); camTo({ z: 1.35, x: .02, y: -.24 }, 1.1); await s.sleep(.7); await line('me_39a', null, { gap: .6 }); await face(s, a, 1.5, .9, .9); await line('ba_39a', a, { gap: .4 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); G.lt = [.62, .56, 0]; for (const [i, id] of ['nai', 'ba', 'jie', 'ma'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['zhen', 'ba', 'jie', 'ma'][i], [57, 45, 74, 66][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.42); } for (const i of [0, 1, 2, 3]) { d.film = { turn: i }; await s.sleep(.24); d.toss(d, i); sfx('tock', .2, 1.3); await s.sleep(.24); } d.film = {}; await line('me_39b', null, { gap: .5 });
    if (!sv.t39) {
      await drill(39, [async (g, s) => {
        tip('東、南、西、北<br><em>從左到右，一個一個按</em>'); const q = [0, 1, 2, 3, 0, 1, 2, 3].map((l, i) => note(g, 'tap', l, 2.4 + i * .52, { m: [57, 60, 64, 69][l] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 6; if (!ok) tip('再一次<br>下面的字亮了，就換他'); else sfx('gold', .4); await s.sleep(.8); return ok;
      }, async (g, s) => {
        tip('有人喊「碰」<br><em>兩根手指一起按</em>'); const q = [1, 3].map((l, j) => note(g, 'tap', l, 2.8, { m: [57, 64][j] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 7); const ok = q.every((n) => n.s === 1); if (!ok) tip('左手一張，右手一張，<em>同時</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t39 = 1; save(); tip();
    }
    d.fly = []; d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('ba'), b = P('ma'), e = P('nai');
    G.lt = [.74, .42, 0]; A.amb('home', .3); d.film = {}; d.fly = []; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(.8); snore('zhen', 57, { g: .4 }); await s.sleep(.9); await face(s, b, 1.5, .9, .9); b.puff(.5); await line('ma_39c', b, { gap: 1.2 }); await line('ao_39c', null, { gap: .8 }); await line('me_39d', null, { gap: .5 });
    await face(s, a, 1.5, .9, .9); a.puff(.6); sfx('tock', .3, 1.1); d.po = { t: d.tt + .2, k: 1 }; await s.sleep(1.2); await line('ao_39d', null, { gap: .5 }); await line('me_39c', null, { gap: 1.0 });
    camTo({ z: 1.0, x: 0, y: .03 }, 1.5); sfx('boom0', .15, 1.4); await s.sleep(.5); sfx('boom0', .1, 1.7); await s.sleep(.5); awake(b, .3); b.lidT = 1.0; await line('ma_39d', b, { gap: .3 }); b.wake = 0; b.lidT = 0; b.puff(.9); snore('ma', 66, { g: .6 }); pop(b, 'ma', 1.1); await s.sleep(1.2); await line('ao_39e', null, { gap: .4 }); await line('me_39e', null, { gap: 1.0 });
  },
};
