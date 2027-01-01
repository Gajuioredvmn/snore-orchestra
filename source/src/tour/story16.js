// 第十六關：尾牙。大家都睡了，老闆才說實話；散會兩個字，他欠了很久。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(16); const d = DEF[16], g_ = P('gong'), j = P('jia'), c = P('ji'), q = P('qian'), b = d.K; d.ball = 0; d.film = {}; A.amb('lib', .5); G.lt = [.30, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } b.look = [0, -.35]; b.mood = .2;
    camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await line('ao_16a', null, { gap: .2 }); await line('me_16a', null, { gap: .2 }); await line('ao_16b', null, { gap: .5 });
    await face(s, g_, 1.6, .9, .9); g_.look = [0, .1]; await line('gong_16a', g_, { gap: .4 });
    await face(s, q, 1.6, .9, .9); q.look = [0, -.3]; await line('qian_16a', q, { gap: .5 });
    { const o = where(j), u = where(c); camTo({ z: 1.6, x: (o.x + u.x) * .45, y: (o.y + u.y) * .28 }, .9); } j.look = [.7, -.1]; await s.sleep(.6); await line('jia_16a', j, { gap: .4 }); c.look = [-.6, .1]; await line('ji_16a', c, { gap: .7 });
    // 老闆上台
    camTo({ z: 1.6, x: 0, y: .26 }, 1.1); await s.sleep(.8); sfx('knock', .4, 1.3); await s.sleep(.5); await line('kai_16a', b, { gap: .5 }); camTo({ z: 1.35, x: .02, y: .02 }, 1.3); await s.sleep(.7); await line('me_16b', null, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['qian', 'jia', 'gong', 'ji'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['bao', 'mi', 'lun', 'tong'][i], [52, 48, 60, 72][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.45); }
    if (!sv.t16) {
      await drill(16, [async (g, s) => {
        d.film = { pause: 1 }; b.mood = .9; b.look = [0, -.45]; k.say('ao_16c'); k.sub('ao', k.TX.ao_16c[1], 3.4); tip('他停下來等鼓掌<br>一直點，<em>越快越好</em>'); const m = note(g, 'mash', 9, 3.6, { len: 2.0, need: 8, m: 65 }); m.need0 = 8; await until(s, () => m.s === 1 || m.s === 2, 10); const ok = m.s === 1; if (!ok) tip('再一次<br><em>快點、一直點</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t16 = 1; save(); tip();
    } else await line('ao_16c', null, { gap: .3 });
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, sfx, snore, pop, where } = k; const b = d.K, M = d.M, j = P('jia'), c = P('ji');
    d.ball = 0; d.film = { pause: 1 }; d.mx = 2.4; d.my = .2; A.amb('lib', .4); G.lt = [.42, .80, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } b.look = [0, -.4]; b.mood = .6; await s.sleep(1.2);
    camTo({ z: 1.45, x: 0, y: .22 }, 1.2); b.look = [-.6, -.4]; await s.sleep(.7); b.look = [.6, -.4]; await s.sleep(.7); b.look = [0, -.45]; b.mood = 0; await line('kai_16d', b, { gap: .7 });
    // 摸彩還是要抽
    sfx('paper', .5, .9); await s.sleep(.7); d.ball = d.tt; sfx('pop1', .6, 1); await s.sleep(.7); await line('kai_16f', b, { gap: .5 }); d.ball = 0; { const o = where(j); camTo({ z: 1.6, x: (o.x + where(c).x) * .45, y: o.y * .55 }, 1.0); } await s.sleep(.6); j.puff(.9); snore('mi', 48, { g: .7 }); await s.sleep(.7); await line('me_16c', null, { gap: .2 }); await line('ao_16d', null, { gap: .5 });
    camTo({ z: 1.5, x: 0, y: .24 }, 1.0); await s.sleep(.5); sfx('paper', .5, 1); await s.sleep(.6); d.ball = d.tt; sfx('pop2', .6, 1); await s.sleep(.6); await line('kai_16g', b, { gap: .7 }); b.look = [0, -.7]; await line('kai_16h', b, { gap: .5 }); d.ball = 0; await line('me_16d', null, { gap: .4 });
    // 沒有人醒著，才說得出口
    camTo({ z: 1.75, x: 0, y: .30 }, 1.4); b.look = [0, -.3]; b.lidT = .7; await s.sleep(1.3); await line('kai_16i', b, { gap: .9 });
    M.look = [0, -.3]; M.lidT = .75; d.film = { pause: 1, man: -.52, dy: .1 }; camTo({ z: 1.3, x: -.04, y: .12 }, 1.3); await s.sleep(3.6); M.look = [.5, .5]; d.film = { ...d.film, yaw: .45 }; b.look = [-.3, -.6]; b.lidT = .95; await line('man_16a', M, { gap: .9 });
    camTo({ z: 1.6, x: 0, y: .27 }, .9); b.look = [0, -.5]; await s.sleep(.7); b.mood = .3; await line('kai_16j', b, { gap: 1.1 });
    d.film = { pause: 1, man: 2.5, dy: .1 }; camTo({ z: 1.0, x: 0, y: 0 }, 1.3); await s.sleep(.8); d.P.forEach((p, i) => setTimeout(() => { p.puff(1); pop(p, d.lanes[i], 1.1); }, i * 160)); snore('mi', 46, { g: .9 }); snore('bao', 53, { g: .6, when: .2 }); await s.sleep(1.6);
    await line('me_16e', null, { gap: .2 }); await line('ao_16e', null, { gap: 1.0 });
  },
};
