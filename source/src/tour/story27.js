// 第二十七關：師傅按到敖葉的肩膀，停了一下。他說，妳在等人。敖葉沒有回答。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore, where } = k;
    await main(27); const d = DEF[27], a = P('jch'), b = P('jpn'), c = P('wso'), e = P('fan'), w = d.W, O = d.O; d.film = { mx: 0 }; A.amb('home', .4); G.lt = [.20, .92, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .8; p.look = [0, 0]; } camSet({ z: 1.0 }); camTo({ z: 1.05, y: .06 }, 8); await s.sleep(1.0); await line('ao_27a', O, { gap: .4 }); { const o = where(w); camTo({ z: 1.4, x: 0, y: o.y * .7 }, 1.0); } await line('hto_27a', w, { gap: .5 });
    const who = async (p, m, q, r, i) => { d.film = { mx: XS[i], press: i }; await face(s, p, 1.55, .9, .8); await line(q, w, { gap: .2 }); p.feel = -.5; await line(r, p, { gap: .35 }); d.film = { mx: XS[i] }; p.feel = 0; await s.sleep(.25); }, XS = [-.81, -.27, .27, .81];
    await who(a, 0, 'hto_27f', 'jch_27a', 0); await who(b, 0, 'hto_27g', 'jpn_27a', 1); await who(c, 0, 'hto_27h', 'wso_27a', 2); await who(e, 0, 'hto_27i', 'fan_27a', 3);
    camTo({ z: 1, x: 0, y: 0 }, .9); for (const [i, id] of ['jch', 'jpn', 'wso', 'fan'].entries()) { const p = P(id); d.film = { mx: XS[i] }; p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.26); p.puff(.9); snore(['gan', 'zhen', 'bao', 'fan'][i], [57, 64, 60, 45][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.42); } d.film = { mx: 0 }; await line('me_27a', null, { gap: .3 }); await line('hto_27j', w, { gap: .5 }); d.film = {};
    if (!sv.t27) {
      await drill(27, [async (g, s) => {
        d.film = null; tip('<em>按住</em>不放，唱到尾巴<br>剛好放開'); const q = [note(g, 'hold', 0, 3.0, { d: 1.5, m: 57 }), note(g, 'hold', 3, 5.6, { d: 1.5, m: 50 }), note(g, 'hold', 1, 8.2, { d: 1.2, m: 65 })]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 15); await s.sleep(.3); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('再一次<br>手指<em>不要太早放</em>'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t27 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, pop, where, awake } = k; const w = d.W, O = d.O;
    G.lt = [.72, .44, 0]; A.amb('home', .3); d.film = { mx: 0, still: 1 }; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.look = [0, 0]; } camTo({ z: 1.04, x: 0, y: .03 }, .1); await s.sleep(1.0); await line('hto_27k', w, { gap: .6 });
    d.film = { mx: .27, sit: 1, still: 1 }; O.look = [0, 0]; O.lidT = .8; { const o = where(O); camTo({ z: 1.5, x: o.x * .8, y: o.y * .6 }, 1.3); } await s.sleep(1.2); d.film = { mx: .27, sit: 1, still: 1, press: 2 }; await s.sleep(.8); await line('hto_27l', w, { gap: .6 }); O.look = [.3, -.3]; await line('ao_27b', O, { gap: .7 }); d.film = { mx: .27, sit: 1, still: 1 }; await s.sleep(1.1); await line('hto_27m', w, { gap: .4 }); O.look = [.5, -.5]; O.lidT = .6; await s.sleep(2.0); O.look = [0, -.4]; await s.sleep(1.2); d.film = { mx: .27, sit: 1, still: 1, press: 2 }; await s.sleep(.8); await line('hto_27n', w, { gap: .9 });
    camTo({ z: 1.0, x: 0, y: .03 }, 1.6); d.film = { mx: 0, sit: 1, still: 1 }; await s.sleep(.8); snore('fan', 45, { g: .5 }); d.P[3].puff(.8); await s.sleep(1.0); await line('me_27b', null, { gap: 1.0 }); await line('ao_27c', O, { gap: 1.0 });
  },
};
