// 第三十八關：下課抬頭，每個人臉上都印著一個反的「靜」。墨水看著大家，笑到手又開始抖。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, slide, until, sv, save, pop, snore } = k;
    await main(38); const d = DEF[38], a = P('bij'), b = P('yta'), c = P('sfa'), e = P('xnz'), m = d.K; d.ok = {}; d.bt_ = [0, 0, 0, 0]; d.film = { ink: 0, keep: 1 }; A.amb('lib', .4); G.lt = [.10, 1.0, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, 0]; } m.look = [0, -.1]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(.9); await line('ao_38a', null, { gap: .4 }); camTo({ z: 1.35, x: -.04, y: .22 }, 1.5); await s.sleep(.9); await line('mos_38a', m, { gap: .5 }); await line('mos_38b', m, { gap: .6 });
    await face(s, a, 1.5, .9, .8); await line('bij_38a', a, { gap: .3 }); await face(s, b, 1.5, .9, .6); await line('yta_38a', b, { gap: .4 }); await face(s, c, 1.5, .9, .6); await line('sfa_38a', c, { gap: .4 }); await face(s, e, 1.5, .9, .6); e.lidT = .5; await line('xnz_38a', e, { gap: .4 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); G.lt = [.46, .72, 0]; for (const [i, id] of ['xnz', 'sfa', 'yta', 'bij'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.24); p.puff(.9); snore(['lun', 'hou', 'fan', 'yan'][i], [78, 66, 54, 51][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.44); } await line('ao_38b', null, { gap: .4 }); await line('me_38b', null, { gap: .5 });
    if (!sv.t38) {
      await drill(38, [async (g, s) => {
        d.film = { ink: 0 }; tip('寫一橫<br><em>一筆滑過去</em>，不要離開'); const q = slide(g, 3.0, 1, .30, [61, 66, 70, 73]); s.sleep(3.0).then(async () => { for (let i = 0; i <= 12; i++) { d.film = { ink: Math.min(.999, i / 12 + .001) }; await s.sleep(.08); } }); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 9); const ok = q.filter((n) => n.s === 1).length >= 3; if (!ok) tip('再一次<br>手指貼著，<em>慢慢滑到底</em>'); else sfx('gold', .4); await s.sleep(1.0); return ok;
      }, async (g, s) => {
        d.film = { ink: .999 }; tip('他的臉快碰到墨了<br><em>往上一撥</em>'); const q = note(g, 'fl', 2, 3.0, { k: 0, m: 66 }); await until(s, () => q.s === 1 || q.s === 2, 9); const ok = q.s === 1; if (!ok) tip('按住他，<em>往上甩</em>'); else sfx('gold', .5); await s.sleep(1.1); return ok;
      }]); sv.t38 = 1; save(); tip();
    }
    d.bt_ = [0, 0, 0, 0]; d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('bij'), m = d.K;
    G.lt = [.40, .78, 0]; A.amb('lib', .35); d.film = { ink: 15.999, dip: [1, 1, 1, 1], keep: 1 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.35, x: -.02, y: .22 }, .1); m.look = [.5, .2]; await s.sleep(1.4); await line('me_38c', null, { gap: .6 }); m.look = [0, -.2]; camTo({ z: 1.02, x: 0, y: .03 }, 1.4); await s.sleep(.6); await line('mos_38g', m, { gap: .3 }); d.film = { ink: 15.999, print: 1, keep: 1 }; G.lt = [.08, 1.0, 0]; for (const [i, p] of d.P.entries()) { await s.sleep(.16); awake(p, .15); p.lidT = .9; p.look = [0, 0]; } await s.sleep(.8);
    for (const id of ['xnz', 'sfa', 'yta', 'bij']) { const p = P(id); await face(s, p, 1.7, .7, .55); p.look = [.5, .1]; await s.sleep(.55); } await line('bij_38b', a, { gap: .5 }); d.film = { ink: 15.999, print: 1, keep: 1, laugh: 1 }; camTo({ z: 1.35, x: -.12, y: .14 }, 1.2); await s.sleep(.8); await line('mos_38h', m, { gap: .4 }); await line('ao_38c', null, { gap: .7 }); d.film = { ink: 15.999, print: 1, keep: 1 }; await line('mos_38i', m, { gap: .5 }); camTo({ z: 1.0, x: 0, y: .03 }, 1.8); await line('ao_38d', null, { gap: .4 }); await line('me_38d', null, { gap: 1.1 });
  },
};
