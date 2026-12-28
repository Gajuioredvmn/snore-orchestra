"""跑真實判定，涵蓋切在長按、滑音、連打、合擊和休止裡的自由選段。"""
from h import B
from botd import JS

def check():
    b=B(port=8767)
    try:
        script=JS.replace('g.newGame(n,hard,ui,duo)','g.newPractice(n,hard,duo,2,ui,window.range)').replace('let t=-1.5','let t=m.start-2.3')
        b.js("()=>{__g.G.nd=1}")
        for n,beats in enumerate([192,160,200,358,318,105,213,265],1):
            for i,interval in enumerate([[0,8],[37,43],[beats//2,beats//2+6],[beats-4,beats]]):
                for duo in (False,True):
                    for hard in (False,True):
                        b.js('([a,v])=>{window.range=a;__g.G.sv.speed=v}',[interval,1.2 if hard==bool(i%2) else .85])
                        r=b.js(script,[n,hard,0,0,0,7+n,duo])
                        result=b.js("""()=>{const g=__g.G.g;return {notes:g.N.length,cut:g.N.filter(x=>x.s!==1||x.e>g.end).map(x=>[x.b,x.ty,x.s]),groups:g.SW.every(x=>x.a.length===4),speed:g.baseAP/g.AP}}""")
                        assert result['notes'] and not result['cut'] and result['groups'] and r['end']=='ok' and not r['M'] and not r['W'],(n,interval,hard,duo,result,r)
                        assert min(abs(result['speed']-v) for v in (.85,1.2))<1e-6
                print(n,interval,'EHDX',flush=True)
        assert not any(x.startswith('PAGE ') for x in b.err),b.err
    finally:b.end()
if __name__=='__main__':check()
