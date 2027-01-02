// 第三十四關：該敲磬了。羅小聲看大家還在睡，用一根手指，輕輕碰了一下。師父假裝沒有聽到。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(34); const d = DEF[34], a = P('lxs'), b = P('zbz'), c = P('hdo'), e = P('ajg'), w = d.K; d.film = { lead: -1 }; A.amb('hut', .4); G.lt = [.30, .86, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .85; p.look = [0, 0]; } w.wake = 1; w.lidT = .5; w.look = [0, -.4]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(.9); await line('ao_34a', null, { gap: .4 }); await face(s, a, 1.6, .9, .9); await line('lxs_34a', a, { gap: .6 });
    await face(s, b, 1.6, .9, .6); b.look = [.6, -.2]; await line('zbz_34a', b, { gap: .3 }); await face(s, c, 1.6, .9, .6); await line('hdo_34a', c, { gap: .3 }); await face(s, e, 1.6, .9, .6); e.look = [-.7, 0]; await line('ajg_34a', e, { gap: .5 }); camTo({ z: 1.35, x: 0, y: .16 }, 1.4); await s.sleep(.7); await line('shr_34a', w, { gap: .6 });
    camTo({ z: 1, x: 0, y: 0 }, 1.2); G.lt = [.86, .24, 0]; w.wake = 0; w.lidT = 0; await s.sleep(.6); for (const [i, id] of ['ajg', 'hdo', 'zbz', 'lxs'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.22); p.puff(.9); snore(['lun', 'hu', 'wen', 'tong'][i], [72, 53, 65, 77][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.42); }
    await line('me_34a', null, { gap: .4 }); await line('ao_34b', null, { gap: .5 }); for (const l of [0, 1, 2, 3]) { d.film = { lead: l }; d.P[l].puff(.8); snore(['tong', 'wen', 'hu', 'lun'][l], [65, 67, 69, 65][l] + (l === 0 || l === 3 ? 12 : 0), { g: .6 }); await s.sleep(.5); } d.film = { lead: -1 }; await line('ao_34c', null, { gap: .5 });
    if (!sv.t34) {
      await drill(34, [async (g, s) => {
        tip('燈亮了，換他唱<br>左邊四下，<em>再換右邊四下</em>'); const q = [], T0 = 2.4, st_ = .56; for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) q.push(note(g, 'tap', r ? 2 : 0, T0 + (r * 4 + i) * st_, { m: [65, 67, 69, 65][i] + (r ? -12 : 12) })); s.sleep(T0 - 1.0).then(() => d.film = { lead: 0 }); s.sleep(T0 + 3.4 * st_).then(() => d.film = { lead: 2 }); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); d.film = { lead: -1 }; const ok = q.filter((n) => n.s === 1).length >= 6; if (!ok) tip('再一次<br>看<em>燈</em>亮在誰前面'); else sfx('gold', .5); await s.sleep(1.1); return ok;
      }]); sv.t34 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('lxs'), w = d.K;
    G.lt = [.34, .80, 0]; A.amb('hut', .35); d.film = { lead: -1 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } w.wake = 0; w.lidT = 0; camTo({ z: 1.04, x: 0, y: .03 }, .1); await s.sleep(1.1); await line('ao_34d', null, { gap: .5 });
    awake(a, .1); a.lidT = .9; await face(s, a, 1.5, .9, .9); for (const x of [.8, .95, .5]) { a.look = [x, .05]; await s.sleep(.7); } snore('hu', 53, { g: .35 }); await line('me_34b', null, { gap: .6 }); a.look = [.55, -.9]; await s.sleep(.5); d.film = { lead: -1, touch: 1 }; await s.sleep(.28); d.ting(d, d.tt); await s.sleep(1.5); d.film = { lead: -1 }; a.look = [0, 0]; a.feel = .5; await s.sleep(.3); await line('lxs_34b', a, { gap: .7 });
    G.lt = [0, .55, .55]; camTo({ z: 1.38, x: 0, y: .17 }, 1.5); await s.sleep(1.1); awake(w, .1); w.lidT = .6; w.look = [-.5, -.5]; await s.sleep(1.1); await line('me_34c', null, { gap: .4 }); w.look = [0, -.3]; w.feel = .6; await line('shr_34b', w, { gap: .7 }); w.wake = 0; w.lidT = 0; await s.sleep(.6); await line('ao_34e', null, { gap: .8 });
    w.wake = 1; w.lidT = .55; w.look = [0, -.2]; await line('shr_34c', w, { gap: .5 }); camTo({ z: 1.0, x: 0, y: .03 }, 1.8); await line('me_34d', null, { gap: 1.1 });
  },
};
