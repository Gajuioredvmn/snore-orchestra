// 第十三關：補習班樓上就是郝開會的公司。機器人沒電以後，一台一台抱回去的，是敖葉的媽媽。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(13); const d = DEF[13], g_ = P('gong'), j = P('jia'), m = P('mei'), q = P('qian'); d.slip = .06; d.film = { bots: 0 }; A.amb('lib', .4); G.lt = [.50, .85, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .55; p.look = [0, -.35]; }
    camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await line('ao_13a', null, { gap: .4 });
    await face(s, g_, 1.6, .9, .9); g_.look = [0, .05]; g_.lidT = .85; await line('gong_13a', g_, { gap: .2 }); await line('ao_13b', null, { gap: .6 }); g_.lidT = 1.1; g_.wT = .4; await s.sleep(.5); g_.lidT = .5; g_.wT = 0; await line('gong_13b', g_, { gap: .5 });
    await face(s, m, 1.6, .9, .9); m.look = [0, -.2]; await line('mei_13a', m, { gap: .5 });
    await face(s, j, 1.6, .9, .9); j.look = [0, 0]; await line('jia_13a', j, { gap: .6 });
    // 撐不住了
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['mei', 'gong', 'qian', 'jia'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['zhen', 'lun', 'bao', 'mi'][i], [67, 62, 60, 48][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.5); }
    d.film = { bots: 1 }; sfx('ring', .18, 1.8); await line('rob_13a', null, { gap: .6 }); camTo({ z: 1.35, x: -.05, y: -.24 }, 1.0); await s.sleep(1.2); sfx('knock', .5, 1.5); q.kv -= .5; await s.sleep(.3); await line('me_13a', null, { gap: .3 }); q.look = [0, 0]; await line('qian_13a', q, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .8);
    if (!sv.t13) {
      await drill(13, [async (g, s) => {
        k.sub('me', k.TX.me_13b[1], 3); k.say('me_13b'); tip('機器人撞到誰<br>就從那裡<em>照箭頭撥開</em>'); d.film = { bots: 2 };
        const a = [note(g, 'fl', 1, 3.0, { k: 3, m: 62 }), note(g, 'fl', 2, 5.0, { k: 2, m: 67 })]; await until(s, () => a.every((n) => n.s === 1 || n.s === 2), 10); const ok = a.filter((n) => n.s === 1).length >= 1; if (!ok) tip('再一次<br>按住，<em>順著箭頭滑出去</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t13 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where } = k; const M = d.M, a = d.A, j = P('jia');
    d.slip = .06; d.film = { bots: 12 }; A.amb('lib', .35); G.lt = [.55, .70, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } await s.sleep(.8);
    await line('rob_13c', null, { gap: .2 }); d.film = { bots: 12, still: 1, off: 1 }; sfx('door', .2, 1.6); await s.sleep(1.1); await line('me_13c', null, { gap: .8 });
    // 有人推門進來
    sfx('door', .4, 1.1); d.mx = -2.3; d.my = .3; M.look = [0, -.3]; M.lidT = .75; M.wake = 1; d.film = { bots: 12, still: 1, off: 1, man: -.55, dy: .3 }; await s.sleep(2.0); await line('man_13a', M, { gap: .4 });
    // 一台一台抱回去充電
    for (let i = 0; i < 12; i++) { d.film = { bots: 12, still: 1, off: 1, man: [-.55, .2, -.9][i % 3], dy: .3, home: i, hold: i }; M.look = [0, -.6]; if (i < 2) { await s.sleep(.5); if (i === 0) await line('man_13b', M, { gap: .2 }); await s.sleep(.5); } else await s.sleep(.24); sfx('peg', .4, 1.1 + i * .03); }
    d.film = { bots: 12, still: 1, off: 1, man: -.277, dy: 0, home: 12 }; await s.sleep(1.4);
    // 賈班的外套
    { const o = where(j); camTo({ z: 1.7, x: o.x * .95, y: .0 }, 1.0); } M.look = [0, -.75]; await s.sleep(1.1); for (let i = 1; i <= 18; i++) { d.slip = .06 * (1 - i / 18); await s.sleep(.03); } sfx('paper', .25, .7); await line('man_13c', M, { gap: .6 });
    // 影印機後面
    camTo({ z: 1.9, x: .30, y: .02 }, 1.2); d.film = { ...d.film, ao: 0 }; a.lidT = .9; a.look = [-.8, 0]; await s.sleep(1.2); await line('ao_13c', a, { gap: .5 }); await line('me_13d', null, { gap: .3 }); a.look = [0, -.5]; a.lidT = .6; await line('ao_13d', a, { gap: .8 });
    d.film = { ...d.film, ao: .75 }; await s.sleep(.5); M.look = [.6, .1]; d.film = { ...d.film, man: .78, dy: .55, ao: .75 }; camTo({ z: 1.35, x: .18, y: .05 }, 1.0); await s.sleep(2.0); sfx('peg', .5, .8); d.rice = 1; await line('man_13d', M, { gap: .5 }); d.film = { ...d.film, man: 2.6, dy: .3 }; await s.sleep(2.4); sfx('door', .35, .9); await s.sleep(.5);
    d.film = { bots: 12, still: 1, off: 1, home: 12, ao: 0 }; a.look = [-.5, .6]; a.lidT = .9; camTo({ z: 1.9, x: .30, y: .02 }, .9); await s.sleep(1.1); await line('ao_13e', a, { gap: 1.0 }); await line('me_13e', null, { gap: .2 }); a.look = [0, 0]; a.lidT = .7; await line('ao_13f', a, { gap: 1.0 }); d.rice = 0;
  },
};
