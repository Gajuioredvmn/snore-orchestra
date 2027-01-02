// 第五十八關：凌晨三點的花市。梅人送一天賣幾千朵花，從來沒有人送過她。收攤的時候，隔壁攤的鍾意把「賣不掉」的綁成一束。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(58); const d = DEF[58], a = P('mrs'), b = P('hxa'), c = P('chu'), e = P('zyi'); d.film = {}; d.ac = -9; d.fl = [[], [], [], []]; A.amb('hut', .3); G.lt = [.35, .8, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, -.15]; } a.feel = .2; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await line('me_58a', null, { gap: .4 }); await face(s, a, 1.5, .9, .8); await line('mrs_58a', a, { gap: .4 }); await line('ao_58a', null, { gap: .4 }); a.look = [0, .1]; await line('mrs_58b', a, { gap: .6 }); await face(s, e, 1.5, .9, .7); e.look = [-.8, 0]; await line('zyi_58a', e, { gap: .3 }); await face(s, a, 1.5, .9, .6); a.look = [.8, 0]; await line('mrs_58c', a, { gap: .6 });
    await face(s, b, 1.5, .9, .7); b.look = [.6, 0]; await line('hxa_58a', b, { gap: .4 }); await line('chu_58a', c, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0);
    for (const [i, id] of ['chu', 'hxa', 'mrs', 'zyi'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['bao', 'zhen', 'mi', 'lun'][i], [51, 75, 70, 63][i], { g: .65 }); pop(p, id, 1.1); await s.sleep(.42); } await line('ao_58b', null, { gap: .4 });
    if (!sv.t58) {
      await drill(58, [async (g, s) => {
        d.film = null; tip('看到往上的箭頭<br>手指<em>往上撥</em>，抽一朵花'); const q = [0, 2, 1, 3].map((l, i) => note(g, 'fl', l, 2.8 + i * 1.0, { k: 0, m: [70, 58, 75, 63][i] })); await until(s, () => q.every((n) => n.s && n.s !== 3), 10); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('按下去，<em>往上一撥</em>'); else sfx('gold', .4); await s.sleep(1.0); return ok;
      }, async (g, s) => {
        tip('圓舞曲：強、弱、弱<br><em>一、二、三</em>'); const q = [0, 2, 3, 0, 1, 3].map((l, i) => note(g, 'tap', l, 2.6 + i * .42, { m: [63, 70, 75, 58, 70, 75][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('數<em>一二三，一二三</em>'); else { sfx('gold', .5); [0, 1, 2, 3].forEach((i) => d.grow(i)); } await s.sleep(1.1); return ok;
      }]); sv.t58 = 1; save(); tip();
    }
    d.film = null; d.fl = [[], [], [], []]; d.hc = [0, 0, 0, 0];
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('mrs'), b = P('hxa'), c = P('chu'), e = P('zyi'), n = d.fl.map((f) => Math.max(2, f.length));
    d.film = { fl: n }; d.ac = -9; G.lt = [0, .15, .85]; A.amb('hut', .25); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.6); awake(a, .1); a.lidT = .8; await face(s, a, 1.5, .9, 1.0); await line('mrs_58d', a, { gap: .5 }); await line('mrs_58e', a, { gap: .7 }); await line('me_58b', null, { gap: .4 }); await line('mrs_58f', a, { gap: .5 }); a.look = [0, -.3]; await line('mrs_58g', a, { gap: .9 });
    awake(e, .1); e.lidT = .8; e.look = [0, -.4]; camTo({ z: 1, x: 0, y: 0 }, 1.1); await s.sleep(.8); sfx('paper', .6, 1); d.film = { fl: [n[0], n[1], n[2], 0], bunch: 1 }; await s.sleep(.9); await face(s, e, 1.5, .9, 1.0); e.look = [-.5, -.2]; await line('zyi_58b', e, { gap: .5 }); e.look = [-.8, 0]; await line('zyi_58c', e, { gap: .6 }); await face(s, a, 1.5, .9, 1.0); a.look = [.8, 0]; a.feel = .1; await s.sleep(1.1); await line('mrs_58h', a, { gap: .5 }); await line('zyi_58d', e, { gap: .7 });
    a.feel = .6; a.look = [.7, -.1]; await line('mrs_58i', a, { gap: 1.0 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('ao_58c', null, { gap: .4 }); await line('me_58c', null, { gap: .8 }); awake(b, .1); b.lidT = .8; await face(s, b, 1.5, .9, .9); await line('hxa_58b', b, { gap: .4 }); await line('hxa_58c', b, { gap: .9 });
  },
};
