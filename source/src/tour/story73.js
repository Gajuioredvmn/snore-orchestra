// 第七十三關（第十章開頭）：莫眠回老家，遇到颱風停電，全家擠在客廳。電來了，電視自己打開，只有莫吵沒醒，手裡握著手機。他每天都等到三點。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(73); const d = DEF[73], a = P('nai'), b = P('ba'), c = P('ma'), e = P('jie'), y = P('dog'); d.film = { calm: 1 }; d.fl = -9; A.amb('wind', .5); G.lt = [0, 0, 1]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .85; p.look = [0, -.05]; } y.wake = 1; y.lidT = .8; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_73a', null, { gap: .4 }); await face(s, c, 1.5, .9, .8); await line('ma_73a', c, { gap: .4 }); await face(s, b, 1.5, .9, .8); await line('ba_73a', b, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, .8); await s.sleep(.3);
    d.film = {}; d.zap(.9); sfx('tick', .7); G.lt = [.92, .05, 0]; A.amb('wind', .9); for (const p of [a, b, c, e]) { p.lidT = 1; p.look = [0, .4]; } y.lidT = 1; await s.sleep(1.7); await line('jie_73a', e, { gap: .4 }); await face(s, a, 1.5, .9, .8); await line('nai_73a', a, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('ma_73b', c, { gap: .6 });
    for (const p of [a, c, e, b]) { p.lidT = .3; await s.sleep(.3); p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.8); } y.wake = 0; y.lidT = 0; await s.sleep(.4);
    if (!sv.t73) {
      await drill(73, [async (g, s) => {
        d.film = {}; tip('閃電一亮<br><em>兩個一起按</em>'); const T_ = g.T, q = [[0, 3], [1, 2], [0, 3]].flatMap((L, i) => L.map((l) => note(g, 'tap', l, 2.8 + i * 1.3, { m: 62 + l * 5 }))); let n = 0; await until(s, () => { if (n < 3 && g.T > q[n * 2].t - .02) { n++; d.zap(.45); } return q.every((n) => n.s === 1 || n.s === 2); }, 10); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('<em>亮的那一下</em>，兩隻手指一起'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }]); sv.t73 = 1; save(); tip();
    }
    d.film = null; d.fk = -1;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('nai'), b = P('ba'), c = P('ma'), e = P('jie'), y = P('dog');
    d.film = { calm: 1 }; d.fl = -9; G.lt = [.95, 0, 0]; A.amb('wind', .2); for (const p of [a, b, c, e, y]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.2); b.puff(1); snore('ba', 45, { g: .5 }); await s.sleep(1.6);
    sfx('tick', .8); G.lt = [0, 0, 1]; await s.sleep(.3); A.play && 0; sfx('ui2', .5); for (const p of [a, c, e]) { awake(p, .05); p.lidT = 1; p.look = [0, 0]; } y.wake = 1; y.lidT = 1; await line('news_73r1', null, { gap: .5 }); await line('ma_73c', c, { gap: .4 }); await line('jie_73b', e, { gap: .7 }); await face(s, b, 1.55, .9, .9); b.puff(1); snore('ba', 45, { g: .6 }); await s.sleep(1.7); await line('me_73b', null, { gap: .5 }); e.look = [-.9, -.3]; c.look = [-.9, -.3];
    camTo({ z: 1.35, x: -.02, y: .0 }, 1.4); await line('ma_73d', c, { gap: .4 }); c.feel = .3; await line('ma_73e', c, { gap: .5 }); await line('ma_73f', c, { gap: 1.0 }); await line('me_73c', null, { gap: .5 }); await line('ma_73g', c, { gap: 1.0 }); await line('me_73d', null, { gap: 1.2 });
    camTo({ z: 1, x: 0, y: 0 }, 1.6); sfx('buzz', .4); await s.sleep(.6); b.wake = 1; b.lidT = .9; b.look = [.1, -.6]; await s.sleep(.3); await line('ba_73b', b, { gap: .5 }); await line('me_73e', null, { gap: .5 }); await line('yuon_73r1', null, { gap: .9 });
  },
};
