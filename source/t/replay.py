"""Record a player's full, imperfect performance, then replay with a different refresh rate."""
from botd import JS
from h import B

# Use the same gestures as the note tests. Retain the full judgement trace, including
# presses that should not produce sound and the exact slots assigned to the two players.
RUN = JS.split(' const by={}')[0].replace(
    'm.run=true;', 'const tape=g.testing.record(m);m.run=true;'
) + """
 const trace=x=>[x.score,x.cP,x.cG,x.cM,x.cW,x.max,x.caught,x.unruly,
   x.D?.map(p=>[p.P,p.G,p.M,p.W,p.max]),x.N.map(n=>n.s),x.feedback];
 const first=trace(m),finished=end;
 const fc=g.testing.startCurtain(m).fc;
 g.G.g=null;g.AU.fake=-3;
 g.DEF[n].init(g.DEF[n],g.G.st);
 end=null;
 const replay=g.newGame(n,hard,ui,duo);
 g.testing.playback(replay,tape);replay.run=true;
 for(let t=-1.6;t<replay.end+3&&!end;t+=1/37){
   g.AU.fake=t;replay.update(1/37);
 }
 const after=trace(replay);
 return [finished,end,fc,JSON.stringify(first)===JSON.stringify(after),first.slice(0,8),after.slice(0,8)]
}"""


def check():
    b = B(port=8849)
    try:
        b.js('()=>{__g.G.nd=1}')
        for n in range(1, 9):
            for hard in [False, True]:
                for duo in [False, True]:
                    args = [n,hard,.023,.018,0,103+n,duo]
                    result = b.js(RUN,args)
                    print(n, 'H' if hard else 'E', 'duo' if duo else 'solo', result, flush=True)
                    assert result[0] == result[1] == 'ok' and result[3], (n, result)
                    if result[4][3] or result[4][4]:
                        assert not result[2]
        assert not [s for s in b.err if s.startswith('PAGE ')], b.err
    finally:
        b.end()


if __name__ == '__main__':
    check()
