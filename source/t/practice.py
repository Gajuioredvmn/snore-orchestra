"""64 段落組合。實際跑手勢、原始判定及樂句收尾。"""
from h import B
from botd import JS

def check():
    b=B(port=8737)
    try:
        b.js("()=>{__g.G.nd=1}")
        script=JS.replace('g.newGame(n,hard,ui,duo)','g.newPractice(n,hard,duo,window.section,ui)').replace('let t=-1.5','let t=m.start-2.3')
        for n in range(1,9):
            for i in (0,1):
                b.js('i=>{window.section=i}',i)
                for duo in (False,True):
                    for hard in (False,True):
                        r=b.js(script,[n,hard,0,0,0,7+n,duo])
                        ok=b.js("""()=>{const g=__g.G.g;return g.N.length>0&&g.N[0].t===g.start&&g.N.every(q=>q.e<=g.end&&q.s===1)&&g.ev.every(x=>x.t>=g.start&&x.t<g.end)&&g.SW.every(x=>x.a.length===4)}""")
                        assert ok and r['end']=='ok' and r['s']==1000 and not r['M'] and not r['W'], (n,i,duo,hard,r)
                        print(n,i,'EHDX'[2*duo+hard],r['s'],flush=True)
        assert not any(x.startswith('PAGE ') for x in b.err),b.err
    finally:b.end()
if __name__=='__main__':check()
