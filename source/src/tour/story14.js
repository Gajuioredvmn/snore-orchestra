// 第十四關：梁上君被資遣以後，半夜回來拿他養的樹。保全閉著眼睛，什麼都看到了。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(14); const d = DEF[14]; d.clear = 0; d.film = { p: 0, still: 1 }; A.amb('lib', .45); G.lt = [.62, .66, 0]; G.li = [...G.lt];
    for (const p of d.P) { p.wake = 0; p.lidT = 0; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.0);
    for (const [i, id] of ['an', 'bow', 'guy', 'sng'].entries()) { const p = P(id); p.puff(.9); snore(['yan', 'ke', 'bao', 'mi'][i], [43, 50, 55, 62][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.55); }
    await line('ao_14a', null, { gap: .2 }); await line('me_14a', null, { gap: .2 }); await line('ao_14b', null, { gap: .6 });
    // 螢幕裡有人
    camTo({ z: 1.75, x: -.16, y: .40 }, 1.2); d.film = { p: .18 }; await s.sleep(.6); await line('me_14b', null, { gap: .5 }); await line('ao_14c', null, { gap: .3 }); await line('ao_14d', null, { gap: .5 }); await line('me_14c', null, { gap: .2 }); await line('ao_14e', null, { gap: .6 });
    sfx('door', .35, 1.9); d.film = { p: .46, still: 1 }; camTo({ z: 1.5, x: -.28, y: .12 }, .7); const a = P('an'); a.wake = 1; a.lidT = .30; a.look = [0, .3]; await s.sleep(1.0); snore('yan', 43, { g: .9 }); a.wake = 0; a.lidT = 0; a.look = [0, 0]; a.puff(1); await s.sleep(.8);
    camTo({ z: 1, x: 0, y: 0 }, .8); await line('me_14d', null, { gap: .3 });
    if (!sv.t14) {
      await drill(14, [async (g, s) => {
        tip('他走一步，打一聲<br><em>左右左右</em>輪流點'); d.film = { p: .5 }; const q = [0, 3, 0, 2, 0, 3].map((l, i) => note(g, 'tap', l, 2.8 + i * .75, { m: [60, 72, 57, 69, 53, 65][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('再一次<br>羊碰到圈，<em>就點那個人</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t14 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where } = k; const j = d.J, a = P('an');
    d.film = { p: 7.55, still: 1 }; d.jx = -2.3; A.amb('lib', .4); G.lt = [.62, .66, 0]; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } await s.sleep(.9);
    await line('me_14e', null, { gap: .6 }); sfx('door', .3, 1.5); j.look = [.3, -.1]; j.lidT = .95; j.feel = -.1; d.film = { p: 7.6, still: 1, x: .55 }; await s.sleep(4.6);
    camTo({ z: 1.35, x: .10, y: .08 }, 1.2); d.film = { p: 7.8, still: 1, x: .55, yaw: 0 }; await s.sleep(.6);
    for (let i = 1; i <= 16; i++) { d.film = { ...d.film, bow: i / 16 }; await s.sleep(.03); } await s.sleep(.9); for (let i = 15; i >= 0; i--) { d.film = { ...d.film, bow: i / 16 }; await s.sleep(.03); } d.film = { p: 7.9, still: 1, x: 1.15 }; await s.sleep(1.2);
    // 背後傳來一句
    { const o = where(a); camTo({ z: 1.7, x: o.x * .9, y: o.y * .55 }, .9); } await s.sleep(.8); await line('an_14a', a, { gap: .6 });
    camTo({ z: 1.5, x: .30, y: .10 }, .9); d.film = { ...d.film, yaw: -.5 }; j.lidT = 1.12; j.wT = .5; await s.sleep(.8); await line('lia_14a', j, { gap: .5 });
    { const o = where(a); camTo({ z: 1.7, x: o.x * .9, y: o.y * .55 }, .9); } await s.sleep(.5); a.puff(.6); snore('yan', 43, { g: .6 }); await s.sleep(.9); await line('an_14b', a, { gap: .7 });
    camTo({ z: 1.5, x: .30, y: .10 }, .9); j.wT = .1; j.lidT = .8; j.feel = .7; await s.sleep(.6); await line('lia_14b', j, { gap: .6 }); await line('lia_14c', j, { gap: .3 }); await line('me_14f', null, { gap: .5 });
    d.film = { p: 7.97, still: 1, x: 2.4 }; sfx('door', .35, 1.1); await s.sleep(2.2);
    // 螢幕一台一台變成「無異常」
    camTo({ z: 1.25, x: 0, y: .30 }, 1.1); await s.sleep(.7); for (let i = 1; i <= 8; i++) { d.film = { p: 7.97, still: 1, clear: i }; sfx('tick2', .5, 1 + i * .04); await s.sleep(.17); } await s.sleep(.8);
    { const o = where(a); camTo({ z: 1.55, x: o.x * .9, y: o.y * .55 }, 1.2); } a.puff(1); snore('yan', 40, { g: .9 }); pop(a, 'an', 1.2); await s.sleep(1.0); await line('me_14g', null, { gap: .3 }); await line('ao_14f', null, { gap: 1.0 });
  },
};
