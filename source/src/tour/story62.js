// 第六十二關：小朋友裝睡等聖誕老人，結果聖誕老人（嚴肅）坐下來先睡著了。最小的那個下床，把自己的被子分他一半。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(62); const d = DEF[62], a = P('zxg'), b = P('zhs'), c = P('ydd'), e = P('wlo'), y = P('san'), n = P('sin'); d.film = {}; d.hee = -9; d.pk = -1; A.amb('clinic', .25); G.lt = [.1, 1.0, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .95; p.look = [0, .05]; p.feel = .4; } y.wake = 1; y.lidT = .9; y.look = [0, -.1]; n.feel = .3; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await line('me_62a', null, { gap: .4 }); await face(s, y, 1.5, .9, .9); await line('yan_62a', y, { gap: .4 }); await face(s, b, 1.5, .9, .7); b.look = [.5, .3]; await line('zhs_62a', b, { gap: .3 }); await line('yan_62b', y, { gap: .5 }); await face(s, n, 1.5, .9, .8); await line('sin_62a', n, { gap: .6 });
    for (const p of [a, b, c, e]) { p.lidT = 0; p.feel = 0; p.look = [0, 0]; } G.lt = [.85, .25, 0]; camTo({ z: 1, x: 0, y: 0 }, 1.0); await s.sleep(.7); await face(s, c, 1.6, .9, .8); c.lidT = .35; c.look = [-.8, .2]; await s.sleep(.8); await line('ydd_62a', c, { gap: .2 }); await line('wlo_62a', e, { gap: .6 }); c.lidT = 0; await face(s, y, 1.5, .9, .8); await line('yan_62c', y, { gap: .5 }); y.lidT = .4; await s.sleep(.7); y.wake = 0; y.lidT = 0; y.puff(1); snore('yan', 45, { g: .6 }); pop(y, 'san', 1.2); await s.sleep(1.2); camTo({ z: 1, x: 0, y: 0 }, 1.0);
    for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; } await line('sin_62b', n, { gap: .5 });
    if (!sv.t62) {
      await drill(62, [async (g, s) => {
        d.film = null; const t0 = g.T + 1.2; g.haz = [{ b0: 0, b1: 0, l: 2, t0: (g.t < -5 ? A.songT() : g.t) + 1.2, t1: (g.t < -5 ? A.songT() : g.t) + 6.2, c: 0 }]; tip('眼睛開一條縫的，是裝睡<br><em>不要點他</em>，點另外三個'); const q = [0, 1, 3, 1, 0, 3].map((l, i) => note(g, 'tap', l, 2.8 + i * .55, { m: [70, 74, 58, 77, 70, 65][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; g.haz = []; if (!ok) tip('跳過偷看的那個，<em>點真的睡著的</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        g.haz = []; tip('他真的睡著了<br>長的音，<em>按住</em>'); const q = [note(g, 'hold', 2, 2.8, { d: 1.6, m: 77 }), note(g, 'hold', 1, 5.0, { d: 1.6, m: 74 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 11); const ok = q.every((n) => n.s === 1); if (!ok) tip('按到<em>線的尾巴</em>再放'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t62 = 1; save(); tip();
    }
    d.film = null; d.pk = -1;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('zxg'), b = P('zhs'), c = P('ydd'), e = P('wlo'), y = P('san'), n = P('sin');
    d.film = {}; d.hee = -9; d.pk = -1; G.lt = [.95, .15, 0]; A.amb('clinic', .18); for (const p of [a, b, c, e, y]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.sT = 0; p.wT = 0; p.look = [0, 0]; } n.lidT = .75; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.8); y.puff(.9); snore('yan', 45, { g: .5 }); await s.sleep(1.5);
    awake(c, .1); c.lidT = .9; await face(s, c, 1.6, .9, .9); c.look = [-.9, .2]; await s.sleep(.9); await line('ydd_62b', c, { gap: .3 }); await line('ydd_62c', c, { gap: .7 }); G.lt = [0, 0, 0]; sfx('foot0', .3, 1.5); await s.sleep(.35); sfx('foot1', .3, 1.5); await s.sleep(.35); sfx('paper', .4, .8); d.film = { share: 1 }; camTo({ z: 1, x: 0, y: 0 }, .1); await s.sleep(.6); G.lt = [.95, .2, 0]; c.look = [-.6, .3]; await s.sleep(1.3);
    camTo({ z: 1.5, x: 0, y: -.04 }, 1.6); await line('ydd_62d', c, { gap: .8 }); c.wake = 0; c.lidT = 0; c.look = [0, 0]; c.puff(.8); snore('guo', 86, { g: .4 }); await s.sleep(1.4); camTo({ z: 1, x: 0, y: 0 }, 1.3); await line('me_62b', null, { gap: .5 }); await face(s, n, 1.5, .9, .9); n.look = [.6, -.2]; await line('sin_62c', n, { gap: .8 });
    G.lt = [.1, .1, .8]; await s.sleep(.8); awake(a, .1); a.lidT = .9; camTo({ z: 1, x: 0, y: 0 }, .8); await face(s, a, 1.5, .9, .9); await line('zxg_62a', a, { gap: .4 }); await line('zxg_62b', a, { gap: .5 }); await line('me_62c', null, { gap: .3 }); await line('zxg_62c', a, { gap: .7 }); await line('ao_62a', null, { gap: .9 });
  },
};
