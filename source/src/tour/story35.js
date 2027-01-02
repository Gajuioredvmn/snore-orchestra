// 第三十五關：少了七樣東西。袋伯端來三個便當，說：「好兄弟，吃飽一點。」燈一閃，三個人影站在桌子後面。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(35); const d = DEF[35], a = P('zyu'), b = P('shr'), c = P('gzh'), e = P('she'); d.film = {}; d.gone = {}; A.amb('hut', .35); G.lt = [.10, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, 0]; } b.wake = 0; b.lidT = 0; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(.9); await line('ao_35a', null, { gap: .5 }); await face(s, a, 1.6, .9, .9); await line('zyu_35a', a, { gap: .3 }); await face(s, c, 1.6, .9, .6); await line('gzh_35a', c, { gap: .3 }); await face(s, e, 1.6, .9, .6); await line('she_35a', e, { gap: .5 });
    camTo({ z: 1.02, x: 0, y: .03 }, 1.0); await line('me_35a', null, { gap: .3 }); await line('zyu_35b', a, { gap: .5 }); G.lt = [.42, .74, 0]; for (const [i, id] of ['zyu', 'gzh', 'she'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.2); p.puff(.9); snore(['bao', 'zhen', 'hou'][i], [43, 62, 67][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.4); } await line('ao_35b', null, { gap: .5 });
    camTo({ z: 1.35, x: 0, y: .17 }, 1.4); await s.sleep(1.0); d.film = { hand: [1, d.tt], take: 0 }; await s.sleep(1.5); await line('me_35b', null, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); await s.sleep(.5); d.film = {}; b.puff(.5); await line('shr_35a', b, { gap: .5 });
    if (!sv.t35) {
      await drill(35, [async (g, s) => {
        d.gone = {}; tip('燈一閃，<em>按住</em><br>他拿好了，再放開'); const n = note(g, 'hold', 1, 2.8, { len: 2.2, m: 60 }); s.sleep(2.2).then(() => d.film = { hand: [3, d.tt], take: 1 }); await until(s, () => n.s === 1 || n.s === 2, 9); await s.sleep(.9); d.film = {}; d.gone = {}; if (n.s === 1) sfx('gold', .5); else tip('再一次<br>按住，<em>不要太早放</em>'); await s.sleep(.8); return n.s === 1;
      }]); sv.t35 = 1; save(); tip();
    }
    d.film = null; d.gone = {};
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('zyu'), b = P('shr'), e = P('she'), w = d.K;
    G.lt = [.30, .90, 0]; A.amb('hut', .3); d.gone = { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1 }; d.film = {}; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(.9); awake(a, .1); a.lidT = 1.0; await s.sleep(.5); await line('zyu_35c', a, { gap: .4 }); d.film = { walk: 0 }; w.lidT = .8; w.look = [-.6, 0]; await s.sleep(1.2); await line('dai_35a', w, { gap: .4 }); await s.sleep(.8); w.look = [-.8, .3]; await line('dai_35b', w, { gap: .6 });
    a.wake = 0; a.lidT = 0; await line('me_35c', null, { gap: .4 }); await line('ao_35c', null, { gap: .6 }); d.film = { walk: -2.0 }; await s.sleep(2.4); d.film = { back: 1 }; sfx('tock', .4, .9); camTo({ z: 1.35, x: 0, y: .17 }, 1.6); await s.sleep(1.2); await line('dai_35c', null, { gap: .9 });
    for (let i = 0; i <= 10; i++) { d.film = { back: 1, dark: Math.min(1, i / 5), three: i / 10 }; await s.sleep(.07); } await s.sleep(.9); await line('gho_35a', null, { gap: .8 }); await line('me_35d', null, { gap: .4 }); await line('ao_35d', null, { gap: .9 }); camTo({ z: 1.0, x: 0, y: .03 }, 1.8); await s.sleep(.8);
    for (let i = 10; i >= 0; i--) { d.film = { back: 1, dark: i / 10, three: i / 10 }; await s.sleep(.05); } d.film = {}; await s.sleep(.3); awake(e, .1); e.lidT = .7; await line('she_35b', e, { gap: .9 }); d.fm = [1, 1, 1];
  },
};
