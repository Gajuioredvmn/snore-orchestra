// 第二十五關：晚上七點，巷子裡的人看電視看到睡著。〈給愛麗絲〉一響，身體還是會自己下樓倒垃圾。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, sub, TX, say } = k;
    await main(25); const d = DEF[25]; d.film = null; d.run = 0; d.empty = 0; d.held = [1, 1, 1, 1]; A.amb('home', .4); G.lt = [1.0, .45, 0]; G.li = [...G.lt];
    const show = (id, v) => { P(id).h.mesh.visible = d.S.C['body_' + id].mesh.visible = v; }; for (const id of d.lanes) { show(id, false); d.held[d.lanes.indexOf(id)] = 0; }
    camSet({ z: 1.34, y: .30 }); camTo({ z: 1.42, y: .32 }, 9); await s.sleep(.6);
    await line('me_25g', null, { gap: .4 });
    A.box25(.42); await s.sleep(2.4); await line('me_25h', null, { gap: .1 }); d.drive('in', 1.5); sfx('horn', .25, 1.5); await s.sleep(2.2);
    // 門打開，一個一個走出來
    camTo({ z: 1.36, x: 0, y: .16 }, .9);
    for (const [i, id] of ['lin', 'dai', 'dab', 'xib'].entries()) {
      const l = d.lanes.indexOf(id), p = P(id), from = l < 2 ? -1.25 - l * .3 : 1.25 + (3 - l) * .3; d.ent[l] = from; show(id, true); d.held[l] = 1; sfx('door', .5, .9 + i * .12);
      const t0 = performance.now(); (function w() { const u = Math.min(1, (performance.now() - t0) / 900); d.ent[l] = from * (1 - u) * (1 - u * .3); if (u < 1 && !s.dead) setTimeout(w, 16); else d.ent[l] = 0; })();
      await s.sleep(.75); p.puff(.8); pop(p, id, 1.1); await line((id === 'lin' ? 'ltai' : id) + '_25s', undefined, { gap: .1 }); snore(['ma', 'fan', 'bao', 'tong'][i], [67, 43, 62, 72][i], { g: .7 });
    }
    camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('me_25c', null, { gap: .3 }); d.ent = [0, 0, 0, 0];
    if (!sv.t25) {
      d.film = null;
      await drill(25, [async (g, s) => {
        sub('me', TX.me_25d[1], 3.4); say('me_25d'); tip('紫羊到圈裡<br>手指<em>往上撥</em>，丟進車斗');
        const q = [0, 2, 1, 3].map((l, i) => note(g, 'fl', l, 3.0 + i * 1.25, { k: 0, m: [60, 69, 64, 72][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 12);
        const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('再一次<br>圈圈合起來時<em>往上撥</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t25 = 1; save(); tip();
    }
    d.trk.n = 0; d.trk.in = []; d.trk.draw(); d.held = [1, 1, 1, 1]; d.fly = []; d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, up, sfx, sub, TX, say } = k;
    d.film = { K: [[0, 4.6, 15, 90], [1, 4.6, 15, 90]], t: d.now || 0, v: 1 }; d.run = 0; d.empty = 1; d.fly = []; A.amb('home', .3); G.lt = [0, 0, 1.05]; await s.sleep(1.2);
    for (const id of d.lanes) { up(P(id), .5); P(id).look = [0, 0]; }
    await face(s, P('lin'), 1.7, .8, .8); P('lin').look = [-.6, 0]; await line('ltai_25u', undefined, { gap: .4 });
    await face(s, P('dai'), 1.7, .7, .8); P('dai').look = [.7, 0]; await line('dai_25u', undefined, { gap: .3 });
    await face(s, P('lin'), 1.8, .6, .8); P('lin').look = [0, -.3]; await line('ltai_25v', undefined, { gap: .6 });
    // 垃圾車經過巷口
    camTo({ z: 1, x: 0, y: 0 }, .8); d.drive('pass', 1.3); A.box25(.30); sfx('horn', .4, 1.5); for (const p of d.P) p.look = [0, .7]; await s.sleep(2.2);
    sub('qing', TX.qing_25u[1]); { const v = say('qing_25u'); await s.line(v.d + .3); } sub('qing', TX.qing_25v[1]); { const v = say('qing_25v'); await s.line(v.d + .4); } sub(); d.drive('leave');
    await face(s, P('xib'), 1.6, .7, .8); P('xib').look = [-.8, .1]; await line('xib_25u', undefined, { gap: .2 }); P('dab').look = [.8, .1]; P('dab').mood = .2; await line('dab_25u', undefined, { gap: .2 }); P('xib').mood = 1; G.kick = .4; await line('xib_25v', undefined, { gap: .6 });
    const l = P('lin'); await face(s, l, 1.7, .7, .9); l.look = [0, 0]; await line('ltai_25p', undefined, { gap: .3 }); await line('me_25e', null, { gap: .2 }); await line('ltai_25r', undefined, { gap: .2 }); await line('me_25f', null, { gap: .6 });
    l.mood = .5; await line('ltai_25t', undefined, { gap: .9 });
  },
};
