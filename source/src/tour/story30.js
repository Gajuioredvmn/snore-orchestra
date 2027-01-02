// 第三十關：唱完最高音，全部倒下。服務生進來，把冷氣調高兩度。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(30); const d = DEF[30], a = P('sin'), b = P('mba'), c = P('gyi'), e = P('bxg'); d.film = {}; A.amb('cine', .3); G.lt = [.40, .74, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.0); await face(s, a, 1.5, .9, .9); a.lidT = .95; await line('sin_30a', a, { gap: .4 }); await face(s, b, 1.6, .9, .7); b.feel = .8; await line('mba_30a', b, { gap: .4 }); await face(s, c, 1.6, .9, .7); await line('gyi_30a', c, { gap: .4 }); await face(s, e, 1.6, .9, .7); e.look = [0, -.6]; await line('bxg_30a', e, { gap: .4 });
    camTo({ z: 1, x: 0, y: 0 }, .9); await line('ao_30a', null, { gap: .4 }); await line('me_30a', null, { gap: .6 }); await line('sin_30b', a, { gap: .3 });
    d.film = { title: '前奏' }; await s.sleep(.9); for (const [i, id] of ['mba', 'bxg', 'gyi', 'sin'].entries()) { const p = P(id); p.lidT = .3; await s.sleep(.25); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.12); p.puff(.9); snore(['bao', 'tong', 'zhen', 'lun'][i], [57, 50, 72, 64][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.34); } await s.sleep(.5); await line('me_30b', null, { gap: .3 }); await line('ao_30b', null, { gap: .6 }); d.film = {}; await s.sleep(.2);
    if (!sv.t30) {
      await drill(30, [async (g, s) => {
        d.film = null; tip('最高的那一聲<br><em>兩邊一起按住</em>，撐到最後'); const q = [note(g, 'hold', 1, 3.2, { d: 1.6, m: 69 }), note(g, 'hold', 2, 3.2, { d: 1.6, m: 74 }), note(g, 'hold', 0, 6.6, { d: 2.0, m: 62 }), note(g, 'hold', 3, 6.6, { d: 2.0, m: 78 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 15); await s.sleep(.3); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('再一次<br>兩根手指，<em>都不要放</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t30 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k;
    G.lt = [.80, .22, 0]; A.amb('cine', .22); d.film = { title: '第一首', right: '剩下 29 首', big: '98 分' }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; p.nd = .1; } camTo({ z: 1.04, x: 0, y: .05 }, .1); await s.sleep(1.5); await line('ao_30c', null, { gap: .5 }); await line('me_30c', null, { gap: .7 });
    d.film = { quiet: 1, title: '等待點歌', right: '11:00' }; for (const [i, v] of ['bao', 'tong', 'zhen', 'lun'].entries()) { d.P[[1, 3, 2, 0][i]].puff(.8); snore(v, [57, 50, 72, 64][i], { g: .5 }); await s.sleep(.5); } await s.sleep(.8);
    // 門開了，有人走進來，在冷氣前面停一下
    sfx('door', .45, .9); await s.sleep(.5); for (let i = 0; i < 4; i++) { sfx('foot0' + i % 2, .22, 1); await s.sleep(.34); } await line('wtr_30a', null, { gap: .5 }); camTo({ z: 1.45, x: .30, y: .30 }, 1.3); await s.sleep(1.1); sfx('tick2', .5, 1.5); d.film = { quiet: 1, title: '等待點歌', right: '11:00', ac: 19 }; await s.sleep(.6); sfx('tick2', .5, 1.5); d.film = { quiet: 1, title: '等待點歌', right: '11:00', ac: 20 }; await s.sleep(1.2);
    camTo({ z: 1.0, x: 0, y: .03 }, 1.5); for (let i = 0; i < 4; i++) { sfx('foot0' + i % 2, .18, 1); await s.sleep(.36); } sfx('door', .35, .8); await s.sleep(.9); await line('ao_30e', null, { gap: .5 }); await line('me_30d', null, { gap: .7 }); await line('sin_30d', d.P[0], { gap: .4 }); await line('ao_30f', null, { gap: 1.0 });
  },
};
