// 第七十二關（第九章結尾）：一萬個睡不好的人。台上的人緊張到睡不著，觀眾先睡了。隔天的標題又是「全場睡著」，這次莫眠把它貼在牆上。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, snore } = k;
    await main(72); const d = DEF[72], a = P('fan'), b = P('zhen'), c = P('xia'), e = P('du'), f = P('cheng'), h = P('hu'), y = P('yan'), z = P('cai'); d.film = { cr: 0 }; d.cr = 0; d.bm = -9; A.amb('hall', .5); G.lt = [.1, 1, 0]; G.li = [...G.lt]; const all = [a, b, c, e, f, h, y, z];
    for (const p of all) { awake(p, 0); p.lidT = 1; p.look = [0, .1]; p.feel = -.2; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .08 }, 9); await s.sleep(1.2);
    await line('me_72a', null, { gap: .4 }); await line('me_72b', null, { gap: .5 }); await face(s, a, 1.5, .9, .8); await line('fan_72a', a, { gap: .4 }); await face(s, e, 1.5, .9, .8); await line('du_72a', e, { gap: .4 }); await face(s, c, 1.5, .9, .8); await line('xia_72a', c, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('ao_72a', null, { gap: .9 });
    camTo({ z: 1.25, x: .06, y: .22 }, 1.6); await s.sleep(.8); snore('low', 41, { g: .35 }); await s.sleep(1.9); for (const p of all) p.look = [.2, .7]; d.film = { cr: .05 }; await line('me_72c', null, { gap: .5 }); snore('lun', 50, { g: .3 }); await s.sleep(.8); snore('cheng', 55, { g: .35 }); d.film = { cr: .2 }; await s.sleep(1.2); camTo({ z: 1, x: 0, y: 0 }, 1.6); await face(s, b, 1.5, .9, .8); await line('zhen_72a', b, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0);
    for (const p of [c, b, z, a, f, e, h, y]) { p.lidT = .3; await s.sleep(.16); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; p.puff(.7); } G.lt = [.85, .25, 0]; await s.sleep(.6);
    if (!sv.t72) {
      await drill(72, [async (g, s) => {
        d.film = null; tip('一路往下掉<br><em>從右邊滑到左邊</em>'); const q = k.slide(g, 2.8, -1, .22, [87, 84, 82, 79]); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('按著，<em>一路滑到左邊</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('大砲：<em>兩邊一起</em>，再<em>中間一起</em>'); const q = [[0, 3], [1, 2], [0, 3], [1, 2]].flatMap((L, i) => L.map((l) => note(g, 'tap', l, 2.8 + i * .7, { m: 60 + l * 7 }))); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 6; if (!ok) tip('<em>外面兩個，裡面兩個</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t72 = 1; save(); tip();
    }
    d.film = null; d.cr = .06; d.bi = 0;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, sfx, snore } = k; const a = P('fan');
    d.film = { cr: 1, n: 1 }; d.cr = 1; G.lt = [.95, .1, .1]; A.amb('hall', .2); for (const key of ['fan', 'zhen', 'xia', 'du', 'cheng', 'hu', 'yan', 'cai']) { const p = P(key); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .05 }, .1); await s.sleep(1.4); a.puff(1); snore('guo', 43, { g: .5 }); await s.sleep(1.4); camTo({ z: 1.12, x: 0, y: .16 }, 5); await line('me_72d', null, { gap: .7 }); await line('ao_72b', null, { gap: .5 }); await line('me_72e', null, { gap: 1.2 });
    d.film = { cr: 1 }; G.lt = [.1, .1, .9]; camTo({ z: 1, x: 0, y: 0 }, 1.4); await s.sleep(1.2); sfx('paper', .6); await line('ao_72c', null, { gap: .5 }); await line('ao_72d', null, { gap: .7 }); await line('me_72f', null, { gap: .6 }); sfx('paper', .5, 1.2); await s.sleep(.5); sfx('peg', .5); await line('ao_72e', null, { gap: .5 }); await line('me_72g', null, { gap: 1.1 });
  },
};
