// 第七十七關：敖葉最後一個大夜班。以前都是她等媽媽開門，今天換媽媽坐在窗邊等她。店裡的客人起來幫忙顧店，她在晚上睡著了。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(77); const d = DEF[77], a = P('jca'), c = P('jia'), y = P('ao'); d.film = { here: [1, 0, 1, 0], ao: 1 }; d.here = [1, 0, 1, 0]; A.amb('store', .5); G.lt = [.25, .85, 0]; G.li = [...G.lt];
    for (const p of [a, c]) { awake(p, 0); p.lidT = .6; p.look = [0, -.2]; } awake(y, 0); y.lidT = .7; y.look = [0, 0]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_77a', null, { gap: .5 }); await face(s, y, 1.45, .9, .8); await line('ao_77a', y, { gap: .4 }); await line('me_77b', null, { gap: .4 }); y.look = [-.3, -.3]; await line('ao_77b', y, { gap: .5 }); await face(s, c, 1.5, .9, .8); c.look = [-.4, .3]; await line('jia_77a', c, { gap: .5 }); await face(s, a, 1.5, .9, .8); await line('jca_77a', a, { gap: .4 }); await face(s, y, 1.45, .9, .8); y.look = [0, -.1]; await line('ao_77c', y, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); d.film.door = 1; d.ring(false); await s.sleep(.9); d.film.door = 0; y.lidT = 1; await line('ao_77d', y, { gap: .4 }); for (const p of [a, c]) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.7); await s.sleep(.3); } G.lt = [.35, .75, 0];
    if (!sv.t77) {
      await drill(77, [async (g, s) => {
        d.film = null; tip('門一開，鈴就會叫<br><em>按住，到「放！」</em>'); const q = [note(g, 'hold', 2, 3.0, { m: 69, len: 1.5 }), note(g, 'hold', 0, 5.6, { m: 62, len: 1.5 })]; let i = 0; await until(s, () => { if (i < 2) { g.bellT = q[i].t; if (g.t > q[i].t + .15) { d.ring(q[i].s === 1 || q[i].s === 3); i++; } } return q.every((n) => n.s === 1 || n.s === 2); }, 11); const ok = q.filter((n) => n.s === 1).length >= 1; if (!ok) tip('手指放著，<em>等它響完</em>'); else sfx('gold', .4); await s.sleep(.9); g.bellT = 0; return ok;
      }]); sv.t77 = 1; save(); tip();
    }
    d.film = null; d.here = [1, 0, 1, 0];
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, camSet, face, sfx, snore, awake, black } = k; const a = P('jca'), b = P('lia'), c = P('jia'), e = P('man'), y = P('ao'), j = P('jis'), z = P('aos');
    const F = d.film = { here: [1, 1, 1, 1], ao: 1 }; G.lt = [.8, .3, 0]; A.amb('store', .4); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } awake(y, 0); y.lidT = .35; y.look = [0, -.3]; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(.9);
    await face(s, e, 1.45, .9, .9); awake(e, .1); e.lidT = .7; await line('man_77a', e, { gap: .4 }); e.look = [-.6, .3]; await line('ao_77e', y, { gap: .4 }); await line('man_77b', e, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); y.look = [.5, -.2]; y.lidT = .5; await face(s, c, 1.45, .9, .8); awake(c, .1); c.lidT = .8; c.look = [-.3, .2]; await line('jia_77b', c, { gap: .4 }); await face(s, a, 1.45, .9, .8); awake(a, .1); a.lidT = .8; await line('jca_77b', a, { gap: .4 }); await face(s, b, 1.45, .9, .8); awake(b, .1); b.lidT = .8; await line('lia_77a', b, { gap: .7 });
    await face(s, e, 1.5, .9, .9); e.lidT = .85; e.look = [-.6, .3]; await line('man_77c', e, { gap: .7 }); await face(s, y, 1.5, .9, .9); y.lidT = .7; await line('ao_77f', y, { gap: .6 }); await face(s, e, 1.5, .9, .9); e.feel = .5; await line('man_77d', e, { gap: .9 });
    await black(true, .5); F.swap = 1; awake(j, 0); j.lidT = .9; j.look = [0, -.1]; awake(z, 0); z.lidT = .35; z.look = [0, -.3]; e.look = [-.8, 0]; a.look = [.5, 0]; b.look = [.3, -.2]; camTo({ z: 1, x: 0, y: .02 }, .1); await s.sleep(.3); await black(false, .6); await s.sleep(.8);
    await face(s, z, 1.55, .95, 1.1); z.lidT = .22; await s.sleep(1.1); z.lidT = .10; await s.sleep(.7); z.wake = 0; z.lidT = 0; z.look = [0, 0]; z.puff(.5); await s.sleep(.6); snore('ao', 67, { g: .13, pan: .1 }); await s.sleep(1.5); snore('ao', 67, { g: .13, pan: .1 }); await s.sleep(1.2);
    await line('me_77c', null, { gap: .6 }); await face(s, e, 1.5, .9, .9); e.lidT = .65; await line('man_77e', e, { gap: .8 }); camTo({ z: 1, x: 0, y: .03 }, 1.4); F.door = 1; d.ring(true); await s.sleep(.5); await line('jia_77c', j, { gap: .6 }); F.door = 0; await line('ao_77g', z, { gap: .9 }); sfx('peg', .2); await line('fan_77r1', null, { gap: .5 }); await line('me_77d', null, { gap: .9 });
  },
};
