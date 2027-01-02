// 第八十關：當年那間音樂廳，門沒有鎖，台上留著一盞守夜燈。這次換莫眠坐下來，換大家指揮他。最後那一聲出來，玩家把燈關掉。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(80); const d = DEF[80], m = P('mo'), y = P('ao'); d.film = { here: [0, 0, 0, 0], mo: 1 }; d.here = [0, 1, 0, 0]; A.amb('hall', .35); G.lt = [0, 0, 0]; G.li = [0, 0, 0]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 10);
    await s.sleep(.6); sfx('door', .7, .8); G.lt = [1, 0, 0]; await s.sleep(1.4); await line('ao_80a', null, { gap: .5 }); await line('me_80a', null, { gap: .7 }); await line('me_80b', null, { gap: .5 }); await line('me_80c', null, { gap: .9 }); await line('me_80d', null, { gap: 1.0 });
    d.film.here = [0, 0, 1, 0]; awake(y, 0); y.lidT = .8; y.look = [-.6, 0]; sfx('seat', .4); await face(s, y, 1.45, .9, .8); await line('ao_80b', y, { gap: .4 }); d.film.here = [0, 1, 1, 0]; awake(m, 0); m.lidT = .9; m.look = [.6, 0]; m.puff(.3); sfx('seat', .4, .9); camTo({ z: 1.25, x: 0, y: -.02 }, 1.2); await s.sleep(.6); await line('me_80e', m, { gap: .5 }); await line('ao_80c', y, { gap: .5 }); m.look = [0, 0]; await line('ao_80d', y, { gap: .9 });
    camTo({ z: 1, x: 0, y: 0 }, 1.3); d.film.here = [0, 1, 0, 0]; m.lidT = .75; m.look = [0, -.2]; await s.sleep(.4);
    if (!sv.t80) {
      await drill(80, [async (g, s) => {
        d.film = null; d.here = [0, 1, 0, 0]; tip('跟著他的呼吸<br>吸氣<em>按住</em>，吐氣<em>放開</em>'); const q = [0, 1, 2].map((i) => note(g, 'hold', 1, 2.8 + i * 2.2, { m: [58, 60, 63][i], len: 1.4 })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 13); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('不急。<em>慢慢按，慢慢放</em>'); else sfx('gold', .35); await s.sleep(.9); return ok;
      }]); sv.t80 = 1; save(); tip();
    }
    d.film = null; d.here = [0, 1, 0, 0];
  },
  async outro(k, s, st, d) {
    const { A, G, P, DEF, line, camTo, camSet, face, sfx, snore, awake, shot, sub, tip, black, im, plate } = k; const a = P('ba'), m = P('mo'), y = P('ao'), e = P('man');
    const F = d.film = { here: [1, 1, 1, 1], mo: 1, full: 1 }; G.lt = [1, .05, 0]; A.amb('hall', .2); for (const p of [a, m, y, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.6);
    // 那一聲
    await face(s, m, 1.55, 1, 1.6); await s.sleep(.8); m.puff(1); snore('mo', 41, { q: 'l', g: .8 }); await s.sleep(2.4); sfx('whistle', .13, 1.1); await s.sleep(1.5);
    awake(y, .1); y.lidT = .6; y.look = [-.7, 0]; await face(s, y, 1.45, .95, 1.1); y.feel = .6; await line('ao_80e', y, { gap: 1.1 }); await face(s, m, 1.5, 1, 1.0); m.puff(1); snore('mo', 41, { q: 'l', g: .7 }); await s.sleep(2.4); sfx('whistle', .11, 1.1); await s.sleep(1.0);
    await face(s, a, 1.4, .95, 1.0); await line('ba_80b', a, { gap: .7 }); camTo({ z: 1, x: 0, y: 0 }, 1.8); y.lidT = .2; await s.sleep(.8); y.wake = 0; y.lidT = 0; y.feel = 0; snore('ao', 67, { g: .14, pan: .2 }); await s.sleep(1.4);
    // 最後一下
    tip('點一下，<em>把燈關掉</em>'); await Promise.race([s.tap(), s.sleep(20)]); tip(); sfx('tick', .9, .8); G.lt = [0, 0, 0]; G.li = [0, 0, 0]; A.amb('hall', .08); await s.sleep(1.6); snore('mo', 41, { q: 'l', g: .5 }); await s.sleep(2.2); sfx('whistle', .07, 1.1); await s.sleep(1.2); await line('ao_80f', null, { gap: 1.2 });
    // 早上
    await black(true, .6); d.film = null; A.amb('hut', .25);
    for (const [n, o, text, c] of [['s9', DEF[9].o, '郝開會，六點準時散會。賈班，簽了聯絡簿。', {}], ['s25', DEF[25].o, '袋伯，睡在雙人床的中間。', {}], ['s2', DEF[2].o, '賴床，今天穿便服，去找工作。', {}]]) { await shot(n, [0, .12, 1], { o, cam: { z: 1.0 } }); camTo({ z: 1.07, y: .02 }, 7); await s.sleep(.5); sub('', text); await s.sleep(4.2); sub(); await black(true, .4); }
    const q = await shot('c7', [.45, .85, 0], { cam: { z: 1.0, y: .0 } }); A.amb('store', .6); for (const n of ['mo', 'ao']) { const p = P(n); if (p) { p.h.mesh.visible = false; const b = q.C['body_' + n]; if (b) b.mesh.visible = false; } } let u = 0; G.on.push((t, dt) => { u += dt; im({ k: 'jb80', x: 0, y: .06, s: .20, a: Math.min(1, u * 1.5) }); }); camTo({ z: 1.12, y: .03 }, 8); await s.sleep(6.5); await black(true, .8);
  },
};
