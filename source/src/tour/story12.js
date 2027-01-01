// 第十二關：卜惠帶兩人去補習班。名師在電視裡越講越快，本人在最後一排睡覺。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(12); const d = DEF[12], b = P('bui'), w = P('wen'), j = P('jiy'), t = P('tug'); d.coat = 0; d.gone = 0; d.film = { n: 0, end: .2 }; A.amb('lib', .4); G.lt = [.78, .46, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .66; p.look = [0, -.3]; }
    camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(.8); k.say('zhj_12a', null, { g: .45 }); await s.sleep(1.2);
    await line('ao_12a', null, { gap: .3 }); await face(s, b, 1.6, .9, .9); b.look = [0, .1]; b.lidT = .8; await line('bui_12a', b, { gap: .3 }); await line('me_12a', null, { gap: .15 }); await line('bui_12b', b, { gap: .4 });
    await line('ao_12b', null, { gap: .2 }); b.look = [0, .6]; await line('bui_12c', b, { gap: .6 });
    await face(s, w, 1.6, .9, .9); w.look = [0, .05]; w.lidT = .95; await line('me_12b', null, { gap: .2 }); await line('wen_12a', w, { gap: .5 }); w.look = [0, .5]; await line('wen_12b', w, { gap: .5 });
    camTo({ z: 1.9, x: 0, y: .42 }, 1.0); await s.sleep(.8); await line('ao_12c', null, { gap: .2 }); await line('bui_12d', null, { gap: .5 });
    // 越講越快，一個一個倒
    camTo({ z: 1, x: 0, y: 0 }, .9); d.film = { n: 2, end: .3 }; sfx('swish', .5, 1.3); await s.sleep(.6);
    for (const [i, id] of ['jiy', 'wen', 'bui', 'tug'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.2); p.puff(.9); snore(['zhen', 'lun', 'fan', 'mi'][i], [67, 60, 48, 64][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.5); }
    await line('me_12c', null, { gap: .4 });
    if (!sv.t12) {
      await drill(12, [async (g, s) => {
        k.sub('me', k.TX.me_12d[1], 3); k.say('me_12d'); tip('泡泡變大的時候<br><em>兩隻手一直點</em>'); d.film = null;
        const m = note(g, 'mash', 9, 3.2, { len: 1.8, need: 8, m: 69 }); m.need0 = 8; await until(s, () => m.s === 1 || m.s === 2, 9); const ok = m.s === 1; if (!ok) tip('再一次<br><em>快點、一直點</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t12 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, awake, sfx, snore, pop, where } = k; const z = P('zhj'), b = P('bui'), w = P('wen'), j = P('jiy'), t = P('tug');
    d.coat = 0; d.gone = 0; d.film = { n: 0, end: 1, p: 1, say: '今天就上到這裡。' }; A.amb('lib', .35); G.lt = [.6, .55, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } z.wake = 0; z.lidT = 0; await s.sleep(1.0);
    camTo({ z: 1.6, x: 0, y: .40 }, 1.1); await s.sleep(.7); d.film.say = '回去，要早點睡。'; await line('zhj_12f', null, { gap: .4 }); d.film = { n: 0, end: 1, p: 1, say: '下課', mute: 1 }; sfx('chime3', .6); G.lt = [0, .40, .55]; await s.sleep(.9);
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const p of [b, j, w, t]) { awake(p, .1); p.lidT = .6; await s.sleep(.25); } await line('bui_12e', b, { gap: .6 });
    // 後面啪一聲，外套滑到地上；大家一起回頭
    for (const p of d.P) p.look = [0, .6]; await face(s, j, 2.1, .8, 1.02); await s.sleep(.3); sfx('swish', .5, .7); await s.sleep(.18); sfx('fall', .25, 1.3); d.coat = 1; j.lidT = 1.1; j.wT = .5; await s.sleep(.7); await line('jiy_12a', j, { gap: .3 });
    camTo({ z: 2.0, x: 0, y: .20 }, 1.0); await s.sleep(1.5); await line('wen_12c', null, { gap: .7 }); await line('me_12e', null, { gap: .3 }); await line('bui_12f', null, { gap: .5 });
    z.puff(.9); snore('gan', 45, { g: .8 }); pop(z, 'zhj', 1); await s.sleep(.9); await line('zhj_z1', z, { gap: 1.0 });
    // 一個一個踮腳走
    for (let i = 0; i < 9; i++) { sfx('foot0' + i % 2, .11, 1.5); await s.sleep(.24); } d.gone = 4; sfx('door', .25, 1.4); await s.sleep(.3); camTo({ z: 2.1, x: 0, y: .34 }, 1.2); await s.sleep(1.2);
    await line('tug_12a', null, { gap: .2 }); await line('bui_12g', null, { gap: .5 }); camTo({ z: 2.0, x: 0, y: .66 }, 1.0); await s.sleep(1.2); sfx('tick2', .6); d.film = { off: 1 }; G.lt = [.55, .30, 0]; await s.sleep(.6); sfx('swish', .3, .6); d.coat = 0; await s.sleep(.7);
    // 鏡頭下來：外套又蓋回他頭上了
    camTo({ z: 1.8, x: 0, y: .20 }, 2.2); await s.sleep(2.0); snore('gan', 43, { g: .7 }); await s.sleep(.9);
    await line('me_12f', null, { gap: .4 }); await line('ao_12d', null, { gap: .3 }); await line('me_12g', null, { gap: .15 }); await line('ao_12e', null, { gap: 1.0 }); d.gone = 0;
  },
};
