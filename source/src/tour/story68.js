// 第六十八關：同一首曲子，評審聽了四十遍。敖葉樓上那個小孩沒有得名，可是他是今天唯一讓他們睡得好的。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, snore } = k;
    await main(68); const d = DEF[68], a = P('bjn'), b = P('klx'), c = P('xyy'), e = P('ake'), y = P('tqn'), z = P('zju'); d.film = { walk: [0, 1] }; d.ring = -9; A.amb('hall', .35); G.lt = [.15, .95, 0]; G.li = [...G.lt];
    for (const p of [a, b, e]) { awake(p, 0); p.lidT = .55; p.look = [0, -.2]; } c.wake = 0; c.lidT = 0; z.wake = 1; z.lidT = .85; z.look = [0, .1]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_68a', null, { gap: .4 }); await face(s, z, 1.4, .9, .9); await line('zju_68a', z, { gap: .4 }); await line('zju_68b', z, { gap: .5 }); d.film = { walk: [0, 0] }; sfx('foot0', .3); await s.sleep(.4); sfx('foot1', .3); await face(s, a, 1.5, .9, .8); await line('bjn_68a', a, { gap: .4 }); await face(s, e, 1.5, .9, .8); await line('ake_68a', e, { gap: .4 }); await face(s, b, 1.5, .9, .8); await line('klx_68a', b, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0);
    for (const p of [a, b, e]) { p.wake = 0; p.lidT = 0; p.puff(.8); await s.sleep(.25); } await line('ao_68a', null, { gap: .4 }); await line('me_68b', null, { gap: .5 }); await line('ao_68b', null, { gap: .5 }); G.lt = [.55, .55, 0];
    if (!sv.t68) {
      await drill(68, [async (g, s) => {
        d.film = { no: 0 }; d.ring = d.tt; sfx('bell2', .4, 1.5); tip('三十七號，太小心<br><em>慢慢點</em>'); const q = [0, 1, 2, 1, 3].map((l, i) => note(g, 'tap', l, 2.6 + i * .62, { m: [67, 72, 77, 72, 80][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('再一次，<em>不要急</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        d.film = { no: 1 }; d.ring = d.tt; sfx('bell2', .4, 1.5); tip('鈴響，換三十八號<br>同一首，<em>變快了</em>'); const q = [0, 1, 2, 3, 2, 1, 0].map((l, i) => note(g, 'tap', l, 2.6 + i * .34, { m: [68, 72, 77, 82, 78, 75, 70][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 5; if (!ok) tip('鈴一響，<em>速度就變</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t68 = 1; save(); tip();
    }
    d.film = null; d.ring = -9; d.ni = -1;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('bjn'), b = P('klx'), c = P('xyy'), e = P('ake'), y = P('tqn'), z = P('zju');
    d.film = { no: 3 }; d.ring = -9; G.lt = [.15, .9, 0]; A.amb('hall', .25); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } y.wake = 1; y.lidT = .9; y.feel = 0; z.wake = 1; z.lidT = .8; camTo({ z: 1.02, x: 0, y: .05 }, .1); await s.sleep(.8); a.puff(1); snore('low', 48, { g: .5 }); await s.sleep(1.5); awake(a, .1); a.lidT = .9; await s.sleep(.4); await face(s, a, 1.5, .9, .8); await line('bjn_68b', a, { gap: .4 }); await line('bjn_68c', a, { gap: .5 }); for (const p of [b, c, e]) awake(p, .1); await line('ake_68b', e, { gap: .7 });
    G.lt = [.3, .1, .6]; camTo({ z: 1, x: 0, y: 0 }, 1.2); await line('me_68c', null, { gap: .5 }); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; } sfx('foot0', .3, 1.3); await s.sleep(.35); d.film = { walk: [1, 0] }; y.look = [0, -.7]; y.lidT = .55; y.feel = -.5; await s.sleep(.6); await face(s, y, 1.4, .9, .9); await line('tqn_68a', y, { gap: .8 }); sfx('foot0', .4); await s.sleep(.4); d.film = { walk: [1, 1] }; z.look = [-.8, -.4]; camTo({ z: 1.35, x: .03, y: -.10 }, 1.2); await s.sleep(.6); await line('zju_68c', z, { gap: .5 }); y.look = [.8, .5]; y.lidT = .95; await line('zju_68d', z, { gap: .6 }); await line('tqn_68b', y, { gap: .5 }); z.feel = .5; await line('zju_68e', z, { gap: .6 }); y.feel = .7; await s.sleep(1.2);
    camTo({ z: 1, x: 0, y: 0 }, 1.4); await line('ao_68c', null, { gap: .5 }); await line('me_68d', null, { gap: .5 }); z.look = [0, .1]; await line('zju_68f', z, { gap: .9 });
  },
};
