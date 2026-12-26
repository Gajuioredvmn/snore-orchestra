# 班長的轉身與睡著： python3 yan.py 輸出 o(0劇情/1演奏) "指令@秒" ...   指令是 js，d=DEF[3]、y=班長
import sys,time,os; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
out,o=sys.argv[1],sys.argv[2]; b=B(dpr=float(os.environ.get('DPR',1)))
b.js('''async(o)=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(3);await g.enter(3);g.camSet({o:+o});g.AU.mute=true;g.AU.fake=0;g.G.lt=[1.05,.5,0];g.G.li=[1.05,.5,0];g.G.dim=g.G.dT=1;window.__ts=1000;window.__t=0}''',o); im=[]
for a in sys.argv[3:]:
    c,s=a.rsplit('@',1); b.js('''([c,s])=>{const g=__g,d=g.G.def,y=d.yan;if(c)eval(c);for(let i=0;i<Math.max(1,Math.round(s*30));i++){window.__t+=1/30;window.__ts+=1000/30;g.AU.fake=window.__t;g.step(window.__ts)}}''',[c,float(s)]); f=f'/tmp/_y{len(im)}.png'; b.shot(f); im.append(Image.open(f).convert('RGB'))
C=os.environ.get('CROP'); 
if C: k=float(C); im=[q.crop((0,int(q.height*k),q.width,q.height)) for q in im]
w=sum(x.width for x in im); I=Image.new('RGB',(w,im[0].height)); x=0
for q in im: I.paste(q,(x,0)); x+=q.width
I.save(out); print(I.size,[e for e in b.err if 'GPU stall' not in e][:6]); b.end()
