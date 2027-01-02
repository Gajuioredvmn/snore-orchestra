// 第六十四關（第八章結尾）：滿姨累倒了。敖葉坐在床邊，第一次聽到媽媽打呼。原來那扇門，兩邊都有人在聽。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(64); const d = DEF[64], a = P('sin'), b = P('man'), c = P('hu'), e = P('an'), y = P('ao'); d.film = { hr: 92 }; d.ok = 0; d.hd = -9; d.hr = 92; A.amb('clinic', .3); G.lt = [.3, .9, 0]; G.li = [...G.lt];
    for (const p of [a, c, e]) { awake(p, 0); p.lidT = .8; p.look = [.3, -.1]; } b.wake = 0; b.lidT = 0; y.wake = 1; y.lidT = .95; y.look = [.95, -.1]; y.feel = -.4; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_64a', null, { gap: .4 }); await face(s, a, 1.5, .9, .8); await line('sin_64a', a, { gap: .4 }); await face(s, c, 1.5, .9, .8); c.look = [-.9, -.1]; await line('hu_64a', c, { gap: .4 }); await face(s, e, 1.5, .9, .8); e.look = [-.9, 0]; await line('an_64a', e, { gap: .6 });
    await face(s, y, 1.5, .9, .8); await line('ao_64a', y, { gap: .4 }); await line('ao_64b', y, { gap: .5 }); await line('me_64b', null, { gap: .3 }); y.look = [.9, -.5]; await line('ao_64c', y, { gap: .9 }); camTo({ z: 1, x: 0, y: 0 }, 1.2); await line('sin_64b', a, { gap: .5 });
    for (const [p, w] of [[a, .7], [c, .5], [e, .5]]) { p.lidT = .3; await s.sleep(w * .5); p.wake = 0; p.lidT = 0; p.puff(.8); await s.sleep(w * .5); } G.lt = [.55, .55, 0]; await s.sleep(.6);
    if (!sv.t64) {
      await drill(64, [async (g, s) => {
        d.film = null; tip('救護車的燈<br>按著，<em>一路滑到右邊</em>'); const q = k.slide(g, 2.8, 1, .22, [69, 72, 76, 81]); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('手指不要離開，<br><em>滑過去</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('滿姨的長音<br><em>按住，像握著她的手</em>'); const q = [note(g, 'hold', 1, 2.8, { d: 1.6, m: 64 }), note(g, 'hold', 1, 5.4, { d: 1.6, m: 72 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 11); const ok = q.every((n) => n.s === 1); if (!ok) tip('按到<em>線的尾巴</em>再放'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t64 = 1; save(); tip();
    }
    d.film = null; d.ok = 0; d.hr = 92;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('sin'), b = P('man'), c = P('hu'), e = P('an'), y = P('ao');
    d.film = { hr: 62 }; G.lt = [.9, .2, 0]; A.amb('clinic', .18); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } y.wake = 1; y.lidT = .7; y.look = [.95, -.1]; y.feel = .5; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.6); b.puff(1); snore('man', 50, { g: .7 }); await face(s, b, 1.45, .9, .9); await s.sleep(1.8); b.puff(1); snore('man', 48, { g: .6 }); await face(s, y, 1.55, .9, .9); await s.sleep(.8); await line('ao_64d', y, { gap: 1.0 }); await line('me_64c', null, { gap: 1.0 });
    G.lt = [.05, .1, .95]; camTo({ z: 1, x: 0, y: 0 }, 1.6); await s.sleep(1.4); awake(a, .1); a.lidT = .8; await face(s, a, 1.4, .9, .8); await line('sin_64c', a, { gap: .6 }); awake(b, .1); b.lidT = .8; await face(s, b, 1.5, .9, .9); await line('man_64a', b, { gap: .3 }); awake(e, .1); e.lidT = .75; e.look = [-.9, 0]; camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('an_64b', e, { gap: .7 });
    camTo({ z: 1.5, x: -.20, y: -.02 }, 1.6); b.look = [-.9, -.1]; await line('ao_64e', y, { gap: .7 }); await line('man_64b', b, { gap: .6 }); y.look = [.9, .2]; await line('ao_64f', y, { gap: .4 }); await line('man_64c', b, { gap: .4 }); d.film = { hr: 62, pat: 1 }; sfx('tick2', .15); await s.sleep(.5); await line('man_64d', b, { gap: 1.3 }); y.look = [.5, -.7]; y.lidT = .35; await s.sleep(1.2); await line('me_64d', null, { gap: 1.2 });
    camTo({ z: 1, x: 0, y: 0 }, 1.8); await s.sleep(.8); c.puff(1); snore('hu', 43, { g: .6 }); await s.sleep(1.3); sfx('buzz', .5); await s.sleep(.8); await line('jie_64r1', null, { gap: .4 }); await line('me_64e', null, { gap: .3 }); await line('jie_64r2', null, { gap: .9 });
  },
};
