"""Check the eight unassisted performances against the scored notes."""
from h import B
CHECK="""async n=>{
 const e=__g;e.G.g=null;e.G.nd=1;
 await e.ready(n);await e.enter(n);e.camSet({o:1});
 e.AU.mute=true;e.AU.fake=-3;e.AU.off=0;
 e.step(1500);e.step(1550);
 let end;
 const ui=new Proxy({fail:()=>end='fail',done:()=>end='ok'},{get:(o,k)=>o[k]||(()=>{})});
 const g=e.newGame(n,false,ui,false);
 e.testing.playback(g,e.testing.demonstration(g));g.run=true;
 const f=1000/43;
 for(let i=0;!end && i<43*(g.end+6);i++){
   e.AU.fake=-2.7+i/43;
   g.update(f/1000);
 }
 return [end,g.score,g.cW,g.caught,g.unruly,g.N.filter(x=>x.s!==1).map(x=>[x.b,x.ty,x.l]).slice(0,10)]
}"""
if __name__=='__main__':
    b=B(port=8754)
    try:
        ok=True
        for n in range(1,9):
            v=b.js(CHECK,n)
            print(n,v,flush=True)
            ok &= v==['ok',1000,0,0,0,[]]
        assert ok and not [e for e in b.err if 'PAGE ' in e],b.err
    finally:b.end()
