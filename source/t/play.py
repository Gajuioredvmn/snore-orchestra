# 自動演奏並截圖： python3 play.py 關卡 難度 秒數,秒數... [輸出] [失誤率]
import sys,time; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
n=int(sys.argv[1]); hard=sys.argv[2]=='H'; TS=[x if x[0]=='b' else float(x) for x in sys.argv[3].split(',')]; out=sys.argv[4] if len(sys.argv)>4 else '/tmp/p.png'; g0=float(sys.argv[5]) if len(sys.argv)>5 else 46
import os
b=B(dpr=float(os.environ.get('DPR',1))); t0=time.time()
b.js('''async([n,hard,g0])=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(n);const s=await g.enter(n);g.camSet({o:1});g.AU.mute=true;g.AU.fake=0;const ui=new Proxy({dim(a){g.G.dT=a},light(a){g.G.lt=a},cam(c,t){g.camTo(c,t)}},{get:(o,k)=>o[k]||(()=>{})});const m=g.newGame(n,hard,ui);m.run=true;m.g=g0;document.querySelector('#hud').classList.add('on');window.__ts=1000}''',[n,hard,g0]); print('載入',round(time.time()-t0,1))
im=[]
for i,tt in enumerate(TS):
    if isinstance(tt,str): tt=b.js('b=>__g.G.g.bm.T(b)',float(tt[1:]))
    b.js('''([tt])=>{const g=__g,m=g.G.g;let t=Math.max(window.__lt||0,tt-1.0);window.__lt=tt;const V=g.V,F=1/24;
     const go=t=>{g.AU.fake=t;window.__ts+=F*1000;
      for(const n of m.N){if(n.s===1||n.s===2||n.t>t+.01)continue;if(n.t<t-1.2&&!n.s&&n.ty!=='ear'){n.s=1;continue}
       if((n.ty==='tap'||n.ty==='sw')&&!n.s){n.s=1;m.gain(n,'P',99);m.boom(n,'P');m.st.onHit&&m.st.onHit(m,n,'P');if(n.ty==='sw'){const P=m.st.P[n.l];P.rT=n.G.dir*-.16}}
       if(n.ty==='fl'&&!n.s)m.flick(n,0);if(n.ty==='mash'&&!n.s&&t<n.e&&Math.random()<.4)m.mashHit(n,80+Math.random()*230,400+Math.random()*200,t);
       if((n.ty==='foot'||n.ty==='ges')&&!n.s){n.s=1;m.gain(n,'P',0);if(n.ty==='foot'){m.clap(1,n.k===2);m.st.footWord(n,'P')}else m.st.onGes(m,n)}
       if(n.ty==='ear'&&!m.ptr.has(901)&&t>n.t-.4&&t<n.e){m.ptr.set(901,{x:10,y:400,h:[]});m.ptr.set(902,{x:380,y:400,h:[]})}if(n.ty==='ear'&&t>n.e+.2){m.ptr.delete(901);m.ptr.delete(902)}
       if(n.ty==='hold'&&!n.s){const p=g.plate(m.st.P[n.l].nose(new g.T.Vector3()),{});const s=V.S,x=((p.x-V.X)*s/V.a*.5+.5)*V.w;m.down(100+n.i,x,V.h*.6,0)}
       if(n.ty==='hold'&&n.s===3&&t>=n.e)m.up(n.p,0)}
      g.step(window.__ts)};
     for(;t<=tt+1e-6;t+=F)go(t)}''',[tt]); 
    if os.environ.get('TIP'): b.js("([a,c])=>{const t=document.querySelector('#tip'),s=document.querySelector('#sub');t.innerHTML=a;t.classList.add('on');s.innerHTML=c;s.classList.add('on')}",[os.environ['TIP'],os.environ.get('SUB','')]); time.sleep(.4)
    f=f'/tmp/_p{i}.png'
    if os.environ.get('CV'): import base64; open(f,'wb').write(base64.b64decode(b.js("()=>document.querySelector('#c').toDataURL('image/png')").split(',')[1]))
    else: b.shot(f)
    im.append(Image.open(f).convert('RGB'))
    if os.environ.get('DO'+str(i)): b.js('c=>{const g=__g,m=g.G.g,d=g.G.def;eval(c)}',os.environ['DO'+str(i)])
w=sum(x.width for x in im); I=Image.new('RGB',(w,im[0].height)); x=0
for q in im: I.paste(q,(x,0)); x+=q.width
I.save(out); print([e for e in b.err if 'GPU stall' not in e][:6]); b.end()
