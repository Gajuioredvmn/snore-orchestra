// 第二十四關：煙火放完了，沒有人看到。敖葉靠著莫眠，在晚上閉了三分鐘的眼睛。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(24); const d = DEF[24], a = P('mkf'), b = P('cha'), c = P('kle'), e = P('gul'), M = d.M, O = d.O; d.film = { still: 1 }; d.bs = []; A.amb('river', .5); G.lt = [0, 0, 1]; G.li = [...G.lt]; M.look = O.look = [0, 0];
    for (const p of d.P) { awake(p, 0); p.lidT = .9; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.1); await line('ao_24a', O, { gap: .4 }); await face(s, e, 1.6, .9, .9); await line('gul_24a', e, { gap: .5 }); { const o = where(M); camTo({ z: 1.5, x: 0, y: o.y * .7 }, .9); } await s.sleep(.5); await line('me_24a', M, { gap: .5 }); await face(s, e, 1.6, .9, .7); await line('gul_24b', e, { gap: .6 });
    await face(s, c, 1.6, .9, .7); await line('kle_24a', c, { gap: .4 }); await face(s, a, 1.6, .9, .7); await line('mkf_24a', a, { gap: .4 }); await face(s, b, 1.6, .9, .7); await line('cha_24a', b, { gap: .5 });
    // 太陽下山
    camTo({ z: 1, x: 0, y: 0 }, 1.2); G.lt = [0, 1, .1]; await s.sleep(1.5); for (const [i, id] of ['gul', 'kle', 'cha', 'mkf'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.3); p.puff(.9); snore(['cai', 'ke', 'gan', 'lun'][i], [50, 45, 57, 64][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.4); } G.lt = [1.0, .12, 0]; await s.sleep(1.8);
    { const o = where(M); camTo({ z: 1.5, x: 0, y: o.y * .7 }, 1.0); } await s.sleep(.7); M.look = [.2, -.5]; await line('me_24b', M, { gap: .4 }); O.look = [0, .4]; await line('ao_24b', O, { gap: .3 }); camTo({ z: 1, x: 0, y: .03 }, .9); M.look = [0, .4];
    for (let i = 5; i >= 1; i--) { d.film = { still: 1, n: i, nt: d.tt }; line('ao_24n' + i, O, { gap: 0 }).catch(() => {}); await s.sleep(.92); } d.film = { still: 1 }; d.burst(d, d.tt, 1, 2, 1); await s.sleep(.5); d.burst(d, d.tt, 2, 1, 0); await s.sleep(1.3); await line('me_24c', M, { gap: .6 });
    if (!sv.t24) {
      await drill(24, [async (g, s) => {
        d.film = null; tip('<em>按住</em>，它就升上去<br>唱完再放開'); const q = [note(g, 'hold', 0, 3.0, { d: 1.3, m: 69 }), note(g, 'hold', 3, 5.2, { d: 1.3, m: 57 }), note(g, 'hold', 1, 7.4, { d: 1.6, m: 74 }), note(g, 'hold', 2, 7.4, { d: 1.6, m: 62 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 16); await s.sleep(.3); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('再一次<br>手指<em>不要太早放</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t24 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const M = d.M, O = d.O;
    G.lt = [1.0, .12, 0]; A.amb('river', .5); d.film = { still: 1, auto: .9 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } M.look = O.look = [0, .4]; camTo({ z: 1.0, x: 0, y: .03 }, .1); await s.sleep(2.2); d.film = { still: 1 }; await s.sleep(1.4);
    { const o = where(M); camTo({ z: 1.55, x: 0, y: o.y * .72 }, 1.6); } await s.sleep(1.2); M.look = [0, .2]; await line('me_24d', M, { gap: .5 }); d.film = { still: 1, lean: .5 }; O.lidT = .4; O.look = [-.2, -.2]; await s.sleep(1.1); O.wake = 0; O.lidT = 0; await s.sleep(1.2); await line('me_24e', M, { gap: .9 }); M.look = [.7, -.2]; await s.sleep(1.6); M.look = [.1, .1]; snore('cai', 50, { g: .5 }); d.P[3].puff(.8); await s.sleep(1.8); snore('ke', 45, { g: .5 }); d.P[2].puff(.8); await s.sleep(1.6); O.puff(.5); await s.sleep(1.4);
    await line('nar_24a', null, { gap: .8 }); O.wake = 1; O.lidT = .7; O.look = [0, -.2]; d.film = { still: 1, lean: .30 }; await s.sleep(.7); await line('ao_24c', O, { gap: .4 }); await line('me_24f', M, { gap: .5 }); O.look = [0, .3]; await line('ao_24d', O, { gap: .8 }); M.look = [.5, -.1]; await line('me_24g', M, { gap: .8 });
    camTo({ z: 1.0, x: 0, y: .02 }, 1.5); d.film = { still: 1, lean: .2 }; await s.sleep(.9); await line('ao_24e', O, { gap: .3 }); await line('me_24h', M, { gap: .4 }); await line('ao_24f', O, { gap: 1.1 });
  },
};
