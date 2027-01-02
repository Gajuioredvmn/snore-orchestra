// 第二十三關：練了三個月，比賽最後一名。因為大家習慣了，忘記解繩子。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(23); const d = DEF[23], a = P('kle'), b = P('shl'), c = P('kzh'), e = P('yyu'), g5 = d.G; d.film = {}; A.amb('river', .55); G.lt = [.80, .40, 0]; G.li = [...G.lt];
    for (const p of d.P) { if (p === g5) continue; awake(p, 0); p.lidT = .7; p.look = [0, -.1]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.1); await line('ao_23a', null, { gap: .3 }); { const o = where(g5); camTo({ z: 1.45, x: 0, y: o.y * .6 }, 1.1); } await s.sleep(.6); await line('gul_23a', g5, { gap: .6 });
    await face(s, a, 1.6, .9, .9); a.look = [0, .2]; await line('kle_23a', a, { gap: .4 }); await face(s, b, 1.6, .9, .7); await line('shl_23a', b, { gap: .4 }); await face(s, c, 1.6, .9, .7); c.look = [0, -.3]; await line('kzh_23a', c, { gap: .4 }); await face(s, e, 1.6, .9, .7); e.lidT = 1.1; e.look = [.3, -.3]; await line('yyu_23a', e, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['shl', 'kle', 'yyu', 'kzh'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.24); p.puff(.9); snore(['hu', 'ke', 'gan', 'lun'][i], [43, 48, 60, 55][i], { g: .8 }); pop(p, id, 1.1); await s.sleep(.4); }
    d.drum(d, d.tt, .5); await s.sleep(.25); d.film = { row: 1.5, t0: d.tt + .7 }; await s.sleep(2.2); await line('me_23a', null, { gap: .3 }); await line('ao_23b', null, { gap: .5 }); { const o = where(g5); camTo({ z: 1.5, x: .10, y: o.y * .45 }, 1.1); } await s.sleep(.8); await line('me_23b', null, { gap: .3 }); await line('gul_23e', g5, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, .9); d.film = {}; await s.sleep(.5);
    if (!sv.t23) {
      await drill(23, [async (g, s) => {
        d.film = null; tip('喊兩聲，<em>往下撥</em>一槳<br>兩邊一起下水'); const q = [note(g, 'tap', 1, 2.6, { m: 58 }), note(g, 'tap', 2, 3.0, { m: 55 }), note(g, 'fl', 0, 3.8, { k: 1, m: 60 }), note(g, 'fl', 3, 3.8, { k: 1, m: 55 }), note(g, 'tap', 2, 5.4, { m: 58 }), note(g, 'tap', 1, 5.8, { m: 55 }), note(g, 'fl', 1, 6.6, { k: 1, m: 60 }), note(g, 'fl', 2, 6.6, { k: 1, m: 55 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 15); await s.sleep(.3); const ok = q.filter((n) => n.ty === 'fl' && n.s === 1).length >= 2; if (!ok) tip('再一次<br>碰到線，手指<em>往下撥</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t23 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const a = P('kle'), c = P('kzh'), g5 = d.G;
    // 三個月後，比賽那天下午
    G.lt = [0, .1, 1]; A.amb('river', .5); d.film = {}; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.04, x: 0, y: .03 }, .1); await s.sleep(1.3); await line('nar_23a', null, { gap: .6 }); await line('me_23c', null, { gap: .5 }); { const o = where(g5); camTo({ z: 1.45, x: 0, y: o.y * .6 }, 1.0); } await s.sleep(.5); await line('gul_23f', g5, { gap: .7 }); await line('ao_23c', null, { gap: .5 });
    { const o = where(a); camTo({ z: 1.6, x: o.x * .85, y: o.y * .6 }, .9); } awake(a, .1); a.lidT = .6; a.look = [.4, -.4]; await s.sleep(.6); await line('kle_23b', a, { gap: .5 }); a.look = [.3, .3]; await line('kle_23c', a, { gap: .9 }); a.wake = 0; a.lidT = 0; a.puff(1); snore('ke', 48, { g: .8 });
    camTo({ z: 1.12, x: 0, y: -.02 }, 1.2); await s.sleep(1.0); d.film = { cover: 1 }; sfx('swish', .35, .7); await s.sleep(.9); d.film = { cover: 2 }; sfx('swish', .35, .8); await s.sleep(1.3); await line('me_23d', null, { gap: .4 }); await line('gul_23g', g5, { gap: .7 }); await line('kzh_23b', c, { gap: .9 });
    camTo({ z: 1.0, x: 0, y: .02 }, 1.5); await s.sleep(.8); await line('gul_23h', g5, { gap: .4 }); await line('ao_23d', null, { gap: 1.0 });
  },
};
