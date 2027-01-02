// 第六十一關：末班車走了，網咖還亮著。賴床被裁員，每天穿西裝來這裡坐。媽媽打來問吃飽沒，他說剛開完會；隔壁的客人聽到，把鍵盤敲得很大聲。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(61); const d = DEF[61], a = P('lai'), b = P('xxn'), c = P('lge'), e = P('daj'); d.film = {}; d.r0 = -9; d.ws = []; A.amb('store', .5); G.lt = [.35, .75, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .7; p.look = [0, -.35]; } a.lidT = .9; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await line('me_61a', null, { gap: .4 }); await face(s, a, 1.5, .9, .8); a.look = [0, .05]; await line('lai_61a', a, { gap: .4 }); await line('me_61b', null, { gap: .3 }); await line('lai_61b', a, { gap: .5 }); await line('ao_61a', null, { gap: .3 }); a.look = [.3, -.4]; await line('lai_61c', a, { gap: .8 });
    await face(s, b, 1.5, .9, .7); b.look = [-.7, 0]; await line('xxn_61a', b, { gap: .5 }); a.feel = -.3; await face(s, a, 1.5, .9, .7); await line('lai_61d', a, { gap: .8 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); G.lt = [.95, .15, 0]; for (const [i, id] of ['lge', 'daj', 'xxn', 'lai'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['bao', 'zhen', 'lun', 'lai'][i], [50, 79, 72, 60][i], { g: .65 }); pop(p, id, 1.1); await s.sleep(.42); }
    if (!sv.t61) {
      await drill(61, [async (g, s) => {
        d.film = null; tip('電話響了！<br>手指<em>一直點、一直點</em>'); const n = note(g, 'mash', 9, 3.0, { len: 2.4, need: 9, m: 79 }); let r = 0; await until(s, () => { if (!r && g.T > n.t - .6) { r = 1; d.ring(d); } return n.s && n.s !== 3; }, 10); const ok = n.s === 1; if (!ok) tip('再快一點！<br><em>哪裡都可以點</em>'); else sfx('gold', .4); await s.sleep(1.0); return ok;
      }, async (g, s) => {
        tip('平常照著旋律點<br>有時候會<em>慢半拍</em>'); const q = [[3, 0], [0, .35], [1, .7], [2, 1.05], [3, 1.75], [1, 2.1]].map(([l, r]) => note(g, 'tap', l, 2.6 + r, { m: [64, 72, 60, 79][l] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('不用急，<em>看圈圈</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t61 = 1; save(); tip();
    }
    d.film = null; d.pw = 0;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('lai'), b = P('xxn'), c = P('lge'), e = P('daj');
    d.film = {}; d.r0 = -9; d.ws = []; G.lt = [.2, .1, .75]; A.amb('store', .3); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.6); d.film = { call: 1 }; d.ring(d); await s.sleep(.9); awake(a, .1); a.lidT = 1; await s.sleep(.5); d.film = { phone: 1 }; await face(s, a, 1.5, .9, .7); await line('lai_61e', a, { gap: .3 }); await line('lma_61a', null, { gap: .4 }); a.look = [.4, -.3]; await line('lai_61f', a, { gap: .3 }); await line('lma_61b', null, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, 1.0); awake(b, .1); b.lidT = .8; b.look = [-.8, 0]; await s.sleep(.7); d.film = { phone: 1, type: [1] }; for (let i = 0; i < 8; i++) { sfx('tick', .3, .8 + Math.random() * .5); await s.sleep(.10); } awake(c, .1); c.lidT = .8; awake(e, .1); e.lidT = .8; d.film = { phone: 1, type: [1, 2, 3] }; for (let i = 0; i < 14; i++) { sfx('tick', .35, .8 + Math.random() * .5); await s.sleep(.08); } await line('xxn_61b', b, { gap: .2 }); await line('daj_61a', e, { gap: .2 }); await line('lge_61a', c, { gap: .4 });
    await line('lma_61c', null, { gap: .5 }); d.film = { phone: 1 }; await face(s, a, 1.5, .9, 1.0); a.feel = .2; await line('lai_61g', a, { gap: .5 }); await line('lma_61d', null, { gap: .8 }); d.film = {}; a.look = [0, -.5]; await s.sleep(1.2); camTo({ z: 1, x: 0, y: 0 }, 1.1); a.look = [.8, 0]; await line('lai_61h', a, { gap: .5 }); await line('xxn_61c', b, { gap: .8 });
    await face(s, a, 1.5, .9, .9); a.look = [0, 0]; await line('lai_61i', a, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('me_61c', null, { gap: .4 }); await line('lai_61j', a, { gap: .9 });
  },
};
