// 第二十五關：莫眠家的巷子。全棟閉著眼睛下樓倒垃圾，丟出去的是枕頭，手上那包還在。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, sub, TX, say } = k;
    await main(25); const d = DEF[25]; d.film = [3.2, 15]; d.run = 0; A.amb('home', .4); G.lt = [1.05, .22, 0]; G.li = [...G.lt];
    const all = (f) => d.P.forEach(f), hide = (v) => d.lanes.forEach((id) => { P(id).h.mesh.visible = d.S.C['body_' + id].mesh.visible = v; });
    hide(false); camSet({ z: 1.34, y: .30 }); camTo({ z: 1.42, y: .32 }, 9); await s.sleep(.6);
    await line('me_25a', null, { gap: .3 }); sfx('horn', .3, 1.5); d.film = [0, 15, 3]; await s.sleep(.9); await line('me_25b', null, { gap: .4 });
    // 一個一個出現在門口
    G.lt = [1.0, .55, 0]; camTo({ z: 1.36, x: 0, y: .16 }, .8);
    for (const [i, id] of ['lin', 'dai', 'dab', 'xib'].entries()) { const p = P(id); p.h.mesh.visible = d.S.C['body_' + id].mesh.visible = true; sfx('door', .5, .9 + i * .12); G.kick = .25; p.puff(.8); pop(p, id, 1.1); await line((id === 'lin' ? 'ltai' : id) + '_25s', undefined, { gap: .12 }); snore(['ma', 'fan', 'bao', 'tong'][i], [67, 43, 62, 72][i], { g: .7 }); }
    camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('me_25c', null, { gap: .3 });
    d.trk.say('倒車請注意'); d.film = [0, 3.3, 1.5]; for (let i = 0; i < 4; i++) { sfx('tick2', .6, 1.5); await s.sleep(.42); } G.kick = .6; sfx('seat', .8, .6);
    if (!sv.t25) {
      d.film = null;
      await drill(25, [async (g, s) => {
        sub('me', TX.me_25d[1], 3.4); say('me_25d'); tip('抱枕頭的羊到圈裡<br>手指<em>往上撥</em>');
        const q = [0, 2, 1, 3].map((l, i) => note(g, 'fl', l, 3.0 + i * 1.25, { k: 0, m: [60, 69, 64, 72][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 12);
        const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('再一次<br>圈圈合起來時<em>往上撥</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t25 = 1; save(); tip(); d.film = [0, 3.3];
    }
    d.trk.n = 0; d.trk.draw(); d.film = [0, 15, 2.6]; sfx('swish', .5, .6); await s.sleep(.8); d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, up, sfx, sub, TX, say, where } = k;
    d.film = [3.2, 15]; d.run = 0; A.amb('home', .3); G.lt = [0, 0, 1.05]; d.trk.n = Math.max(d.trk.n, 20); d.trk.led = '晨起里'; d.trk.draw(); d.trk.at = [3.2, 15]; await s.sleep(.9);
    d.film = [0, 15, 3]; sfx('horn', .5, 1.5); await s.sleep(.9); d.film = [0, 3.3, 1.8]; for (let i = 0; i < 4; i++) { sfx('tick2', .5, 1.5); await s.sleep(.40); } G.kick = .6; await s.sleep(.3);
    for (const id of d.lanes) { up(P(id), .5); P(id).look = [0, 0]; }
    sub('qing', TX.qing_25o[1]); { const v = say('qing_25o'); await s.line(v.d + .4); } sub();
    camTo({ z: 1.45, x: 0, y: .0 }, .8); await s.sleep(1.1); camTo({ z: 1, x: 0, y: 0 }, .8);
    for (const p of d.P) p.look = [0, .9]; await s.sleep(.7);
    await face(s, P('lin'), 1.7, .8, .8); await line('ltai_25o', undefined, { gap: .4 });
    await face(s, P('dai'), 1.7, .8, .8); await line('dai_25o', undefined, { gap: .35 });
    await face(s, P('dab'), 1.7, .7, .8); P('dab').mood = 1; await line('dab_25o', undefined, { gap: .2 }); P('xib').look = [-.8, .3]; await line('xib_25o', undefined, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .8); for (const p of d.P) p.look = [0, .2]; sub('qing', TX.qing_25p[1]); { const v = say('qing_25p'); await s.line(v.d + .5); } sub();
    d.film = [0, 15, 1.6]; await s.sleep(.8); const l = P('lin'); await face(s, l, 1.7, .7, .9); l.look = [0, 0]; await line('ltai_25p', undefined, { gap: .3 }); await line('me_25e', null, { gap: .2 }); await line('ltai_25r', undefined, { gap: .2 }); await line('me_25f', null, { gap: .6 });
    l.mood = .5; await line('ltai_25t', undefined, { gap: .9 });
  },
};
