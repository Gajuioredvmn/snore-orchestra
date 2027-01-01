// 第四十一關：動物園的動物整晚打呼。管理員說他沒睡過，最後一籠關的是他自己。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(41); const d = DEF[41]; d.inside = 0; A.amb('hut', .5); G.lt = [1.0, .40, 0]; G.li = [...G.lt];
    camSet({ z: 1.0 }); camTo({ z: 1.08, y: .05 }, 9); await s.sleep(.7); d.glide(d.now, 1, 4.5);
    await line('me_41a', null, { gap: .3 });
    for (const [i, id] of ['xiang', 'hema', 'shi'].entries()) { const p = P(id); p.puff(1.1); snore(['yan', 'hu', 'ba'][i], [38, 45, 50][i], { g: .8 }); pop(p, id, 1.2); await s.sleep(.6); }
    await s.sleep(.9); { const p = P('lan'); p.puff(.9); snore('bian', 57, { g: .7 }); pop(p, 'lan', 1.2); } await s.sleep(.7);
    await line('guan_41s', null, { gap: .4 });
    camTo({ z: 1.9, x: 0, y: .12 }, 1.0); await s.sleep(.6); await line('me_41b', null, { gap: .3 }); await line('guan_41t', null, { gap: .7 });
    camTo({ z: 1, x: 0, y: 0 }, .9); await s.sleep(.4);
    if (!sv.t41) {
      await drill(41, [async (g, s) => {
        k.sub('me', k.TX.me_41c[1], 3.6); k.say('me_41c'); tip('先點前面的<br>樹懶<em>再等半拍</em>');
        const q = []; [0, 1, 2].forEach((l, i) => { q.push(note(g, 'tap', l, 3.0 + i * 1.5, { m: [54, 57, 62][i] })); q.push(note(g, 'tap', 3, 3.0 + i * 1.5 + .75, { m: 50 })); });
        await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 14); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('再一次<br>樹懶的圈<em>合起來再點</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t41 = 1; save(); tip();
    }
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, up, sfx, snore, zz, pop } = k;
    d.inside = 1; A.amb('hut', .35); G.lt = [0, 0, 1.0]; await s.sleep(1.2);
    for (const id of ['xiang', 'hema', 'shi']) up(P(id), .5);
    await face(s, P('xiang'), 1.7, .7, .9); P('xiang').look = [.3, .2]; await line('xiang_41o', undefined, { gap: .2 });
    await face(s, P('hema'), 1.7, .7, .9); await line('hema_41o', undefined, { gap: .4 });
    await face(s, P('shi'), 1.7, .7, .9); P('shi').look = [0, .7]; await line('shi_41o', undefined, { gap: .3 });
    for (const id of ['xiang', 'hema', 'shi']) P(id).look = [0, .8];
    camTo({ z: 2.3, x: -.06, y: .14 }, 1.3); await s.sleep(1.2); const g = P('guan'); zz(g, 1.1); g.puff(1); snore('du', 62, { g: .8 }); sfx('whistle', .25, 1.1); await s.sleep(.9);
    await line('guan_41z', undefined, { gap: .5 }); await line('me_41d', null, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .9); await face(s, P('xiang'), 1.5, .7, .9); P('xiang').look = [0, 0]; await line('xiang_41p', undefined, { gap: .2 });
    sfx('tock', .8); G.lt = [.9, 0, 0]; await s.sleep(1.0); for (const id of ['xiang', 'hema', 'shi']) { const p = P(id); p.wake = 0; p.lidT = 0; p.look = [0, 0]; }
    await line('me_41e', null, { gap: .8 });
    const l = P('lan'); up(l, .9); await face(s, l, 1.9, 1.0, .9); await line('lan_41o', undefined, { gap: .9 }); await line('lan_41p', undefined, { gap: 1.0 });
  },
};
