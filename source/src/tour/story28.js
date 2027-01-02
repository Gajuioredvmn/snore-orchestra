// 第二十八關：打烊了，她最後才叫醒袋伯。阿伯，明天一樣的位子喔。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(28); const d = DEF[28], a = P('dai'), b = P('bian'), c = P('lei'), e = P('thu'), w = d.W; d.film = { mx: -.45 }; d.mx = -.45; A.amb('store', .35); G.lt = [.12, .96, 0]; G.li = [...G.lt];
    for (const p of [b, c, e]) { awake(p, 0); p.lidT = .9; p.look = [0, .2]; } a.wake = 0; a.lidT = 0; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.0); await line('ao_28a', null, { gap: .3 }); { const o = where(w); camTo({ z: 1.4, x: o.x * .7, y: o.y * .7 }, 1.0); } w.feel = .9; await line('zjj_28a', w, { gap: .4 }); d.film = { mx: .2 };
    await face(s, b, 1.6, .9, .9); await line('bian_28a', b, { gap: .3 }); await face(s, c, 1.6, .9, .6); c.look = [-.6, .1]; await line('lei_28a', c, { gap: .4 }); d.film = { mx: 1.3 }; await face(s, e, 1.6, .9, .7); await line('thu_28a', e, { gap: .5 }); await face(s, a, 1.5, .9, .9); await line('me_28a', null, { gap: .3 }); a.puff(.8); snore('fan', 46, { g: .7 }); await s.sleep(.9); await line('dai_28a', a, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['thu', 'lei', 'bian'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.24); p.puff(.9); snore(['gan', 'zhen', 'bao'][i], [55, 64, 50][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.42); } await line('ao_28b', null, { gap: .5 }); d.film = { mx: .935, at: 3 }; await line('zjj_28f', w, { gap: .1 }); await line('me_28b', null, { gap: .1 }); d.film = { mx: .935, at: 3, pose: 3 }; await s.sleep(1.5); d.film = { mx: 0 }; await s.sleep(.8);
    if (!sv.t28) {
      await drill(28, [async (g, s) => {
        d.film = { mx: -.905, at: 0 }; tip('店員在看<br><em>按住</em>，她走了再放'); const q = [note(g, 'hold', 0, 3.2, { d: 1.6, m: 58 }), note(g, 'hold', 2, 6.4, { d: 1.6, m: 65 })]; s.sleep(4.9).then(() => { if (d.film) d.film = { mx: .445, at: 2 }; }).catch(() => {}); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 14); await s.sleep(.3); const ok = q.some((n) => n.s === 1); if (!ok) tip('再一次<br>按住，<em>尾巴走完再放</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t28 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const w = d.W, a = P('dai'), b = P('bian'), c = P('lei'), e = P('thu');
    G.lt = [.55, .48, 0]; A.amb('store', .25); d.film = { mx: 0 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.04, x: 0, y: .03 }, .1); await s.sleep(.8); await line('zjj_28g', w, { gap: .5 });
    d.film = { mx: .935, at: 3 }; { const o = where(e); camTo({ z: 1.5, x: o.x * .75, y: o.y * .6 }, 1.1); } await s.sleep(.9); await line('zjj_28h', w, { gap: .2 }); awake(e, 0); e.lidT = .7; e.look = [0, .5]; await line('thu_28b', e, { gap: .5 }); e.wake = 0; e.lidT = 0;
    d.film = { mx: .23, at: 1 }; { const o = where(c); camTo({ z: 1.5, x: o.x * .6, y: o.y * .6 }, 1.0); } await s.sleep(.8); await line('zjj_28i', w, { gap: .2 }); await line('lei_28b', c, { gap: .6 });
    // 最後才是袋伯
    G.lt = [.85, .18, 0]; d.film = { mx: -.905, at: 0 }; { const o = where(a); camTo({ z: 1.5, x: -.18, y: o.y * .6 }, 1.5); } await s.sleep(1.8); w.feel = .8; await line('zjj_28j', w, { gap: .5 }); awake(a, 0); a.lidT = .45; a.look = [.8, .1]; await s.sleep(.6); await line('dai_28b', a, { gap: .4 }); await line('zjj_28k', w, { gap: 1.0 }); a.wake = 0; a.lidT = 0; a.puff(.8); snore('fan', 46, { g: .6 }); await s.sleep(1.2); await line('ao_28c', null, { gap: .4 }); await line('me_28c', null, { gap: 1.0 });
    camTo({ z: 1.0, x: 0, y: .03 }, 1.6); d.film = { mx: 0 }; await s.sleep(.9); await line('zjj_28l', w, { gap: .3 }); await line('ao_28d', null, { gap: .3 }); await line('zjj_28m', w, { gap: 1.0 });
  },
};
