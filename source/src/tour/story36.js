// 第三十六關：演完往下看，椅子全空，只剩莫煩帶著莫哭。莫哭很用力地拍手。戴偶多演了一段。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(36); const d = DEF[36], a = P('huq'), b = P('daw'), c = P('lod'), e = P('ouc'); d.film = {}; A.amb('hut', .35); G.lt = [.12, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.04, y: .06 }, 8); await s.sleep(.9); await line('ao_36a', null, { gap: .4 }); await face(s, b, 1.5, .9, .9); await line('daw_36a', b, { gap: .6 }); camTo({ z: 1.25, x: 0, y: -.20 }, 1.5); await s.sleep(1.5); await line('ao_36b', null, { gap: .4 }); await line('me_36a', null, { gap: .3 }); await line('jie_36a', null, { gap: .5 });
    await face(s, a, 1.5, .9, .7); await line('huq_36a', a, { gap: .4 }); await face(s, c, 1.5, .9, .7); await line('lod_36a', c, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); G.lt = [.72, .42, 0]; for (const [i, id] of ['ouc', 'huq', 'lod', 'daw'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['lun', 'zhen', 'bao', 'meng'][i], [71, 64, 47, 52][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.4); }
    d.film = { fight: 1 }; await s.sleep(1.0); await line('ao_36c', null, { gap: .5 }); await line('me_36b', null, { gap: .4 }); d.film = {}; await s.sleep(.4);
    if (!sv.t36) {
      await drill(36, [async (g, s) => {
        tip('左邊按，<em>武生</em>打一下<br>右邊按，<em>大花臉</em>打一下'); const q = [0, 2, 1, 3, 0, 2].map((l, i) => note(g, 'tap', l, 2.4 + i * .62, { m: [59, 64, 62, 68, 59, 71][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('再一次<br>左、右、左、右'); else sfx('gold', .4); await s.sleep(.8); return ok;
      }, async (g, s) => {
        tip('看到箭頭<br><em>往那邊甩</em>，他就翻筋斗'); const q = [note(g, 'fl', 1, 2.4, { k: 3, m: 64 }), note(g, 'fl', 2, 4.2, { k: 2, m: 71 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.some((n) => n.s === 1); if (!ok) tip('按住，<em>往箭頭那邊一甩</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t36 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const b = P('daw'), c = P('lod');
    G.lt = [.50, .66, 0]; A.amb('hut', .3); d.film = { bow: d.tt + .8 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(2.6); d.film = {}; awake(b, .2); b.lidT = .9; await face(s, b, 1.45, .9, .9); await line('daw_36b', b, { gap: .5 }); b.look = [-.8, -.5]; await s.sleep(.7); b.look = [.8, -.5]; await s.sleep(.8); camTo({ z: 1.3, x: 0, y: -.20 }, 1.5); await s.sleep(1.3); await line('ao_36d', null, { gap: .7 });
    d.clap(d); await s.sleep(1.1); d.clap(d); await s.sleep(.9); await line('me_36c', null, { gap: .4 }); await face(s, b, 1.45, .9, .9); b.look = [.1, -.6]; b.feel = .8; await s.sleep(.8); await line('daw_36c', b, { gap: .3 }); camTo({ z: 1.3, x: -.10, y: .24 }, 1.3); d.film = { fight: 1 }; await s.sleep(1.5); d.p2[0].f = d.tt; d.p2[0].d = -1; sfx('swish', .4, 1.3); await s.sleep(.9); d.p2[1].f = d.tt; d.p2[1].d = 1; sfx('swish', .4, 1.2); await s.sleep(.8); d.clap(d); await s.sleep(1.0);
    camTo({ z: 1.0, x: 0, y: .02 }, 1.8); d.film = {}; await line('jie_36b', null, { gap: .6 }); awake(c, .1); c.lidT = .8; await line('lod_36b', c, { gap: 1.0 });
  },
};
