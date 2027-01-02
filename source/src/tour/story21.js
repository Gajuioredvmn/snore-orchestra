// 第二十一關：塞了三小時，最前面沒有事故，也沒有修路。大家只是都開得很慢，因為明天要上班。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(21); const d = DEF[21], a = P('kaa'), b = P('kab'), c = P('kac'), m = P('kma'); d.film = { v: .05, eye: .7 }; d.frown = [0, 0, 0, 0]; A.amb('train', .12); G.lt = [.56, .70, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await line('ao_21a', null, { gap: .3 }); await line('kle_21a', null, { gap: .5 });
    await face(s, a, 1.6, .9, .9); a.look = [0, .3]; await line('kaa_21a', a, { gap: .2 }); await line('kle_21b', null, { gap: .3 }); await face(s, c, 1.6, .9, .7); c.look = [0, .3]; await line('kac_21a', c, { gap: .2 }); await line('kle_21e', null, { gap: .4 });
    await face(s, m, 1.6, .9, .9); m.look = [-.5, 0]; await line('kma_21a', m, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['kab', 'kaa', 'kac', 'kma'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.3); p.puff(.8); snore(['lun', 'tong', 'bao', 'zhen'][i], [67, 72, 65, 60][i], { g: .6 }); pop(p, id, 1); await s.sleep(.5); } await s.sleep(.6); d.film = { v: .05, eye: .5 }; await line('me_21a', null, { gap: .5 });
    d.honk(d, d.tt, 1); G.kick = .5; await s.sleep(.8); { const o = where(b); camTo({ z: 1.6, x: o.x * .9, y: o.y * .55 }, .5); } await line('ao_21b', null, { gap: .1 }); d.film = { v: .05, eye: 1.1, pat: 1 }; for (let i = 0; i < 30; i++) { d.frown[1] *= .9; await s.sleep(.05); } d.film = { v: .05, eye: .6 }; b.puff(.7); snore('lun', 67, { g: .6 }); await s.sleep(.8); camTo({ z: 1, x: 0, y: 0 }, .8);
    if (!sv.t21) {
      await drill(21, [async (g, s) => {
        tip('喇叭一響，有人會醒<br><em>按住他</em>，摸到他睡回去'); d.film = { v: .05 }; const q = [note(g, 'hold', 0, 3.2, { d: 1.3, m: 72 }), note(g, 'hold', 2, 5.6, { d: 1.3, m: 69 })]; s.sleep(2.7).then(() => d.honk(d, d.tt, 0)).catch(() => {}); s.sleep(5.1).then(() => d.honk(d, d.tt, 2)).catch(() => {}); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 13); await s.sleep(.3); const ok = q.some((n) => n.s === 1); if (!ok) tip('再一次<br>按住，<em>唱完再放</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t21 = 1; save(); tip();
    }
    d.film = null; d.frown = [0, 0, 0, 0]; d.hi = 0;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where } = k; const m = P('kma');
    d.film = { v: .9, eye: .8 }; d.frown = [0, 0, 0, 0]; A.amb('train', .16); G.lt = [.60, .62, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.feel = 0; } await s.sleep(1.2);
    camTo({ z: 1.35, x: .10, y: .22 }, 1.3); await line('kle_21f', null, { gap: .5 }); await line('me_21b', null, { gap: .4 }); d.film = { v: .9, eye: 1, lx: .6 }; await line('kle_21g', null, { gap: .9 }); await line('ao_21c', null, { gap: .5 }); d.film = { v: .9, eye: .6, lx: 0 }; await line('kle_21h', null, { gap: .9 });
    // 大家都開得很慢
    camTo({ z: 1.1, x: 0, y: .06 }, 1.5); d.film = { v: .25, eye: .55 }; await s.sleep(1.2); d.P.forEach((p, i) => setTimeout(() => { p.puff(.9); pop(p, d.lanes[i], 1); }, i * 180)); snore('zhen', 60, { g: .8 }); await s.sleep(1.5); { const o = where(m); camTo({ z: 1.6, x: o.x * .9, y: o.y * .55 }, 1.1); } await s.sleep(.8); await line('kma_21b', m, { gap: .6 }); await line('kle_21i', null, { gap: .8 });
    camTo({ z: 1.0, x: 0, y: .02 }, 1.5); await s.sleep(1.0); await line('kle_21j', null, { gap: .3 }); await line('ao_21d', null, { gap: 1.0 });
  },
};
