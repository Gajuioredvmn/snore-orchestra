// 第五十九關：做香片，茶和茉莉花要整晚翻，一家人輪流睡。輪到爸爸叫兒子起來接班，他看了看兒子，自己又翻了一輪。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(59); const d = DEF[59], a = P('wlg'), b = P('tgy'), c = P('bzg'), e = P('wya'); d.film = {}; d.t0 = d.s0 = -9; A.amb('hut', .35); G.lt = [.15, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, -.3]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await line('me_59a', null, { gap: .4 }); await face(s, a, 1.5, .9, .8); a.look = [0, 0]; await line('wlg_59a', a, { gap: .4 }); await face(s, c, 1.5, .9, .8); await line('bzg_59a', c, { gap: .5 }); await line('ao_59a', null, { gap: .3 }); await face(s, b, 1.5, .9, .7); await line('tgy_59a', b, { gap: .5 }); await face(s, e, 1.5, .9, .8); e.look = [-.6, 0]; await line('wya_59a', e, { gap: .4 }); a.look = [.9, 0]; await line('wlg_59b', a, { gap: .7 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); G.lt = [.45, .65, 0];
    for (const [i, id] of ['bzg', 'wya', 'wlg'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['gan', 'lun', 'bao'][i], [60, 76, 48][i], { g: .65 }); pop(p, id, 1.1); await s.sleep(.42); } b.lidT = .55; b.look = [0, -.7]; d.film = { up: 1 }; await line('ao_59b', null, { gap: .4 });
    if (!sv.t59) {
      await drill(59, [async (g, s) => {
        d.film = null; d.mw = 1; tip('媽媽醒著翻茶，她不打呼<br>點<em>另外三個</em>'); const q = [0, 2, 3, 2, 0, 3].map((l, i) => note(g, 'tap', l, 2.8 + i * .5, { m: [60, 64, 76, 67, 60, 79][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('跳過媽媽，<em>慢慢點</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        d.mw = 1; tip('換班的時候翻茶<br><em>往右滑，再往左滑</em>'); const q = [...k.slide(g, 2.8, 1, .22, [60, 64, 67, 72]), ...k.slide(g, 4.1, -1, .22, [72, 67, 64, 60])]; let r = 0; await until(s, () => { if (!r && g.T > q[0].t) { r = 1; d.turn(d); } if (r === 1 && g.T > 5.2) { r = 2; d.mw = 2; d.s0 = d.tt; } return q.every((n) => n.s === 1 || n.s === 2); }, 10); const ok = q.filter((n) => n.s === 1).length >= 6; if (!ok) tip('滑到底，<em>馬上滑回來</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t59 = 1; save(); tip();
    }
    d.film = null; d.mw = -1; d.aw = -2;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('wlg'), b = P('tgy'), c = P('bzg'), e = P('wya');
    d.film = {}; d.t0 = d.s0 = -9; G.lt = [0, .15, .85]; A.amb('hut', .25); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.8); awake(e, .1); e.lidT = .9; await face(s, e, 1.5, .9, .9); await line('wya_59b', e, { gap: .3 }); e.look = [0, -.6]; await s.sleep(.5); await line('wya_59c', e, { gap: .6 });
    awake(c, .1); c.lidT = .7; await face(s, c, 1.5, .9, .9); c.look = [0, -.6]; await line('bzg_59b', c, { gap: .6 }); await line('bzg_59c', c, { gap: .8 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); e.look = [-.9, 0]; await s.sleep(.8); await line('wya_59d', e, { gap: .6 }); await face(s, a, 1.5, .9, 1.0); a.puff(.8); snore('bao', 48, { g: .5 }); await s.sleep(1.3); awake(b, .1); b.lidT = .6; await line('tgy_59b', b, { gap: .9 });
    await face(s, e, 1.5, .9, 1.0); e.look = [0, -.7]; e.feel = .2; d.film = { up: 3 }; await s.sleep(.8); await line('wya_59e', e, { gap: 1.0 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('me_59b', null, { gap: .6 }); await line('ao_59c', null, { gap: .5 }); await line('ao_59d', null, { gap: .9 }); await line('tgy_59c', b, { gap: .8 });
  },
};
