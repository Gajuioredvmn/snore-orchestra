// 第四十八關：楊數每天數羊，數到自己不敢睡。今天少一隻。這一章的人都來找，找到睡著。第四十八隻，一直在莫眠背後。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(48); const d = DEF[48], a = P('ysh'), w = P('wlx'), c = P('mtx'), M = P('mo'), O = P('ao'), gu = P('guan'); d.film = { n: 47 }; d.ew = []; d.say = -9; A.amb('hut', .45); G.lt = [.05, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .75; p.look = [0, .1]; } d.R.forEach(([p]) => { p.wake = 1; p.lidT = .8; p.look = [0, -.1]; }); camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await face(s, a, 1.5, .9, .9); await line('ysh_48a', a, { gap: .2 }); d.say = d.tt; await s.sleep(.6); await line('ysh_48b', a, { gap: .5 }); await line('me_48a', M, { gap: .3 }); await line('ysh_48c', a, { gap: .3 }); await line('ysh_48d', a, { gap: .7 });
    camTo({ z: 1.3, x: 0, y: .22 }, 1.3); await s.sleep(.8); gu.look = [0, -.3]; await line('guan_48a', gu, { gap: .4 }); await face(s, w, 1.5, .9, .8); await line('wlx_48a', w, { gap: .4 }); await face(s, c, 1.5, .9, .7); await line('mtx_48a', c, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('ao_48a', O, { gap: .4 });
    G.lt = [.60, .58, 0]; d.R.forEach(([p], i) => { if (i !== 2 && i !== 3) { p.wake = 0; p.lidT = 0; } }); for (const [i, id] of ['shd', 'wlx', 'mtx', 'ysh'].entries()) { const p = P(id); if (id === 'ysh') { d.film = { n: 0 }; await face(s, p, 1.5, .9, .8); await line('ysh_48e', p, { gap: .3 }); } p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['bao', 'hu', 'mi', 'zhen'][i], [50, 55, 74, 67][i], { g: .6 }); pop(p, id, 1.1); await s.sleep(.45); } camTo({ z: 1, x: 0, y: 0 }, 1.1);
    if (!sv.t48) {
      await drill(48, [async (g, s) => {
        d.film = null; tip('點一下<br><em>一隻羊跳過去</em>'); const q = [0, 1, 2, 3].map((l, i) => note(g, 'tap', l, 2.6 + i * .85, { m: [58, 62, 65, 70][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('不要急<br>等圈合起來'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('羊群一起跑<br>按住，<em>跟著滑</em>'); const q = k.slide(g, 2.8, 1, .20, [58, 62, 65, 70]); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 7); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('手指不要離開<br><em>一路滑到右邊</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t48 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, where, sfx, snore, pop } = k; const a = P('ysh'), M = P('mo'), O = P('ao');
    d.film = { n: 47 }; d.ew = []; G.lt = [.85, .18, 0]; A.amb('hut', .4); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } d.R.forEach(([p], i) => { const up = i === 2 || i === 3; p.wake = up ? 1 : 0; p.lidT = up ? .85 : 0; p.look = [0, 0]; }); camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.1); d.say = d.tt; await s.sleep(1.4);
    camTo({ z: 1.95, x: -.02, y: .26 }, 1.6); await s.sleep(1.3); O.look = [-.8, .1]; await line('ao_48b', O, { gap: .5 }); await line('me_48b', M, { gap: .4 }); await line('ao_48c', O, { gap: .7 }); d.film = { n: 47, move: 1 }; M.look = [.9, -.3]; sfx('seat', .3, 1.2); await s.sleep(1.8); sfx('baa0', .25, 1); await s.sleep(.8); await line('me_48c', M, { gap: .4 }); d.film = { n: 48, move: 1 }; d.say = d.tt; sfx('gold', .4); await s.sleep(.9); O.feel = .6; await line('ao_48d', O, { gap: .6 }); await line('me_48d', M, { gap: .9 });
    await face(s, a, 1.5, .9, 1.0); a.feel = .8; a.puff(.7); await line('ysh_48f', a, { gap: .5 }); a.puff(1); snore('zhen', 55, { g: .6 }); pop(a, 'ysh', 1.2); await s.sleep(1.6);
    camTo({ z: 1.35, x: 0, y: .20 }, 1.6); sfx('bell2', .35, 1.5); await s.sleep(.35); sfx('bell2', .35, 1.5); await s.sleep(.7); await line('jie_48a', null, { gap: .3 }); await line('me_48e', M, { gap: .2 }); await line('jie_48b', null, { gap: .3 }); await line('me_48f', M, { gap: 1.1 });
  },
};
