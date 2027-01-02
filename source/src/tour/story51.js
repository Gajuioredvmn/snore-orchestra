// 第五十一關：姚亞在影片裡認出莫眠，抓他陪自己看牙。秦鍵排下一位。姚亞說沒有壓力；睡著以後才說實話。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(51); const d = DEF[51], z = P('zjg'), q = P('qjn'), f = P('fdg'), y = P('yad'), c = P('sya'); d.film = { drill: 0 }; d.sp = -9; A.amb('clinic', .28); G.lt = [.05, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .9; p.look = [.5, 0]; } y.feel = -.6; q.feel = -.3; c.look = [-.6, -.1]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0);
    await line('me_51a', null, { gap: .3 }); await face(s, y, 1.5, .9, .8); y.look = [-.2, -.1]; await line('yad_51a', y, { gap: .4 }); await line('me_51b', null, { gap: .5 }); await face(s, c, 1.5, .9, .7); await line('sya_51a', c, { gap: .3 }); await face(s, y, 1.5, .9, .6); await line('yad_51b', y, { gap: .6 });
    await face(s, q, 1.5, .9, .8); q.look = [-.6, .2]; await line('qjn_51a', q, { gap: .3 }); await face(s, z, 1.5, .9, .7); z.look = [.6, -.2]; await line('zjg_51a', z, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('sya_51b', c, { gap: .2 });
    d.film = { drill: 1, scare: 1 }; for (const p of [z, q, f]) { p.lidT = 1; p.feel = -.5; } y.gT = 1; A.grind && 0; for (let i = 0; i < 14; i++) { y.yv += (i % 2 ? 1 : -1) * .8; await s.sleep(.09); } d.film = { drill: 0 }; y.gT = 0; await s.sleep(.5); await line('sya_51c', c, { gap: .6 });
    for (const [i, id] of ['fdg', 'zjg', 'qjn', 'yad'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['hu', 'mi', 'zhen', 'bao'][i], [51, 75, 71, 63][i], { g: .65 }); pop(p, id, 1.1); await s.sleep(.4); } await line('ao_51a', null, { gap: .4 });
    if (!sv.t51) {
      await drill(51, [async (g, s) => {
        d.film = null; tip('鑽子響的時候<br>按住姚亞，<em>左右搓</em>'); const n = note(g, 'rub', 3, 2.6, { len: 2.4, d: 2.4, m: 63 }); await until(s, () => { d.rubNow = g.T > n.t - .2 && g.T < n.e; return n.s && n.s !== 3; }, 10); d.rubNow = 0; const ok = n.s === 1; if (!ok) tip('手指按著，<em>左右左右</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('漱口<br><em>兩根手指一起點</em>'); const q = []; [0, 1].forEach((i) => [0, 3].forEach((l) => q.push(note(g, 'tap', l, 2.6 + i * 1.8, { m: l ? 63 : 75 })))); let c = 0; await until(s, () => { for (const i of [0, 1]) if (c === i && g.T > q[i * 2].t) { c++; d.spit(d); } return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('最左邊和最右邊，<em>同時</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t51 = 1; save(); tip();
    }
    d.film = null; d.rubNow = 0;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const z = P('zjg'), q = P('qjn'), f = P('fdg'), y = P('yad'), c = P('sya');
    d.film = { drill: 0 }; d.sp = -9; G.lt = [0, .25, .8]; A.amb('clinic', .22); for (const p of [z, q, f, y]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.gT = 0; p.look = [0, 0]; } awake(c, 0); c.lidT = .9; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.4); d.film = { drill: 0, ok: 1 }; sfx('gold', .5); await line('sya_51d', c, { gap: .6 }); d.film = { drill: 0 };
    awake(y, .1); y.lidT = .7; await face(s, c, 1.5, .9, .9); c.look = [-.7, -.2]; await line('sya_51e', c, { gap: .7 }); await face(s, y, 1.5, .9, .9); y.look = [.5, .1]; await line('yad_51c', y, { gap: .6 }); await line('sya_51f', c, { gap: .6 }); y.look = [-.3, -.4]; await line('yad_51d', y, { gap: .6 }); await face(s, c, 1.5, .9, .8); await line('sya_51g', c, { gap: .8 });
    await face(s, y, 1.5, .9, 1.2); y.lidT = .3; await s.sleep(.7); y.wake = 0; y.lidT = 0; y.look = [0, 0]; y.puff(1); snore('bao', 51, { g: .5 }); await s.sleep(1.6); await line('yad_51e', y, { gap: 1.2 }); c.look = [-.5, -.5]; await line('me_51c', null, { gap: .5 }); await line('sya_51h', c, { gap: .9 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('sya_51a', c, { gap: .4 }); awake(q, .1); awake(z, .1); q.lidT = z.lidT = .9; q.look = [-.5, .2]; z.look = [.6, -.2]; q.feel = -.2; await face(s, q, 1.5, .9, .9); await line('zjg_51b', z, { gap: .4 }); q.feel = .3; await line('qjn_51b', q, { gap: 1.0 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); sfx('siren', .25, 1); await s.sleep(.5); await line('hu_51a', null, { gap: .3 }); await line('me_51d', null, { gap: .9 });
  },
};
