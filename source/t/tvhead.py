# 螢幕裡的人：同一套臉，睜眼講話，去背拼成一條。 python t/tvhead.py zhj ../a/tv12.webp
import sys; sys.path.insert(0,'t'); from h import B; import numpy as np; from PIL import Image
k,out=sys.argv[1:3]
JS='''async([k,bg,mo,lid,yaw,lx])=>{const g=__g,{Head,unpack,add,clear}=__toy,T=g.T,L=g.L;document.querySelector('#load').classList.add('off');document.querySelector('#hud').style.display='none';clear();L.sc.value.set(1,1,1,1);L.wN.value=.35;L.wL.value=1;L.wD.value=0;L.wM.value=0;window.__bg=bg;
 const d=await unpack('a/h_'+k+'.json'),n=d.m.nv,N=d.a.n,C=d.a.c,mk=(l,a,q_)=>{const o=new Uint8Array(n*3);for(let v=0;v<n;v++){const nx=N[v*4]/127,ny=N[v*4+1]/127,nz=N[v*4+2]/127,ao=C[v*4+3]/255,e=Math.max(0,(nx*l[0]+ny*l[1]+nz*l[2]+.25)/1.25);for(let q=0;q<3;q++){const al=(C[v*4+q]/255)**2;o[v*3+q]=Math.min(255,Math.sqrt(al*(a[q]*(.72+.28*ny)*ao+q_[q]*e*(.4+.6*ao)))*255)}}return o};
 const h=new Head(d,{N:mk([-.6,.5,.5],[.34,.42,.72],[.35,.5,.9]),L:mk([.45,.55,.7],[.42,.36,.33],[1.0,.84,.66])},null);add(h);const s=.90;h.M0.makeScale(s,s,s).setPosition(0,-.10,0);h.set(.02,yaw,0);const u=h.u;u.mA.value.set(mo[0],mo[1],mo[2],0);u.gA.value.set(0,0,mo[1]>.05?.7:0,0);u.eA.value.set(lid,lid,lx,0);u.eB.value.set(1,0,0,0);
 const cam=new T.OrthographicCamera(-1.35,1.35,1.35,-1.35,.1,60);cam.position.set(0,0,20);cam.updateMatrixWorld();L.eye.value.set(0,0,20);u.VP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);g.post.bl.value=0;g.look()}'''
import time; b=B(w=400,h=400,dpr=1,port=8139); R=[]; b.js(JS,[k,0,(.1,.01,0),1,0,0]); time.sleep(2.5)
for mo,lid,yaw,lx in(((.12,.013,.5),1.,0,0),((.13,.07,.6),1.,.10,.1),((.15,.17,.8),1.,.16,.1),((.10,.11,.2),1.,-.14,-.1),((.14,.05,.9),0.,-.05,0),((.17,.20,.9),1.1,-.18,-.1)):
    a=[]
    for bg in(0,0xffffff): b.js(JS,[k,bg,mo,lid,yaw,lx]); b.shot('/tmp/_t.png'); a.append(np.asarray(Image.open('/tmp/_t.png').convert('RGB')).astype('f4')/255)
    al=np.clip(1-(a[1]-a[0]).mean(2)/max(.05,(a[1]-a[0])[2,2].mean()),0,1); c=a[0]/np.maximum(al,.02)[...,None]; R.append(Image.fromarray((np.clip(np.dstack([c,al]),0,1)*255).astype('u1'),'RGBA').resize((256,256),Image.LANCZOS))
b.end(); s=Image.new('RGBA',(256*len(R),256)); [s.paste(i,(256*q,0)) for q,i in enumerate(R)]; s.save(out,quality=88,method=6); z=Image.new('RGBA',s.size,(70,120,180,255)); z.alpha_composite(s); z.save('/tmp/tv.png')
