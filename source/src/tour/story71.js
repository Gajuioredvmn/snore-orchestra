// 第七十一關：唱片公司要他們錄一張。黎音聽得到別人聽不到的安靜。她找空白帶的時候，翻到一捲，上面寫著莫眠那場音樂會的日期。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, snore } = k;
    await main(71); const d = DEF[71], a = P('cheng'), b = P('hu'), c = P('yan'), e = P('cai'), y = P('liy'); d.film = { stop: 1 }; d.tk = 1; A.amb('lib', .12); G.lt = [.2, .95, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .85; p.look = [0, .05]; } y.wake = 1; y.lidT = .8; y.look = [0, -.3]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_71a', null, { gap: .5 }); camTo({ z: 1.5, x: 0, y: .16 }, 1.3); await s.sleep(.5); await line('liy_71a', y, { gap: .4 }); await line('liy_71b', y, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await face(s, e, 1.5, .9, .8); await line('cai_71a', e, { gap: .5 }); await face(s, c, 1.5, .9, .8); c.lidT = 1; await line('yan_71a', c, { gap: .5 }); await face(s, a, 1.5, .9, .8); await line('cheng_71a', a, { gap: .5 }); camTo({ z: 1.3, x: 0, y: .10 }, 1.2); await line('liy_71c', y, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, 1.0); d.film = { rec: 1 }; for (const p of [b, e, a, c]) { p.lidT = .3; await s.sleep(.3); p.wake = 0; p.lidT = 0; p.puff(.7); } G.lt = [.75, .35, 0]; await s.sleep(.5);
    if (!sv.t71) {
      await drill(71, [async (g, s) => {
        d.film = null; tip('這裡連心跳都錄得到<br>長的，<em>按住，按滿</em>'); const q = [note(g, 'hold', 1, 2.6, { d: 1.5, m: 60 }), note(g, 'hold', 2, 5.0, { d: 1.5, m: 65 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 11); const ok = q.every((n) => n.s === 1); if (!ok) tip('按到<em>線的尾巴</em>再放'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('漏一個，<em>帶子就倒回去</em>，次數加一'); const q = [0, 1, 2, 3, 2, 0].map((l, i) => note(g, 'tap', l, 2.6 + i * .48, { m: [72, 60, 68, 80, 72, 75][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('再錄一次，<em>不要急</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t71 = 1; save(); tip();
    }
    d.film = null; d.tk = 1; d.rw = -9; d.cb = 0;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('cheng'), b = P('hu'), c = P('yan'), e = P('cai'), y = P('liy');
    d.film = { rec: 1 }; G.lt = [.9, .15, .1]; A.amb('lib', .1); for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } y.wake = 1; y.lidT = .7; y.feel = .5; y.look = [0, -.3]; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.2); b.puff(1); snore('hu', 43, { g: .5 }); await s.sleep(1.6); d.film = { stop: 1 }; sfx('tick', .6); camTo({ z: 1.55, x: 0, y: .17 }, 1.6); await s.sleep(.8); await line('liy_71d', y, { gap: .5 }); await line('liy_71e', y, { gap: .7 }); await line('me_71b', null, { gap: .5 });
    y.look = [-.8, -.5]; await s.sleep(.5); sfx('paper', .4); await line('liy_71f', y, { gap: .4 }); sfx('paper', .4, .8); await s.sleep(.8); y.feel = 0; y.lidT = .9; y.look = [0, -.6]; await line('liy_71g', y, { gap: .8 }); await line('liy_71h', y, { gap: 1.0 }); await line('me_71c', null, { gap: 1.1 }); y.look = [0, .05]; await line('liy_71i', y, { gap: .5 }); await line('me_71d', null, { gap: .5 }); await line('liy_71j', y, { gap: .5 }); await line('me_71e', null, { gap: 1.2 });
    camTo({ z: 1, x: 0, y: 0 }, 2.0); e.puff(1); snore('cai', 72, { g: .4 }); await s.sleep(1.6);
  },
};
