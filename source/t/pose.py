# 任何佈景擺姿勢截圖： python3 pose.py <佈景> '[n,l,m]' out.png '<js1>' '<js2>' …   環境變數 W H Z X Y DR N
import sys,json,os,time; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
name,li,out,js=sys.argv[1],json.loads(sys.argv[2]),sys.argv[3],sys.argv[4:] or ['']
E=lambda k,d: float(os.environ.get(k,d)); W,H=int(E('W',390)),int(E('H',844))
b=B(w=W,h=H,dpr=E('DPR',1)); t0=time.time()
b.js('''async([name,li,cam,dr])=>{const g=__g;document.querySelector('#load').classList.add('off');g.AU.mute=true;const S=window.__S=await __story();if(name[0]==='s'){await S.main(+name[1],{li,dr});}else await S.shot(name,li,{black:0,cam,dr});g.camSet(cam);window.__ts=1000;for(const q of['#blk','#skip'])document.querySelector(q).style.display='none'}''',[name,li,dict(z=E('Z',1),x=E('X',0),y=E('Y',0)),E('DR',0)]); print('載入',round(time.time()-t0,1))
im=[]
for i,j in enumerate(js):
    b.js('''([js,n])=>{const g=__g,G=g.G,s=G.st,P=k=>s.by[k],T=g.T,pop=__S.pop;eval(js);const nd=G.nd;for(let i=0;i<n;i++){window.__ts+=40;G.nd=i<n-1;g.step(window.__ts)}G.nd=0}''',[j,int(E('N',40))]); f=f'/tmp/_q{i}.png'; b.shot(f); im.append(Image.open(f).convert('RGB'))
w=sum(x.width for x in im); I=Image.new('RGB',(w,im[0].height)); x=0
for q in im: I.paste(q,(x,0)); x+=q.width
I.save(out); print(I.size,[e for e in b.err if 'stall' not in e and '404' not in e][:6]); b.end()
