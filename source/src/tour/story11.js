// 第十一關：辛苦老師假日監考。鐘停了七分鐘，打呼一拍都沒少。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(11); const d = DEF[11], x = P('xin'), du = P('du'), bu = P('bui'); d.write = 0; d.film = { x: 0, xin: 1, run: 1 }; A.amb('lib', .45); G.lt = [1.0, .30, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .72; p.look = [0, -.35]; } x.wake = 1; x.lidT = .85; x.look = [0, 0];
    camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); sfx('bell2', .35); await s.sleep(1.2);
    await face(s, x, 1.7, .9, .9); await line('ao_11a', null, { gap: .15 }); await line('xin_11a', x, { gap: .15 }); await line('ao_11b', null, { gap: .5 }); x.look = [.6, .1]; x.lidT = .6; await line('xin_11b', x, { gap: .6 }); x.look = [0, -.2];
    await face(s, du, 1.6, .9, .9); du.look = [0, .05]; du.lidT = .95; await line('du_11a', du, { gap: .2 }); await line('me_11a', null, { gap: .2 }); du.feel = .6; await line('du_11b', du, { gap: .5 });
    { const o = where(bu); camTo({ z: 1.55, x: o.x * .9, y: o.y * .55 }, .8); } bu.look = [-.7, 0]; bu.lidT = .75; await s.sleep(.4); await line('bui_11a', bu, { gap: .2 }); du.look = [.7, 0]; await line('du_11c', du, { gap: .2 }); bu.look = [0, .7]; await line('bui_11b', bu, { gap: .6 });
    // 開始考：秒針一格，倒一個
    camTo({ z: 1, x: 0, y: 0 }, .9); bu.look = du.look = [0, -.4]; await line('xin_11c', x, { gap: .7 });
    for (const [i, id] of ['tih', 'du', 'tug', 'bui'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; await s.sleep(.35); p.puff(.9); snore(['bao', 'fan', 'mi', 'lun'][i], [60, 43, 67, 62][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.65); }
    await line('me_11b', null, { gap: .4 });
    // 老師走過去
    const see = async (i, px) => { d.film = { x: px, xin: 1, run: 1 }; x.look = [0, -.5]; await s.sleep(.9); const p = d.P[i]; awake(p, 0); p.lidT = .62; p.look = [0, -.8]; x.nd = .12; await s.sleep(1.0); x.nd = 0; p.wake = 0; p.lidT = 0; p.look = [0, 0]; };
    await see(2, .27); await line('ao_11c', null, { gap: .3 });
    d.film = { x: 0, xin: 1, run: 1 };
    if (!sv.t11) {
      await drill(11, [async (g, s) => {
        k.sub('me', k.TX.me_11c[1], 3.2); k.say('me_11c'); tip('老師站在誰旁邊，<em>誰就不要碰</em><br>其他人照常點'); d.film = null; const t = g.t < -5 ? A.songT() : g.t;
        g.haz = [{ b0: 0, b1: 0, l: 1, t0: t + 2.6, t1: t + 6.2, c: 0 }]; const q = [[0, 3.2], [2, 4.2], [3, 5.2]].map(([l, a], i) => note(g, 'tap', l, a, { m: [62, 67, 71][i] })), c0 = g.caught;
        await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 11); await s.sleep(.5); const ok = q.filter((n) => n.s === 1).length >= 2 && g.caught === c0; if (!ok) tip('再一次<br>避開<em>「噓」</em>的那個人'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t11 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, awake, sfx, snore, pop, where, plate, Q } = k; const x = P('xin'), bu = P('bui');
    d.film = { x: 0, xin: 1, dead: 1 }; d.sec = 11 * 3600 + 43 * 60; d.write = 0; A.amb('lib', .4); G.lt = [1.0, .45, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } x.wake = 0; x.lidT = 0; x.nd = .12; x.look = [0, 0]; await s.sleep(1.3);
    await line('me_11d', null, { gap: .4 }); camTo({ z: 1.75, x: 0, y: .62 }, 1.2); await s.sleep(.9); await line('ao_11d', null, { gap: .5 });
    await line('me_11e', null, { gap: .9 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await s.sleep(.5);
    // 老師醒了
    await face(s, x, 1.7, .9, .9); x.nd = 0; x.wake = 1; x.lidT = .5; await s.sleep(.6); x.look = [0, .9]; x.lidT = 1.05; x.wT = .3; await s.sleep(.8); x.look = [0, 0]; x.wT = .1; x.lidT = .8; await line('xin_11d', x, { gap: .5 });
    x.look = [.5, -.8]; sfx('snap', .5); await s.sleep(.5); await line('xin_11e', x, { gap: .4 });
    // 她走出畫面去搬梯子；鏡頭只看鐘
    x.look = [.7, -.1]; d.film = { x: 1.75, xin: 1, dead: 1 }; await s.sleep(.7); camTo({ z: 2.5, x: 0, y: .80 }, 1.0); await s.sleep(1.1); sfx('door', .3, 1.3); await s.sleep(.6); sfx('peg', .7); await s.sleep(.6); d.sec = 11 * 3600 + 50 * 60; d.film = { x: 1.75, xin: 1, run: 1 }; d.acc = .6; await s.sleep(2.3);
    // 黑板前面：背對大家寫字
    d.film = { x: -.62, dy: 3.30, back: 1, xin: 1, run: 1 }; d.jx = -.62; x.look = [0, 0]; camTo({ z: 2.05, x: 0, y: .82 }, .9); await s.sleep(.9);
    for (let i = 1; i <= 40; i++) { d.write = i / 40; d.film.x = -.62 + 1.25 * i / 40; if (i % 4 === 0) sfx('tick', .22, 1.6 + Math.random() * .3); await s.sleep(.06); } await s.sleep(.5);
    d.film = { x: .63, dy: 3.30, xin: 1, run: 1 }; x.look = [0, -.1]; await s.sleep(.5);
    camTo({ z: 1, x: 0, y: 0 }, .9); await line('xin_11f', x, { gap: 1.0 });
    for (const [i, id] of ['tih', 'tug', 'du'].entries()) { P(id).puff(.9); snore(['bao', 'mi', 'fan'][i], [60, 67, 40][i], { g: .6 }); pop(P(id), id, 1); await s.sleep(.7); }
    d.film = { x: 1.9, dy: 3.30, xin: 1, run: 1 }; await line('me_11f', null, { gap: .2 }); await line('ao_11e', null, { gap: .6 }); d.jx = 1.6; d.film = { x: 0, xin: 1, run: 1 };
    await face(s, bu, 1.6, .9, .9); awake(bu, 0); bu.lidT = .6; bu.look = [0, .2]; await s.sleep(.4); await line('bui_11c', bu, { gap: .3 }); await line('xin_11g', x, { gap: .6 });
    bu.look = [0, 0]; await line('bui_11d', bu, { gap: .2 }); await line('ao_11f', null, { gap: .3 }); bu.feel = .6; await line('bui_11e', bu, { gap: .5 }); bu.lidT = .45; await line('bui_11f', bu, { gap: .4 });
    bu.wake = 0; bu.lidT = 0; bu.puff(.8); snore('lun', 62, { g: .6 }); pop(bu, 'bui', 1); await s.sleep(.8);
    // 她坐不下來，就站著睡
    camTo({ z: 1.08, x: 0, y: .05 }, 3); x.look = [0, -.5]; x.lidT = .35; await s.sleep(.9); x.lidT = 0; x.wake = 0; x.nd = .12; await s.sleep(.5); x.puff(.7); snore('zhen', 69, { g: .5 }); await s.sleep(.9); await line('xin_z1', x, { gap: 1.2 }); x.nd = 0;
  },
};
