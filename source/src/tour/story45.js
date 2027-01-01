// 第四十五關：康樂答應過孩子要露營。半夜帳篷塌了，隔壁那家人把他們一個一個抱過去，沒有人醒。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(45); const d = DEF[45], a = P('kle'), b = P('kma'), c = P('kaa'); d.film = { dry: 1, lean: 0 }; d.fl = -9; A.amb('river', .25); G.lt = [0, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, .3]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .03 }, 8); await s.sleep(.9); await face(s, a, 1.5, .9, .9); a.feel = .8; await line('kle_45a', a, { gap: .5 }); camTo({ z: 1.12, x: -.05, y: .22 }, 1.3); await s.sleep(.7); await line('me_45a', null, { gap: .3 }); await line('kle_45b', null, { gap: .5 });
    await face(s, c, 1.6, .9, .8); await line('kaa_45a', c, { gap: .2 }); await face(s, a, 1.5, .9, .7); await line('kle_45c', a, { gap: .3 }); d.bolt(d, .5); await s.sleep(1.0); await line('ao_45a', null, { gap: .3 }); await face(s, b, 1.5, .9, .9); b.look = [-.3, .2]; await line('kma_45a', b, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, 1.2); G.lt = [1.0, .22, 0]; A.amb('river', .6); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } d.film = { rain: 1, lean: .1 }; for (const [i, id] of ['kle', 'kma', 'kaa', 'kac'].entries()) { const p = P(id); p.puff(.9); snore(['yan', 'zhen', 'tong', 'bao'][i], [46, 62, 74, 70][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.55); }
    d.bolt(d, .8); d.film = { rain: 1, lean: .2 }; await s.sleep(1.0); await line('me_45b', null, { gap: .4 }); await line('ao_45b', null, { gap: .5 });
    if (!sv.t45) {
      await drill(45, [async (g, s) => {
        d.film = null; tip('風在推<br><em>兩根手指按住，不要放</em>'); const q = [0, 3].map((l) => note(g, 'hold', l, 3.2, { d: 1.4, m: [55, 62][l ? 1 : 0] })); await until(s, () => q.every((n) => n.s && g.T > n.e + .15), 9); const ok = q.every((n) => n.s === 1); if (!ok) tip('左手一邊、右手一邊<br><em>按到長條走完</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t45 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('kle'), b = P('kma');
    d.film = { rain: 1, lean: .06 }; G.lt = [1.0, .1, 0]; A.amb('river', .5); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .02 }, .1); await s.sleep(1.5); sfx('peg', .6, .8); await s.sleep(.5); d.film = { rain: 1, lean: .16, down: .28 }; sfx('snap', .5, .7); await s.sleep(.35); G.lt = [0, 0, 0]; G.li = [0, 0, 0]; sfx('fall', .6, .7); await s.sleep(1.3); snore('yan', 46, { g: .7 }); a.puff(1); await s.sleep(.9); await line('ao_45c', null, { gap: .5 });
    G.lt = [0, 0, 0]; await s.sleep(1.3); d.film = { dry: 1, blue: 1 }; A.amb('hut', .35); G.lt = [0, 0, 1]; await s.sleep(1.6);
    awake(a, .2); a.lidT = 1; a.look = [0, .5]; await face(s, a, 1.5, .9, 1.0); a.feel = .8; await line('kle_45d', a, { gap: .6 }); awake(b, .1); b.lidT = .8; b.look = [0, .6]; await face(s, b, 1.5, .9, .9); await line('kma_45b', b, { gap: .5 }); camTo({ z: 1.12, x: 0, y: .12 }, 1.2); a.feel = 0; await s.sleep(.8); await line('kle_45e', null, { gap: .5 }); camTo({ z: 1.5, x: -.14, y: -.33 }, 1.3); await s.sleep(1.3);
    camTo({ z: 1, x: 0, y: 0 }, 1.3); await line('pdu_45a', null, { gap: .3 }); await line('pdu_45b', null, { gap: .6 }); await face(s, a, 1.5, .9, .9); await line('kle_45f', a, { gap: .3 }); await line('pdu_45c', null, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('me_45c', null, { gap: .3 }); await line('pdu_45d', null, { gap: .9 });
  },
};
