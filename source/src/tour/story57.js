// 第五十七關：片場等到凌晨四點，一整支軍隊睡在沙地上。導演看著他們，終於拍到他要的「打完仗的早上」。龍濤演了三十年，第一次有特寫。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(57); const d = DEF[57], a = P('lgt'), b = P('meg'), c = P('tgo'), e = P('lyn'), h = P('hka'); d.film = {}; d.f0 = d.c0 = d.cu = -9; A.amb('hut', .3); G.lt = [.15, 1.0, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .8; p.look = [0, .1]; } h.wake = 1; h.lidT = .8; h.feel = -.2; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await line('me_57a', null, { gap: .4 }); await face(s, b, 1.5, .9, .8); b.feel = .5; await line('meng_57a', b, { gap: .5 }); await face(s, h, 1.5, .9, .7); d.film = { mg: 1 }; await line('hka_57a', h, { gap: .2 }); d.fall(d, 1); await s.sleep(1.0); d.cut(d); await line('hka_57b', h, { gap: .5 }); d.film = {};
    await face(s, c, 1.5, .9, .7); await line('tgo_57a', c, { gap: .4 }); await line('hka_57c', h, { gap: .6 }); await face(s, a, 1.5, .9, .8); a.look = [.5, .2]; await line('lgt_57a', a, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('ao_57a', null, { gap: .6 });
    for (const [i, id] of ['lyn', 'lgt', 'meg', 'tgo'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['fan', 'bao', 'meng', 'zhen'][i], [51, 48, 68, 75][i], { g: .65 }); pop(p, id, 1.1); await s.sleep(.4); } await line('hka_57d', h, { gap: .4 });
    if (!sv.t57) {
      await drill(57, [async (g, s) => {
        d.film = null; tip('導演喊「倒」<br>他們往右倒，手指<em>往右滑</em>'); const q = k.slide(g, 2.8, 1, .26, [56, 60, 63, 68]); let r = 0; await until(s, () => { if (!r && g.T > q[0].t - .05) { r = 1; d.fall(d, 1); } return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('手指按著<br><em>一路滑過去</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('場記板合起來的時候<br>中間<em>兩指一起點</em>'); const q = []; [0, 1].forEach((i) => [1, 2].forEach((l) => q.push(note(g, 'tap', l, 2.6 + i * 1.8, { m: [60, 68][l - 1] })))); let c_ = 0; await until(s, () => { for (const i of [0, 1]) if (c_ === i && g.T > q[i * 2].t) { c_++; d.clap(d, i); } return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('兩指<em>同時</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t57 = 1; save(); tip();
    }
    d.film = null; d.c0 = d.f0 = -9;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('lgt'), b = P('meg'), e = P('lyn'), h = P('hka');
    d.film = {}; d.f0 = d.c0 = d.cu = -9; G.lt = [0, .1, .9]; A.amb('hut', .25); for (const id of ['lgt', 'meg', 'tgo', 'lyn']) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } h.wake = 1; h.lidT = .8; h.feel = -.1; h.look = [0, -.5]; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.8); await line('me_57b', null, { gap: .6 });
    await face(s, h, 1.5, .9, 1.0); h.look = [-.5, -.5]; await s.sleep(.8); h.look = [.5, -.5]; await line('hka_57e', h, { gap: .6 }); await line('hka_57f', h, { gap: .8 }); camTo({ z: 1, x: 0, y: 0 }, 1.2); await line('me_57c', null, { gap: .4 }); await line('hka_57g', h, { gap: .8 }); h.feel = .2; await s.sleep(.4);
    camTo({ z: 1.75, x: .30, y: .16 }, 3.2); await s.sleep(2.6); a.puff(.8); snore('bao', 48, { g: .5 }); await line('hka_57h', null, { gap: .9 }); await s.sleep(.8); await line('hka_57i', null, { gap: .9 }); camTo({ z: 1, x: 0, y: 0 }, 1.4); d.cut(d); h.feel = .5; await s.sleep(1.1); await line('hka_57j', h, { gap: .7 });
    awake(a, .1); a.lidT = .6; await face(s, a, 1.5, .9, .9); a.look = [.5, .2]; await line('lgt_57b', a, { gap: .5 }); await line('hka_57k', h, { gap: .8 }); a.feel = .6; await line('lgt_57c', a, { gap: 1.0 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('hka_57l', h, { gap: .5 }); await line('ao_57b', null, { gap: .9 });
  },
};
