// 第五十關：吵了三小時，三個人都睡著。醒來以後火氣沒了。琴改成下午四點練，那時候敖葉剛起床。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(50); const d = DEF[50], z = P('zjg'), b = P('bqx'), q = P('qjn'), f = P('fdg'); d.film = { clock: 840, no: 40 }; d.g0 = -9; d.sy = []; A.amb('clinic', .28); G.lt = [.08, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .9; p.look = [0, -.1]; } z.feel = -.6; q.feel = -.2; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await face(s, b, 1.5, .9, .9); await line('bqx_50a', b, { gap: .3 }); await line('bqx_50b', b, { gap: .5 }); await face(s, z, 1.5, .9, .7); z.look = [.6, -.1]; await line('zjg_50a', z, { gap: .3 }); await face(s, q, 1.5, .9, .7); q.look = [-.7, .1]; await line('qjn_50a', q, { gap: .2 }); await face(s, f, 1.5, .9, .7); await line('fdg_50a', f, { gap: .4 });
    camTo({ z: 1, x: 0, y: 0 }, 1.0); z.look = [.7, 0]; q.look = [-.8, 0]; for (const [i, j] of [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 3]]) { d.sy = [{ i, j, t: d.tt }]; (i ? q : z).puff(.5); sfx('pa', .25, i ? 1.3 : 1); await s.sleep(.34); } d.bang(d); await s.sleep(1.1); await line('bqx_50c', b, { gap: .5 }); await line('ao_50a', null, { gap: .3 });
    for (let i = 0; i < 18; i++) { d.film = { clock: 840 + Math.round((i + 1) / 18 * 120), no: 40 }; await s.sleep(.05); } G.lt = [.72, .40, 0]; z.feel = q.feel = 0; for (const [i, id] of ['fdg', 'zjg', 'qjn', 'bqx'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['hu', 'mi', 'zhen', 'bao'][i], [50, 74, 69, 45][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.45); } await line('me_50a', null, { gap: .4 });
    if (!sv.t50) {
      await drill(50, [async (g, s) => {
        d.film = null; tip('槌子舉起來<br><em>兩根手指一起敲</em>，然後安靜'); const q = []; [0, 1].forEach((i) => [1, 2].forEach((l) => q.push(note(g, 'tap', l, 2.8 + i * 2.4, { m: [50, 57][l - 1] })))); let c = 0; await until(s, () => { for (const i of [0, 1]) if (c === i && g.T > q[i * 2].t) { c++; d.bang(d); } return q.every((n) => n.s === 1 || n.s === 2); }, 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('左手右手<em>同時</em>'); else sfx('gold', .4); await s.sleep(1.0); return ok;
      }, async (g, s) => {
        tip('左邊一句，右邊一句<br><em>輪流點</em>'); const q = [0, 2, 0, 2, 0, 2].map((l, i) => note(g, 'tap', l, 2.6 + i * .52, { m: l ? 69 : 74 })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('左，右，左，右'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t50 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const z = P('zjg'), b = P('bqx'), q = P('qjn'), f = P('fdg');
    d.film = { clock: 1020, no: 40 }; d.sy = []; d.g0 = -9; G.lt = [0, .25, .8]; A.amb('clinic', .22); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.8); awake(z, .1); z.lidT = .7; await face(s, z, 1.5, .9, 1.0); await line('zjg_50b', z, { gap: .5 }); awake(q, .1); q.lidT = .7; await face(s, q, 1.5, .9, .8); await line('qjn_50b', q, { gap: .8 }); camTo({ z: 1.2, x: -.05, y: .0 }, 1.2); z.look = [.7, -.1]; q.look = [-.7, 0]; await s.sleep(1.1); await line('zjg_50c', z, { gap: .4 }); await face(s, q, 1.5, .9, .9); q.look = [-.4, -.5]; await line('qjn_50c', q, { gap: .8 }); await line('me_50b', null, { gap: .6 });
    z.feel = .1; await face(s, z, 1.5, .9, .9); z.look = [.6, -.3]; await line('zjg_50d', z, { gap: .4 }); await line('zjg_50e', z, { gap: .6 }); awake(f, .1); f.lidT = .7; f.feel = .5; await face(s, f, 1.5, .9, .7); await line('fdg_50b', f, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('ao_50b', null, { gap: .5 }); await line('me_50c', null, { gap: .3 }); await line('ao_50c', null, { gap: .8 });
    await face(s, b, 1.5, .9, .9); await line('bqx_50d', b, { gap: .3 }); d.film = { clock: 1020, no: 40, ok: 1 }; sfx('stamp', .8, .9); await s.sleep(.9); b.puff(1); snore('bao', 45, { g: .6 }); pop(b, 'bqx', 1.2); await s.sleep(1.4); camTo({ z: 1, x: 0, y: 0 }, 1.1); await line('qjn_50d', q, { gap: .9 });
  },
};
