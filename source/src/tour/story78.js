// 第七十八關：第一關的那間山屋，同樣的人。安眠醫師帶來修好的錄音帶。那一聲打呼，是從指揮台來的。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, slide, until, sv, save } = k;
    await main(78); const d = DEF[78], a = P('fan'), b = P('zhen'), c = P('xia'), e = P('mian'); d.film = {}; A.amb('hut', 1); G.lt = [1, .8, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .7; p.look = [0, .2]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_78a', null, { gap: .5 }); await face(s, a, 1.45, .9, .8); a.look = [.7, 0]; await line('fan_78a', a, { gap: .3 }); await face(s, b, 1.45, .9, .8); b.look = [-.7, 0]; b.lidT = .5; await line('zhen_78a', b, { gap: .5 }); await face(s, c, 1.45, .9, .6); c.lidT = 1.1; c.look = [-.6, 0]; await line('xia_78a', c, { gap: .4 }); c.lidT = .7;
    await face(s, e, 1.45, .9, .8); await line('mian_78a', e, { gap: .5 }); await line('me_78b', null, { gap: .4 }); e.look = [.6, .2]; await line('mian_78b', e, { gap: .7 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); G.lt = [1, .62, 0]; for (const p of [a, b, e, c]) { p.lidT = .3; await s.sleep(.3); p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.7); } await s.sleep(.3);
    if (!sv.t78) {
      await drill(78, [async (g, s) => {
        d.film = null; tip('整排一起呼吸<br><em>從這頭，滑到那頭</em>'); const q = [...slide(g, 2.8, 1, .42, [56, 60, 63, 68]), ...slide(g, 6.2, -1, .42, [55, 58, 63, 67])]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 13); const ok = q.filter((n) => n.s === 1).length >= 5; if (!ok) tip('手指不要放開，<em>慢慢滑</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }]); sv.t78 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('fan'), b = P('zhen'), c = P('xia'), e = P('mian');
    const F = d.film = {}; G.lt = [0, 0, 1]; A.amb('hut', .6); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.0);
    for (const p of [e, a, b, c]) { awake(p, .1); p.lidT = .75; p.look = [0, .2]; await s.sleep(.2); } await face(s, e, 1.45, .9, .9); await line('mian_78c', e, { gap: .6 }); camTo({ z: 1.25, x: -.06, y: .26 }, 1.4); await s.sleep(.8); sfx('tick', .6); F.rec = 1; A.amb('hall', .5); await s.sleep(.8); await line('me_78c', null, { gap: .3 });
    for (const [k, m, g, t] of [['cai', 64, .10, .5], ['hu', 48, .10, .6], ['lai', 55, .09, .5], ['du', 67, .09, .7], ['ke', 46, .10, .6]]) { snore(k, m, { g }); await s.sleep(t); }
    await s.sleep(.5); snore('mo', 43, { g: .55, d: 2.6 }); await s.sleep(2.2); sfx('whistle', .12, 1.1); await s.sleep(.9); await line('me_78d', null, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.2); for (const p of [a, b, c, e]) p.lidT = .95; await face(s, b, 1.45, .9, .8); await line('zhen_78b', b, { gap: .4 }); await face(s, c, 1.45, .9, .8); await line('xia_78b', c, { gap: .4 }); await face(s, e, 1.45, .9, .8); await line('mian_78d', e, { gap: .9 });
    await face(s, a, 1.5, .9, .8); a.look = [0, .05]; await line('fan_78b', a, { gap: 1.0 }); await line('me_78e', null, { gap: .6 }); await face(s, e, 1.45, .9, .8); await line('mian_78e', e, { gap: .7 }); camTo({ z: 1.08, x: 0, y: .05 }, 8); await line('me_78f', null, { gap: .8 }); await line('ao_78a', null, { gap: .9 }); F.rec = 0; sfx('tick', .5); A.amb('hut', .8); await line('me_78g', null, { gap: .6 }); await face(s, a, 1.45, .9, .8); a.lidT = .7; await line('fan_78c', a, { gap: .9 });
  },
};
