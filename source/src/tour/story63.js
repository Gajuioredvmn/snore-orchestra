// 第六十三關：莫眠把卡片帶上山。甄高一個人守著氣象站；動物從雪裡走進來，靠著爐子睡。報完天氣，他多問了一句。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, snore } = k;
    await main(63); const d = DEF[63], a = P('zhg'), b = P('lum'), c = P('zgo'), e = P('hxs'); d.film = { deg: 0 }; A.amb('wind', .7); G.lt = [.2, .95, 0]; G.li = [...G.lt];
    for (const p of [b, c, e]) { p.wake = 0; p.lidT = 0; } awake(a, 0); a.lidT = .85; a.look = [0, .1]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_63a', null, { gap: .4 }); sfx('knock', .5); await s.sleep(.5); await face(s, a, 1.5, .9, .8); a.look = [.3, .5]; await line('zhg_63a', a, { gap: .5 }); await line('me_63b', null, { gap: .4 }); sfx('paper', .5); a.look = [0, -.6]; await s.sleep(.8); await line('zhg_63b', a, { gap: .9 });
    camTo({ z: 1, x: 0, y: 0 }, 1.2); await line('ao_63a', null, { gap: .3 }); await face(s, c, 1.3, .9, .7); await line('zhg_63c', a, { gap: .5 }); await face(s, e, 1.7, .9, .7); await line('zhg_63d', a, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0);
    sfx('tick2', .6); await s.sleep(.3); d.film = { mic: 1, deg: -1 }; await face(s, a, 1.45, .9, .8); await line('wx_63r1', null, { gap: .4 }); await line('zhg_63e', a, { gap: .5 }); d.film = { deg: -2 }; await line('me_63c', null, { gap: .4 }); await line('zhg_63f', a, { gap: .5 }); a.lidT = .35; await s.sleep(.8); a.wake = 0; a.lidT = 0; a.puff(1); snore('nose', 50, { g: .6 }); G.lt = [.9, .2, 0]; camTo({ z: 1, x: 0, y: 0 }, 1.2); await s.sleep(1.1);
    if (!sv.t63) {
      await drill(63, [async (g, s) => {
        d.film = { mic: 1, deg: -2 }; tip('三個長音，報三個數字<br><em>按住，按到尾巴</em>，再換下一個'); const q = [note(g, 'hold', 0, 1.8, { d: 1.2, m: 60 }), note(g, 'hold', 1, 3.2, { d: 1.2, m: 67 }), note(g, 'hold', 2, 4.6, { d: 1.8, m: 72 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 11); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('按到<em>線的尾巴</em>再放'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        d.film = { deg: -2 }; tip('左右左右，<em>給爐子添柴</em>'); const q = [0, 1, 2, 3, 4, 5].map((i) => note(g, 'tap', i % 2 ? 2 : 1, 1.7 + i * .5, { m: i % 2 ? 60 : 67 })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('一左一右，<em>慢慢來</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t63 = 1; save(); tip();
    }
    d.film = null; A.amb('wind', .5);
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('zhg'), b = P('lum'), c = P('zgo'), e = P('hxs');
    d.film = { deg: -9, calm: 1 }; d.deg = -9; G.lt = [.05, .1, .95]; A.amb('wind', .18); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .05 }, .1); await s.sleep(1.8); b.puff(.9); snore('low', 43, { g: .5 }); await s.sleep(1.6);
    awake(a, .1); a.lidT = .85; d.film = { mic: 1, deg: -9, calm: 1 }; sfx('tick2', .6); await face(s, a, 1.45, .9, .9); await line('zhg_63g', a, { gap: .5 }); await line('wx_63r2', null, { gap: .7 }); a.look = [0, -.5]; await s.sleep(.7); await line('zhg_63h', a, { gap: .4 }); camTo({ z: 1.12, x: -.05, y: .05 }, 2.4); await s.sleep(2.0); a.look = [-.6, .3];
    const yes = async (id, g) => { sfx('tick2', .5); await s.sleep(.25); d.film = { mic: 1, deg: -9, calm: 1, yes: d.tt }; await line(id, null, { gap: g }); };
    await yes('ydm_63r1', .8); await yes('hu_63r1', .8); await yes('sin_63r1', .6); await face(s, a, 1.5, .9, .8); a.look = [0, .1]; a.feel = .6; await s.sleep(.6); await line('zxg_63r1', null, { gap: .8 }); await line('zhg_63i', a, { gap: .8 });
    d.film = { deg: -8, calm: 1 }; camTo({ z: 1, x: 0, y: 0 }, 1.4); await line('me_63d', null, { gap: .9 }); sfx('buzz', .6); await s.sleep(.7); sfx('buzz', .6); await s.sleep(.4); await line('ao_63b', null, { gap: .5 }); await line('sin_63r2', null, { gap: .5 }); await line('ao_63c', null, { gap: .9 });
  },
};
