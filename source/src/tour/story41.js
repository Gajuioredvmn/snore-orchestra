// 第四十一關：動物園的動物整晚打呼。管理員說他沒睡過，其實每天晚上都坐進那個空籠子。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(41); const d = DEF[41]; d.inside = 0; A.amb('hut', .5); G.lt = [1.0, .40, 0]; G.li = [...G.lt];
    camSet({ z: 1.0 }); camTo({ z: 1.08, y: .05 }, 9); await s.sleep(.7); d.glide(d.now, 1, 4.5);
    await line('me_41a', null, { gap: .3 });
    for (const [i, id] of ['xiang', 'hema', 'shi'].entries()) { const p = P(id); p.puff(1.1); snore(['yan', 'hu', 'ba'][i], [38, 45, 50][i], { g: .8 }); pop(p, id, 1.2); await s.sleep(.6); }
    await s.sleep(.9); { const p = P('lan'); p.puff(.9); snore('bian', 57, { g: .7 }); pop(p, 'lan', 1.2); } await s.sleep(.7);
    await line('guan_41s', null, { gap: .4 });
    camTo({ z: 1.9, x: 0, y: .12 }, 1.0); await s.sleep(.6); await line('me_41b', null, { gap: .3 }); await line('guan_41u', null, { gap: .7 });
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
    camTo({ z: 1.5, x: 0, y: .10 }, 1.6); await s.sleep(1.5);
    camTo({ z: 2.3, x: -.06, y: .14 }, 1.3); await s.sleep(1.2); const g = P('guan'); zz(g, 1.1); g.puff(1); snore('du', 62, { g: .8 }); sfx('whistle', .25, 1.1); await s.sleep(.9);
    await line('me_41f', null, { gap: .5 }); await line('ao_41a', null, { gap: .2 });
    const x = P('xiang'); up(x, .5); await face(s, x, 1.7, 1.0, .9); x.look = [.8, .25]; x.mood = .5; await s.sleep(.9);
    camTo({ z: 2.3, x: -.06, y: .14 }, 1.1); await s.sleep(.9); await line('guan_41v', undefined, { gap: .8 });
    await face(s, x, 1.6, .8, .9); x.lidT = .4; await s.sleep(.6); x.lidT = 0; x.wake = 0; x.look = [0, 0]; x.puff(1.1); snore('yan', 38, { g: .8 }); await s.sleep(.9);
    camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('ao_41b', null, { gap: .5 }); await line('me_41g', null, { gap: .7 }); await line('ao_41c', null, { gap: .2 });
    sfx('tock', .8); G.lt = [.9, 0, 0]; await s.sleep(1.1); await line('me_41e', null, { gap: .8 });
    // 樹懶慢半拍，這時候才醒。看一看，又睡了。
    const l = P('lan'); up(l, .9); await face(s, l, 1.9, 1.0, .9); l.look = [-.6, .4]; await s.sleep(1.1); l.lidT = .5; await s.sleep(.6); l.lidT = 0; l.wake = 0; l.puff(.9); snore('bian', 57, { g: .7 }); await s.sleep(1.2);
  },
};
