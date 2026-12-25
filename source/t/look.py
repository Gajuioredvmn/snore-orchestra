# 角色定裝照： python3 look.py out.png '<js: 對每個 h(頭),k 執行>' [名單] [每格px]
import sys,json; sys.path.insert(0,'/home/claude/snore/t'); from h import B
out=sys.argv[1]; js=sys.argv[2] if len(sys.argv)>2 else ''; ks=sys.argv[3].split(',') if len(sys.argv)>3 and sys.argv[3]!='all' else 'fan,zhen,xia,mo,lai,du,cai,ke,hu,meng,yao,fang,yan,ba,ma,jie,baby,dog'.split(','); s=int(sys.argv[4]) if len(sys.argv)>4 else 230
import math; c=min(6,len(ks)); r=math.ceil(len(ks)/c); b=B(w=c*s,h=r*s,dpr=1)
e=b.js('''async([ks,c,r,js])=>{const g=__g,{Head,unpack,add,clear,setCam,scene}=__toy;document.querySelector('#load').classList.add('off');document.querySelector('#hud').style.display='none';clear();const T=g.T,cv=document.querySelector('#c');const W=innerWidth,H=innerHeight;
 g.V.safe=[-9,9,-1,1];const L=g.L;L.sc.value.set(1,1,1,1);L.wN.value=.30;L.wL.value=1;L.wD.value=0;L.wM.value=0;
 cv.style.left='0px';
 // 直接用自己的相機畫每一格
 const {R}=await (async()=>({R:g.R}))();
 const hs=[];for(let i=0;i<ks.length;i++){const d=await unpack('a/h_'+ks[i]+'.json');const n=d.m.nv,N=d.a.n,C=d.a.c,mk=(l,a,k)=>{const o=new Uint8Array(n*3);for(let v=0;v<n;v++){const nx=N[v*4]/127,ny=N[v*4+1]/127,nz=N[v*4+2]/127,ao=C[v*4+3]/255;const e=Math.max(0,(nx*l[0]+ny*l[1]+nz*l[2]+.25)/1.25);for(let q=0;q<3;q++){const al=(C[v*4+q]/255)**2;o[v*3+q]=Math.min(255,Math.sqrt(al*(a[q]*(.45+.55*ny*.5+.27)*ao+k[q]*e*(.35+.65*ao)))*255)}}return o};
  const b={N:mk([-.6,.5,.5],[.30,.40,.75],[.35,.5,.9]),L:mk([.45,.55,.7],[.34,.26,.22],[1.05,.82,.58])};const h=new Head(d,b,null);add(h);h.k=ks[i];const x=(i%c-(c-1)/2)*2.75,y=((r-1)/2-(i/c|0))*2.75-.12;h.M0.makeTranslation(x,y,0);h.set(.10,((i%3)-1)*.16,0);hs.push(h);const k=ks[i],u=h.u,F=h.F;eval(js)}
 window.__hs=hs;const cam=new T.OrthographicCamera(-2.75*c/2,2.75*c/2,2.75*r/2,-2.75*r/2,.1,60);cam.position.set(0,0,20);cam.updateMatrixWorld();L.eye.value.set(0,0,20);const vp=hs[0].u.VP.value;vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 g.look(W,H);return hs.length}''',[ks,c,r,js]); b.shot(out); print(e,[x for x in b.err if 'stall' not in x and '404' not in x][:6]); b.end()
