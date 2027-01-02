// 第四十七關：以前在坑裡休息，要聽到旁邊的人打呼才放心。沒有聲音，就去搖他。有一次，搖了很久。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(47); const d = DEF[47], a = P('shk'), b = P('mtn'), e = P('dlg'); d.film = { dark: 0, at: 0 }; d.dk = 0; d.cg = null; A.amb('hut', .25); G.lt = [.05, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, -.1]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .03 }, 8); await s.sleep(1.0); await face(s, a, 1.5, .9, .9); await line('shk_47a', a, { gap: .4 }); await line('ao_47a', null, { gap: .3 }); await line('shk_47b', a, { gap: .4 }); await face(s, b, 1.5, .9, .9); b.feel = .6; await line('mtn_47a', b, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('shk_47c', null, { gap: .4 }); sfx('tock', .6, .7); d.film = { dark: .88, at: XS(3) }; G.lt = [1.0, .0, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; } await s.sleep(1.2);
    for (const i of [3, 2, 1, 0]) { const id = d.lanes[i], p = P(id); d.film = { dark: .88, at: XS(i) }; await s.sleep(.42); p.puff(1); snore(['bao', 'hu', 'zhen', 'lun'][i], [45, 50, 62, 69][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.5); }
    await line('me_47a', null, { gap: .3 }); await line('shk_47d', null, { gap: .5 });
    if (!sv.t47) {
      await drill(47, [async (g, s) => {
        d.film = null; tip('光照到誰<br><em>就按誰</em>'); const q = [0, 2, 1, 3, 0].map((l, i) => note(g, 'tap', l, 2.6 + i * .8, { m: [57, 65, 62, 69, 57][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('再一次<br>先看光，<em>再看圈</em>'); else sfx('gold', .4); await s.sleep(.8); return ok;
      }, async (g, s) => {
        d.film = { quiet: 1, dark: .86, at: XS(1) }; tip('他沒有聲音了<br><em>一直點，搖他</em>'); const n = note(g, 'mash', 9, 2.8, { len: 2.2, need: 7, m: 57 }); await until(s, () => n.s === 1 || n.s === 2, 8); const ok = n.s === 1; d.film = null; if (!ok) tip('不要停，<em>快一點</em>，一直點'); else { d.okk = { t: d.tt, i: 1 }; P('mtn').puff(1.2); snore('hu', 50, { g: .9 }); sfx('gold', .5); } await s.sleep(1.1); return ok;
      }]); sv.t47 = 1; save(); tip();
    }
    d.film = null;
    function XS(i) { return [-.810, -.270, .270, .810][i]; }
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('shk'), b = P('mtn');
    d.film = { dark: .88, at: 0 }; G.lt = [1, 0, 0]; A.amb('hut', .25); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .02 }, .1); await s.sleep(1.2); d.film = { dark: .88, at: -.81 }; await s.sleep(.9); awake(a, .2); a.lidT = .8; a.look = [0, -.1]; await face(s, a, 1.45, .9, .9); await line('shk_47e', a, { gap: .5 }); await line('shk_47f', a, { gap: .6 }); await line('me_47b', null, { gap: .8 });
    a.look = [.1, -.6]; await line('shk_47g', a, { gap: .5 }); await line('shk_47h', a, { gap: 2.0 }); await line('ao_47b', null, { gap: .9 }); a.look = [.8, -.1]; d.film = { dark: .88, at: -.27 }; await face(s, b, 1.45, .9, 1.1); b.puff(1); snore('hu', 50, { g: .7 }); pop(b, 'mtn', 1.2); await s.sleep(1.4); await line('shk_47i', null, { gap: .9 }); awake(b, 0); b.lidT = .4; await line('mtn_47b', b, { gap: .7 }); b.lidT = 0; b.wake = 0;
    camTo({ z: 1, x: 0, y: 0 }, 1.4); d.film = { dark: 0, at: 0 }; sfx('tock', .5, .8); G.lt = [0, 1, 0]; await s.sleep(1.2); await face(s, a, 1.45, .9, .9); a.look = [0, -.1]; a.feel = .5; await line('shk_47j', a, { gap: .4 }); await line('shk_47k', a, { gap: .4 }); await line('ao_47c', null, { gap: .9 });
  },
};
