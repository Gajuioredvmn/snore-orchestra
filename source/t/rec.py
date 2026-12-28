# 把遊戲真正播出來的聲音錄成檔案：機器人照譜演奏＋假音訊時鐘＋離線算聲音（混音、殘響、限幅都跟遊戲一樣）
#   rec.py 首,首… E,H 高手,漏拍 輸出資料夾     環境變數 SNONLY=1 只留命中和漏拍鼾聲  MUSONLY=1 只留節拍
import sys,os,base64,time,wave,numpy as np; from h import B
INIT='''(()=>{const Off=window.OfflineAudioContext,P=AudioParam.prototype,d=Object.getOwnPropertyDescriptor(P,'value');window.__ct=0;
Object.defineProperty(P,'value',{configurable:true,get:d.get,set(v){if(window.__rec&&window.__ct>0){try{this.setValueAtTime(v,window.__ct);return}catch(e){}}d.set.call(this,v)}});
window.AudioContext=function(){const c=new Off(2,44100*(window.__len||215),44100);Object.defineProperty(c,'currentTime',{get:()=>window.__ct});Object.defineProperty(c,'state',{get:()=>'running'});c.resume=async()=>{};c.suspend=async()=>{};window.__rc=c;return c}})()'''
RUN='''async([n,dif,sig,miss,seed,sn,mu])=>{const g=__g;document.querySelector('#load').classList.add('off');const hard=dif==='H'||dif==='X',duo=dif==='D'||dif==='X';g.A.boot();await g.ready(n);await g.enter(n);g.camSet({o:1});g.AU.mute=false;g.AU.fake=-3;g.AU.off=0;g.G.nd=1;g.step(1000);g.step(1050);const d=g.DEF[n];
 let s=seed;const R=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296},N=()=>Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.2832*R());let end=null;// 使用遊戲的夢話、班長巡房及被抓語音，錄音不走劇情、結算或存檔。
 const story=await __story();await g.A.loadVoice(String(n));const {zz,say}=story.UI(n);
 const ui=new Proxy({zz,say,fail(){end='fail'},done(){end='ok'}},{get:(o,k)=>o[k]||(()=>{})});
 d.init(d,g.G.st);const m=g.newGame(n,hard,ui,duo);window.__rec=1;window.__ct=.2;g.A.play(2.6,0);if(sn){g.AU.mus.gain.value=0;g.AU.vo.gain.value=0}if(mu){g.AU.vo.gain.value=0;g.AU.sn.gain.value=0;g.AU.loose.gain.value=0;g.AU.sfx.gain.value=0};const X_=window.__x||'';if(X_==='leads'||X_==='parts'){g.AU.solo=X_;g.AU.mus.gain.value=0}if(X_.includes('sfx'))g.AU.sfx.gain.value=0;if(X_.includes('rev')){g.AU.rs.gain.value=0;Object.defineProperty(g.AU,'hs',{value:null,writable:true})}if(X_.includes('lim')){g.AU.lim.threshold.value=0;g.AU.lim.ratio.value=1}if(X_.includes('amb'))g.AU.amb.gain.value=0;const T0=g.MU.t0;m.run=true;if(miss===-1)m.end=17;const V=g.V,T=g.T,Q=new T.Vector3();
 const px=(l)=>{const st=m.st;st.path(l,.75,Q);const p=g.plate(Q,{}),z=V.S;return[((p.x-V.X)*z/V.a*.5+.5)*V.w,(.5-(p.y-V.Y)*z*.5)*V.h]};const X=m.lanes.map((_,i)=>px(i));
 const A=[];let id=1;for(const x of m.N){if(R()<miss||(miss===-1&&(n===4?x.l===3&&x.b===4:x===m.N[0])))continue;const e=N()*sig,i=id++;if(x.ty==='tap'){A.push([x.t+e,'d',i,...X[x.l]]);A.push([x.t+e+.07,'u',i])}
  if(x.ty==='hold'){A.push([x.t+e,'d',i,...X[x.l]]);A.push([x.e+N()*sig*1.4,'u',i])}
  if(x.ty==='sw'&&x.k===0){const d=x.G.dir,a=x.G.a;A.push([x.t+e-.05,'d',i,...X[a[0].l]]);a.forEach((q,j)=>A.push([q.t+e+N()*.02,'m',i,...X[q.l]]));A.push([a[3].t+e+.1,'u',i])}
  if(x.ty==='rub'){A.push([x.t+e,'d',i,...X[x.l]]);let k=0;for(let t=x.t+e+.08;t<x.e;t+=.075)A.push([t,'m',i,X[x.l][0]+(k++%2?26:-26),X[x.l][1]]);A.push([x.e,'u',i])}
  if(x.ty==='fl'){const D=[[0,-1],[0,1],[-1,0],[1,0]][x.k];A.push([x.t+e-.05,'d',i,...X[x.l]]);for(let k=1;k<=4;k++)A.push([x.t+e-.05+k*.02,'m',i,X[x.l][0]+D[0]*13*k,X[x.l][1]+D[1]*13*k]);A.push([x.t+e+.06,'u',i])}
  if(x.ty==='mash'){for(let t=x.t+e;t<x.e;t+=.13+sig*1.1+Math.abs(N())*.02){const j=id++;A.push([t,'d',j,60+R()*270,480+R()*200]);A.push([t+.05,'u',j])}}
  if(x.ty==='foot'){A.push([x.t+e,'d',i,100,700]);A.push([x.t+e+.06,'u',i]);if(x.k===2){const j=id++;A.push([x.t+e+Math.abs(N())*.025,'d',j,290,700]);A.push([x.t+e+.09,'u',j])}}
  if(x.ty==='co'){A.push([x.t+e,'d',i,60,600]);A.push([x.t+e+.06,'u',i]);const j=id++;A.push([x.t+e+.01,'d',j,330,600]);A.push([x.t+e+.09,'u',j])}
  if(x.ty==='ear'){const j=id++;A.push([x.t-.5+e,'d',i,100,300]);A.push([x.t-.4+e,'d',j,290,300]);A.push([x.e+.25,'u',i]);A.push([x.e+.25,'u',j])}
  if(x.ty==='ges'){const D=[[0,-1],[0,1],[-1,0],[1,0]][x.k];const go=(x0,i)=>{A.push([x.t+e-.06,'d',i,x0,520]);for(let k=1;k<=4;k++)A.push([x.t+e-.06+k*.02,'m',i,x0+D[0]*22*k,520+D[1]*22*k]);A.push([x.t+e+.05,'u',i])};if(duo){go(95,i);go(295,id++)}else go(195,i)}}
 // 每兩秒渲染一次，避免後面的增益自動化覆蓋已經播放過的淡入淡出。
 A.sort((a,b)=>a[0]-b[0]);let rendered=null, nextStop=2;
 const rc=window.__rc, proto=OfflineAudioContext.prototype;
 async function chunk(end){
   const waiter=end?null:proto.suspend.call(rc,nextStop);
   if(rendered) proto.resume.call(rc); else rendered=rc.startRendering();
   if(waiter)await waiter;
   nextStop+=2;
 }
 let k=0;const dt=1/60,set=t=>{g.AU.fake=t;window.__ct=Math.max(.2,T0+t)};for(let t=-1.5;t<m.end+2.5&&!end;t+=dt){if(t+T0>=nextStop+.18)await chunk(false);set(t);while(k<A.length&&A[k][0]<=t){const a=A[k++];set(a[0]);if(a[1]==='d')m.down(a[2],a[3],a[4],0);if(a[1]==='m')m.move(a[2],a[3],a[4],0);if(a[1]==='u')m.up(a[2],0)}set(t);m.update(dt);for(const p of g.G.st.P)p.t=t}
 window.__rec=0;await chunk(true);const L=Math.ceil((T0+m.end+2.5)*44100),b=await rendered;const o=new Int16Array(L*2),l=b.getChannelData(0),r=b.getChannelData(1);for(let i=0;i<L&&i<l.length;i++){o[i*2]=Math.max(-1,Math.min(1,l[i]))*32767;o[i*2+1]=Math.max(-1,Math.min(1,r[i]))*32767}window.__o=new Uint8Array(o.buffer);
 return{end,T0,wild:m.unruly,score:m.score,P:m.cP,G:m.cG,M:m.cM,bytes:window.__o.length}}'''
