# 真時間自動玩：python3 e2e.py '<save json>' '<js 起始動作>' 秒數 截圖間隔 輸出 [命中誤差]
import sys,time,json; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
sv,act,sec,every,out=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),sys.argv[5]; W,H=int(sys.argv[6]) if len(sys.argv)>6 else 390,int(sys.argv[7]) if len(sys.argv)>7 else 844; sc=float(sys.argv[8]) if len(sys.argv)>8 else .5
b=B(w=W,h=H,dev=False); b.pg.evaluate("s=>localStorage.setItem('snore1',s)",sv); b.pg.reload(); b.pg.wait_for_selector('#load.off',state='attached',timeout=120000)
b.js('''()=>{const g=__g;let id=9000;window.__log=[];const T=()=>performance.now();const P=(l)=>{const m=g.G.g,st=m.st,V=g.V,Q=new g.T.Vector3();st.path(l,.75,Q);const p=g.plate(Q,{}),z=V.S;return[((p.x-V.X)*z/V.a*.5+.5)*V.w,(.5-(p.y-V.Y)*z*.5)*V.h]};
 const st=g.A.songT;let lastTap=0;setInterval(()=>{const G=g.G;if(G.tap&&!G.g&&T()-lastTap>1700){lastTap=T();const f=G.tap;f(195,420)}
  const m=G.g;if(!m||!m.run||G.paused)return;const now=st();for(const n of m.N.length?m.N:[...m.lanes.flatMap(l=>l.a),...m.other]){if(n._d||n.s===2)continue;
   if(n.ty==='tap'&&now>=n.t){n._d=1;const i=id++,p=P(n.l);m.down(i,...p,T());setTimeout(()=>m.up(i,T()),60)}
   if(n.ty==='fl'&&now>=n.t-.05){n._d=1;const D=[[0,-1],[0,1],[-1,0],[1,0]][n.k],i=id++,p=P(n.l);m.down(i,...p,T());for(let k=1;k<=4;k++)setTimeout(()=>m.move(i,p[0]+D[0]*13*k,p[1]+D[1]*13*k,T()),k*18);setTimeout(()=>m.up(i,T()),130)}
   if(n.ty==='mash'&&now>=n.t){n._d=1;const w=setInterval(()=>{if(st()>=n.e){clearInterval(w);return}const i=id++;m.down(i,60+Math.random()*270,450+Math.random()*200,T());setTimeout(()=>m.up(i,T()),40)},110)}
   if(n.ty==='hold'&&now>=n.t){n._d=1;const i=id++,p=P(n.l);m.down(i,...p,T());const w=setInterval(()=>{if(st()>=n.e){clearInterval(w);m.up(i,T())}},6)}
   if(n.ty==='sw'&&n.k===0&&now>=n.t-.04){n._d=1;const a=(n.G||{a:[n]}).a,i=id++;m.down(i,...P(a[0].l),T());a.forEach(q=>{q._d=1;const w=setInterval(()=>{if(st()>=q.t){clearInterval(w);m.move(i,...P(q.l),T())}},6)});setTimeout(()=>m.up(i,T()),900)}
   if(n.ty==='rub'&&now>=n.t){n._d=1;const i=id++,p=P(n.l);let k=0;m.down(i,...p,T());const w=setInterval(()=>{m.move(i,p[0]+(k++%2?28:-28),p[1],T());if(st()>=n.e){clearInterval(w);m.up(i,T())}},70)}
   if(n.ty==='co'&&now>=n.t){n._d=1;const i=id++,j=id++;m.down(i,100,420,T());setTimeout(()=>{m.down(j,290,420,T());setTimeout(()=>{m.up(i,T());m.up(j,T())},50)},25)}
   if(n.ty==='foot'&&now>=n.t){n._d=1;const i=id++,j=id++,R=m.D&&n.k!==2&&(n.sd^m.now(m.t).s);m.down(i,R?290:100,700,T());if(n.k===2)m.down(j,290,700,T());setTimeout(()=>{m.up(i,T());m.up(j,T())},60)}
   if(n.ty==='ear'&&now>=n.t-.4){n._d=1;const i=id++,j=id++;m.down(i,100,300,T());m.down(j,290,300,T());const w=setInterval(()=>{if(st()>n.e+.25){clearInterval(w);m.up(i,T());m.up(j,T())}},20)}
   if(n.ty==='ges'&&m.D&&now>=n.t-.06){const D=[[0,-1],[0,1],[-1,0],[1,0]][n.k];for(const x of[100,290]){const i=id++;m.down(i,x,520,T());for(let k=1;k<=4;k++)setTimeout(()=>m.move(i,x+D[0]*24*k,520+D[1]*24*k,T()),k*20);setTimeout(()=>m.up(i,T()),130)}n._d=1}
   if(n.ty==='ges'&&!m.D&&now>=n.t-.06){n._d=1;const D=[[0,-1],[0,1],[-1,0],[1,0]][n.k],i=id++;m.down(i,195,520,T());for(let k=1;k<=4;k++)setTimeout(()=>m.move(i,195+D[0]*24*k,520+D[1]*24*k,T()),k*20);setTimeout(()=>m.up(i,T()),130)}}},8)}''')
b.js('()=>{window.__nd=40}')
if act: b.js(act)
S=[];t0=time.time();i=0
while time.time()-t0<sec:
    time.sleep(max(0,every*(i+1)-(time.time()-t0))); f=f'/tmp/_e{i}.png'
    try: b.shot(f); S.append(f)
    except Exception as e: print('shot',str(e)[:80]); break
    i+=1
print(b.js('()=>{const g=__g.G.g;return{mode:g?[g.t,g.score,g.cP,g.cG,g.cM,g.cW,g.g]:null,st:__g.G.st&&__g.G.st.name,sv:localStorage.getItem("snore1"),off:__g.AU.off}}')); print([e for e in b.err if 'stall' not in e][-6:]); b.end()
a=[Image.open(f).convert('RGB') for f in S]; w,h=int(W*sc),int(H*sc); n=len(a); c=min(n,int(2000/w)); r=(n+c-1)//c; im=Image.new('RGB',(w*c,h*r))
for k,q in enumerate(a): im.paste(q.resize((w,h),Image.LANCZOS),((k%c)*w,(k//c)*h))
im.save(out); print(im.size,n)
