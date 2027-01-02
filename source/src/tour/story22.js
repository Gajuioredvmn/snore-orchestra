// 第二十二關：飛機平穩了，沒有人把手放開。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(22); const d = DEF[22], z = P('zgn'), m = P('mza'), a = P('adi'), j = P('jna'); d.film = {}; A.amb('train', .30); G.lt = [.56, .70, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, -.1]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await line('ao_22a', null, { gap: .4 });
    await face(s, a, 1.6, .9, .9); a.look = [0, .1]; a.feel = .6; await line('adi_22a', a, { gap: .5 }); a.feel = 0;
    await face(s, z, 1.6, .9, .9); await line('zgn_22a', z, { gap: .5 }); await face(s, m, 1.6, .9, .9); m.lidT = 1.1; m.look = [-.5, 0]; await line('mza_22a', m, { gap: .5 });
    await face(s, j, 1.6, .9, .9); j.look = [0, -.3]; await line('jna_22a', j, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['jna', 'zgn', 'mza', 'adi'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.24); p.puff(.9); snore(['cai', 'gan', 'bao', 'lun'][i], [60, 50, 55, 64][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.42); }
    await line('cpt_22a', null, { gap: .2 }); d.film = { bump: d.tt, shake: .5 }; await s.sleep(.5); d.film = { bump: d.tt, shake: .7, hold: [1, 0, 1] }; await s.sleep(.9); camTo({ z: 1.35, x: 0, y: -.14 }, 1.0); await line('me_22a', null, { gap: .3 }); await line('ao_22b', null, { gap: .4 }); d.film = { hold: [0, 0, 0] }; camTo({ z: 1, x: 0, y: 0 }, .8);
    if (!sv.t22) {
      await drill(22, [async (g, s) => {
        d.film = null; tip('頭彈起來，再落下<br><em>兩個人一起按住</em>，把手牽好'); const q = [note(g, 'hold', 0, 3.2, { d: 1.2, m: 59 }), note(g, 'hold', 1, 3.2, { d: 1.2, m: 66 }), note(g, 'hold', 2, 6.0, { d: 1.2, m: 62 }), note(g, 'hold', 3, 6.0, { d: 1.2, m: 69 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 14); await s.sleep(.3); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('再一次<br>兩根手指，<em>一邊一個</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t22 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const a = P('adi'), j = P('jna');
    d.film = { hold: [1, 1, 1], shake: .25 }; A.amb('train', .22); G.lt = [.66, .56, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } await s.sleep(1.1); sfx('chime3', .4, .9); await line('cpt_22c', null, { gap: .6 }); d.film = { hold: [1, 1, 1] };
    camTo({ z: 1.35, x: 0, y: -.14 }, 1.4); await s.sleep(1.2); await line('me_22b', null, { gap: .4 }); await line('ao_22c', null, { gap: .9 });
    awake(a, .1); a.lidT = .8; a.look = [.6, -.6]; { const o = where(a), u = where(j); camTo({ z: 1.55, x: (o.x + u.x) * .5, y: o.y * .55 }, 1.1); } await s.sleep(1.2); await line('jna_22b', j, { gap: .7 }); a.look = [.7, .1]; a.feel = .8; await line('adi_22b', a, { gap: .9 }); a.lidT = .3; await s.sleep(.6); a.wake = 0; a.lidT = 0; a.puff(.8); snore('lun', 64, { g: .6 }); await s.sleep(.9);
    camTo({ z: 1.0, x: 0, y: .02 }, 1.5); await s.sleep(.9); await line('me_22c', null, { gap: .3 }); await line('ao_22d', null, { gap: .4 }); await line('me_22d', null, { gap: .5 }); await line('ao_22e', null, { gap: 1.1 }); await line('ao_22f', null, { gap: 1.0 });
  },
};
