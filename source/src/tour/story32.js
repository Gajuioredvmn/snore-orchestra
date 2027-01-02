// 第三十二關：警察走到攤子前，說，滷肉飯，加飯。吃完就站著睡。范統把他的無線電轉小聲。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, slide, until, sv, save, pop, snore, where } = k;
    await main(32); const d = DEF[32], a = P('fan'), b = P('jpi'), c = P('hdb'), e = P('oak'); d.film = { run: 0 }; A.amb('cine', .4); G.lt = [.55, .62, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.0); await line('ao_32a', null, { gap: .3 }); await face(s, a, 1.5, .9, .9); await line('fan_32a', a, { gap: .4 }); await face(s, b, 1.6, .9, .7); b.feel = .5; await line('jpi_32a', b, { gap: .4 }); await face(s, c, 1.6, .9, .7); await line('hdb_32a', c, { gap: .4 }); await face(s, e, 1.6, .9, .7); e.look = [.6, .1]; await line('oak_32a', e, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, .9); G.lt = [.92, .24, 0]; for (const [i, id] of ['fan', 'oak', 'hdb', 'jpi'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.26); p.puff(.9); snore(['fan', 'ke', 'zhen', 'bao'][i], [45, 43, 67, 57][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.4); } await line('me_32a', null, { gap: .3 }); await line('ao_32b', null, { gap: .6 });
    d.go(d, d.tt, 1); d.film = null; await line('oak_32b', e, { gap: 0 }); await s.sleep(1.9); await line('me_32b', null, { gap: .5 });
    if (!sv.t32) {
      await drill(32, [async (g, s) => {
        d.film = null; tip('「來了！」整條街在跑<br>從第一台<em>一筆滑到最後一台</em>'); const q = slide(g, 3.2, 1, .17, [55, 62, 67, 70]); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('再一次<br>手不要離開，<em>從左滑到右</em>'); else sfx('gold', .5); await s.sleep(1.2); return ok;
      }]); sv.t32 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const a = P('fan'), j = d.K;
    G.lt = [.95, .20, 0]; A.amb('cine', .3); d.film = { run: 0 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.04, x: 0, y: .03 }, .1); await s.sleep(1.2); j.wake = 1; j.lidT = .6; j.nd = 0; d.film = { run: 0, cop: -.18 }; await s.sleep(1.4); await line('me_32c', null, { gap: .5 }); await line('ao_32c', null, { gap: .8 }); await s.sleep(.8); d.film = { run: 0, cop: -.18, yaw: -.5 }; await s.sleep(.8); await line('jca_32a', j, { gap: .5 });
    awake(a, .05); a.lidT = .8; a.look = [.4, -.2]; await s.sleep(.4); await line('fan_32b', a, { gap: .3 }); await line('jca_32b', j, { gap: .8 }); a.wake = 0; a.lidT = 0; d.film = { run: 0, cop: -.18, yaw: 0 }; { camTo({ z: 1.35, x: -.10, y: .05 }, 1.3); } await s.sleep(1.5); j.lidT = .25; await s.sleep(.9); j.wake = 0; j.lidT = 0; d.film = { run: 0, cop: -.18, yaw: 0, nod: .16 }; j.puff(.8); snore('gan', 52, { g: .6 }); pop(j, 'jca', 1.1); await s.sleep(1.2);
    await line('rad_32a', null, { gap: .1 }); awake(a, .05); a.lidT = .7; a.look = [.5, -.4]; await s.sleep(.4); sfx('tick2', .45, .8); await s.sleep(.35); sfx('tick2', .3, .7); await line('fan_32c', a, { gap: .8 }); a.wake = 0; a.lidT = 0;
    camTo({ z: 1.0, x: 0, y: .03 }, 1.6); await s.sleep(1.0); j.puff(.7); snore('gan', 52, { g: .4 }); await s.sleep(1.1); await line('ao_32d', null, { gap: .3 }); await line('me_32d', null, { gap: .9 }); await line('dai_32a', null, { gap: .4 }); await line('ao_32e', null, { gap: 1.0 });
  },
};
