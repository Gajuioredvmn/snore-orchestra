# 機器人試玩：高斯時間誤差＋漏按率，看分數與會不會失敗
import sys
from h import B

JS='''async([n,hard,sig,miss,bias,seed,duo=true])=>{const g=__g;const L=window.__st||(window.__st={});if(L.n!==n){document.querySelector('#load').classList.add('off');await g.ready(n);await g.enter(n);g.camSet({o:1});L.n=n;g.AU.mute=true;g.step(1000);g.step(1050)}
 let s=seed;const R=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296},N=()=>Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.2832*R());g.AU.off=0;g.AU.fake=-3;const log={};let end=null;const ui=new Proxy({fail(){end='fail'},done(){end='ok'}},{get:(o,k)=>o[k]||(()=>{})});g.DEF[n].init(g.DEF[n],g.G.st);const m=g.newGame(n,hard,ui,duo);m.run=true;const V=g.V,T=g.T,Q=new T.Vector3();
 const px=(l)=>{const st=m.st;st.path(l,.75,Q);const p=g.plate(Q,{}),z=V.S;return[((p.x-V.X)*z/V.a*.5+.5)*V.w,(.5-(p.y-V.Y)*z*.5)*V.h]};const X=m.lanes.map((_,i)=>px(i));
 // 排手指動作
 const A=[];let id=1;for(const x of m.N){if(R()<miss)continue;const e=N()*sig+bias,i=id++;if(x.ty==='tap'){A.push([x.t+e,'d',i,...X[x.l]]);A.push([x.t+e+.07,'u',i])}
  if(x.ty==='hold'){A.push([x.t+e,'d',i,...X[x.l]]);A.push([x.e+N()*sig*1.4+bias,'u',i])}
  if(x.ty==='sw'&&x.k===0){const d=x.G.dir,a=x.G.a;A.push([x.t+e-.05,'d',i,...X[a[0].l]]);a.forEach((q,j)=>A.push([q.t+e+N()*.02,'m',i,...X[q.l]]));A.push([a[3].t+e+.1,'u',i])}
  if(x.ty==='rub'){A.push([x.t+e,'d',i,...X[x.l]]);let k=0;for(let t=x.t+e+.08;t<x.e;t+=.075)A.push([t,'m',i,X[x.l][0]+(k++%2?26:-26),X[x.l][1]]);A.push([x.e,'u',i])}
  if(x.ty==='co'){const j=id++,e2=N()*sig+bias;if(R()>=miss){A.push([x.t+e,'d',i,100,420]);A.push([x.t+e+.07,'u',i])}if(R()>=miss){A.push([x.t+e2,'d',j,290,420]);A.push([x.t+e2+.07,'u',j])}}
  if(x.ty==='fl'){const D=[[0,-1],[0,1],[-1,0],[1,0]][x.k];A.push([x.t+e-.05,'d',i,...X[x.l]]);for(let k=1;k<=4;k++)A.push([x.t+e-.05+k*.02,'m',i,X[x.l][0]+D[0]*13*k,X[x.l][1]+D[1]*13*k]);A.push([x.t+e+.06,'u',i])}
  if(x.ty==='mash'){for(let t=x.t+e;t<x.e;t+=(duo&&sig===0?.075:.13)+sig*1.1+Math.abs(N())*.02){const j=id++;A.push([t,'d',j,60+R()*270,480+R()*200]);A.push([t+.05,'u',j])}}
  if(x.ty==='foot'){const R_=x.k!==2&&(x.sd^m.now(x.t).s);A.push([x.t+e,'d',i,R_?290:100,700]);A.push([x.t+e+.06,'u',i]);if(x.k===2){const j=id++;A.push([x.t+e+Math.abs(N())*.025,'d',j,290,700]);A.push([x.t+e+.09,'u',j])}}
  if(x.ty==='ear'){const j=id++;A.push([x.t-.5+e,'d',i,100,300]);A.push([x.t-.4+e,'d',j,290,300]);A.push([x.e+.25,'u',i]);A.push([x.e+.25,'u',j])}
  if(x.ty==='ges'){const D=[[0,-1],[0,1],[-1,0],[1,0]][x.k];for(const X0 of (duo?[100,290]:[195])){const e=N()*sig+bias,i=id++;A.push([x.t+e-.06,'d',i,X0,520]);for(let k=1;k<=4;k++)A.push([x.t+e-.06+k*.02,'m',i,X0+D[0]*22*k,520+D[1]*22*k]);A.push([x.t+e+.05,'u',i])}}}
 A.sort((a,b)=>a[0]-b[0]);let k=0,gmin=100,dr=0,c=0;const dt=1/60;for(let t=-1.5;t<m.end+2.5&&!end;t+=dt){g.AU.fake=t;while(k<A.length&&A[k][0]<=t){const a=A[k++];g.AU.fake=a[0];if(a[1]==='d')m.down(a[2],a[3],a[4],0);if(a[1]==='m')m.move(a[2],a[3],a[4],0);if(a[1]==='u')m.up(a[2],0)}g.AU.fake=t;m.update(dt);for(const p of g.G.st.P)p.t=t;gmin=Math.min(gmin,m.g);dr+=m.dream;c++}
 const by={};for(const x of m.N){const o=by[x.ty]||(by[x.ty]=[0,0]);o[x.s===1?0:1]++}
 return{wild:m.unruly,D:m.D?.map((d,i)=>[m.sc(i),d.P,d.G,d.M,d.W,d.max]),end,at:+(m.t/m.end).toFixed(2),s:m.score,P:m.cP,G:m.cG,M:m.cM,W:m.cW,max:m.max,caught:m.caught,gmin:Math.round(gmin),dream:+(dr/c).toFixed(2),off:+g.AU.off.toFixed(3),by}}'''
PL=[('高手',.022,.0,0),('普通',.045,.04,.0),('新手',.075,.12,.02),('亂按',.16,.35,0)]
def check_all():
    """每一種玩法都要能完整演出，同時確認全程結算和失控鼾聲。"""
    b = B(port=8157)
    try:
        b.js('()=>{__g.G.nd=1}')
        for n in (1,2,3,4,5,6,7,8,9):
            for duo in (False, True):
                for hard in (False, True):
                    mode = 'EHDX'[duo * 2 + hard]
                    cases = [(0,0),(.045,.04)] if n == 4 else [(0,0)]
                    for sig, miss in cases:
                        r = b.js(JS, [n,hard,sig,miss,0,7+n,duo])
                        assert r['end'] == 'ok' and (sig or r['wild'] == 0), (n,mode,r)
                        if sig == 0:
                            assert r['s'] == 1000, (n,mode,r)
                        print(n, mode, sig, r['end'], r['s'], flush=True)
        assert not any(e.startswith('PAGE ') for e in b.err), b.err
    finally:
        b.end()


if __name__ == '__main__':
    if sys.argv[1:] == ['--check-all']:
        check_all()
        sys.exit(0)
    ST=[int(x) for x in sys.argv[1].split(',')]
    b=B()
    for n in ST:
        for hard in(False,True):
            for nm,s,m,bi in PL:
                r=b.js(JS,[n,hard,s,m,bi,7+n]); print(n,'淺眠' if hard else '熟睡',nm,r['end'],'進度',r['at'],'分',r['s'],'剛好/差點/漏/錯',r['P'],r['G'],r['M'],r['W'],'連',r['max'],'抓',r['caught'],'月最低',r['gmin'],'夢',r['dream'],'校',r['off'],'左右',r['D'],r['by'] if nm=='高手' else '',flush=True)
    print([e for e in b.err if 'stall' not in e and '404' not in e][:5]); b.end()
