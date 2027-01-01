// 第九關：敖葉以前上班的公司。會議從早上九點開到現在，投影片翻到第 214 頁。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, doze, sfx, shout, tip, drill, note, until, sv, save, pop, snore, sub, TX, say, black } = k;
    await main(9); const d = DEF[9]; d.film = 0; A.amb('lib', .5);
    camSet({ z: 1.0 }); camTo({ z: 1.10, y: .03 }, 9); await s.sleep(.7);
    await line('ao_k1', null); await line('me_9a', null, { gap: .5 }); await line('ao_k2', null, { gap: .6 });
    const c = P('cheng'); awake(c, .1); c.lidT = .85; await face(s, c, 1.75, .8, .9); d.pageAt = -9;
    await line('cheng_s1', c, { gap: .15 }); c.wake = 0; c.lidT = 0; c.wT = 0; await s.sleep(.4);
    c.puff(1.1); snore('gan', 45, { g: .9 }); pop(c, 'cheng', 1.2); await s.sleep(.8);
    await line('me_9b', null, { gap: .2 }); camTo({ z: 1.0, x: 0, y: 0 }, .8); await s.sleep(.5);
    // 一個接一個照抄
    for (const [i, id] of ['jia', 'gong', 'qian'].entries()) { P(id).puff(1); snore(id, [55, 72, 52][i], { g: .8 }); pop(P(id), id, 1.1); await s.sleep(.55); }
    await line('ao_k3', null); await line('me_k3', null);
    { const o = k.where(d.K); camTo({ z: 1.7, x: o.x * .7, y: o.y * .55 }, .8); } await s.sleep(.6);
    d.up = 1; for (const p of d.P) { awake(p, .1); p.lidT = 1.1; } await s.sleep(.8); await line('ao_k4', null, { gap: .5 });
    d.up = 0; await s.sleep(.7); for (const p of d.P) { p.wake = 0; p.lidT = null; p.wT = 0; } camTo({ z: 1, x: 0, y: 0 }, .7);
    if (!sv.t9) {
      await drill(9, [async (g, s) => {
        sub('me', TX.me_k5[1], 3.6); say('me_k5'); tip('前一個人打什麼節奏<br>下一個人<em>照著打</em>');
        const q = []; [0, 1, 2].forEach((l) => [0, .5, 1.5].forEach((b, i) => q.push(note(g, 'tap', l, 3.4 + l * 2.6 + b * .9, { m: [62, 66, 69][i] }))));
        await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 16);
        const ok = q.filter((n) => n.s === 1).length >= 6; if (!ok) tip('再一次<br>三下一句，<em>由左往右傳</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t9 = 1; save(); tip();
    }
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, up, awake, sfx, shout, zz, snore, sub, where } = k;
    A.amb('lib', .45); G.lt = [.3, .55, .55]; await s.sleep(.8); sfx('bell2', .6); d.page = 0;
    for (const id of d.lanes) up(P(id), .35);
    await face(s, P('cheng'), 1.6, .7, .9); P('cheng').look = [0, .1]; await line('cheng_o1', undefined, { gap: .5 });
    await face(s, P('jia'), 1.5, .6, .9); P('jia').mood = .7; await line('jia_o1', undefined, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .7); await line('me_k6', null, { gap: .4 });
    // 莫眠把椅子轉過來：這次沒有反光
    d.film = 1; { const o = where(d.K); camTo({ z: 2.0, x: o.x * .8, y: o.y * .72 }, 1.0); } sfx('door', .5, 1.2); d.up = 1; d.K.lidT = 0; d.K.sT = .4; zz(d.K, 1.1);
    await s.sleep(1.1); d.K.puff(.9); snore('gan', 43, { g: .8 }); await s.sleep(1.0);
    for (const p of d.P) p.look = [0, .3];
    await line('gong_o1', undefined, { gap: .35 }); await line('qian_o1', undefined, { gap: .5 });
    await line('kai_z1', d.K, { gap: .15 }); camTo({ z: 1, x: 0, y: 0 }, .3); G.kick = .8;
    for (const p of d.P) { p.look = [0, 0]; p.kv -= .9; } await line('all_q1', null, { gap: .5 });
    for (const p of d.P) { p.wake = 0; p.lidT = 0; p.wT = 0; } camTo({ z: 1.08, y: .03 }, 6);
    await line('ao_k5', null, { gap: .4 }); await line('me_k7', null, { gap: .3 }); await line('ao_k6', null, { gap: .7 });
    await line('me_9c', null, { gap: .2 }); await line('ao_9a', null, { gap: .2 }); await line('me_9d', null, { gap: .7 });
    // 賈班的手機亮了：帶到第十關
    const j = P('jia'); sfx('ring', .5); await s.sleep(.9); awake(j, .1); j.lidT = .8; j.look = [0, -.7]; await face(s, j, 1.7, .9, .9); await line('jia_9a', undefined, { gap: .4 }); j.look = [0, 0]; await line('jia_9b', undefined, { gap: .2 });
    await line('ao_9b', null, { gap: .3 }); j.look = [0, -.5]; j.lidT = .55; await line('jia_9c', undefined, { gap: .7 }); await line('ao_9c', null, { gap: .2 }); j.mood = .6; await s.sleep(.9);
    d.up = 0;
  },
};
