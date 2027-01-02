// 第四十四關：寄宿的貓。咪路的主人說三天就回來，已經第一百八十四天。店長的牌子早就寫好了。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(44); const d = DEF[44], w = P('mtx'); d.film = {}; d.own = false; d.fl = 0; A.amb('home', .35); G.lt = [.10, 1.0, 0]; G.li = [...G.lt]; for (const p of d.P) { p.wake = 0; p.lidT = 0; }
    awake(w, 0); w.lidT = .9; w.look = [0, -.1]; w.feel = .6; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); sfx('bell2', .25, 1.4); await s.sleep(1.0); await face(s, w, 1.5, .9, .9); await line('mtx_44a', w, { gap: .4 }); await line('ao_44a', null, { gap: .3 }); await line('mtx_44b', w, { gap: .5 });
    camTo({ z: 1.5, x: 0, y: -.20 }, 1.4); await s.sleep(1.2); await line('me_44a', null, { gap: .3 }); await line('mtx_44c', null, { gap: .5 }); camTo({ z: 1.9, x: .25, y: -.22 }, 1.2); await s.sleep(.9); await line('ao_44b', null, { gap: .8 }); await face(s, w, 1.5, .9, .9); w.feel = 0; w.look = [.5, -.5]; await line('mtx_44d', w, { gap: .9 }); w.look = [0, -.1]; w.feel = .5; await line('mtx_44e', w, { gap: .4 });
    w.lidT = .3; await s.sleep(.6); w.lidT = 0; w.wake = 0; w.feel = 0; w.puff(1); snore('yao', 62, { g: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); G.lt = [.62, .56, 0]; await s.sleep(.6);
    for (const [i, id] of ['mzn', 'mlu', 'mni', 'mmi'].entries()) { const p = P(id); p.puff(.9); snore(['zhen', 'bao', 'meng', 'mi'][i], [62, 72, 58, 76][i], { g: .6 }); pop(p, id, 1.1); await s.sleep(.6); }
    d.film = { tail: 1 }; await s.sleep(1.0); await line('me_44b', null, { gap: .4 });
    if (!sv.t44) {
      await drill(44, [async (g, s) => {
        d.film = {}; tip('尾巴蓋到臉<br><em>往外面撥開</em>'); const q = [note(g, 'fl', 1, 2.6, { k: 3, m: 62 }), note(g, 'fl', 2, 4.8, { k: 2, m: 69 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.some((n) => n.s === 1); if (!ok) tip('按住，<em>往箭頭那邊一甩</em>'); else sfx('gold', .4); await s.sleep(1.0); return ok;
      }, async (g, s) => {
        tip('左邊<em>按住</em>，右邊回一句'); const q = [note(g, 'hold', 1, 2.6, { d: 1.7, m: 69 }), note(g, 'tap', 2, 3.3, { m: 74 }), note(g, 'tap', 3, 3.85, { m: 77 }), note(g, 'tap', 0, 5.0, { m: 62 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2) && g.T > 5.3, 10); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('左手不要放<br><em>右手去點</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t44 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const w = P('mtx'), c = P('mmi');
    d.film = {}; d.own = false; d.fl = 0; A.amb('home', .3); G.lt = [.55, .62, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.4); awake(w, .3); w.lidT = .8; w.look = [.5, -.5]; await face(s, w, 1.5, .9, 1.0); w.feel = -.1; await line('mtx_44f', w, { gap: .6 }); await line('me_44c', null, { gap: .4 }); await line('mtx_44g', w, { gap: .7 }); w.look = [.1, -.7]; await line('mtx_44h', w, { gap: 1.2 });
    camTo({ z: 2.0, x: .25, y: -.20 }, 1.4); await s.sleep(1.3); await d.flip(d, s); await s.sleep(1.2); await line('ao_44c', null, { gap: .5 }); await line('mtx_44i', null, { gap: 1.3 });
    await face(s, c, 1.7, .9, .9); c.feel = .8; c.puff(.9); snore('mi', 76, { g: .5 }); await s.sleep(1.6); camTo({ z: 1, x: 0, y: 0 }, 1.4); sfx('bell2', .3, 1.4); w.look = [0, 0]; w.lidT = 1; w.feel = .5; await s.sleep(.7); await line('kle_44a', null, { gap: .4 }); await line('ao_44d', null, { gap: .3 }); await line('kle_44b', null, { gap: 1.0 });
  },
};
