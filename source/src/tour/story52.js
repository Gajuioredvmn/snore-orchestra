// 第五十二關：牙醫隔壁就是消防隊，胡嚕在這裡開車。鈴響，出勤，是一個阿嬤忘記關火。回來的路上，只有開車的他醒著。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(52); const d = DEF[52], a = P('sui'), b = P('myn'), c = P('mxh'), h = P('hu'); d.film = { suit: [0, 0, 0, 0] }; d.r0 = d.sl = d.bk = -9; A.amb('barrack', .5); G.lt = [.1, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, -.05]; } h.feel = .6; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0);
    await line('me_52a', null, { gap: .3 }); await face(s, h, 1.5, .9, .8); await line('hu_52a', h, { gap: .3 }); await line('me_52b', null, { gap: .3 }); await line('hu_52b', h, { gap: .6 }); await face(s, a, 1.5, .9, .8); a.feel = .1; await line('sui_52a', a, { gap: .4 }); await face(s, c, 1.5, .9, .7); c.look = [-.8, .1]; c.feel = -.3; await line('mxh_52a', c, { gap: .3 }); await face(s, a, 1.5, .9, .6); a.look = [.7, .05]; await line('sui_52b', a, { gap: .6 });
    await face(s, b, 1.5, .9, .7); b.feel = .2; await line('myn_52a', b, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); sfx('ui2', .5, .7); G.lt = [.85, .15, 0];
    for (const [i, id] of ['hu', 'sui', 'mxh', 'myn'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['hu', 'bao', 'lun', 'zhen'][i], [53, 48, 65, 72][i], { g: .65 }); pop(p, id, 1.1); await s.sleep(.42); } await line('me_52c', null, { gap: .4 });
    if (!sv.t52) {
      await drill(52, [async (g, s) => {
        d.film = null; tip('鈴響的時候<br>先<em>兩指一起</em>，再把衣服<em>往上撥</em>'); const q = [1, 2].map((l) => note(g, 'tap', l, 2.8, { m: [67, 76][l - 1] })); const f = [0, 1, 2, 3].map((l, i) => note(g, 'fl', l, 4.0 + i * .7, { k: 0, m: [60, 72, 67, 55][i] })); let r = 0; const w = [0, 0, 0, 0]; await until(s, () => { if (!r && g.T > q[0].t) { r = 1; d.ring(d); } f.forEach((n, i) => { if (!w[i] && g.T > n.t) { w[i] = 1; d.wear(d, i, 1); } }); return [...q, ...f].every((n) => n.s && n.s !== 3); }, 11); const ok = [...q, ...f].filter((n) => n.s === 1).length >= 4; if (!ok) tip('看到往上的箭頭<br>手指<em>往上撥</em>'); else sfx('gold', .4); await s.sleep(.9); [0, 1, 2, 3].forEach((i) => d.wear(d, i, 0)); return ok;
      }, async (g, s) => {
        tip('最後，從左邊<em>滑到右邊</em><br>四個人一起下去'); const q = k.slide(g, 2.8, 1, .26, [60, 64, 67, 72]); let r = 0; await until(s, () => { if (!r && g.T > q[0].t) { r = 1; d.slide(d); } return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('手指按著，<em>一路滑過去</em>'); else sfx('gold', .5); await s.sleep(1.2); return ok;
      }]); sv.t52 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('sui'), b = P('myn'), c = P('mxh'), h = P('hu');
    d.film = { suit: [1, 1, 1, 1] }; d.r0 = d.sl = d.bk = -9; G.lt = [0, 1, .0]; A.amb('barrack', .35); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } awake(h, .1); h.lidT = .7; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.8);
    await line('me_52d', null, { gap: .4 }); await face(s, h, 1.5, .9, 1.0); h.look = [-.2, -.1]; await line('hu_52c', h, { gap: .5 }); await line('hu_52d', h, { gap: .7 }); await face(s, b, 1.5, .9, 1.0); await line('hu_52e', null, { gap: .5 }); camTo({ z: 1.02, x: 0, y: .03 }, 1.2); await line('hu_52f', h, { gap: .7 }); await line('me_52e', null, { gap: .4 }); h.feel = .5; await face(s, h, 1.5, .9, .8); await line('hu_52g', h, { gap: .9 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); h.feel = .1; h.look = [-.8, -.1]; await line('hu_52h', h, { gap: .4 }); await line('hu_52i', h, { gap: .8 }); await line('hu_52j', h, { gap: .5 }); await line('me_52f', null, { gap: .4 }); c.puff(.8); await line('mxh_52b', c, { gap: .8 });
    await face(s, h, 1.5, .9, .9); h.look = [0, 0]; await line('hu_52k', h, { gap: .3 }); h.lidT = .2; await s.sleep(.6); h.wake = 0; h.lidT = 0; h.puff(1); snore('hu', 53, { g: .6 }); pop(h, 'hu', 1.2); await s.sleep(1.1); camTo({ z: 1, x: 0, y: 0 }, .5); d.film = { suit: [1, 1, 1, 1], alarm: 1 }; d.ring(d); await s.sleep(1.4);
  },
};
