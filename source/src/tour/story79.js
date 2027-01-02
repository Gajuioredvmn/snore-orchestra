// 第七十九關：深夜電台，一區一區睡著。節目結束，沒有人在聽了。窗外只剩一棟還亮著，是莫眠當年那間音樂廳。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(79); const d = DEF[79], a = P('kai'), b = P('hail'), c = P('dai'), e = P('shr'), h = P('mkf'); d.film = { host: 1 }; A.amb('lib', .2); G.lt = [.15, .95, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .65; p.look = [0, -.1]; } awake(h, .2); h.lidT = .9; h.look = [0, 0]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(.9);
    await line('mkf_79r1', null, { gap: .4 }); await line('me_79a', null, { gap: .5 }); await face(s, h, 1.45, .9, .8); await line('mkf_79a', h, { gap: .3 }); await line('mkf_79b', h, { gap: .6 });
    await face(s, a, 1.45, .9, .7); await line('kai_79a', a, { gap: .3 }); await face(s, b, 1.45, .9, .7); await line('hail_79a', b, { gap: .3 }); await face(s, c, 1.45, .9, .7); await line('dai_79a', c, { gap: .3 }); await face(s, e, 1.45, .9, .7); e.look = [0, .1]; await line('shr_79a', e, { gap: .7 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('me_79b', null, { gap: .4 }); for (const p of [c, a, b, e]) { p.lidT = .3; await s.sleep(.2); p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.7); } G.lt = [.3, .85, 0];
    if (!sv.t79) {
      await drill(79, [async (g, s) => {
        d.film = null; tip('一手<em>按住長音</em>不要放<br>另一手，<em>照著點</em>'); const q = [note(g, 'hold', 3, 2.8, { m: 74, len: 3.6 }), ...[[0, 62], [1, 66], [0, 64], [1, 62]].map(([l, m], i) => note(g, 'tap', l, 3.6 + i * .7, { m }))]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('右手<em>先按著</em>，左手再點'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t79 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('kai'), b = P('hail'), c = P('dai'), e = P('shr'), h = P('mkf');
    const F = d.film = { host: 1, cr: 1 }; d.cr = 1; d.on.forEach((v, i) => d.area(i, 1)); G.lt = [1, 0, 0]; A.amb('lib', .15); for (const p of [a, b, c, e, h]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(.8); snore('hail', 50, { g: .22 }); await s.sleep(1.3);
    await face(s, h, 1.45, .9, .9); awake(h, .1); h.lidT = .55; await line('mkf_79d', h, { gap: 1.2 }); h.look = [-.5, .1]; await s.sleep(.5); h.look = [.5, .1]; await s.sleep(.6); h.look = [0, 0]; h.feel = .6; await line('mkf_79e', h, { gap: .6 }); h.lidT = .2; await s.sleep(.5); h.wake = 0; h.lidT = 0; h.feel = 0; h.puff(.8); snore('mkf', 55, { g: .25 }); await s.sleep(1.0);
    camTo({ z: 1.6, x: .24, y: .27 }, 2.4); await line('ao_79a', null, { gap: .6 }); await line('me_79c', null, { gap: .9 }); await line('ao_79b', null, { gap: .5 }); camTo({ z: 2.4, x: .25, y: .215 }, 3.0); await line('me_79d', null, { gap: .9 }); await line('ao_79c', null, { gap: .6 }); await line('me_79e', null, { gap: 1.4 });
  },
};
