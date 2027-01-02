// 第二十九關：老師慢慢說，好，起來了。沒有人起來。她把燈關暗，又多放了一首。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(29); const d = DEF[29], a = P('fei'), b = P('bnf'), c = P('kma'), e = P('zjj'), w = d.W, O = d.O; d.film = { free: 1 }; A.amb('hall', .35); G.lt = [0, .95, .1]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.0); await face(s, e, 1.5, .9, .9); await line('zjj_29a', e, { gap: .4 });
    await face(s, a, 1.6, .9, .7); a.look = [.4, -.7]; await line('fei_29a', a, { gap: .4 }); await face(s, b, 1.6, .9, .7); b.lidT = .5; await line('bnf_29a', b, { gap: .4 }); await face(s, c, 1.6, .9, .7); c.look = [.7, .2]; await line('kma_29a', c, { gap: .5 });
    { const o = where(w); camTo({ z: 1.4, x: -.06, y: o.y * .7 }, 1.0); } await s.sleep(.7); await line('yga_29a', w, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, .9);
    for (const [i, id] of ['bnf', 'zjj', 'kma', 'fei'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.14); p.puff(.9); snore(['zhen', 'gan', 'tong', 'lun'][i], [67, 59, 71, 62][i], { g: .6 }); pop(p, id, 1.1); await s.sleep(.22); } await s.sleep(.8);
    { const o = where(O); camTo({ z: 1.4, x: o.x * .6, y: o.y * .6 }, 1.0); } O.look = [.3, -.5]; await s.sleep(.5); await line('ao_29a', O, { gap: .5 }); w.lidT = .8; await line('yga_29e', w, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, .9); d.film = null; await s.sleep(.4);
    if (!sv.t29) {
      await drill(29, [async (g, s) => {
        d.film = null; tip('慢慢的。<em>按住</em>，吸一口氣'); const q = [note(g, 'hold', 1, 3.2, { d: 2.0, m: 69 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.some((n) => n.s === 1); if (!ok) tip('再一次<br>按著，<em>不要急著放</em>'); await s.sleep(.6); return ok;
      }, async (g, s) => {
        tip('老師敲缽的時候<br><em>手放開，不要動</em>'); d.film = { still: 1, t0: d.tt }; d.bowl(d, d.tt, .5); await s.sleep(3.2); d.film = null; sfx('gold', .5); await s.sleep(.7); return true;
      }]); sv.t29 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const w = d.W, O = d.O;
    G.lt = [.30, .80, 0]; A.amb('hall', .3); d.film = { free: 1 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.04, x: 0, y: .03 }, .1); await s.sleep(1.0); w.lidT = .7; w.look = [0, -.4]; await line('yga_29f', w, { gap: 1.0 }); w.look = [-.5, -.5]; await s.sleep(.9); w.look = [.5, -.5]; await s.sleep(.9); d.P[1].puff(.8); snore('zhen', 67, { g: .5 }); await s.sleep(1.2);
    { const o = where(O); camTo({ z: 1.35, x: -.08, y: o.y * .6 }, 1.1); } O.look = [.7, .2]; await line('ao_29b', O, { gap: .3 }); w.look = [-.6, -.1]; await line('yga_29g', w, { gap: .7 });
    // 手機亮了，她把燈關暗
    sfx('tick2', .4, 1.4); await s.sleep(.25); sfx('tick2', .4, 1.4); await s.sleep(.8); w.look = [-.7, -.7]; await line('fei_29b', P('fei'), { gap: .6 }); sfx('knock', .2, .8); G.lt = [1.0, .10, 0]; camTo({ z: 1.0, x: 0, y: .03 }, 1.6); await s.sleep(1.8); w.look = [0, -.3]; await line('yga_29h', w, { gap: 1.0 }); d.bowl(d, d.tt, .4); await s.sleep(2.2); await line('sin_29a', null, { gap: .3 }); O.look = [-.8, .1]; await line('ao_29c', O, { gap: 1.0 });
  },
};
