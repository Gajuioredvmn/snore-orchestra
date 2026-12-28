// 失誤慢放只讀這次演奏的輸入。標記採判定當下的投影和音訊時間，不拿結算時的鏡頭重算。
import {V,T,toScreen} from './gl.js';
import {NM,$,show,hide} from './ui.js';
import {lengths} from './practice.js';
const tmp=new T.Vector3();
const moves={tap:'點頭',fl:'撥動',rub:'左右搓',sw:'滑過',hold:'長按',mash:'連點',ges:'揮手',co:'兩人合拍'};
const arrows=['↑','↓','←','→'];
export function takeScene(g){
  if(!g.recorded||g.watch||g.mini)return;
  const seats=g.lanes.map(({i,k})=>{
    const h=g.st.P[i]?.h;
    const o=h&&toScreen(h.pt(0,0,0,tmp),{});
    return {k,x:o?o.x/V.w:(i+.5)/g.lanes.length,y:o?o.y/V.h:.72}
  });
  const p=g.hand&&g.pad;
  return {ratio:V.w/V.h,seats,pad:p&&{x:p.x/V.w,y:p.y/V.h,w:p.w/V.w,h:p.h/V.h}}
}
export function point(p,t){
  return {x:p.x/V.w,y:p.y/V.h,t,id:p.id,pad:p.pad,l:p.l}
}
export function stray(g,p,t,l,lit=false){
  if(!g.recorded||g.watch||g.mini)return;
  const target=lit?null:g.near(g.N,t,n=>n.l!==l&&!n.s&&n.l!==9,g.hitWindow);
  (g.slipsAt??=[]).push({target,lit,press:point(p,t),scene:takeScene(g),l,b:g.bm.B(t)})
}
// 找八拍內漏得最集中的一段。同次按錯人和漏音只算一次，平手時前後多留一點起拍空間。
export function hardest(items,total){
  let best=-1,first=0;
  for(let i=0;i<=total-8;i++){
    let score=0;
    for(const x of items)if(i<=x.b&&x.b<i+8)score+=1-Math.abs(x.b-i-3.5)*.0001;
    if(score>best){best=score;first=i}
  }
  return {first,last:first+8}
}
const who=k=>NM[k]?.[0]?.split('（')[0]||'';
const ms=x=>Math.round(Math.abs(x)*1000)+' 毫秒';
const offset=d=>Math.abs(d)<.0005?'正拍':(d<0?'早 ':'晚 ')+ms(d);
function item(n,scene,press,kind,side){
  const l=n.l,release=n.releaseAt!=null&&n.ty==='hold';
  const target=release?n.e:n.t,t=release?n.releaseAt:press?.t;
  const delta=t==null?null:t-target;
  const name=who(scene.seats[l]?.k);
  const verb=(moves[n.ty]||'')+(['fl','ges'].includes(n.ty)?' '+arrows[n.k]:'');
  const expected=[name,verb].filter(Boolean).join('・');
  let why,hint;
  if(kind==='lit'){why='被班長照到了';hint='手電筒移開再接拍'}
  else if(kind==='wrong'){
    why=name?'按到'+who(scene.seats[press.l]?.k):'空拍多按了一下';
    hint=name?'這拍輪到'+name+'，'+offset(delta):'等下一隻羊進圈'
  }else if(side!=null){why=(side?'右邊':'左邊')+'少一個動作';hint='兩邊都要一起'+verb}
  else if(release){why=delta<0?'提早放開 '+ms(delta):'晚放 '+ms(delta);hint='長按到「放！」再抬手'}
  else if(n.ty==='hold'&&n.pressedAt!=null){why='長音中斷';hint='暫停回來要接回長音'}
  else if(n.ty==='sw'){why='滑音沒接上';hint=n.G.dir>0?'往右滑過這個人':'往左滑過這個人'}
  else if(n.ty==='mash'){why='連點次數不夠';hint='大羊出現後連續點'}
  else if(n.ty==='rub'&&n.pressedAt!=null){why='搓動次數不夠';hint='左右來回搓到結束'}
  else if(n.ty==='ges'||n.ty==='co'||n.ty==='fl'&&n.pressedAt!=null){
    why=n.ty==='co'?'沒接上合拍':'動作沒完成';hint='進圈時'+verb
  }else if(press){why=offset(delta);hint=delta<0?'等羊再靠近一點':'下一次提早一點按'}
  else {why='這拍沒按到';hint='可以直接點角色的頭'}
  return {b:n.b,scene,press,delta,l,why,hint,expected,kind,release,side,target,ty:n.ty}
}
export function reportCard(g,tape){
  const list=[],seen=new Set(),fallback=takeScene(g);
  if(!fallback)return;
  for(const a of g.slipsAt||[]){
    const n=a.target||{b:a.b,t:a.press.t,l:a.lit?a.l:9};
    list.push(item(n,a.scene,a.press,a.lit?'lit':'wrong'));
    if(n.s===2)seen.add(n)
  }
  for(const n of g.N){
    if((n.s!==2&&n.gs==null)||seen.has(n))continue;
    const side=n.gs==null?null:(1-n.gs)^g.now(n.t).s;
    list.push(item(n,n.scene||fallback,n.attempt,'miss',side))
  }
  if(!list.length)return;
  list.sort((a,b)=>a.b-b.b);
  const cuts=hardest(list,lengths[g.st.song]);
  // stream 內同時有排程時間和實際判定時間，慢放只取後者。
  const touches=tape.stream.filter(a=>a[1]===1||a[1]===2);
  for(const x of list){
    const lo=Math.min(-.47,(x.delta??0)-.14);
    x.from=lo;
    x.to=Math.max(.32,(x.delta??0)+.18);
    x.trail=[];
    for(const a of touches){
      const dt=a[3]-x.target;
      if(dt<x.from||dt>x.to||x.press&&x.press.id!==a[2])continue;
      if(x.press||['sw','mash','co','ges'].includes(x.ty))x.trail.push({x:a[4],y:a[5],dt})
    }
  }
  return {...cuts,list}
}
const pics=new Map();
function head(c,k,x,y,s){
  if(!pics.has(k)){const pic=new Image();pic.src=`a/f_${k}.webp`;pics.set(k,pic)}
  const pic=pics.get(k);
  if(pic.naturalWidth)c.drawImage(pic,x-s,y-s,2*s,2*s)
}
const wool=new Image();
function draw(cv,q,dt){
  const {seats,ratio,pad}=q.scene,W=320,H=Math.round(W/ratio);
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;cv.style.aspectRatio=W+'/'+H}
  const c=cv.getContext('2d');
  function ring(x,y,s,color,fill=false){
    c.beginPath();c.arc(x,y,s,0,Math.PI*2);
    if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=5;c.stroke()}
  }
  const mint='#8affd1',pink='#ff9897';
  c.fillStyle='#1b1635';c.fillRect(0,0,W,H);
  const col=W/seats.length;
  for(let j=0;j<seats.length;j++){
    const h=seats[j],x=h.x*W,y=h.y*H;
    c.fillStyle=j%2?'#373256':'#2d284a';c.fillRect(j*col+2,0,col-4,H);
    ring(x,y,col*.45,'#514269',true);head(c,h.k,x,y,col*.43);
    if(pad){
      const w=pad.w*col,x=pad.x*W+w*j,y=pad.y*H;
      c.fillStyle='#5c557b';c.fillRect(x+2,y,w-4,pad.h*H);
      head(c,h.k,x+w/2,y+pad.h*H/2,w*.42)
    }
  }
  const lane=seats[q.l];
  const tx=W*(lane?.x??(q.side==null ? .5 : q.side ? .75 : .25)),ty=H*(lane?.y??.62);
  const lit=q.kind==='lit';
  if(lane||q.kind!=='wrong'){
    ring(tx,ty,col*.45,lit?pink:mint);
    if(pad&&lane)ring(W*pad.x+(q.l+.5)*pad.w*col,H*(pad.y+pad.h/2),pad.w*col*.47,mint);
    if(!lit){
      const y=ty+Math.min(0,dt)*H*.79;
      ring(tx,y,27,'#76f8d8aa',true);
      if(wool.naturalWidth){const w=wool.naturalWidth/5;c.drawImage(wool,0,0,w,wool.naturalHeight,tx-24,y-24,48,48)}
      if(dt>=0)ring(tx,ty,26+dt*60,mint)
    }
  }
  for(const p of q.trail)if(dt>=p.dt&&dt-p.dt<.15)ring(p.x*W,p.y*H,9,pink,true);
  const a=q.press;
  if(a&&dt>=q.delta){
    ring(a.x*W,a.y*H,23,pink);
    ring(a.x*W,a.y*H,9,'#fff1ec',true)
  }
  c.fillStyle='#9181aa';c.fillRect(15,24,W-30,6);
  const x=t=>15+(W-30)*(t-q.from)/(q.to-q.from);
  c.fillStyle=mint;c.fillRect(x(0)-3,13,6,28);
  ring(x(dt),27,10,'#fff2cf',true)
}
function openStudy(data,drill,parent){
  if(!wool.src)wool.src="a/flock.webp";
  const cv=$('#review canvas'),list=data.list;
  let i=list.findIndex(x=>x.b>=data.first&&x.b<data.last),raf;
  if(i<0)i=0;
  const close=()=>{
    cancelAnimationFrame(raf);hide('#review');parent.inert=false;
    for(const btn of document.querySelectorAll('#review button'))btn.onclick=null
  };
  function play(){
    cancelAnimationFrame(raf);
    const q=list[i],start=performance.now();
    $('#review-count').textContent='失誤慢放　'+(i+1)+' / '+list.length;
    $('#review-at').textContent='第 '+Math.round((q.b+1)*100)/100+' 拍'+(q.expected?'・'+q.expected:'');
    $('#review-error').textContent=q.why;$('#review-hint').textContent=q.hint;
    $('#review-touch').textContent=q.press?(q.release?'原按處':typeof q.press.id==='number'?'按下處':'按鍵位置'):q.trail.length?'觸控軌跡':'沒有落點';
    const frame=t=>{
      const elapsed=Math.max(0,t-start)/4000;
      // 過早放開長音時跳過中間的靜止段，兩個端點維持四分之一速。
      let dt=q.from+elapsed;
      if(q.from < -1&&elapsed>.41)dt=Math.min(-.47+elapsed-.41,q.to);
      draw(cv,q,Math.min(q.to,dt));
      if(dt<q.to)raf=requestAnimationFrame(frame)
    };
    frame(start)
  }
  $('#review-back').onclick=close;
  $('#review-play').onclick=play;
  for(const dir of [-1,1]){
    const btn=$(dir>0?'#review-next':'#review-prev');
    btn.disabled=list.length<2;
    btn.onclick=()=>{i=(i+dir+list.length)%list.length;play()}
  }
  const action=$('#review-go');
  action.textContent=label(data);
  action.onclick=()=>{close();drill()};
  parent.inert=true;
  show('#review');$('#review').scrollTop=0;play()
}
const label=data=>'重練第 '+(data.first+1)+'–'+data.last+' 拍';
export function mountStudy(panel,data,drill){
  const inspect=panel.querySelector('.inspect'),go=panel.querySelector('.rehearse');
  inspect.hidden=go.hidden=!data;inspect.onclick=go.onclick=null;
  if(!data)return;
  inspect.textContent='失誤慢放 × '+data.list.length;
  go.textContent=label(data);
  inspect.onclick=()=>openStudy(data,drill,panel);go.onclick=drill
}
