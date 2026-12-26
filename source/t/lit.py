# 同一刻試不同打光： python3 lit.py 關卡 秒 "n,l,m;n,l,m" [輸出]
import sys,os; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
n=int(sys.argv[1]); tt=float(sys.argv[2]); L=[[float(y) for y in x.split(',')] for x in sys.argv[3].split(';')]; out=sys.argv[4] if len(sys.argv)>4 else '/tmp/lit.png'
b=B(dpr=float(os.environ.get('DPR',1)))
b.js('''async([n,tt])=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(n);await g.enter(n);g.camSet({o:1});g.AU.mute=true;g.AU.fake=0;const ui=new Proxy({dim(a){g.G.dT=a},light(a){g.G.lt=a},cam(c,t){g.camTo(c,t)}},{get:(o,k)=>o[k]||(()=>{})});const m=g.newGame(n,false,ui);m.run=true;m.g=50;const st=m.st,o=st.tick;st.tick=function(...a){o.apply(this,a);if(window.__fm)for(let i=0;i<3;i++)st.fm[i]=window.__fm[i]};document.querySelector('#hud').classList.add('on');window.__ts=1000;const F=1/24;for(let t=Math.max(0,tt-1);t<=tt;t+=F){g.AU.fake=t;window.__ts+=F*1000;for(const q of m.N)if(q.t<t&&!q.s)q.s=1;g.step(window.__ts)}}''',[n,tt])
im=[]
for i,f in enumerate(L):
    b.js('''f=>{window.__fm=f.slice(0,3);if(f[3]!=null)__g.post&&(__g.post.bl=f[3]);for(let i=0;i<3;i++){window.__ts+=1;__g.step(window.__ts)}}''',f); b.shot('/tmp/_l.png'); im.append(Image.open('/tmp/_l.png').convert('RGB'))
W=sum(x.width for x in im); I=Image.new('RGB',(W,im[0].height)); x=0
for q in im: I.paste(q,(x,0)); x+=q.width
I.save(out); print([e for e in b.err if '404' not in e and 'stall' not in e][:4]); b.end()
