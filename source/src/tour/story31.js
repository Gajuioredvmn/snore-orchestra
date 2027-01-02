// 第三十一關：機器停了，打開是空的。簡旁忘了把衣服放進去。辛睏說，那，再等一次吧。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(31); const d = DEF[31], a = P('ke'), b = P('sin'), c = P('jan'), e = P('sju'); d.film = { v: 1.2 }; A.amb('hut', .3); G.lt = [.25, .88, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } b.look = [0, -.7]; c.look = [0, -.7]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.0); await line('ao_31a', null, { gap: .4 }); await face(s, b, 1.6, .9, .9); await line('sin_31a', b, { gap: .4 }); await face(s, c, 1.6, .9, .6); c.look = [.5, -.2]; await line('jan_31a', c, { gap: .5 }); c.look = [0, -.7];
    { const o = where(b), u = where(c); camTo({ z: 1.6, x: (o.x + u.x) * .5, y: o.y * .55 }, .9); } await s.sleep(.7); b.look = [.8, -.1]; await s.sleep(.6); b.look = [0, -.7]; await s.sleep(.3); c.look = [-.8, -.1]; await s.sleep(.6); c.look = [0, -.7]; await line('me_31a', null, { gap: .3 }); await line('ao_31b', null, { gap: .5 });
    await face(s, a, 1.6, .9, .8); await line('ke_31a', a, { gap: .4 }); await face(s, e, 1.6, .9, .8); await line('sju_31a', e, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, .9); d.film = { spin: 1 }; sfx('boom0', .25, .7); await s.sleep(.7);
    for (const [i, id] of ['sju', 'ke', 'sin', 'jan'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.24); p.puff(.9); snore(['zhen', 'ke', 'lun', 'mi'][i], [66, 43, 64, 57][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.34); } d.film = { v: 1.5 }; await s.sleep(.6);
    if (!sv.t31) {
      await drill(31, [async (g, s) => {
        d.film = null; tip('脫水的時候<br><em>一直點，不要停</em>'); d.film = { v: 1.5 }; const q = note(g, 'mash', 9, 3.0, { len: 2.4, need: 8, m: 64 }); s.sleep(2.9).then(() => { d.film = { spin: 1 }; }).catch(() => {}); await until(s, () => q.s === 1 || q.s === 2, 9); d.film = { v: 1.5 }; await s.sleep(.3); const ok = q.s === 1; if (!ok) tip('再一次<br>點快一點、<em>一直點</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t31 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const a = P('ke'), b = P('sin'), c = P('jan');
    G.lt = [.34, .78, 0]; A.amb('hut', .22); d.film = { v: .5, wet: 0 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.04, x: 0, y: .05 }, .1); await s.sleep(1.2); d.film = { v: 0, wet: 0, ding: d.tt }; sfx('chime3', .5, 1.1); await s.sleep(1.1); awake(b, .1); b.lidT = .9; await line('sin_31b', b, { gap: .3 }); awake(c, .1); c.lidT = .9; c.look = [0, .5]; await s.sleep(.4);
    sfx('door', .3, 1.2); camTo({ z: 1.75, x: .19, y: .36 }, 1.3); await s.sleep(2.4); { const o = where(b), u = where(c); camTo({ z: 1.6, x: (o.x + u.x) * .5, y: o.y * .55 }, 1.0); } await s.sleep(.9); await line('sin_31c', b, { gap: .5 }); c.look = [0, -.7]; await line('jan_31b', c, { gap: .9 }); b.look = [.7, 0]; b.feel = .8; await line('sin_31d', b, { gap: .5 }); c.look = [-.7, 0]; c.feel = .9; await line('jan_31c', c, { gap: .9 }); sfx('tick2', .4, 1.3); d.film = { v: 1.6, wet: .3 };
    camTo({ z: 1.0, x: 0, y: .04 }, 1.6); await s.sleep(1.0); a.puff(.8); snore('ke', 43, { g: .6 }); await line('ke_31b', a, { gap: .7 }); await line('ao_31c', null, { gap: .3 }); await line('me_31b', null, { gap: 1.0 });
  },
};
