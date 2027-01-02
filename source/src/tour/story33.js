// 第三十三關：三點了。羅大聲把鑼槌舉起來，看了看大家，又放下。他多等了十分鐘。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(33); const d = DEF[33], a = P('dai'), b = P('hpa'), c = P('jyz'), e = P('mtk'), w = d.K; d.film = { clock: 742 }; A.amb('hut', .4); G.lt = [.34, .84, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } w.wake = 1; w.lidT = .85; w.look = [0, -.3]; camSet({ z: 1.0 }); camTo({ z: 1.04, y: .05 }, 8); await s.sleep(.9); await line('dai_33a', a, { gap: .4 }); await line('me_33a', null, { gap: .5 });
    await face(s, b, 1.6, .9, .7); await line('hpa_33a', b, { gap: .5 }); await face(s, c, 1.6, .9, .7); c.feel = .5; await line('jyz_33a', c, { gap: .4 }); await face(s, e, 1.6, .9, .7); await line('mtk_33a', e, { gap: .6 });
    await face(s, w, 1.5, .9, .9); w.feel = .6; await line('luo_33a', w, { gap: .4 }); await line('ao_33a', null, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, 1.0); G.lt = [.80, .30, 0]; sfx('tick2', .5, .7); w.wake = 0; w.lidT = 0; w.feel = 0; for (const [i, id] of ['mtk', 'dai', 'jyz', 'hpa'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.24); p.puff(.9); snore(['wen', 'hu', 'bao', 'zhen'][i], [67, 43, 48, 60][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.4); } await s.sleep(.6);
    d.film = { clock: 750, hitAt: d.tt + .8 }; await s.sleep(1.1); for (const p of d.P) { awake(p, .1); p.lidT = 1; p.look = [0, .5]; } await s.sleep(.5); await line('mtk_33b', e, { gap: .2 }); await line('ao_33b', null, { gap: .4 }); await face(s, w, 1.5, .9, .8); await line('me_33b', null, { gap: .4 }); await line('ao_33c', null, { gap: .5 });
    for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1, x: 0, y: 0 }, .9); d.film = { clock: 750 }; await s.sleep(.8);
    if (!sv.t33) {
      await drill(33, [async (g, s) => {
        tip('鑼槌舉起來了<br>落下的那一拍，<em>兩根手指一起按</em>'); let ok = 0; for (let i = 0; i < 3; i++) { const T = 2.6, L_ = [[0, 3], [1, 2], [0, 1]][i]; d.film = { clock: 750, hitAt: d.tt + T }; const q = L_.map((l, j) => note(g, 'tap', l, T, { m: [[43, 67], [60, 48], [43, 60]][i][j], ch: 1 })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 6); if (q.every((n) => n.s === 1)) { ok++; sfx('gold', .4); } else tip('要<em>兩個一起</em>，才蓋得過去'); await s.sleep(.7); } return ok >= 2;
      }]); sv.t33 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const w = d.K;
    G.lt = [.84, .26, 0]; A.amb('hut', .35); d.film = { clock: 899 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } w.wake = 0; w.lidT = 0; camTo({ z: 1.35, x: 0, y: .30 }, .1); await s.sleep(1.2); d.film = { clock: 900 }; sfx('tick2', .6, .6); await line('ao_33d', null, { gap: .6 });
    camTo({ z: 1.35, x: 0, y: .12 }, 1.6); awake(w, .1); w.lidT = .95; w.look = [0, .3]; await s.sleep(1.3); d.film = { clock: 900, raise: 1, nd: -.04 }; await s.sleep(.9); await line('me_33c', null, { gap: .5 });
    for (const x of [-.9, .9, -.3]) { w.look = [x, -.7]; await s.sleep(.75); } snore('hu', 43, { g: .4 }); await s.sleep(.5); snore('wen', 67, { g: .3 }); w.look = [0, -.6]; w.feel = .5; await s.sleep(.9); d.film = { clock: 900, raise: .001 }; await s.sleep(.8); await line('ao_33e', null, { gap: .5 }); await line('luo_33b', w, { gap: .9 });
    camTo({ z: 1.0, x: 0, y: .03 }, 1.8); await s.sleep(1.4); await line('me_33d', null, { gap: .5 }); w.look = [0, -.9]; await face(s, w, 1.5, .9, .8); await line('luo_33c', w, { gap: .5 }); await line('me_33e', null, { gap: .4 }); await line('luo_33d', w, { gap: .7 }); d.film = { clock: 910 }; await line('ao_33f', null, { gap: 1.0 });
  },
};
