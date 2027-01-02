// 第六十七關：教堂借他們排練。神父在告解亭裡等人，先睡著了。大家一個一個回來。最後程報來告解，說他開會都在睡。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, snore } = k;
    await main(67); const d = DEF[67], a = P('ttg'); d.film = {}; d.here = [1, 0, 0, 0]; d.jt = [-9, -9, -9, -9]; A.amb('hall', .35); G.lt = [.15, .95, 0]; G.li = [...G.lt]; awake(a, 0); a.lidT = .85; a.look = [.2, 0]; a.feel = .4; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_67a', null, { gap: .4 }); await face(s, a, 1.5, .9, .9); await line('ttg_67a', a, { gap: .4 }); await line('me_67b', null, { gap: .3 }); await line('ttg_67b', a, { gap: .4 }); await line('ttg_67c', a, { gap: .5 }); a.lidT = .35; await s.sleep(.8); a.wake = 0; a.lidT = 0; a.feel = 0; a.puff(1); snore('low', 43, { g: .7 }); await s.sleep(1.1); camTo({ z: 1, x: 0, y: 0 }, 1.2); await line('me_67c', null, { gap: .4 }); await line('ao_67a', null, { gap: .5 }); G.lt = [.75, .35, 0]; await s.sleep(.5);
    if (!sv.t67) {
      await drill(67, [async (g, s) => {
        d.film = null; tip('先只有神父一個<br>短的點，<em>長的按住</em>'); const q = [note(g, 'tap', 0, 2.6, { m: 81 }), note(g, 'hold', 0, 3.1, { d: 1.0, m: 81 }), note(g, 'tap', 0, 4.7, { m: 77 }), note(g, 'hold', 0, 5.3, { d: 1.1, m: 74 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 11); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('點、<em>按住</em>，點、<em>按住</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        d.here = [1, 0, 0, 0]; tip('門一開，<em>多一個人，多一道</em>'); const q = [0, 1, 0, 1, 0, 1].map((l, i) => note(g, 'tap', l, 2.8 + i * .5, { m: l ? 74 : 69 })); await s.sleep(1.2); d.come(1); sfx('door', .45); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; d.P[1].wake = 0; d.P[1].lidT = 0; if (!ok) tip('神父、范統，<em>輪流點</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t67 = 1; save(); tip();
    }
    d.film = null; d.here = [1, 0, 0, 0]; d.jt = [-9, -9, -9, -9];
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('ttg');
    d.here = [1, 1, 1, 1]; d.film = {}; G.lt = [.1, .25, .8]; A.amb('hall', .2); for (let i = 0; i < 4; i++) { const p = d.P[i]; p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .05 }, .1); a.puff(1); snore('low', 43, { g: .5 }); await s.sleep(1.8);
    sfx('foot0', .4); await s.sleep(.45); sfx('foot1', .4); await s.sleep(.45); sfx('foot0', .4); await s.sleep(.4); sfx('curtain', .5); camTo({ z: 1.5, x: -.34, y: -.02 }, 1.6); await s.sleep(1.2); await line('cheng_67a', null, { gap: .6 }); await line('cheng_67b', null, { gap: .5 }); await line('cheng_67c', null, { gap: .6 }); await line('cheng_67d', null, { gap: 1.4 });
    await line('cheng_67e', null, { gap: .9 }); a.puff(1); snore('low', 41, { g: .8 }); await s.sleep(2.0); await line('cheng_67f', null, { gap: .5 }); await line('cheng_67g', null, { gap: .9 }); awake(a, .1); a.lidT = .7; a.look = [-.6, 0]; await s.sleep(.5); await line('ttg_67d', a, { gap: .4 }); await line('cheng_67h', null, { gap: .3 }); a.feel = .5; await line('ttg_67e', a, { gap: .9 });
    camTo({ z: 1, x: 0, y: 0 }, 1.5); await s.sleep(.5); await line('zju_67a', null, { gap: .9 });
  },
};
