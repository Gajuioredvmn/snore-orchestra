# 看過場鏡頭： python3 shot.py ca "n,l,m;n,l,m" out.png ['js: 對 P(k) 做事'] [z,x,y]
import sys,os; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
n=sys.argv[1]; L=[[float(y) for y in x.split(',')] for x in sys.argv[2].split(';')]; out=sys.argv[3]; js=sys.argv[4] if len(sys.argv)>4 else ''; cm=[float(x) for x in sys.argv[5].split(',')] if len(sys.argv)>5 else [1,0,0]
b=B(dpr=float(os.environ.get('DPR',1)))
print(b.js('''async([n,li,js,cm])=>{const g=__g;document.querySelector('#load').classList.add('off');const m=await window.__story();const s=await m.shot(n,li,{black:0,cam:{z:cm[0],x:cm[1],y:cm[2]}});const P=k=>s.by[k];(new Function('P','g','s',js))(P,g,s);window.__ts=1000;for(let i=0;i<30;i++){window.__ts+=40;g.step(window.__ts)}return Object.keys(s.by)}''',[n,L[0],js,cm]))
im=[]
for l in L:
    b.js('''l=>{const G=__g.G;for(let i=0;i<3;i++){G.li[i]=G.lt[i]=l[i]};if(l[3]!=null)G.st.o.bl=l[3];for(let i=0;i<4;i++){window.__ts+=30;__g.step(window.__ts)}}''',l); b.shot('/tmp/_l.png'); im.append(Image.open('/tmp/_l.png').convert('RGB'))
W=sum(x.width for x in im); I=Image.new('RGB',(W,im[0].height)); x=0
for q in im: I.paste(q,(x,0)); x+=q.width
I.save(out); print([e for e in b.err if '404' not in e and 'stall' not in e][:4]); b.end()
