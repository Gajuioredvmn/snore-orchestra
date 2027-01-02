// 第五十三關：石不動和常考下了四十年，今天是最後一盤。兩個人都睡著了。裁判把鐘按停，寫「封棋」：沒有下完，就不是最後一盤。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(53); const d = DEF[53], a = P('sbd'), b = P('chp'), c = P('jil'), e = P('chk'); d.film = { n: 0, act: 0, el: 0 }; d.pt = d.cs = -9; A.amb('lib', .35); G.lt = [0, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, -.1]; } a.look = [.6, -.1]; e.look = [-.6, -.1]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_53a', null, { gap: .5 }); await face(s, b, 1.5, .9, .9); await line('chp_53a', b, { gap: .6 }); await face(s, a, 1.5, .9, .8); await line('sbd_53a', a, { gap: .5 }); await face(s, e, 1.5, .9, .8); e.feel = .4; await line('chk_53a', e, { gap: .4 }); await line('sbd_53b', a, { gap: .8 });
    await face(s, c, 1.5, .9, .8); c.look = [-.4, -.2]; await line('jil_53a', c, { gap: .3 }); await line('chp_53b', b, { gap: .7 }); camTo({ z: 1, x: 0, y: 0 }, 1.2);
    a.look = [.5, -.5]; d.film = { n: 0, act: 0, el: 0, reach: 0 }; await s.sleep(.55); d.film = { n: 1, act: 1, el: 2, reach: 0 }; d.place(d, 0); await s.sleep(.6); d.film = { n: 1, act: 1, el: 4 }; await s.sleep(.8); e.look = [-.5, -.5]; d.film = { n: 1, act: 1, el: 5, reach: 1 }; await s.sleep(.55); d.film = { n: 2, act: 0, el: 6, reach: 1 }; d.place(d, 1); await s.sleep(.6); d.film = { n: 2, act: 0, el: 8 }; await s.sleep(1.2);
    for (const [i, id] of ['sbd', 'chk', 'chp', 'jil'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.4); p.puff(.8); snore(['bao', 'gan', 'zhen', 'lun'][i], [50, 62, 66, 74][i], { g: .6 }); pop(p, id, 1.1); await s.sleep(.6); } await line('ao_53a', null, { gap: .3 }); await line('me_53b', null, { gap: .5 });
    if (!sv.t53) {
      await drill(53, [async (g, s) => {
        tip('呼吸很長<br>手指<em>按住</em>，吐完再放'); const q = [note(g, 'hold', 0, 2.8, { d: 1.9, m: 50 }), note(g, 'hold', 3, 5.2, { d: 1.9, m: 66 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 11); const ok = q.every((n) => n.s === 1); if (!ok) tip('按著不要放<br>到<em>線的尾巴</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('下完一手，按鐘<br>手指<em>一路滑到右邊</em>'); const q = k.slide(g, 2.8, 1, .30, [62, 66, 69, 74]); let r = 0; await until(s, () => { if (!r && g.T > q[0].t) { r = 1; d.ci = 0; d.cs = d.tt; } return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('手指按著，<em>一路滑過去</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t53 = 1; save(); tip();
    }
    d.film = null; d.ci = -1;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('sbd'), b = P('chp'), c = P('jil'), e = P('chk');
    d.film = { n: 30, act: 0, el: 120 }; d.pt = d.cs = -9; G.lt = [0, .15, .9]; A.amb('lib', .3); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.2); a.puff(.8); snore('bao', 50, { g: .5 }); await s.sleep(1.4); e.puff(.8); snore('gan', 62, { g: .5 }); await s.sleep(1.4);
    awake(b, .1); b.lidT = .8; await face(s, b, 1.5, .9, 1.1); b.look = [-.6, -.2]; await s.sleep(.7); b.look = [.6, -.2]; await s.sleep(.8); awake(c, .1); c.lidT = .8; c.look = [-.6, 0]; await line('jil_53b', c, { gap: .5 }); b.look = [.4, 0]; await line('chp_53c', b, { gap: .5 }); await line('jil_53c', c, { gap: .9 });
    b.look = [0, -.4]; camTo({ z: 1, x: 0, y: 0 }, 1.1); await s.sleep(.6); sfx('knock', .5, 1.3); d.film = { n: 30, act: 0, el: 120, stop: 1 }; await s.sleep(1.1); await line('chp_53d', b, { gap: .5 }); sfx('stamp', .6, .9); d.film = { n: 30, act: 0, el: 120, stop: 1, seal: 1 }; camTo({ z: 1.25, x: 0, y: .17 }, 1.4); await s.sleep(1.5); await line('chp_53e', b, { gap: 1.0 });
    camTo({ z: 1, x: 0, y: 0 }, 1.3); awake(e, .1); e.lidT = .5; await face(s, e, 1.5, .9, 1.0); e.look = [-.6, -.1]; await line('chk_53b', e, { gap: .7 }); awake(a, .1); a.lidT = .45; await face(s, a, 1.5, .9, .9); a.look = [.6, 0]; await line('sbd_53c', a, { gap: .9 }); await face(s, e, 1.5, .9, .8); e.feel = .5; await line('chk_53c', e, { gap: .5 }); e.wake = 0; e.lidT = 0; e.look = [0, 0]; e.puff(.9); snore('gan', 62, { g: .5 }); pop(e, 'chk', 1.1); await s.sleep(1.4);
    camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('me_53c', null, { gap: .6 }); await line('an_53a', null, { gap: .3 }); await line('me_53d', null, { gap: .8 });
  },
};
