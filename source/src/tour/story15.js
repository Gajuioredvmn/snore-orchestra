// 第十五關：梁上君想找一個可以帶樹去上班的地方。問到上一份工作做多久，他睡著了還答得出來。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(15); const d = DEF[15], g_ = P('gong'), l = P('lia'), z = P('zho'), y = P('dye'), w = d.W; d.form = 0; d.film = { calm: 1 }; A.amb('lib', .35); G.lt = [.34, .95, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .75; p.look = [0, -.1]; }
    camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await line('ao_15a', null, { gap: .3 });
    await face(s, l, 1.6, .9, .9); l.look = [0, .1]; await line('me_15a', null, { gap: .3 }); await line('lia_15a', l, { gap: .5 });
    await face(s, z, 1.6, .9, .9); z.look = [0, .1]; await line('zho_15a', z, { gap: .5 });
    await face(s, y, 1.6, .9, .9); y.look = [0, 0]; await line('dye_15a', y, { gap: .5 });
    await face(s, g_, 1.6, .9, .9); g_.look = [.5, 0]; await line('gong_15a', g_, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .9); await line('ao_15b', null, { gap: .3 }); for (const [i, id] of ['dye', 'gong', 'lia', 'zho'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['yan', 'lun', 'bao', 'mi'][i], [43, 62, 50, 67][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.45); }
    await s.sleep(.4); camTo({ z: 1.25, x: .06, y: .10 }, .6); w.look = [0, -.3]; w.lidT = .9; d.film = { open: 1, snd: 1 }; await s.sleep(.7); await line('ray_15a', w, { gap: .3 }); w.look = [-.5, -.4]; await s.sleep(.5); w.look = [.5, -.4]; await s.sleep(.6); await line('ray_15c', w, { gap: .2 }); d.film = { snd: 1 }; await s.sleep(.9);
    await line('me_15b', null, { gap: .2 }); await line('ao_15c', null, { gap: .4 }); camTo({ z: 1, x: 0, y: 0 }, .8);
    if (!sv.t15) {
      await drill(15, [async (g, s) => {
        tip('門一開<br>金羊<em>按住不放</em>，撐住微笑'); d.film = { snd: 1 }; const a = [note(g, 'hold', 0, 3.2, { d: 1.6, m: 55 }), note(g, 'hold', 3, 3.2, { d: 1.6, m: 62 })]; s.sleep(3.0).then(() => { d.film = { open: 1, snd: 1 }; }).catch(() => {}); await until(s, () => a.every((n) => n.s === 1 || n.s === 2), 12); await s.sleep(.3); d.film = { snd: 1 }; const ok = a.some((n) => n.s === 1); if (!ok) tip('再一次<br>按住，<em>唱完再放</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t15 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, sfx, snore, pop, where } = k; const w = d.W, l = P('lia');
    d.form = 0; d.seal = 0; d.film = { calm: 1 }; A.amb('lib', .3); G.lt = [.34, .95, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } await s.sleep(1.0);
    // 門開了，這次她走出來
    w.look = [0, -.4]; w.lidT = .8; d.film = { open: 1, snd: 1, calm: 1, rx: 0, ry: 0 }; await s.sleep(.8); d.film = { ...d.film, rx: -.12, ry: -1.15 }; await s.sleep(1.7); d.film = { ...d.film, rx: -.36, ry: -2.0 }; camTo({ z: 1.35, x: -.10, y: .06 }, 1.4); await s.sleep(1.5); d.film = { ...d.film, yaw: -.25, nod: .35 }; w.look = [-.2, -.7];
    await line('ray_15d', w, { gap: .7 }); await line('ray_15e', w, { gap: .8 });
    { const o = where(l); camTo({ z: 1.7, x: o.x * .9, y: o.y * .5 }, 1.0); } l.puff(.7); snore('bao', 50, { g: .5 }); await s.sleep(.9); await line('lia_15b', l, { gap: .9 });
    camTo({ z: 1.55, x: -.12, y: .10 }, .9); w.lidT = .65; await s.sleep(.9); await line('ray_15f', w, { gap: .6 }); await line('lia_15c', l, { gap: 1.1 });
    // 蓋章
    camTo({ z: 1.75, x: -.12, y: -.12 }, .9); await s.sleep(.6); sfx('paper', .4, 1); d.form = d.tt; await s.sleep(.9); d.seal = d.tt; sfx('stamp', .8, 1); G.kick = .35; await s.sleep(1.2);
    camTo({ z: 1.5, x: -.12, y: .08 }, .9); w.feel = .5; await line('ray_15g', w, { gap: .7 }); w.look = [0, -.3]; d.film = { ...d.film, yaw: undefined, nod: 0, rx: -.12, ry: -1.15 }; await s.sleep(1.5); d.film = { ...d.film, rx: 0, ry: 0 }; await s.sleep(1.5); d.film = { snd: 1, calm: 1 }; camTo({ z: 1.1, x: 0, y: .03 }, 1.2); await s.sleep(.9);
    await line('me_15c', null, { gap: .2 }); await line('ao_15d', null, { gap: .5 }); { const o = where(P('gong')); camTo({ z: 1.55, x: o.x * .9, y: o.y * .5 }, .9); } await line('me_15d', null, { gap: .2 }); await line('ao_15e', null, { gap: .6 }); P('gong').puff(1); snore('lun', 62, { g: .8 }); pop(P('gong'), 'gong', 1.2); await s.sleep(1.2);
  },
};
