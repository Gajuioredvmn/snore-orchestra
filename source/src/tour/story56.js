// 第五十六關：同一張召集令，同一間寢室。嚴肅退伍了，躺在旁邊那一床。半夜他坐起來，拿著不存在的手電筒查鋪，把莫眠的被子拉到下巴。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(56); const d = DEF[56], y = P('yay'), m = P('meng'), f = P('fang'), e = P('yad'), z = P('zhd'); d.film = { off: 1, noz: 1 }; d.ut = d.qt = -9; A.amb('barrack', .8); G.lt = [.9, .6, 0]; G.li = [...G.lt];
    for (const p of [y, m, f, e]) { awake(p, 0); p.lidT = .9; p.look = [0, .2]; } y.feel = -.1; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await line('me_56a', null, { gap: .5 }); await face(s, m, 1.5, .9, .8); await line('meng_56a', m, { gap: .4 }); await face(s, e, 1.5, .9, .7); await line('yad_56a', e, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); sfx('door', .5, 1); d.film = { face: 1, off: 1, up: .5 }; z.wake = 1; z.lidT = 1; z.feel = -.6; await s.sleep(1.1); await line('zhd_56a', z, { gap: .5 }); await line('meng_56b', m, { gap: .3 }); await line('zhd_56b', z, { gap: .6 });
    await face(s, y, 1.5, .9, .9); y.look = [.1, -.3]; await line('yay_56a', y, { gap: .5 }); await line('me_56b', null, { gap: .3 }); await line('me_56c', null, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); sfx('ui2', .5, .7); G.lt = [1.1, .2, 0]; d.film = { bed: 0 }; sfx('torch', .6, 1);
    for (const [i, id] of ['fang', 'meng', 'yad', 'yay'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['gan', 'meng', 'bao', 'yan'][i], [60, 67, 55, 43][i], { g: .65 }); pop(p, id, 1.1); await s.sleep(.4); } d.qt = d.tt; await line('zhd_56c', null, { gap: .3 }); for (let i = 0; i < 4; i++) { d.nt[i] = d.tt; d.P[i].puff(.7); snore(['yan', 'meng', 'gan', 'bao'][i], [48, 64, 67, 60][i], { g: .7 }); await s.sleep(.28); } await s.sleep(.6); await line('me_56d', null, { gap: .5 });
    if (!sv.t56) {
      await drill(56, [async (g, s) => {
        d.film = null; tip('報數：一、二、三、四<br>從第一床<em>滑到第四床</em>'); const q = k.slide(g, 2.8, 1, .22, [60, 64, 67, 72]); const w = [0, 0, 0, 0]; await until(s, () => { q.forEach((n, i) => { if (!w[i] && g.T > n.t) { w[i] = 1; d.nt[i] = d.tt; } }); return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('手指按著<br><em>一路滑到右邊</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('立正：最左邊、最右邊<br><em>兩指一起</em>'); const q = []; [0, 1].forEach((i) => [0, 3].forEach((l) => q.push(note(g, 'tap', l, 2.6 + i * 1.8, { m: l ? 72 : 48 })))); let c = 0; await until(s, () => { for (const i of [0, 1]) if (c === i && g.T > q[i * 2].t) { c++; d.ut = d.tt; sfx('stamp', .5, 1.2); } return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('左手右手，<em>同時</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t56 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const y = P('yaz'), m = P('meng');
    d.film = { noz: 1, off: 1 }; d.ut = d.qt = -9; G.lt = [1.0, .1, 0]; A.amb('barrack', .6); for (const id of ['yay', 'meng', 'fang', 'yad']) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.8); await line('me_56e', null, { gap: .5 }); G.lt = [0, 0, 0]; await s.sleep(.8); y.wake = 1; y.lidT = .28; y.feel = 0; y.look = [0, -.4]; d.yx = -.5; d.film = { noz: 1, off: 1, yaz: 1, yx: -.45 }; G.lt = [.95, .30, 0]; await s.sleep(1.2);
    await line('yaz_56a', y, { gap: .7 }); d.film = { ...d.film, yx: .35 }; await s.sleep(1.3); await line('yaz_56b', y, { gap: .8 }); await line('me_56f', null, { gap: .6 }); d.film = { ...d.film, yx: 0 }; await s.sleep(1.4); y.look = [0, 0]; camTo({ z: 1.12, x: 0, y: -.16 }, 1.6); await line('yaz_56c', y, { gap: .6 }); d.film = { ...d.film, quilt: 1 }; sfx('paper', .4, .7); await s.sleep(1.6); y.feel = .2; await line('yaz_56d', y, { gap: 1.0 });
    await line('yaz_56e', y, { gap: .6 }); y.wake = 0; y.lidT = 0; y.puff(1); snore('yan', 43, { g: .6 }); await s.sleep(1.5); G.lt = [.35, .1, 0]; await line('me_56g', null, { gap: .5 }); await line('me_56h', null, { gap: 1.2 });
    G.lt = [0, 0, 0]; await s.sleep(.9); d.film = { noz: 1, off: 1 }; camTo({ z: 1, x: 0, y: 0 }, .1); G.lt = [0, .1, .9]; await s.sleep(.8); awake(m, .1); m.lidT = .9; m.feel = .5; await face(s, m, 1.5, .9, 1.0); await line('meng_56c', m, { gap: .9 });
  },
};