GET='''([a,n])=>{const u=window.__o.subarray(a,a+n);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}'''
SK=dict(高手=(.014,0.),漏拍=(.014,-1),普通=(.045,.06),新手=(.075,.15))
def rec(n,dif,who='高手',out=None,sn=0,mu=0,length=215,port=8123,url='index.html'):
    if who=='漏拍': length=24
    b=B(port=port); b.pg.add_init_script(INIT+f';window.__len={length};window.__x="{os.environ.get("OFF","")}"'); b.pg.goto(f'http://127.0.0.1:{port}/{url}'); t=time.time(); sg,ms=SK[who]; r=b.js(RUN,[n,dif,sg,ms,11+n,sn,mu]); raw=b''; N=r['bytes']
    for i in range(0,N,6_000_000): raw+=base64.b64decode(b.js(GET,[i,6_000_000]))
    e=[x for x in b.err if 'stall' not in x and '404' not in x][:4]; b.end(); x=np.frombuffer(raw,'i2').reshape(-1,2).astype('f4')/32767
    if out:
        with wave.open(out,'wb') as output:
            output.setparams((2,2,44100,0,'NONE',''))
            output.writeframes(raw)
    r['sec']=round(time.time()-t,1); return x,r,e
if __name__=='__main__':
    O=sys.argv[4]; os.makedirs(O,exist_ok=True)
    for n in sys.argv[1].split(','):
        for d in sys.argv[2].split(','):
            for w in sys.argv[3].split(','):
                x,r,e=rec(int(n),d,w,f'{O}/s{n}_{d}_{w}.wav',int(os.environ.get('SNONLY','0')),int(os.environ.get('MUSONLY','0')),port=int(os.environ.get('PORT','8123'))); print(n,d,w,{k:(round(v,2) if isinstance(v,float) else v) for k,v in r.items()},'峰',round(float(np.abs(x).max()),2),e,flush=True)
