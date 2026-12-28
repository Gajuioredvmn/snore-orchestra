// 拇指鍵沿用原來的判定和樂器。畫面上方仍然可以點頭，這排鍵不接手瀏覽器事件。
import {V} from './gl.js';
const strip=document.getElementById('thumbs');
let last=null;
export function setControls(g,sv,hand=sv.hand){
  g.baseAP=g.AP;
  if([.85,1.2].includes(sv.speed))g.AP/=sv.speed;
  g.guides=sv.guides!==0;
  g.vibrate=sv.vibrate!==0;
  g.hand=!g.D&&!g.mini?Number(hand)||0:0;
  if(g.hand&&sv.adapt!==0){
    const profiles=sv.reach??={},key=g.hand+'-'+g.lanes.length;
    g.reach=profiles[key]??={hits:0,dx:0}
  }
  if(g.hand&&g.st.song===4){
    // 只改需要同時操作兩個位置的跨拍長音。原來的音高和時值留在同一個按鍵上。
    for(const n of g.N){
      if(n.ty==='hold'&&g.N[n.i+1]?.t<n.e&&g.N[n.i+1].t>n.t){
        n.thumbEnd=n.e;n.ty='tap';g.tot+=g.w.tap-g.w.hold
      }
    }
  }
  return g
}
function geometry(g){
  const cols=g.lanes.length;
  const size=Math.min(65,Math.max(44,V.w*.152),V.w/cols-4);
  const w=cols*size,x=g.hand===1?10:V.w-w-10;
  const y=V.h-Math.max(8,g.inset||0)-size;
  return g.pad={w,h:size,x,y,cols,W:V.w,H:V.h}
}
// 每個手別和鍵數只記一個平均偏移。不記位置、失誤或滑動。
export function learnReach(g,n,p,t){
  const a=g.reach;
  if(!a||g.watch||g.mini||g.seeking||!p.pad||p.l!==n.l||typeof p.id!=='number'||
    n.ty!=='tap'||n.pair||Math.abs(t-n.t)>g.W.g||padLane(g,p.x,p.y)!==n.l)return;
  const k=g.pad,dx=(p.x-k.x)*k.cols/k.w-n.l-.5;
  if(Math.abs(dx)>.36||Math.abs(p.y-k.y-k.h/2)>k.h*.42)return;
  a.hits=Math.min(28,a.hits+1);
  a.dx+=(dx-a.dx)/a.hits
}
export function padLane(g,x,y,moving=false,t){
  if(!g.hand||g.D)return -1;
  const p=g.pad?.W===V.w&&g.pad.H===V.h?g.pad:geometry(g);
  if(!moving&&(y<p.y-6||y>p.y+p.h+6||x<p.x-10||x>p.x+p.w+10))return -1;
  const lane=px=>Math.max(0,Math.min(p.cols-1,Math.floor((px-p.x)*p.cols/p.w)));
  const l=lane(x);
  // 只救空鍵邊緣的落點。已可命中的頭、長音、換指和滑動方向不受影響。
  if(moving||t==null||g.watch||!(g.reach?.hits>=6)||g.active(g.lanes[l],t))return l;
  const correction=Math.max(-6,Math.min(6,g.reach.dx*p.w/p.cols*.75));
  const near=lane(x-correction);
  if(near!==l&&g.active(g.lanes[near],t)){
    const lane=g.lanes[near];
    if(lane.hold||g.target(lane.a,t))return near
  }
  return l
}
export function thumbHUD(g,t){
  const active=g.hand&&!g.watch;
  if(!active){
    if(last){strip.replaceChildren();delete strip.parentNode.dataset.hand;last=null}
    return
  }
  if(last!==g||g.pad?.W!==V.w||g.pad?.H!==V.h){
    last=g;strip.replaceChildren();
    strip.parentNode.dataset.hand=String(g.hand);
    g.inset=parseFloat(getComputedStyle(strip).paddingBottom)||0;
    const p=geometry(g);
    strip.style.cssText='width:'+p.w+'px;left:'+p.x+'px;top:'+p.y+'px;--unit:'+p.h+'px';
    for(const lane of g.lanes){
      const el=document.createElement('i'),img=document.createElement('img');
      const k=lane.k;img.src=`a/f_${k}.webp`;img.alt='';
      el.append(img);
      if(g.st.song===8)el.dataset.ticket=String(45+lane.i);
      strip.append(el)
    }
  }
  for(const lane of g.lanes){
    const el=strip.children[lane.i],n=lane.a[lane.h];
    const lit=lane.hold||n?.s===3;
    const next=n&&!n.s&&!g.blind(n)&&n.t-t<=.32&&t<=g.deadline(n);
    const release=lane.hold?.ty==='hold'&&Math.abs(lane.hold.e-t)<g.W.g*1.25;
    const state=release?'release':lit?'hold':t-lane.hit<.105?'hit':next?n.ty==='hold'?'long':n.ty==='fl'?'flick':n.voice?'low':'next':'';
    if(state==='flick'&&el.arrow!==n.k){
      el.arrow=n.k;el.dataset.dir=['↑','↓','←','→'][n.k]
    }
    if(el.className!==state)el.className=state
  }
}
