"""Check the playable dream states in Chromium using the actual bundled WebGL scene.

From source/ run node build.mjs, then python t/dream.py. This isolates the
visual state from scoring. Use t/botd.py --check-all for chart completion.
"""
from h import B


def check():
    b = B(w=360, h=790, port=8759)
    try:
        b.js("""async () => {
          const g = __g;
          g.A.boot();
          g.AU.mute = true;
          g.AU.fake = 0;
          g.G.nd = 1;
          window.frameTime = 9000;
          window.inspectDream = async (n, duo) => {
            g.G.g = null;
            await g.ready(n);
            await g.enter(n);
            g.camSet({o:1});
            const game = g.newGame(n, !!duo, new Proxy({}, {get:()=>()=>{}}), duo);
            game.run = true;
            game.update = () => {};
            const u = g.bg.u, count = game.N.length;
            function place(beat, depth, earned) {
              game.bt = beat;
              g.AU.fake = game.t = game.bm.T(beat);
              game.dream = depth;
              game.got = game.tot * earned;
              for (const part of game.D || []) part.got = part.tot * earned;
              g.G.dr = depth * (game.st.dreamRamp?.(beat) ?? 1);
              g.G.nd = 0;
              g.step(window.frameTime += 40);
              return u.dAct.value.toArray();
            }
            const last = game.bm.B(game.end) * .94;
            const before = n === 3 ? place(70,1,.35) : n === 4 ? place(30,1,.2) : place(1,0,0);
            const after = place(last,1,.92);
            const motion = u.dFrame.value.w;
            const hidden = n === 6 ? place(45,1,.42)[1] : 0;
            game.mini = true;
            const mini = n === 8 ? place(last,1,.92) : null;
            return {before,after,motion,hidden,mini,unchanged:game.N.length===count};
          };
        }""")
        for n in range(1, 9):
            reduced = n == 6
            b.pg.emulate_media(reduced_motion='reduce' if reduced else 'no-preference')
            result = b.js('n=>inspectDream(n, n%2===0)', n)
            assert not result['before'][1], (n, result)
            assert result['after'][0] == n and result['after'][1] > .98, (n, result)
            assert result['after'][2] > .98 and result['unchanged'], (n, result)
            assert result['motion'] == (.15 if reduced else 1), (n, result)
            assert result['hidden'] < .2, result
            assert not result['mini'] or not result['mini'][1], result
            print(n, 'OK', flush=True)
        problems = [s for s in b.err if 'stall' not in s and 'ReadPixels' not in s]
        assert not problems, problems
    finally:
        b.end()


if __name__ == '__main__':
    check()
