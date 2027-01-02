// 第六十關：漁船進港，船員在甲板上睡。蘇迪會學別人的打呼。他用手機放家人的聲音——是女兒在打呼。全船安靜下來，聽完一整段。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(60); const d = DEF[60], a = P('ydm'), b = P('wbu'), c = P('wjq'), e = P('ady'); d.film = {}; A.amb('river', .6); G.lt = [.4, .8, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .7; p.look = [0, -.1]; } e.feel = .5; e.lidT = .9; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 8); await s.sleep(1.1);
    await line('me_60a', null, { gap: .3 }); await face(s, a, 1.5, .9, .8); await line('ydm_60a', a, { gap: .5 }); await line('ao_60a', null, { gap: .3 }); await line('ydm_60b', a, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0);
    for (const [i, id] of ['ydm', 'wbu', 'wjq'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; await s.sleep(.25); p.puff(.9); snore(['bao', 'fan', 'lun'][i], [45, 57, 69][i], { g: .7 }); pop(p, id, 1.1); await s.sleep(.5); } await face(s, e, 1.5, .9, .8); e.look = [-.7, 0]; await line('ady_60a', e, { gap: .4 }); for (const [i, m] of [[0, 69], [1, 69], [2, 81]]) { e.puff(.8); snore('zhen', m, { g: .7 }); await s.sleep(i === 1 ? .5 : .3); } await line('me_60b', null, { gap: .3 }); await line('ady_60b', e, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); e.wake = 0; e.lidT = 0; e.feel = 0; e.look = [0, 0]; G.lt = [.80, .30, 0]; await s.sleep(.6);
    if (!sv.t60) {
      await drill(60, [async (g, s) => {
        d.film = null; tip('船長打一段，蘇迪學一段<br>先點左邊，再<em>照樣點最右邊</em>'); const R = [0, .25, .5, 1.0], q = [...R.map((r) => note(g, 'tap', 0, 2.8 + r * 1.0 * 1.1, { m: 57 })), ...R.map((r) => note(g, 'tap', 3, 5.2 + r * 1.1, { m: 69 }))]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 11); const ok = q.filter((n) => n.s === 1).length >= 6; if (!ok) tip('快快、快、慢<br><em>記住，再打一次</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        tip('換王補打，蘇迪一樣照學'); const R = [0, .5, 1.0, 1.25, 1.5], q = [...R.map((r) => note(g, 'tap', 1, 2.6 + r * 1.1, { m: 60 })), ...R.map((r) => note(g, 'tap', 3, 5.1 + r * 1.1, { m: 72 }))]; await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 11); const ok = q.filter((n) => n.s === 1).length >= 7; if (!ok) tip('一樣的節奏，<em>換到最右邊</em>'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t60 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake, pop } = k; const a = P('ydm'), b = P('wbu'), c = P('wjq'), e = P('ady');
    d.film = {}; G.lt = [0, .3, .7]; A.amb('river', .45); for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.6); awake(a, .1); a.lidT = .7; await face(s, a, 1.5, .9, .9); await line('ydm_60c', a, { gap: .4 }); awake(c, .1); c.lidT = .7; await line('wjq_60a', c, { gap: .6 });
    awake(e, .1); e.lidT = .85; d.film = { phone: 1 }; camTo({ z: 1, x: 0, y: 0 }, 1.1); e.look = [-.1, -.6]; await s.sleep(.7); c.look = [.8, 0]; await line('wjq_60b', c, { gap: .4 }); await face(s, e, 1.5, .9, 1.0); await line('ady_60c', e, { gap: .5 }); await line('ady_60d', e, { gap: .7 }); awake(b, .1); b.lidT = .7; b.look = [.8, 0]; a.look = [.8, 0]; await line('wbu_60a', b, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('ydm_60d', a, { gap: .6 });
    A.amb('river', .15); d.film = { phone: 1, sound: 1 }; sfx('ui2', .5, 1.2); await s.sleep(.8); e.feel = .5; for (const [m, w] of [[88, 1.25], [86, 1.35], [88, 1.2], [91, 1.6]]) { snore('guo', m, { g: .5 }); await s.sleep(w); } d.film = { phone: 1 }; await s.sleep(1.0); await line('me_60c', null, { gap: .8 }); await face(s, a, 1.5, .9, .9); await line('ydm_60e', a, { gap: .5 }); e.look = [-.8, 0]; await line('ady_60e', e, { gap: .6 }); a.feel = .2; await line('ydm_60f', a, { gap: .8 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); A.amb('river', .4); e.puff(.7); snore('zhen', 76, { g: .5 }); await s.sleep(.4); await line('ady_60f', e, { gap: 1.0 }); await line('ao_60b', null, { gap: .6 }); await line('me_60d', null, { gap: .9 });
  },
};
