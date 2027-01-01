"""教學總檢查：python t/teach.py 1 2 … d9（d＝雙人）。每關三種手：照著做、亂做、不碰，都要進得了正式演奏。"""
import sys, os, time
os.chdir(os.path.dirname(os.path.abspath(__file__))); from h import B
JS = '''async([n,how,duo])=>{const K=3,st0=window.setTimeout.bind(window),pn=performance.now.bind(performance);window.setTimeout=(f,d,...a)=>st0(f,(d||0)/K,...a);performance.now=()=>pn()*K;
 const s=await __story();document.querySelector('#load').classList.add('off');for(const e of document.querySelectorAll('.scr.on'))e.classList.remove('on');const g=__g,T=g.T,V=g.V,Q=new T.Vector3(),raf=window.requestAnimationFrame;window.__e=[];g.G.stop=false;g.G.nd=1;g.AU.mute=true;await g.A.unlock().catch(()=>{});
 g.G.sv['t'+n]=0;g.G.sv.td=duo?0:1;if(duo)g.G.sv.t1=1;window.__d=0;window.__log=[];
 const px=(m,l)=>{if(l>8)return[V.w*.5,V.h*.5];m.st.path(l,.75,Q);const p=g.plate(Q,{}),z=V.S;return[((p.x-V.X)*z/V.a*.5+.5)*V.w,(.5-(p.y-V.Y)*z*.5)*V.h]};
 const done=new Set();let id=50,acts=[],last=pn()*K/1000,clock=0,cur=null;
 const plan=(m,x,off)=>{const i=id++,t=x.t+off,p=px(m,x.l),A=(t,...a)=>acts.push([t,...a]);
  if(x.ty==='tap'){A(t,'d',i,...p);A(t+.07,'u',i)}
  if(x.ty==='hold'){A(t,'d',i,...p);A(x.e+off,'u',i)}
  if(x.ty==='sw'&&x.k===0&&x.G){const a=x.G.a;A(t-.05,'d',i,...px(m,a[0].l));a.forEach(q=>A(q.t+off,'m',i,...px(m,q.l)));A(a[3].t+off+.1,'u',i)}
  if(x.ty==='rub'){A(t,'d',i,...p);let k=0;for(let u=t+.08;u<x.e+off;u+=.075)A(u,'m',i,p[0]+(k++%2?26:-26),p[1]);A(x.e+off,'u',i)}
  if(x.ty==='fl'||x.ty==='ges'){const D=[[0,-1],[0,1],[-1,0],[1,0]][x.k];const w=x.ty==='ges'?22:13;A(t-.05,'d',i,...p);for(let k=1;k<=4;k++)A(t-.05+k*.02,'m',i,p[0]+D[0]*w*k,p[1]+D[1]*w*k);A(t+.06,'u',i)}
  if(x.ty==='mash')for(let u=t;u<x.e+off;u+=.09){const j=id++;A(u,'d',j,V.w*.3+Math.random()*V.w*.4,V.h*.6);A(u+.04,'u',j)}
  if(x.ty==='co'){const j=id++;A(t,'d',i,V.w*.25,V.h*.5);A(t+.07,'u',i);A(t,'d',j,V.w*.75,V.h*.5);A(t+.07,'u',j)}};
 const loop=()=>{const now=pn()*K/1000;let n_=0;while(last<now&&n_++<40){last+=1/60;clock+=1/60;const m=g.G.g;
   if(m!==cur){cur=m;acts=[];clock=0;if(m&&!m.mini){__d=1;return}if(m)__log.push('教學')}
   if(m&&m.mini){g.AU.fake=clock;
    if(how)for(const q of [...m.lanes.flatMap(l=>l.a),...m.other])if(!done.has(q)){done.add(q);plan(m,q,how===1?0:-.9)}
    acts.sort((a,b)=>a[0]-b[0]);while(acts.length&&acts[0][0]<=clock){const a=acts.shift();g.AU.fake=a[0];if(a[1]==='d')m.down(a[2],a[3],a[4],0);if(a[1]==='m')m.move(a[2],a[3],a[4],0);if(a[1]==='u')m.up(a[2],0);g.AU.fake=clock}}
   else{g.AU.fake=null;if(g.G.tap&&Math.random()<.06)g.G.tap(V.w*.5,V.h*.7)}
   try{g.step(last*1000)}catch(e){if(__e.length<4)__e.push(String(e.stack||e).slice(0,260));}}
  if(last<now-1)last=now;st0(loop,10)};loop();
 const tp=document.querySelector('#tip');let was='';setInterval(()=>{const x=tp&&tp.textContent;if(x&&x!==was){was=x;if(/再一次|按著從|順著/.test(x))__log.push(x.slice(0,12))}else if(!x)was=''},30);
 s.run(n,false,!duo&&n!==99,duo).catch(e=>__d=String(e&&e.stack||e))}'''
bad = 0
for a in sys.argv[1:]:
    duo = a[0] == 'd'; n = int(a.strip('d'))
    for how in (1, 2, 0):
        b = B(port=8170+os.getpid() % 20)
        b.js(JS, [n, how, duo]); t0 = time.time(); d = [0]
        while time.time()-t0 < 130:
            time.sleep(1); d = b.js('()=>[__d,__log,__e]')
            if d[0] or d[2]: break
        ok = d[0] == 1 and not d[2]; bad += not ok
        print('過' if ok else '卡住', ('雙人' if duo else '')+str(n), ['不碰', '照著做', '亂做'][how], round(time.time()-t0), '秒', d[1], d[2][:1], d[0] if d[0] != 1 else '', flush=True); b.end()
print('全部通過' if not bad else f'{bad} 個沒過'); sys.exit(bad > 0)
