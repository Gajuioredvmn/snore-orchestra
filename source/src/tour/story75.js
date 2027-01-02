// 第七十五關：長輩坐成一排，都不說話。聽到這首歌，腳先打拍子。最安靜的古力，中風以後不太說話了；他拿起湯匙，拍子一點都沒有錯。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(75); const d = DEF[75], a = P('cai'), b = P('jbh'), c = P('kgl'), e = P('gul'), y = P('hail'); d.film = { hail: 1 }; d.kt = -9; A.amb('hut', .25); G.lt = [0, 1, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .6; p.look = [0, -.3]; } e.look = [0, -.5]; y.look = [0, 0]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_75a', null, { gap: .5 }); await face(s, y, 1.45, .9, .8); await line('hail_75a', y, { gap: .5 }); await face(s, a, 1.5, .9, .8); await line('cai_75a', a, { gap: .4 }); await line('me_75b', null, { gap: .5 }); await face(s, b, 1.5, .9, .8); b.look = [.6, 0]; await line('jbh_75a', b, { gap: .5 }); await face(s, e, 1.5, .9, .8); await s.sleep(.8); await line('hail_75b', null, { gap: .4 }); await line('hail_75c', null, { gap: .8 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); d.film = {}; for (const p of [b, a, c, e]) { p.lidT = .3; await s.sleep(.3); p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.puff(.7); } G.lt = [.1, .95, 0]; await s.sleep(.4);
    if (!sv.t75) {
      await drill(75, [async (g, s) => {
        d.film = null; tip('點一下，<em>腳就會動一下</em>'); const q = [0, 1, 2, 0, 1, 2].map((l, i) => note(g, 'tap', l, 2.6 + i * .6, { m: [77, 69, 72, 81, 70, 72][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('<em>慢慢來</em>，跟著歌'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        g.spoon = 1; tip('古力的湯匙<br><em>最右邊，一拍一下</em>'); const q = [[3], [3, 0], [3], [3, 2], [3], [3, 1]].flatMap((L, i) => L.map((l) => note(g, 'tap', l, 2.8 + i * .6, { m: l === 3 ? 60 : 72 + l * 3 }))); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 6; g.spoon = 0; if (!ok) tip('右手敲湯匙，<em>左手點旋律</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t75 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('cai'), b = P('jbh'), c = P('kgl'), e = P('gul'), y = P('hail');
    d.film = { spoon: 1, hail: 1 }; G.lt = [.1, 0, .9]; A.amb('hut', .15); for (const p of [a, b, c]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } awake(e, 0); e.lidT = .55; e.look = [-.1, -.6]; y.lidT = .9; y.look = [.8, -.3]; camTo({ z: 1.02, x: 0, y: .03 }, .1);
    const tap = (g = .45) => d.knock(g); for (let i = 0; i < 4; i++) { tap(); await s.sleep(.62); } await line('hail_75d', y, { gap: .2 }); for (let i = 0; i < 3; i++) { tap(); await s.sleep(.62); } for (const p of [a, b, c]) { awake(p, .1); p.lidT = .9; p.look = [.9, 0]; } await face(s, e, 1.5, .9, .9); e.lidT = .75; for (let i = 0; i < 4; i++) { tap(.5); await s.sleep(.62); } await line('me_75c', null, { gap: .4 }); tap(.4); await s.sleep(.62); tap(.4); await s.sleep(.5); await line('hail_75e', null, { gap: .4 }); await line('hail_75f', null, { gap: .8 }); e.feel = .6; e.look = [0, .05]; await s.sleep(.8); tap(.55); await s.sleep(1.0);
    camTo({ z: 1, x: 0, y: 0 }, 1.4); await line('cai_75b', a, { gap: .5 }); await face(s, b, 1.5, .9, .8); b.look = [-.8, 0]; await line('jbh_75b', b, { gap: .5 }); a.feel = .5; await line('cai_75c', a, { gap: .9 }); camTo({ z: 1, x: 0, y: 0 }, 1.2); y.look = [0, 0]; await line('hail_75g', y, { gap: .5 }); await line('me_75d', null, { gap: .9 });
  },
};
