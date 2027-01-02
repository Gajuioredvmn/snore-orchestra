// 第四十三關：王老先生每天五點起來，等公雞叫。公雞老了，早就不太叫。今天兩個都睡過頭。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(43); const d = DEF[43], w = P('wlx'); d.film = { tilt: 0, clock: 615 }; A.amb('hut', .5); G.lt = [.12, 1.0, 0]; G.li = [...G.lt]; for (const p of d.P) { p.wake = 0; p.lidT = 0; }
    awake(w, 0); w.lidT = .8; w.look = [0, -.1]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(.9); await face(s, w, 1.5, .9, .8); w.feel = .5; await line('wlx_43a', w, { gap: .4 }); await line('ao_43a', null, { gap: .3 });
    camTo({ z: 1.9, x: .0, y: .20 }, 1.3); await s.sleep(1.0); d.film.tilt = .5; await line('wlx_43b', null, { gap: .5 }); await line('me_43a', null, { gap: .2 }); await face(s, w, 1.5, .9, .9); w.feel = 0; await line('wlx_43c', w, { gap: .4 }); w.feel = .5; await line('wlx_43d', w, { gap: .5 });
    w.lidT = .3; await s.sleep(.7); w.lidT = 0; w.wake = 0; w.feel = 0; w.puff(1); snore('du', 58, { g: .5 }); await s.sleep(.7); await line('ao_43b', null, { gap: .3 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); G.lt = [.62, .56, 0];
    for (const [i, id] of ['niu', 'zhu', 'yab', 'mas'].entries()) { const p = P(id); p.puff(.9); snore(['hu', 'fan', 'guo', 'lun'][i], [43, 55, 67, 62][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.6); }
    if (!sv.t43) {
      await drill(43, [async (g, s) => {
        d.film = { clock: 620 }; tip('公雞歪了<br><em>往上撥</em>，扶他站好'); const q = [note(g, 'fl', 1, 2.6, { k: 0, m: 67 }), note(g, 'fl', 2, 5.0, { k: 0, m: 71 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.some((n) => n.s === 1); if (!ok) tip('按住，<em>往上一撥</em>'); else sfx('gold', .4); await s.sleep(1.0); return ok;
      }, async (g, s) => {
        tip('牛：<em>長長的兩聲</em><br>豬：短短的四聲'); const q = [note(g, 'tap', 1, 2.6, { m: 71 }), note(g, 'tap', 1, 3.0, { m: 71 }), note(g, 'tap', 1, 3.4, { m: 74 }), note(g, 'tap', 1, 3.8, { m: 71 }), note(g, 'hold', 0, 4.4, { d: .8, m: 67 }), note(g, 'hold', 0, 5.6, { d: .8, m: 62 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2) && g.T > q[5].e + .15, 11); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('再一次<br>豬，豬，豬，豬，<em>牛——，牛——</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t43 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop } = k; const w = P('wlx');
    d.film = { tilt: .12, clock: 1018 }; A.amb('hut', .35); G.lt = [.30, .75, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } w.wake = 0; w.lidT = 0; camTo({ z: 1.02, x: 0, y: .04 }, .1); await s.sleep(1.2); G.lt = [0, .4, .6]; for (let i = 0; i < 20; i++) { d.film.clock = 1018 + Math.round((i + 1) / 20 * 282); await s.sleep(.09); } G.lt = [0, 0, 1]; await s.sleep(.9);
    camTo({ z: 1.9, x: .20, y: .44 }, 1.3); await s.sleep(1.2); await line('me_43b', null, { gap: .5 }); camTo({ z: 1.9, x: 0, y: .20 }, 1.2); await s.sleep(.9); await line('ao_43c', null, { gap: .7 });
    await face(s, w, 1.6, .9, .9); w.puff(.7); await line('wlx_43e', w, { gap: .8 }); await line('me_43c', null, { gap: .4 }); await line('ao_43d', null, { gap: .9 });
    camTo({ z: 1.9, x: 0, y: .20 }, 1.2); await s.sleep(1.1); d.ku = d.tt; sfx('rooster', .10, 1.25); await s.sleep(1.3); await face(s, w, 1.6, .9, 1.0); w.feel = .9; await line('wlx_43f', w, { gap: .7 }); w.puff(1); snore('du', 58, { g: .5 }); await s.sleep(1.3);
    camTo({ z: 1, x: 0, y: 0 }, 1.6); await line('ao_43e', null, { gap: .5 }); await line('me_43d', null, { gap: 1.0 });
  },
};
