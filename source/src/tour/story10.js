// 第十關：賈班的女兒季名是風紀。她記下每個打呼的人，最後把自己也記上去，才肯睡。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(10); const d = DEF[10]; d.self = 0; d.film = { names: 0, back: 1, x: 0 }; A.amb('lib', .5); G.lt = [1.0, .30, 0]; G.li = [...G.lt];
    camSet({ z: 1.0 }); camTo({ z: 1.06, y: .04 }, 9); sfx('chime3', .5); await s.sleep(1.2);
    await line('ao_10a', null, { gap: .4 });
    for (const [i, id] of ['heh', 'jhu', 'ais', 'lpi'].entries()) { const p = P(id); p.puff(.9); snore(['fan', 'lun', 'zhen', 'bao'][i], [43, 60, 67, 64][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.42); }
    await s.sleep(.5); await line('me_10a', null, { gap: .3 });
    const j = P('ji'); d.film = { names: 0, back: 0, x: 0, ji: 1 }; j.lidT = .95; j.look = [0, -.1]; await s.sleep(.5); await face(s, j, 1.9, .9, .8); await line('ji_10a', j, { gap: .4 });
    await line('me_10b', null, { gap: .2 }); await line('ji_10b', j, { gap: .2 });
    // 嘴上說不睏，眼皮先掉下來
    j.lidT = .32; j.look = [0, -.5]; await s.sleep(.9); j.lidT = 1.15; j.look = [0, 0]; sfx('tick2', .5); await s.sleep(.5); await line('ao_10b', null, { gap: .5 });
    d.film = { names: 0, back: 1, x: 0 }; camTo({ z: 1, x: 0, y: 0 }, .9); await s.sleep(.6);
    if (!sv.t10) {
      await drill(10, [async (g, s) => {
        k.sub('me', k.TX.me_10c[1], 3.8); k.say('me_10c'); d.film = { names: 1, back: 0, x: 0, ji: 1 }; j.lidT = 1.05; tip('她看到誰，誰就<em>按住憋氣</em><br>看到「放！」再放手');
        const q = [0, 3].map((l, i) => note(g, 'hold', l, 3.4 + i * 2.6, { d: 1.5, m: [60, 67][i] })); j.look = [-.7, -.55]; d.film.x = 0; setTimeout(() => { j.look = [.7, -.55]; }, 5200);
        await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 12); const ok = q.filter((n) => n.s === 1).length >= 1; if (!ok) tip('再一次<br>按住不要放，<em>等圈圈到底</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t10 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, up, sfx, snore, zz, pop } = k; const j = P('ji');
    d.film = { names: 4, all: 1, back: 0, x: 0, ji: 1 }; d.self = 0; A.amb('lib', .4); G.lt = [1.0, .45, 0]; j.lidT = .9; j.look = [0, 0]; j.feel = .1; await s.sleep(1.1);
    await face(s, j, 1.8, .9, .9); await line('ji_10c', j, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, .8); sfx('paper', .7); await s.sleep(.6); await line('ao_10c', null, { gap: .5 });
    await face(s, j, 1.9, .9, .9); j.look = [.5, -.6]; j.lidT = .7; await line('ji_10d', j, { gap: .3 }); await line('ao_10d', null, { gap: .6 });
    j.look = [0, -.7]; await line('ji_10e', j, { gap: .8 });
    camTo({ z: 1.25, x: 0, y: .22 }, 1.0); await line('me_10d', null, { gap: .4 }); j.look = [0, .2]; j.lidT = 1.0; await line('ji_10f', j, { gap: .6 });
    // 轉過去，寫上自己的名字
    d.film = { names: 4, all: 1, back: 1, x: 0, ji: 1 }; d.jx = 0; await s.sleep(.8); d.film.x = -.42; await s.sleep(.5);
    for (let i = 1; i <= 26; i++) { d.self = i / 26; if (i % 4 === 0) sfx('tick', .22, 1.6 + Math.random() * .3); await s.sleep(.06); }
    await s.sleep(.7); d.film = { names: 4, all: 1, back: 0, x: -.42, ji: 1 }; j.look = [0, -.3]; j.lidT = .5; await s.sleep(.9); await face(s, j, 1.9, .9, .9);
    j.lidT = .2; await s.sleep(.7); j.lidT = 0; j.wake = 0; j.look = [0, 0]; j.nd = .22; await s.sleep(.5); j.puff(.7); snore('tong', 76, { g: .55 }); pop(j, 'ji', 1.0); sfx('whistle', .12, 1.3); await s.sleep(1.1); await line('ji_z1', j, { gap: .9 });
    await line('xin_10a', null, { gap: .2 }); sfx('tock', .5); await s.sleep(.4); await line('xin_10b', null, { gap: .9 });
    camTo({ z: 1, x: 0, y: 0 }, 1.2); await line('me_10e', null, { gap: .7 });
    sfx('tick2', .6); await line('ao_10e', null, { gap: .9 }); await line('jia_10a', null, { gap: .9 });
    await line('xin_10c', null, { gap: .9 }); j.nd = 0;
  },
};
