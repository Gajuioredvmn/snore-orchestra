"""One physical finger per chord, slides start on the four portrait pads."""
from h import B
from botd import JS
PAD = JS.replace('seed,duo=true','seed,duo,hand').replace(
    'g.newGame(n,hard,ui,duo)', 'g.newGame(n,hard,ui,duo,false,hand)'
).replace('const A=[];', '''
 const w=Math.min(65,Math.max(44,V.w*.152),V.w/X.length-4);
 X.forEach((p,i)=>{p[0]=(hand===1?10:V.w-X.length*w-10)+w*(i+.5);p[1]=V.h-8-w/2});
 const A=[];''').replace('if(R()<miss)continue;', '''
 if(x.i>0&&x.t===m.N[x.i-1].t)continue;
 if(R()<miss)continue;''').replace('return{wild:', '''
 return{hand:m.hand,miss:m.N.filter(n=>n.s!==1).map(n=>[n.b,n.ty,n.l]),wild:''')

def check():
    b=B(320,640,port=8832)
    try:
        b.js('()=>{__g.G.nd=1}')
        bad=[]
        for n in range(1,9):
            for hard in (False,True):
                for hand in (1,2):
                    r=b.js(PAD,[n,hard,0,0,0,7+n,False,hand])
                    print(n,int(hard),hand,r['s'],r['M'],r['W'],r['miss'][:4],flush=True)
                    if r['end']!='ok' or r['s']!=1000 or r['hand']!=hand or r['M'] or r['W']:
                        bad.append((n,hard,hand,r))
        assert not bad,bad[:2]
        assert not any(e.startswith('PAGE ') for e in b.err),b.err
    finally:
        b.end()

if __name__=='__main__':
    check()
