// 第十八關：她一直倒過來，他每次把她輕輕扶正。他早就過站了，陪到終點。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(18); const d = DEF[18], u = P('du'), n_ = P('sin'), j = P('jan'), z = P('gza'); d.gone = 0; d.film = { lean: 0, rest: 0 }; A.amb('train', .35); G.lt = [.44, .82, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .7; p.look = [0, -.1]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await line('ao_18a', null, { gap: .4 });
    await face(s, u, 1.6, .9, .9); await line('du_18a', u, { gap: .4 }); u.wake = 0; u.lidT = 0; u.puff(.9); snore('tong', 64, { g: .7 }); await s.sleep(.6);
    await face(s, z, 1.6, .9, .9); await line('gza_18a', z, { gap: .4 }); z.wake = 0; z.lidT = 0; z.puff(.9); snore('bao', 53, { g: .7 }); await s.sleep(.6);
    await face(s, n_, 1.6, .9, .9); n_.look = [0, .1]; await line('sin_18a', n_, { gap: .2 }); n_.lidT = .25; await s.sleep(.5); n_.wake = 0; n_.lidT = 0; d.film = { lean: 0, rest: 1 }; { const a = where(n_), b = where(j); camTo({ z: 1.6, x: (a.x + b.x) * .45, y: a.y * .55 }, .9); } await s.sleep(.9); j.lidT = 1.1; j.wT = .6; j.look = [-.8, 0]; await s.sleep(.9); j.look = [0, 0]; j.wT = .1; j.lidT = .8; await line('jan_18a', j, { gap: .5 }); d.film = { lean: 0, rest: 0 }; await s.sleep(.8); await line('me_18a', null, { gap: .2 });
    j.wake = 0; j.lidT = 0; j.puff(.8); snore('mi', 50, { g: .7 }); camTo({ z: 1, x: 0, y: 0 }, .9); await line('ann_18a', null, { gap: .1 }); sfx('torch', .2, .6); d.film = { lean: .95, rest: .6 }; await s.sleep(1.0); await line('ao_18b', null, { gap: .3 }); d.film = { lean: 0, rest: 0 }; await s.sleep(.6);
    if (!sv.t18) {
      await drill(18, [async (g, s) => {
        d.film = null; tip('整排往一邊倒<br>從第一個<em>一筆滑到最後一個</em>'); const q = [0, 1, 2, 3].map((l, i) => note(g, 'sw', l, 3.4 + i * .26, { k: i, g: 1, m: [66, 70, 73, 78][i] })); await until(s, () => q.every((n) => n.s), 10); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('再一次<br>手不要離開，<em>從左滑到右</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t18 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const n_ = P('sin'), j = P('jan');
    d.gone = 9; d.film = { lean: 0, rest: 1, stop: 1, snd: 1, name: '廟口站' }; A.amb('train', .12); G.lt = [.36, .90, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } awake(j, 0); j.lidT = .8; await s.sleep(1.2); await line('ann_18b', null, { gap: .7 });
    { const a = where(n_), b = where(j); camTo({ z: 1.55, x: (a.x + b.x) * .5, y: a.y * .55 }, 1.0); } j.look = [-.7, -.1]; await s.sleep(1.1); await line('me_18b', null, { gap: .5 });
    awake(n_, .2); n_.lidT = 1.1; n_.wT = .8; n_.look = [.8, .2]; d.film = { ...d.film, rest: 0 }; sfx('gasp', .25, 1.2); await s.sleep(.6); await line('sin_18b', n_, { gap: .4 }); j.look = [.5, .1]; await s.sleep(.3); await line('jan_18b', j, { gap: .6 }); n_.wT = .1; n_.lidT = .9; await line('sin_18c', n_, { gap: .5 }); j.look = [-.3, 0]; await line('jan_18c', j, { gap: .7 }); n_.mood = .8; await line('sin_18d', n_, { gap: .6 });
    // 她下車了
    { const o = where(j); camTo({ z: 1.8, x: o.x * .95, y: o.y * .6 }, .8); } j.look = [0, 0]; await s.sleep(.8); d.gone = 11; for (let i = 0; i < 6; i++) { sfx('foot' + (i % 2), .22 - i * .03, 1.4); j.look = [-.3 - i * .1, .05]; await s.sleep(.36); } await s.sleep(.8); j.look = [0, .5]; await line('ao_18c', null, { gap: .3 }); await line('me_18c', null, { gap: .3 }); await line('ao_18d', null, { gap: .7 });
    camTo({ z: 1.15, x: 0, y: .04 }, 1.6); j.look = [0, -.2]; j.mood = .7; await s.sleep(1.4); await line('jan_18d', j, { gap: 1.0 }); await line('ao_18e', null, { gap: .8 }); d.gone = 0;
  },
};
