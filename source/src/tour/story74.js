// 第七十四關：游泳和游勇生了。四個剛出生的，一個哭會傳染一整排。全部睡著以後，新手爸爸抱著奶瓶睡在地上，海量一個一個守著。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(74); const d = DEF[74], a = P('yxy'), b = P('yzo'), c = P('wsg'), e = P('ajb'), y = P('yuon'), z = P('hail'); d.film = { who: [1, 0] }; d.u = [0, 0, 0, 0]; A.amb('clinic', .2); G.lt = [.15, .95, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; } y.wake = 1; y.lidT = .95; y.look = [0, .1]; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('me_74a', null, { gap: .4 }); await face(s, y, 1.5, .9, .9); await line('yuon_74a', y, { gap: .4 }); await line('me_74b', null, { gap: .3 }); await line('yuon_74b', y, { gap: .6 }); camTo({ z: 1, x: 0, y: 0 }, 1.0);
    d.film = { who: [1, 0], hot: 3 }; await s.sleep(.7); y.lidT = 1; y.look = [.7, .5]; await line('yuon_74c', y, { gap: .2 }); d.cry[3] = d.tt; sfx('cry2', .5); await s.sleep(.7); d.cry[2] = d.tt; sfx('cry2', .4, 1.1); await s.sleep(.5); d.cry[1] = d.tt; sfx('cry2', .4, .95); d.film = { who: [1, 0] }; await line('ao_74a', null, { gap: .5 }); await line('yuon_74d', y, { gap: .8 }); d.film = null; G.lt = [.85, .25, 0]; await s.sleep(.5);
    if (!sv.t74) {
      await drill(74, [async (g, s) => {
        d.film = { hot: 1 }; tip('嘴巴扁起來的那個<br><em>按住，搖到不哭</em>'); const q = [note(g, 'hold', 1, 2.9, { d: 1.7, m: 69 })]; await until(s, () => q.every((n) => n.s && n.s !== 3), 9); const ok = q[0].s === 1; d.film = {}; if (!ok) tip('按到<em>線的尾巴</em>再放'); else sfx('gold', .4); await s.sleep(1.1); return ok;
      }, async (g, s) => {
        d.film = {}; tip('短短的呼，<em>輕輕點</em>'); const q = [0, 2, 3, 1, 0, 2].map((l, i) => note(g, 'tap', l, 2.6 + i * .5, { m: [74, 79, 65, 69, 74, 77][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('<em>一個一個</em>，不要急'); else sfx('gold', .5); await s.sleep(.9); return ok;
      }]); sv.t74 = 1; save(); tip();
    }
    d.film = null; d.u = [0, 0, 0, 0]; d.cry = [-9, -9, -9, -9];
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore } = k; const y = P('yuon'), z = P('hail');
    d.film = { who: [1, 0] }; d.u = [0, 0, 0, 0]; d.cry = [-9, -9, -9, -9]; G.lt = [.95, .1, 0]; A.amb('clinic', .12); for (let i = 0; i < 4; i++) { const p = d.P[i]; p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } y.wake = 1; y.lidT = .4; y.look = [0, -.4]; camTo({ z: 1.02, x: 0, y: .03 }, .1); await s.sleep(1.0); await line('yuon_74e', y, { gap: .5 }); y.lidT = .15; await s.sleep(.7); y.wake = 0; y.lidT = 0; y.puff(1); snore('hum', 46, { g: .6 }); await s.sleep(1.4); await line('ao_74b', null, { gap: .8 });
    sfx('door', .3); await s.sleep(.6); d.film = { who: [1, 1] }; z.wake = 1; z.lidT = .75; z.look = [0, -.6]; z.feel = .4; camTo({ z: 1.4, x: 0, y: .06 }, 1.5); await s.sleep(.8); await line('hail_74a', z, { gap: .5 }); z.look = [-.8, -.5]; await line('hail_74b', z, { gap: .5 }); z.look = [.8, -.5]; await line('hail_74c', z, { gap: .7 }); await line('me_74c', null, { gap: .5 }); z.look = [0, .05]; await line('hail_74d', z, { gap: .6 }); await line('hail_74e', z, { gap: 1.1 });
    G.lt = [.1, .1, .8]; camTo({ z: 1, x: 0, y: 0 }, 1.6); await s.sleep(1.0); await line('hail_74f', z, { gap: .5 }); await line('me_74d', null, { gap: .8 });
  },
};
