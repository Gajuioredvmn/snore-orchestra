// 第十九關：導遊照顧了全車的人，沒有人叫她唱過。她睡著以後，唱得最好。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(19); const d = DEF[19], c = P('cai'), z = P('zhen'), x = P('xia'), m = P('mkf'); d.film = { show: 0 }; d.mic = 3; A.amb('train', .28); G.lt = [.62, .64, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await line('ao_19a', null, { gap: .4 });
    await face(s, c, 1.6, .9, .9); c.look = [0, .2]; c.wT = .4; await line('cai_19a', c, { gap: .5 }); await line('me_19a', null, { gap: .4 });
    await face(s, m, 1.6, .9, .9); d.film = { mic: 3 }; m.feel = .8; sfx('knock', .4, 1.4); await s.sleep(.4); await line('mkf_19a', m, { gap: .5 });
    await face(s, z, 1.6, .9, .9); await line('zhen_19a', z, { gap: .4 }); camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['zhen', 'xia', 'cai'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['zhen', 'xia', 'cai'][i], [62, 72, 67][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.45); }
    await line('me_19b', null, { gap: .3 }); m.look = [-.5, .1]; await line('mkf_19b', m, { gap: .4 }); d.film = { mic: 0 }; await s.sleep(.6); m.wake = 0; m.lidT = 0; m.feel = 0; m.puff(.8); snore('lun', 65, { g: .6 }); await s.sleep(.6);
    if (!sv.t19) {
      await drill(19, [async (g, s) => {
        d.film = { mic: 0 }; tip('拿麥克風的人唱完<br><em>照箭頭撥給隔壁</em>'); const a = [note(g, 'fl', 0, 3.0, { k: 3, m: 67 }), note(g, 'fl', 1, 5.0, { k: 3, m: 70 })]; d.film = null; await until(s, () => a.every((n) => n.s === 1 || n.s === 2), 10); const ok = a.filter((n) => n.s === 1).length >= 1; if (!ok) tip('再一次<br>按住，<em>順著箭頭滑出去</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t19 = 1; save(); tip();
    }
    d.film = null; d.pass(d, d.tt, 0);
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const c = P('cai'), m = P('mkf');
    d.film = { mic: 3, show: 1 }; A.amb('train', .22); G.lt = [.80, .34, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } await s.sleep(1.2);
    // 她一個人，從頭唱到尾
    { const o = where(m); camTo({ z: 1.65, x: o.x * .9, y: o.y * .55 }, 1.6); } const S = [[0, 67, 2], [2, 69, .6], [2.67, 67, .3], [3, 64, .6], [3.67, 67, .3], [4, 62, .6], [4.67, 59, .3], [5, 59, .6], [5.67, 60, .3], [6, 62, .6], [6.67, 60, .3], [7, 59, .6], [7.67, 57, .3], [8, 55, 1.4]]; let b0 = 0; for (const [b, n, l] of S) { await s.sleep((b - b0) * .62); b0 = b; m.puff(.8); snore('lun', n, { g: .9, dur: l * .62 }); if (b % 2 === 0) pop(m, 'mkf', 1); } await s.sleep(1.3);
    await line('me_19c', null, { gap: .2 }); await line('ao_19b', null, { gap: .5 });
    awake(c, 0); c.lidT = .8; c.look = [.8, .1]; await face(s, c, 1.55, .9, .9); await line('cai_19b', c, { gap: .6 }); { const o = where(m); camTo({ z: 1.7, x: o.x * .9, y: o.y * .55 }, 1.0); } await s.sleep(.5); await line('mkf_19z', m, { gap: .8 });
    { const o = where(c); camTo({ z: 1.55, x: o.x * .9, y: o.y * .55 }, 1.0); } c.look = [.3, .3]; await s.sleep(.4); await line('cai_19c', c, { gap: .2 }); await line('me_19d', null, { gap: .4 }); c.feel = .8; await line('cai_19d', c, { gap: .7 }); d.film = { show: 0 }; sfx('peg', .5, .9);
    camTo({ z: 1.1, x: 0, y: .03 }, 1.4); c.wake = 0; c.lidT = 0; c.puff(.9); snore('cai', 67, { g: .7 }); await s.sleep(1.2); await line('ao_19c', null, { gap: 1.0 });
  },
};
