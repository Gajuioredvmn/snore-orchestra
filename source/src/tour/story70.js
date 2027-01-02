// 第七十關：一百萬人等著看他們打呼，燈太亮，沒有人睡得著。莫煩看到甄會睡偷偷揉眼睛，把直播關了。燈一暗，大家馬上睡著。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save } = k;
    await main(70); const d = DEF[70], a = P('fan'), b = P('zhen'), c = P('xia'), e = P('du'); d.film = { live: 1, n: 1200 }; d.cnt = 1; A.amb('store', .3); G.lt = [.05, 1, 0]; G.li = [...G.lt];
    for (const p of [a, b, c, e]) { awake(p, 0); p.lidT = .95; p.look = [0, 0]; } c.feel = -.5; camSet({ z: 1.0 }); camTo({ z: 1.05, y: .05 }, 9); await s.sleep(1.2);
    await line('jie_70a', null, { gap: .4 }); await face(s, a, 1.5, .9, .8); a.feel = .4; await line('fan_70a', a, { gap: .4 }); d.film = { live: 1, n: 86000, dm: 1 }; await face(s, e, 1.5, .9, .8); await line('du_70a', e, { gap: .4 }); await face(s, c, 1.5, .9, .8); await line('xia_70a', c, { gap: .5 }); await line('jie_70b', null, { gap: .4 }); await face(s, b, 1.5, .9, .8); b.lidT = .5; await line('zhen_70a', b, { gap: .5 }); camTo({ z: 1, x: 0, y: 0 }, 1.0); await line('me_70a', null, { gap: .5 });
    for (const p of [a, b, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; } d.film = { live: 1, n: 120000 };
    if (!sv.t70) {
      await drill(70, [async (g, s) => {
        tip('彈幕會飛過去<br><em>音符還是在同一個地方</em>'); d.film = { live: 1, n: 120000, dm: 1 }; const q = [0, 1, 2, 3, 2, 1].map((l, i) => note(g, 'tap', l, 2.8 + i * .5, { m: [71, 72, 70, 79, 72, 70][i] })); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 10); const ok = q.filter((n) => n.s === 1).length >= 4; if (!ok) tip('不要看字，<em>看音符</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }]); sv.t70 = 1; save(); tip();
    }
    d.film = null; d.cnt = 800;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('fan'), b = P('zhen'), c = P('xia'), e = P('du');
    d.film = { live: 1, dm: 1, n: 1038204 }; d.cnt = 1038204; G.lt = [0, 1, .1]; A.amb('store', .25); for (const p of [a, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; } b.wake = 1; b.lidT = .35; b.look = [0, -.4]; b.feel = -.4; camTo({ z: 1.02, x: 0, y: .05 }, .1); await s.sleep(1.4); await line('jie_70c', null, { gap: .5 }); camTo({ z: 1.55, x: -.12, y: 0 }, 1.8); await s.sleep(1.0); b.lidT = .1; await s.sleep(.5); b.lidT = .45; await s.sleep(.5); b.lidT = .1; await s.sleep(.4); b.lidT = .4; await line('me_70b', null, { gap: 1.0 });
    camTo({ z: 1, x: 0, y: 0 }, .8); sfx('tick', .7); d.film = { off: d.tt }; G.lt = [1, 0, 0]; A.amb('store', .1); await s.sleep(1.1); for (const p of [b, a, c, e]) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; p.puff(1); snore(['zhen', 'guo', 'lun', 'gan'][[b, a, c, e].indexOf(p)], [60, 43, 53, 65][[b, a, c, e].indexOf(p)], { g: .5 }); await s.sleep(.45); } await s.sleep(1.2);
    await line('me_70c', null, { gap: .5 }); await line('jie_70d', null, { gap: .5 }); await line('me_70d', null, { gap: .4 }); await line('jie_70e', null, { gap: 1.0 }); sfx('buzz', .4); await s.sleep(.5); await line('liy_70r1', null, { gap: .9 });
  },
};
