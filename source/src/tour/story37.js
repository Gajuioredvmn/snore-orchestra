// 第三十七關：新人累到睡在主桌。海量替他們擋酒，說：「讓他們睡。以後，很久沒得睡。」
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(37); const d = DEF[37], a = P('hail'), b = P('yuon'), c = P('yung'), e = P('mos'), m = d.M; d.film = { dish: 0, fan: 1.95, keep: 1 }; A.amb('cine', .35); G.lt = [.10, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, 0]; } m.look = [0, -.1]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(.9); await line('ao_37a', null, { gap: .4 }); await face(s, b, 1.5, .9, .9); b.feel = .8; await line('yuon_37a', b, { gap: .3 }); await face(s, c, 1.5, .9, .6); c.look = [-.8, .2]; await line('yung_37a', c, { gap: .5 }); await face(s, e, 1.5, .9, .7); await line('mos_37a', e, { gap: .4 }); await face(s, a, 1.5, .9, .7); await line('hail_37a', a, { gap: .5 });
    camTo({ z: 1.3, x: -.14, y: .20 }, 1.4); await s.sleep(.8); d.film = { dish: 0, fan: 1.95, talk: 1 }; await line('mew_37a', m, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.2); await line('ao_37b', null, { gap: .4 }); G.lt = [.42, .74, 0]; for (const [i, id] of ['yung', 'yuon', 'mos', 'hail'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['guo', 'lai', 'zhen', 'fan'][i], [72, 60, 64, 45][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.42); } await line('ao_37c', null, { gap: .5 });
    if (!sv.t37) {
      await drill(37, [async (g, s) => {
        d.film = { dish: 0, fan: 0 }; tip('菜來了<br><em>一直點，越快越好</em>'); const q = note(g, 'mash', 9, 3.2, { len: 2.0, need: 7, m: 72 }); s.sleep(3.2).then(() => { d.sv = d.tt; }); await until(s, () => q.s === 1 || q.s === 2, 9); const ok = q.s === 1; d.film = { dish: 1, fan: -1.95 }; if (!ok) tip('再一次<br>兩根手指輪流點，比較快'); else sfx('gold', .5); await s.sleep(1.1); return ok;
      }, async (g, s) => {
        d.film = { dish: 1, fan: -1.95, talk: 1 }; tip('講完一段了<br><em>兩根手指一起</em>，鼓掌'); let ok = 0; for (let i = 0; i < 2; i++) { const q = [[0, 3], [1, 2]][i].map((l, j) => note(g, 'tap', l, 2.6, { m: [55, 64][j] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 6); if (q.every((n) => n.s === 1)) { ok++; d.cp = d.tt; sfx('clap1', .4, 1); } await s.sleep(.6); } if (!ok) tip('左邊一指，右邊一指，<em>同時按</em>'); return ok >= 1;
      }]); sv.t37 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('hail'), e = P('mos'), m = d.M, f = d.F;
    G.lt = [.50, .66, 0]; A.amb('cine', .25); d.film = { dish: 4, fan: 1.95, talk: 1 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.25, x: -.10, y: .18 }, .1); await s.sleep(.9); await line('mew_37e', m, { gap: .5 }); d.film = { dish: 4, fan: 1.95, keep: 1 }; m.look = [.3, -.7]; m.feel = 0; await s.sleep(1.2); camTo({ z: 1.35, x: 0, y: .02 }, 1.5); await s.sleep(1.2); snore('guo', 72, { g: .35 }); await line('me_37b', null, { gap: .5 }); awake(a, .15); a.lidT = .6; a.look = [.8, 0]; await line('hail_37b', a, { gap: .8 });
    d.film = { dish: 4, fan: .25, keep: 1 }; camTo({ z: 1.08, x: 0, y: .05 }, 1.3); await s.sleep(1.9); await line('fan_37a', f, { gap: .5 }); d.film = { dish: 4, fan: -1.95, keep: 1 }; await line('ao_37d', null, { gap: .3 }); await line('hail_37c', a, { gap: .3 }); a.wake = 0; a.lidT = 0; a.look = [0, 0]; a.puff(.9); snore('fan', 45, { g: .6 }); pop(a, 'hail', 1.1); await s.sleep(1.3);
    awake(e, .1); e.lidT = .8; await face(s, e, 1.5, .9, .9); await line('mos_37b', e, { gap: .5 }); await line('me_37c', null, { gap: 1.0 });
  },
};
