// 第六十五關（第九章開頭）：鬧鐘工廠願意贊助。一千兩百個鬧鐘一起響，叫不醒做鬧鐘的人。鬧鐘停了，他們才醒。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, snore } = k;
    await main(65); const d = DEF[65], a = P('syi'), b = P('zbi'), c = P('fat'), e = P('sit'); d.film = {}; A.amb('store', .35); G.lt = [.2, .95, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .8; p.look = [0, -.5]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_65a', null, { gap: .4 }); await line('jie_65a', null, { gap: .5 }); await face(s, b, 1.5, .9, .8); b.look = [.2, .3]; b.feel = .4; await line('zbi_65a', b, { gap: .4 }); await line('me_65b', null, { gap: .3 }); await line('zbi_65b', b, { gap: .6 });
    a.lidT = .3; await s.sleep(.3); a.wake = 0; a.lidT = 0; a.puff(1); snore('low', 48, { g: .6 }); await face(s, c, 1.5, .9, .8); c.look = [-.9, .1]; await line('fat_65a', c, { gap: .4 }); await face(s, e, 1.5, .9, .8); await line('sit_65a', e, { gap: .5 }); await face(s, a, 1.5, .9, .8); d.hp[0] = d.tt; sfx('tick2', .5); await s.sleep(.4); d.hp[0] = d.tt; sfx('tick2', .5); await s.sleep(.5); await line('me_65c', null, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); c.feel = -.4; await line('fat_65b', c, { gap: .6 }); G.lt = [.5, .6, 0];
    if (!sv.t65) {
      b.wake = 0; b.lidT = 0;
      await drill(65, [async (g, s) => {
        d.film = null; tip('達、達、達達達<br>石英的節奏，<em>跟著點</em>'); const q = [0, .8, 1.6, 2.0, 2.4].map((u) => note(g, 'tap', 0, 2.4 + u, { m: 55 })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('<em>慢、慢、快快快</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('旋律來了，<em>點旁邊那個</em><br>旋律一停，回到石英'); const q = [note(g, 'hold', 1, 2.6, { d: .8, m: 72 }), note(g, 'tap', 1, 3.9, { m: 74 }), note(g, 'tap', 1, 4.5, { m: 71 }), note(g, 'tap', 0, 5.1, { m: 55 }), note(g, 'tap', 0, 5.6, { m: 55 }), note(g, 'tap', 0, 6.1, { m: 55 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 11); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('先旁邊，<em>再回來</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t65 = 1; save(); tip();
    }
    d.film = null; for (const p of [b, c, e]) { p.wake = 1; p.lidT = .8; p.feel = 0; } d.up = [0, 1, 1, 1];
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('syi'), b = P('zbi'), c = P('fat'), e = P('sit');
    d.film = { ring: 1 }; G.lt = [.1, .2, .85]; A.amb('store', .2); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .05 }, .1); sfx('ring', .6); await s.sleep(1.5); sfx('ring', .5); await s.sleep(1.3); b.puff(1); snore('nose', 50, { g: .5 }); await line('me_65d', null, { gap: .6 }); sfx('ring', .4); await s.sleep(1.0);
    d.film = {}; sfx('tick', .6); await s.sleep(1.4); for (const p of [b, c, e]) { awake(p, .1); p.lidT = .95; await s.sleep(.12); } await face(s, b, 1.5, .9, .7); b.look = [.6, .2]; await line('zbi_65c', b, { gap: .7 }); awake(a, .1); a.lidT = .75; await face(s, a, 1.5, .9, .9); await line('syi_65a', a, { gap: .5 });
    await line('me_65e', null, { gap: .4 }); await line('syi_65b', a, { gap: .5 }); await line('syi_65c', a, { gap: .6 }); await line('me_65f', null, { gap: .3 }); a.look = [0, -.4]; await line('syi_65d', a, { gap: .5 }); a.look = [.2, .1]; a.feel = .5; await line('syi_65e', a, { gap: .5 }); await line('syi_65f', a, { gap: 1.0 }); await line('me_65g', null, { gap: .9 });
    camTo({ z: 1, x: 0, y: 0 }, 1.2); await face(s, b, 1.5, .9, .8); await line('zbi_65d', b, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); sfx('buzz', .5); await s.sleep(.6); await line('jie_65r1', null, { gap: .8 });
  },
};
