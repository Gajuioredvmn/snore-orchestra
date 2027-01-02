// 第二十六關：打烊以後，莫眠替林太太洗頭。水一沖，她就睡了，一直講話的人第一次安靜下來。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(26); const d = DEF[26], a = P('tuf'), b = P('tjn'), c = P('lhi'), e = P('dai'), w = d.W; d.film = { mx: 0 }; A.amb('store', .35); G.lt = [.20, .95, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .9; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.0); await line('ao_26a', null, { gap: .3 }); { const o = where(w); camTo({ z: 1.4, x: 0, y: o.y * .7 }, 1.0); } w.feel = .8; await line('lin_26a', w, { gap: .4 });
    d.film = { mx: -.62 }; await face(s, a, 1.6, .9, .9); await line('tuf_26a', a, { gap: .3 }); await line('me_26a', null, { gap: .3 }); d.film = { mx: -.42 }; await face(s, b, 1.6, .9, .7); b.feel = .7; await line('tjn_26a', b, { gap: .4 }); d.film = { mx: .42 }; await face(s, c, 1.6, .9, .7); c.look = [.4, -.3]; await line('lhi_26a', c, { gap: .4 }); d.film = { mx: .62 }; await face(s, e, 1.6, .9, .7); await line('dai_26a', e, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, .9); await line('me_26b', null, { gap: .1 }); for (const [i, id] of ['dai', 'tuf', 'tjn', 'lhi'].entries()) { const p = P(id), j = d.lanes.indexOf(id); d.film = { mx: [0, 0, 0, 0][i] + [-.62, -.42, .42, .62][j] }; await s.sleep(.35); sfx('stir', .25, .7); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.2); p.puff(.9); snore(['fan', 'ke', 'zhen', 'tong'][i], [48, 50, 62, 69][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.35); } await s.sleep(.4);
    d.film = { mx: 0, tilt: [1, 0, 0, 0] }; await s.sleep(.8); d.film = { mx: 0, tilt: [1, 0, -1, 0] }; await s.sleep(.7); { const o = where(w); camTo({ z: 1.3, x: 0, y: o.y * .6 }, .9); } await line('lin_26h', w, { gap: .3 }); camTo({ z: 1, x: 0, y: 0 }, .8); d.film = {}; await s.sleep(.4);
    if (!sv.t26) {
      await drill(26, [async (g, s) => {
        d.film = null; tip('頭往哪邊倒，就往<em>反方向撥</em>'); const q = [note(g, 'fl', 0, 3.2, { k: 3, m: 60 }), note(g, 'fl', 3, 5.0, { k: 2, m: 55 }), note(g, 'fl', 1, 6.8, { k: 3, m: 67 }), note(g, 'fl', 2, 8.4, { k: 2, m: 71 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 16); await s.sleep(.3); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('再一次<br>碰到線，<em>往箭頭那邊撥</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t26 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const w = d.W;
    // 打烊，換她坐下來
    G.lt = [.75, .34, 0]; A.amb('store', .22); d.film = { sit: 1, gone: 2 }; w.wake = 1; w.lidT = .8; w.look = [0, 0]; w.nd = 0; camTo({ z: 1.04, x: 0, y: .03 }, .1); await s.sleep(1.5); await line('me_26c', null, { gap: .5 }); { const o = where(w); camTo({ z: 1.5, x: o.x * .7, y: o.y * .6 }, 1.5); } await s.sleep(.8);
    await line('lin_26i', w, { gap: .3 }); await line('lin_26j', w, { gap: .2 }); w.look = [.3, .3]; await line('lin_26k', w, { gap: .1 }); sfx('stir', .35, .6); w.lidT = .4; await s.sleep(.5); await line('lin_26l', w, { gap: 0 }); w.wake = 0; w.lidT = 0; w.look = [0, 0]; d.film = { sit: 1, gone: 2, roll: .10 }; sfx('stir', .3, .55); await s.sleep(2.2); w.puff(.9); snore('ma', 62, { g: .7 }); pop(w, 'lin', 1.1); await s.sleep(1.6); await line('ao_26b', null, { gap: .5 }); await line('me_26d', null, { gap: .9 }); await line('lin_26z', w, { gap: .9 });
    camTo({ z: 1.0, x: 0, y: .03 }, 1.6); await s.sleep(.9); await line('ao_26c', null, { gap: .3 }); await line('me_26e', null, { gap: 1.0 });
  },
};
