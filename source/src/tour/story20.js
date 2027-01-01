// 第二十關：查斌的最後一班車。他走到最後一節，回頭看，整車的票都還舉著。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(20); const d = DEF[20], a = P('lai'), c = P('cheng'), w = P('wen'), h = P('hu'), K = d.K; d.ky = 2.6; d.film = { show: 0, x: 0, y: 2.6 }; A.amb('train', .42); G.lt = [.66, .60, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .7; p.look = [0, -.1]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0); await line('ao_20a', null, { gap: .4 });
    await face(s, a, 1.6, .9, .9); a.look = [0, .1]; await line('lai_20a', a, { gap: .5 });
    await face(s, c, 1.6, .9, .9); await line('cheng_20a', c, { gap: .5 });
    await face(s, w, 1.6, .9, .9); w.look = [0, -.6]; await line('wen_20a', w, { gap: .5 });
    await face(s, h, 1.6, .9, .9); await line('hu_20a', h, { gap: .5 });
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['lai', 'hu', 'cheng', 'wen'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['lai', 'hu', 'gan', 'bao'][i], [52, 45, 55, 60][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.42); }
    // 列車長
    sfx('door', .35, .9); d.film = { x: 0, y: .25, sp: .8 }; camTo({ z: 1.35, x: 0, y: .12 }, 1.6); await s.sleep(3.0); await line('cha_20a', K, { gap: .4 }); await line('me_20a', null, { gap: .3 });
    d.film = { x: -.08, y: 0, yaw: -.4, look: 1 }; K.look = [-.7, -.35]; await s.sleep(.8); d.upT[1] = d.tt; c.puff(.6); sfx('snap', .5, 1.2); await s.sleep(.4); d.ck = d.tt; d.ckl = 1; await s.sleep(.9); K.look = [0, -.1]; K.feel = .6; await line('ao_20b', null, { gap: .3 }); K.feel = 0; camTo({ z: 1, x: 0, y: 0 }, .8);
    if (!sv.t20) {
      await drill(20, [async (g, s) => {
        d.film = null; tip('他停在誰前面<br><em>往上撥</em>，把票舉起來'); const q = [note(g, 'fl', 1, 3.2, { k: 0, m: 67 }), note(g, 'fl', 2, 5.4, { k: 0, m: 71 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 11); const ok = q.filter((n) => n.s === 1).length >= 1; if (!ok) tip('再一次<br>按住那個人，<em>往上滑</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t20 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where } = k; const K = d.K;
    d.kx = 0; d.ky = .1; d.film = { x: 0, y: .1, look: 1 }; K.look = [0, -.3]; A.amb('train', .35); G.lt = [.72, .48, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } await s.sleep(1.1);
    camTo({ z: 1.45, x: 0, y: .12 }, 1.2); await s.sleep(.9); await line('cha_20c', K, { gap: .6 }); await line('me_20b', null, { gap: .3 }); K.look = [0, .1]; await line('cha_20d', K, { gap: .8 });
    // 往回走到最後一節
    d.film = { x: 0, y: 3.1, sp: .95, yaw: 0, look: 1 }; K.look = [0, 0]; camTo({ z: 1.15, x: 0, y: .10 }, 2.4); await s.sleep(3.6); sfx('door', .25, 1); await s.sleep(.5);
    // 回頭
    d.film = { ...d.film, all: 1, back: d.tt }; for (let i = 0; i < 6; i++) { sfx('tick2', .35, 1.1 + i * .05); await s.sleep(.16); } camTo({ z: 1.5, x: 0, y: .20 }, 1.8); K.lidT = 1.05; K.wT = .5; await s.sleep(2.0); await line('ao_20c', null, { gap: .9 }); K.wT = .05; K.lidT = .6; K.feel = .8; for (let i = 0; i < 8; i++) { K.nd = .04; await s.sleep(.04); } await line('cha_20e', K, { gap: 1.0 }); sfx('snap', .7, 1.1); await s.sleep(.8);
    camTo({ z: 1.0, x: 0, y: .02 }, 1.8); d.P.forEach((p, i) => setTimeout(() => { p.puff(1); pop(p, d.lanes[i], 1.1); }, i * 170)); snore('hu', 43, { g: .9 }); await s.sleep(1.8); d.film = { x: 0, y: 3.1, look: 1 }; await line('ao_20d', null, { gap: 1.0 });
  },
};
