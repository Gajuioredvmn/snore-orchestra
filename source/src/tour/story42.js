// 第四十二關：海獺牽手睡覺，怕漂走。閉館了，玻璃上還有一對老夫妻。先生忘了太太叫什麼，可是手不能放。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(42); const d = DEF[42]; d.film = { gap: [0, 0] }; d.rf = 0; d.wk = 0; A.amb('river', .30); G.lt = [.20, .95, 0]; G.li = [...G.lt]; for (const p of d.P) { p.wake = 0; p.lidT = 0; }
    camSet({ z: 1.0 }); camTo({ z: 1.06, y: -.06 }, 8); await s.sleep(.9); await line('ao_42a', null, { gap: .5 }); await line('bgn_42a', null, { gap: .5 }); await line('me_42a', null, { gap: .4 });
    for (const [i, id] of ['lng', 'bbe', 'xsh', 'hye'].entries()) { const p = P(id); p.puff(.9); snore(['bao', 'mi', 'zhen', 'lun'][i], [72, 76, 64, 57][i], { g: .6 }); pop(p, id, 1.1); await s.sleep(.62); }
    camTo({ z: 1.75, x: -.13, y: -.07 }, 1.3); await s.sleep(1.2); await line('ao_42b', null, { gap: .5 }); await line('bgn_42b', null, { gap: .5 });
    d.film.gap = [1.2, 0]; await s.sleep(1.3); await line('me_42b', null, { gap: .3 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('bgn_42c', null, { gap: .3 }); d.film.gap = [0, 0]; await s.sleep(.5);
    if (!sv.t42) {
      await drill(42, [async (g, s) => {
        d.film = null; tip('一隻一根手指<br><em>兩隻一起按住，不要放</em>'); const q = [0, 1].map((l) => note(g, 'hold', l, 3.2, { d: 1.7, m: [60, 69][l] })); await until(s, () => q.every((n) => n.s && g.T > n.e + .15), 9); const ok = q.every((n) => n.s === 1); if (!ok) tip('兩根手指<em>同時</em>放下去<br>長條走完再放開'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('換右邊這一對<br><em>看到分開，先準備</em>'); const q = [2, 3].map((l, j) => note(g, 'hold', l, 3.0, { d: 1.7, m: [64, 57][j] })); await until(s, () => q.every((n) => n.s && g.T > n.e + .15), 9); const ok = q.every((n) => n.s === 1); if (!ok) tip('再一次<br>右邊兩隻，<em>一起</em>按住'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t42 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, sfx, snore } = k;
    d.film = { gap: [0, 0] }; d.rf = 0; d.wk = 0; G.lt = [.40, .80, 0]; A.amb('river', .24); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1, x: 0, y: 0 }, .1); await s.sleep(1.1); await line('bgn_42d', null, { gap: .3 });
    for (const [a, b] of [[.55, .55], [.75, .25], [.85, 0]]) { sfx('tock', .55, .8); G.lt = [a, b, 0]; await s.sleep(.75); }
    camTo({ z: 1.22, x: 0, y: -.17 }, 2.2); const t0 = d.tt; for (let i = 0; i < 24; i++) { d.rf = .78 * (i + 1) / 24; await s.sleep(.07); } await line('me_42c', null, { gap: .5 }); await line('bgn_42e', null, { gap: .9 });
    camTo({ z: 1.75, x: 0, y: -.17 }, 2.4); d.wk = 1; await s.sleep(.5); await line('hji_42a', null, { gap: .6 }); await line('ao_42d', null, { gap: .9 }); await line('hji_42b', null, { gap: .8 }); await line('hji_42c', null, { gap: .7 }); await line('hji_42d', null, { gap: 1.3 });
    d.wk = 0; await s.sleep(.6); snore('lun', 50, { g: .5 }); await s.sleep(1.0); snore('mi', 62, { g: .4 }); await s.sleep(1.5);
    camTo({ z: 1.0, x: 0, y: 0 }, 2.4); await s.sleep(.8); await line('bgn_42f', null, { gap: .5 }); await line('me_42d', null, { gap: .4 }); await line('bgn_42g', null, { gap: .5 }); await line('ao_42e', null, { gap: .9 });
    sfx('tock', .5, .7); G.lt = [.55, 0, 0]; await s.sleep(1.5);
  },
};
