// 第十七關：夜航的船。每個人都說不會暈，燈一關就躺平；天亮才知道船沒開。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, slide, until, sv, save, pop, snore, sub, TX, say } = k;
    await main(17); const d = DEF[17]; d.film = 1; d.still = 1; A.amb('train', .4); G.lt = [.7, 1.05, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, .1); p.lidT = .9; } P('ao').lidT = .42;
    camSet({ z: 1.0 }); camTo({ z: 1.08, y: .02 }, 9); await s.sleep(.6);
    sfx('horn', .5, .7); await s.sleep(.9); sub('zhou', TX.zhou_s1[1]); { const v = say('zhou_s1'); await s.line(v.d + .4); } sub();
    await face(s, P('ao'), 1.7, .8, .9); await line('ao_17e');
    const h = P('hail'); await face(s, h, 1.7, .9, .9); h.mood = .6; await line('hail_17s', undefined, { gap: .15 }); h.wake = 0; h.lidT = 0; h.wT = 0; await s.sleep(.3); h.puff(1.1); snore('fan', 43, { g: .9 }); pop(h, 'hail', 1.2); await s.sleep(.8);
    await face(s, P('yuon'), 1.6, .8, .9); P('yuon').look = [.5, 0]; await line('yuon_s1'); P('yung').look = [-.5, 0]; await line('yung_s1', undefined, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .8); await s.sleep(.5); sfx('tock', .8); G.lt = [1.0, .12, 0]; await s.sleep(.6);
    for (const [i, id] of ['yuon', 'yung', 'ao'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; p.puff(1); snore(id, [55, 72, 69][i], { g: .8 }); pop(p, id, 1.1); await s.sleep(.5); }
    d.film = 0; d.still = 0; await line('me_17a', null, { gap: .4 });
    d.toss = -1; sfx('swish', .8, .5); await s.sleep(1.0); d.toss = 1; sfx('swish', .8, .5); await s.sleep(1.0); d.toss = null; for (const p of d.P) p.lidT = null;
    if (!sv.t17) {
      await drill(17, [async (g, s) => {
        sub('me', TX.me_17b[1], 3.4); say('me_17b'); tip('浪往哪邊倒<br>就往哪邊<em>一筆滑過去</em>');
g.SW = []; const q = [...slide(g, 3.2, 1), ...slide(g, 5.4, -1)]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 11);
        const ok = q.filter((n) => n.s === 1).length   >= 5; if (!ok) tip('再一次<br>從第一隻<em>滑到最後一隻</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t17 = 1; save(); tip();
    }
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, awake, up, sfx, shout, TX, say, sub } = k;
    d.still = 1; d.film = 1; A.amb('train', .3); G.lt = [0, 0, 1.05]; await s.sleep(1.0); sfx('horn', .7, .7); await s.sleep(.8);
    const h = P('hail'); up(h, .8); h.mood = 1; shout('到了！'); G.kick = .8; await line('hail_o1');
    for (const id of ['yuon', 'yung']) up(P(id), .6); await face(s, P('yuon'), 1.5, .7, .9); P('yuon').mood = 1; await line('yuon_o1');
    await face(s, P('yung'), 1.6, .6, .9); P('yung').look = [0, .5]; await line('yung_o1', undefined, { gap: .6 });
    const a = P('ao'); awake(a, 0); a.lidT = .42; await face(s, a, 1.7, .7, .9); await line('ao_17b', undefined, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .8); for (const p of d.P) p.look = [0, .6]; sfx('tick2', .8); sub('zhou', TX.zhou_o1[1]); { const v = say('zhou_o1'); await s.line(v.d + .5); } sub();
    for (const p of d.P) p.look = [0, 0]; await line('me_17c', null); sub('zhou', TX.zhou_o2[1]); { const v = say('zhou_o2'); await s.line(v.d + .6); } sub();
    // 海量的太太葬在島上
    await face(s, P('yuon'), 1.6, .7, .9); for (const q of d.P) { q.wT = 0; q.mood = .3; } P('yuon').look = [-.5, 0]; await line('yuon_17a', undefined, { gap: .5 }); await face(s, h, 1.8, .9, .9); h.look = [0, .25]; h.mood = .4; await line('hail_17b', undefined, { gap: .9 }); h.look = [0, 0]; await line('hail_17c', undefined, { gap: .9 });
    await face(s, a, 1.7, .9, .9); a.look = [0, -.3]; await line('ao_17f', undefined, { gap: .3 }); await line('me_17f', null, { gap: .2 }); a.look = [0, 0]; await line('ao_17g', undefined, { gap: .8 }); await line('me_17d', null, { gap: .2 }); await line('ao_17d', undefined, { gap: .2 }); await line('me_17e', null, { gap: .9 }); d.still = 0;
  },
};
