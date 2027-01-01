// 第四十關：門開了，沒有人醒著。掃地的阿姨慢慢走過去，插了第一炷香：「讓我女兒，晚上睡得著。」敖葉在柱子後面，全部聽到了。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(40); const d = DEF[40], a = P('hpa'), b = P('luo'), c = P('jyz'), e = P('zyu'); d.film = {}; d.op = 0; A.amb('hut', .35); G.lt = [.20, .92, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(.9); await line('ao_40a', null, { gap: .3 }); await line('me_40a', null, { gap: .5 }); await face(s, a, 1.5, .9, .9); a.feel = .6; await line('hpa_40a', a, { gap: .3 }); await face(s, c, 1.5, .9, .6); c.feel = .7; await line('jyz_40a', c, { gap: .3 }); await face(s, e, 1.5, .9, .6); await line('zyu_40a', e, { gap: .3 }); await face(s, b, 1.5, .9, .6); b.feel = .6; await line('luo_40a', b, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); G.lt = [.66, .48, 0]; for (const [i, id] of ['jyz', 'hpa', 'zyu', 'luo'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.2); p.puff(.9); snore(['bao', 'zhen', 'fan', 'hu'][i], [55, 67, 47, 43][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.4); } await line('ao_40b', null, { gap: .4 }); await line('me_40b', null, { gap: .4 }); await line('ao_40c', null, { gap: .5 });
    if (!sv.t40) {
      await drill(40, [async (g, s) => {
        tip('擂鼓：<em>一直點，不要停</em><br>讓他們撐到十二點'); const q = note(g, 'mash', 9, 3.0, { len: 2.2, need: 8, m: 55 }); await until(s, () => q.s === 1 || q.s === 2, 9); const ok = q.s === 1; if (!ok) tip('再一次<br>兩根手指輪流，越快越好'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t40 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const m = d.M, w = d.A;
    G.lt = [.66, .46, 0]; A.amb('hut', .25); d.film = {}; d.op = 0; d.mx = .30; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.04, x: 0, y: .04 }, .1); await s.sleep(.7); for (let i = 0; i < 3; i++) { sfx('gong', .5, .80); await s.sleep(.85); } await line('ao_40d', null, { gap: .3 }); m.lidT = .7; m.wake = 1; d.film = { open: 1, sweep: 1, mx: .24 }; sfx('door', .5, .55); await s.sleep(2.6); camTo({ z: 1.22, x: 0, y: .10 }, 2.0); await line('me_40c', null, { gap: .7 });
    snore('hu', 43, { g: .4 }); await s.sleep(.8); snore('zhen', 67, { g: .3 }); d.film = { open: 1, mx: .10 }; m.look = [-.3, -.5]; await s.sleep(.9); m.look = [.5, -.5]; await s.sleep(.8); m.look = [0, -.4]; await line('man_40a', m, { gap: .6 }); camTo({ z: 1.55, x: 0, y: .17 }, 2.2); d.film = { open: 1, mx: 0, pray: 1 }; m.lidT = .5; m.look = [0, -.3]; await s.sleep(2.0); await line('man_40b', m, { gap: .9 }); m.lidT = 0; m.wake = .2; await line('man_40c', m, { gap: 1.4 });
    w.lidT = .9; w.look = [-.8, -.1]; d.film = { open: 1, mx: 0, pray: 1, ao: 1 }; camTo({ z: 1.9, x: .13, y: .185 }, 2.4); await s.sleep(2.8); await line('me_40d', null, { gap: .6 }); await s.sleep(.6); d.film = { open: 1, mx: 0, pray: 1, ao: 1, al: [0, -.6] }; await line('ao_40e', null, { gap: .7 }); await line('me_40e', null, { gap: .5 }); await line('ao_40f', null, { gap: .9 }); camTo({ z: 1.0, x: 0, y: .03 }, 3.0); await s.sleep(2.6);
  },
};
