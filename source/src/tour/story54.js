// 第五十四關：安全現在顧博物館。每間展間都有一個睡著的志工。巡完，他坐在一幅海的前面——他三十年沒有回去的老家。梁上君抱著長高的盆栽來接他吃早餐。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(54); const d = DEF[54], a = P('gzn'), b = P('tao'), c = P('hkg'), e = P('zln'), j = P('an'); d.film = { pic: -1, off: 1 }; d.b0 = -9; A.amb('hall', .3); G.lt = [.15, 1.0, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .8; p.look = [0, -.1]; } j.wake = 1; j.lidT = .95; j.feel = .3; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await face(s, j, 1.5, .9, .8); await line('an_54a', j, { gap: .4 }); await line('me_54a', null, { gap: .3 }); await line('an_54b', j, { gap: .7 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('an_54c', j, { gap: .4 }); await face(s, a, 1.5, .9, .7); a.feel = .4; await line('gzn_54a', a, { gap: .3 }); await face(s, e, 1.5, .9, .7); await line('zln_54a', e, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, 1.0); sfx('ui2', .5, .7); G.lt = [.86, .14, 0]; for (const [i, id] of ['tao', 'gzn', 'zln', 'hkg'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['bao', 'mi', 'lun', 'zhen'][i], [46, 65, 70, 77][i], { g: .6 }); pop(p, id, 1.1); await s.sleep(.42); } await line('an_54d', j, { gap: .4 }); sfx('torch', .6, 1); d.film = { pic: 0 }; await s.sleep(1.2);
    if (!sv.t54) {
      await drill(54, [async (g, s) => {
        d.film = null; d.mp = 0; tip('手電筒照到下一幅<br>手指<em>跟著滑過去</em>'); const q = k.slide(g, 2.8, 1, .28, [58, 62, 65, 70]); await until(s, () => { if (g.T > q[0].t) d.mp = 1; return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('手指按著<br><em>從左邊一路滑到右邊</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        d.mp = 2; tip('城門的鐘<br><em>兩指一起</em>'); const q = []; [0, 1].forEach((i) => [0, 3].forEach((l) => q.push(note(g, 'tap', l, 2.6 + i * 1.8, { m: l ? 75 : 51 })))); let c_ = 0; await until(s, () => { for (const i of [0, 1]) if (c_ === i && g.T > q[i * 2].t) { c_++; d.b0 = d.tt; d.bell = 1; sfx('bell2', .5, .55); } return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('最左邊和最右邊，<em>同時</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t54 = 1; save(); tip();
    }
    d.film = null; d.bell = 0;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const j = P('an'), m = P('lia');
    d.film = { pic: -1, off: 1, gone: 1 }; d.b0 = -9; G.lt = [0, .1, .9]; A.amb('hall', .22); j.wake = 1; j.lidT = .85; j.feel = 0; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.2); await line('me_54b', null, { gap: .6 }); d.film = { pic: 3, gone: 1 }; sfx('torch', .5, 1); await s.sleep(1.4); camTo({ z: 1.5, x: -.26, y: -.20 }, 1.8); await s.sleep(1.4); await line('me_54c', null, { gap: .6 }); d.film = { pic: 3, gone: 1, turn: 1, off: 1 }; camTo({ z: 1.16, x: -.08, y: -.04 }, 1.6); await s.sleep(1.6); await line('an_54e', j, { gap: .5 }); await line('an_54f', j, { gap: .9 });
    await line('me_54d', null, { gap: .5 }); await line('an_54g', j, { gap: 1.0 }); camTo({ z: 1, x: 0, y: 0 }, 1.3); for (let i = 0; i < 4; i++) { sfx(i % 2 ? 'foot0' : 'foot1', .4, 1); await s.sleep(.28); } d.film = { pic: 3, gone: 1, turn: 1, off: 1, lia: 1 }; m.wake = 1; m.lidT = .9; m.wT = 0; m.feel = .5; m.look = [.5, .1]; await s.sleep(.5); await line('lia_54a', m, { gap: .4 }); d.film = { pic: 3, gone: 1, lia: 1, off: 1 }; await s.sleep(.9); j.feel = .2; j.look = [-.7, -.2]; await line('an_54h', j, { gap: .4 }); await face(s, m, 1.6, .9, .9); m.look = [.2, -.6]; await line('lia_54b', m, { gap: .8 });
    camTo({ z: 1, x: 0, y: 0 }, 1.2); m.look = [.6, .2]; await line('lia_54c', m, { gap: .7 }); await line('an_54i', j, { gap: .5 }); j.feel = .6; await line('lia_54d', m, { gap: 1.0 });
    await line('jie_54a', null, { gap: .9 });
  },
};
