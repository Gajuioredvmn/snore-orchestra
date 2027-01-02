// 第六十九關：最年輕的也六十歲了，這是解散前最後一場。飛人接住搭檔，兩個人沒有放手，因為以後不用再接了。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, snore } = k;
    await main(69); const d = DEF[69], a = P('qxi'), b = P('sch'), c = P('bjx'), e = P('wlu'); d.film = {}; d.fly = -9; d.got = -9; A.amb('hall', .35); G.lt = [.15, .95, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .75; p.look = [0, -.1]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_69a', null, { gap: .4 }); await line('zju_69a', null, { gap: .5 }); await face(s, a, 1.5, .9, .8); await line('qxi_69a', a, { gap: .4 }); await face(s, b, 1.5, .9, .8); await line('sch_69a', b, { gap: .5 }); await line('me_69b', null, { gap: .3 }); await face(s, c, 1.5, .9, .8); await line('bjx_69a', c, { gap: .5 });
    b.lidT = .3; await s.sleep(.4); b.wake = 0; b.lidT = 0; b.puff(1); snore('nose', 45, { g: .6 }); await face(s, e, 1.5, .9, .8); e.look = [-.8, 0]; await line('wlu_69a', e, { gap: .5 }); await line('qxi_69b', a, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); for (const p of [a, c, e]) { p.wake = 0; p.lidT = 0; p.puff(.8); await s.sleep(.25); } G.lt = [.7, .4, 0];
    if (!sv.t69) {
      await drill(69, [async (g, s) => {
        d.film = { trap: 1 }; tip('空中飛人<br>按著，<em>一路滑到右邊</em>'); d.fly = -9; const q = k.slide(g, 2.8, 1, .22, [65, 69, 72, 77]); (async () => { await until(s, () => g.T > q[0].t - .25, 8); d.swing(1); })(); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('手指不要離開，<br><em>跟著他盪過去</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('盪到那邊，<em>中間兩個一起按</em><br>就是接住'); const q = [note(g, 'tap', 1, 2.8, { m: 65 }), note(g, 'tap', 2, 2.8, { m: 72 }), note(g, 'tap', 1, 4.4, { m: 65 }), note(g, 'tap', 2, 4.4, { m: 77 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('<em>兩隻手指</em>，同時'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t69 = 1; save(); tip();
    }
    d.film = null; d.fly = -9; d.got = -9;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, awake } = k; const a = P('qxi'), b = P('sch'), c = P('bjx'), e = P('wlu'), y = P('yhu'), f = P('fsh');
    d.film = { trap: 1, clap: 1 }; d.fly = -9; d.got = -9; G.lt = [.95, .1, 0]; A.amb('hall', .3); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.06, x: 0, y: .14 }, .1); await s.sleep(1.0); await line('me_69c', null, { gap: .5 }); d.swing(1); await s.sleep(2.4); await line('fsh_69a', null, { gap: .8 });
    G.lt = [.25, .85, 0]; d.film = { pair: 1, clap: 1 }; y.wake = f.wake = 1; y.lidT = f.lidT = .7; y.look = [.7, .1]; f.look = [-.7, 0]; camTo({ z: 1.4, x: 0, y: .02 }, .1); await s.sleep(1.6); d.film = { pair: 1 }; await line('yhu_69a', y, { gap: .5 }); await line('fsh_69b', f, { gap: .5 }); await line('yhu_69b', y, { gap: .7 }); await line('fsh_69c', f, { gap: 1.1 }); y.feel = f.feel = .6; y.lidT = f.lidT = .35; await s.sleep(1.2);
    camTo({ z: 1, x: 0, y: 0 }, 1.6); await line('me_69d', null, { gap: .9 }); awake(a, .1); a.lidT = .8; await face(s, a, 1.5, .9, .8); await line('qxi_69c', a, { gap: .4 }); await line('me_69e', null, { gap: .5 }); await line('qxi_69d', a, { gap: .8 }); sfx('buzz', .5); await s.sleep(.6); await line('jie_69r1', null, { gap: .9 });
  },
};
