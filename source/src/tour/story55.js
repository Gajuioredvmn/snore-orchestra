// 第五十五關：莫眠被笑過以後，第一次坐到台下。台上是他以前的助理焦響。演完全部小孩都睡著了，焦響以為搞砸了，只有莫眠很小聲地鼓掌。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(55); const d = DEF[55], a = P('jhu'), b = P('baby'), c = P('ji'), e = P('heh'), m = P('mo'), i_ = P('jie'), j = P('jxa'); d.film = {}; d.b0 = -9; d.cry = -9; A.amb('hall', .3); G.lt = [0, 1.0, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .9; p.look = [.2, 0]; p.feel = .2; } m.lidT = .85; m.feel = -.15; m.look = [0, -.1]; i_.lidT = .7; i_.look = [-.7, 0]; j.feel = -.5; j.look = [0, -.3]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await face(s, i_, 1.5, .9, .8); await line('jie_55a', i_, { gap: .4 }); await face(s, m, 1.5, .9, .7); await line('me_55a', m, { gap: .5 }); i_.feel = .3; await line('jie_55b', i_, { gap: .5 }); m.look = [-.1, -.6]; await s.sleep(.5); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('me_55b', m, { gap: .6 });
    await face(s, j, 1.5, .9, .9); j.look = [.2, 0]; await line('jxa_55a', j, { gap: .4 }); m.look = [.5, .1]; await line('me_55c', m, { gap: .5 }); await line('jxa_55b', j, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, .8); d.film = { conduct: 1 }; await s.sleep(.5);
    for (const [q, id] of ['heh', 'jhu', 'ji', 'baby'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.2); p.puff(.9); snore(['fan', 'lun', 'zhen', 'guo'][q], [55, 72, 67, 84][q], { g: .6 }); pop(p, id, 1.1); await s.sleep(.36); } j.feel = -.8; await line('jxa_55c', j, { gap: .5 });
    if (!sv.t55) {
      await drill(55, [async (g, s) => {
        d.film = null; tip('小聲的後面，是很大一聲<br>中間<em>兩指按住</em>，響完再放'); const q = [1, 2].map((l) => note(g, 'hold', l, 3.0, { d: 2.0, m: [67, 76][l - 1] })); let r = 0; await until(s, () => { d.cm = g.T > q[0].t - .2 && g.T < q[0].e + .1 ? 1 : 0; if (!r && g.T > q[0].t + 1.35) { r = 1; d.bang(d); } return q.every((n) => n.s && n.s !== 3); }, 10); d.cm = 0; const ok = q.every((n) => n.s === 1); if (!ok) { tip('太早放，她會嚇醒<br><em>按住，等線走完</em>'); d.cry = d.tt; sfx('cry2', .4, 1.1); } else sfx('gold', .4); await s.sleep(1.1); return ok;
      }, async (g, s) => {
        tip('平常就照旋律點<br>Do Do Mi Mi So So Mi'); const q = [[3, 72], [3, 72], [2, 76], [2, 76], [0, 79], [0, 79], [2, 76]].map(([l, p], i) => note(g, 'tap', l, 2.6 + i * .40, { m: p })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 5; if (!ok) tip('慢慢來，<em>一下一下</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t55 = 1; save(); tip();
    }
    d.film = null; d.cm = 0;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const b = P('baby'), m = P('mo'), i_ = P('jie'), j = P('jxa');
    d.film = {}; d.b0 = -9; d.cry = -9; G.lt = [0, .2, .8]; A.amb('hall', .22); for (const id of ['jhu', 'baby', 'ji', 'heh']) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.cT = 0; p.look = [0, 0]; } m.lidT = .85; m.feel = .1; m.look = [.4, 0]; i_.lidT = .6; i_.look = [0, -.1]; j.lidT = 1; j.feel = -.3; j.look = [0, 0]; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.6);
    await face(s, j, 1.5, .9, .8); await line('jxa_55d', j, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); d.film = { turn: 1 }; await s.sleep(1.8); await line('jxa_55e', j, { gap: .8 }); await face(s, m, 1.5, .9, 1.0); d.film = { turn: 1, clap: 1 }; for (let i = 0; i < 8; i++) { sfx('clap1', .16, 1.1); await s.sleep(.22); } m.feel = .5; await s.sleep(.4); d.film = { turn: 1 }; await line('jxa_55f', j, { gap: .5 }); await line('me_55d', m, { gap: .6 }); await line('me_55e', m, { gap: .8 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); d.film = {}; await s.sleep(1.2); j.feel = -.1; await face(s, j, 1.5, .9, .9); await line('jxa_55g', j, { gap: .6 }); await line('me_55f', m, { gap: .8 }); j.feel = .5; camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('jie_55c', i_, { gap: .3 }); d.film = { clap: 1, clapJ: 1 }; for (let i = 0; i < 10; i++) { sfx('clap1', .12, 1.15); await s.sleep(.2); } d.film = {}; await s.sleep(.6); await line('me_55g', null, { gap: .3 }); sfx('paper', .6, 1); await line('jie_55d', null, { gap: .9 });
  },
};
