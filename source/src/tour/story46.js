// 第四十六關：女兒早上五點練溜冰，媽媽一圈睡三十秒。音樂一停，她馬上醒來拍手，每次都剛好。
export default {
  async intro(k, s) {
    const { A, G, P, DEF, line, main, awake, face, camTo, camSet, sfx, tip, drill, note, until, sv, save, pop, snore } = k;
    await main(46); const d = DEF[46], a = P('pdu'), b = P('lbi'), j = P('lnj'); d.film = { x: 0, min: 300 }; d.x = d.px = -1.1; d.cl = -9; A.amb('hall', .25); G.lt = [1.0, .12, 0]; G.li = [...G.lt];
    for (const p of d.P) { awake(p, 0); p.lidT = .7; p.look = [0, -.2]; } camSet({ z: 1.0 }); camTo({ z: 1.04, y: .03 }, 8); await s.sleep(1.1); await line('me_46a', null, { gap: .5 }); await face(s, a, 1.5, .9, .9); await line('pdu_46a', a, { gap: .4 }); await line('ao_46a', null, { gap: .3 }); await line('pdu_46b', a, { gap: .5 });
    camTo({ z: 1.5, x: 0, y: -.24 }, 1.2); j.look = [0, .5]; await s.sleep(1.0); await line('lnj_46a', j, { gap: .3 }); await face(s, a, 1.5, .9, .7); a.feel = .7; await line('pdu_46c', a, { gap: .2 }); a.lidT = .3; await s.sleep(.4); a.lidT = 0; a.wake = 0; a.feel = 0; a.puff(1); snore('zhen', 65, { g: .5 }); await s.sleep(.8); await line('me_46b', null, { gap: .4 });
    camTo({ z: 1, x: 0, y: 0 }, 1.1); G.lt = [.60, .60, 0]; await line('lbi_46a', b, { gap: .3 }); for (const [i, id] of ['ldu', 'shd', 'lbi'].entries()) { const p = P(id); p.wake = 0; p.lidT = 0; p.wT = 0; p.look = [0, 0]; await s.sleep(.2); p.puff(.9); snore(['lun', 'bao', 'mi'][i], [50, 55, 72][i], { g: .6 }); pop(p, id, 1.1); await s.sleep(.4); }
    d.film = null; await s.sleep(1.2);
    if (!sv.t46) {
      await drill(46, [async (g, s) => {
        d.film = { x: 1.0 }; tip('她滑過去<br>按住，<em>跟著滑</em>'); const q = k.slide(g, 3.0, 1, .17, [58, 62, 65, 70]); await until(s, () => q.every((n) => n.s === 1 || n.s === 2), 7); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('手指不要離開<br><em>從左邊滑到右邊</em>'); else sfx('gold', .4); await s.sleep(.9); return ok;
      }, async (g, s) => {
        d.film = { x: 0 }; tip('她跳起來：<em>往上撥</em><br>落地：<em>兩手一起拍</em>'); const q = [note(g, 'fl', 1, 3.0, { k: 0, m: 65 }), note(g, 'tap', 0, 4.2, { m: 58 }), note(g, 'tap', 3, 4.2, { m: 70 })]; let c = 0; await until(s, () => { if (!c && g.T > q[1].t) { c = 1; d.land = d.tt; d.clap(d); } return q.every((n) => n.s === 1 || n.s === 2); }, 8); const ok = q.filter((n) => n.s === 1).length >= 2; if (!ok) tip('<em>往上一撥</em>，等一下<br>再一起拍'); else sfx('gold', .5); await s.sleep(1.0); return ok;
      }]); sv.t46 = 1; save(); tip();
    }
    d.film = null;
  },
  async outro(k, s, st, d) {
    const { A, G, P, line, camTo, face, sfx, snore, awake } = k; const a = P('pdu'), j = P('lnj'), h = P('shd');
    d.film = { x: 1.1, min: 389, hide: 0 }; G.lt = [.40, .80, 0]; A.amb('hall', .2); d.cl = -9; for (const p of d.P) { p.wake = 0; p.lidT = 0; p.feel = 0; p.look = [0, 0]; } camTo({ z: 1.45, x: -.05, y: .02 }, .1); await s.sleep(1.2); sfx('fall', .55, 1.1); await s.sleep(1.6); d.clap(d, 5); await s.sleep(.5); awake(a, .1); a.lidT = .9; a.look = [.2, -.5]; a.feel = .6; await s.sleep(1.0); await line('me_46c', null, { gap: .5 });
    d.film = { x: -.12, min: 390, sad: 1 }; camTo({ z: 1.3, x: -.06, y: -.10 }, 1.4); await s.sleep(1.5); j.look = [0, .6]; await line('lnj_46b', j, { gap: .3 }); await line('pdu_46d', a, { gap: .6 }); await line('lnj_46c', j, { gap: .9 }); await face(s, a, 1.5, .9, .9); await line('pdu_46e', a, { gap: .5 }); await line('pdu_46f', a, { gap: .9 }); d.film = { x: -.12, min: 390 }; camTo({ z: 1.5, x: -.02, y: -.24 }, 1.3); await s.sleep(1.8);
    camTo({ z: 1, x: 0, y: 0 }, 1.3); d.film = { x: 1.1, min: 391 }; await s.sleep(.6); awake(h, .1); h.lidT = .8; h.look = [0, -.1]; await face(s, h, 1.5, .9, .9); await line('shd_46a', h, { gap: .4 }); await line('ao_46b', null, { gap: .3 }); await line('shd_46b', h, { gap: .9 });
  },
};
