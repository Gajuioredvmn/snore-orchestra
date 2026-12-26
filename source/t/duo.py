# 雙人自動演奏截圖： python3 duo.py 關卡 E|H 秒,秒… 輸出 [失誤方 0/1/-1]
import sys,os; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
n=int(sys.argv[1]); hard=sys.argv[2]=='H'; TS=[float(x) for x in sys.argv[3].split(',')]; out=sys.argv[4]; bad=int(sys.argv[5]) if len(sys.argv)>5 else -1
b=B(dpr=float(os.environ.get('DPR',1)))
b.js('''async([n,hard])=>{const g=__g;document.querySelector('#load').classList.add('off');document.body.classList.add('duo');await g.ready(n);await g.enter(n);g.camSet({o:1});g.AU.mute=true;g.AU.fake=0;const ui=new Proxy({dim(a){g.G.dT=a},light(a){g.G.lt=a},cam(c,t){g.camTo(c,t)},swap(s){document.body.classList.toggle('dsw',!!s)}},{get:(o,k)=>o[k]||(()=>{})});const m=g.newGame(n,hard,ui,true);m.run=true;m.g=62;document.querySelector('#hud').classList.add('on');window.__ts=1000}''',[n,hard])
im=[]
for i,tt in enumerate(TS):
    b.js('''([tt,bad])=>{const g=__g,m=g.G.g;let t=Math.max(0,tt-1.3);const V=g.V,F=1/24;const X=(l)=>{const p=g.plate(m.st.P[l].nose(new g.T.Vector3()),{});return[((p.x-V.X)*V.S/V.a*.5+.5)*V.w,V.h*.6]};let id=2000;
     const go=t=>{g.AU.fake=t;window.__ts+=F*1000;for(const n of m.N){if(n.s===1||n.s===2||n.t>t+.01)continue;if(n.t<t-1.2&&!n.s&&n.ty!=='ear'){n.s=1;continue}
        const L=(m.now(t).s?1:0);if((n.ty==='tap'||n.ty==='sw')&&!n.s){if(n.sd===bad)continue;n.s=1;m.gain(n,'P',99);m.boom(n,'P');m.st.onHit&&m.st.onHit(m,n,'P')}
        if(n.ty==='fl'&&!n.s&&n.sd!==bad)m.flick(n,0);if(n.ty==='mash'&&!n.s&&t<n.e&&Math.random()<.5)m.mashHit(n,60+Math.random()*270,400,t);
        if(n.ty==='co'&&!n.s){for(const q of[0,1])if(q!==bad)m.down(id++,(q^L)?V.w*.75:V.w*.25,V.h*.5,0)}
        if(n.ty==='foot'&&!n.s){for(const q of n.k===2?[0,1]:[n.sd])if(q!==bad)m.down(id++,(q^L)?V.w*.75:V.w*.25,V.h*.9,0)}
        if(n.ty==='ges'&&!n.s){for(const q of[0,1])if(q!==bad)m.gesHit(n,{x0:(q^L)?V.w*.75:V.w*.25},0,t)}
        if(n.ty==='hold'&&!n.s&&n.sd!==bad)m.down(100+n.i,...X(n.l),0);if(n.ty==='hold'&&n.s===3&&t>=n.e)m.up(n.p,0)}
       g.step(window.__ts)};for(;t<=tt+1e-6;t+=F)go(t)}''',[tt,bad]); f=f'/tmp/_d{i}.png'; b.shot(f); im.append(Image.open(f).convert('RGB'))
sc=float(os.environ.get('SC',.62)); w,h=int(im[0].width*sc),int(im[0].height*sc); I=Image.new('RGB',(w*len(im),h)); [I.paste(q.resize((w,h),Image.LANCZOS),(k*w,0)) for k,q in enumerate(im)]; I.save(out)
print(b.js('()=>{const g=__g.G.g;return[g.t,g.score,JSON.stringify(g.D)]}')); print([e for e in b.err if 'stall' not in e and '404' not in e][:6]); b.end()
