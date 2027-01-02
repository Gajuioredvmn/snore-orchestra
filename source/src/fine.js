// 淺眠的碎音：大音之間塞進中間聲部的小音，越到後面越密。
// 音高全取自當下的和弦，落在細分拍上。開演時排一次，結果固定，重播不會跑掉。
import {swellAt} from './expression.js';
const clampLevel=x=>Math.min(1,Math.max(0,x));

export function weave(g,j,hand=0){
  if(!g.hard||!j?.harmony||!j.res||g.N.length<3)return g;
  const song=g.st.song,main=g.N.slice(),bm=g.bm,T=b=>bm.T(b),duo=!!g.D;
  const first=main[0].t,last=main.at(-1).t,end=main.at(-1).b;
  // 只請會唱音高、這一關本來就有點拍的床
  const seats=g.lanes.filter(l=>main.some(n=>n.l===l.i&&n.ty==='tap')).map(l=>l.i);
  if(seats.length<2)return g;
  const half=(g.lanes.length-1)/2;
  const side=(l,t)=>duo?g.who(l,t):hand?0:l===half?-1:l<half?0:1;      // -1：正中間那床，兩手都可以
  // 手上已經有事的時間：[起, 迄, 哪一手（9＝兩手）, 哪一床]
  const busy=[];
  for(const n of main){
    const s=n.l===9?9:side(n.l,n.t);
    if(n.ty==='sw')busy.push([n.t-.24,n.t+.24,9]);
    else if(n.ty==='ges'||n.ty==='co')busy.push([n.t-.30,n.t+.30,9]);
    else if(n.ty==='fl'){const w=g.st.song===5?.34:.20;busy.push([n.t-w,n.t+w,hand?9:s])}
    else if(n.ty==='rub'||n.ty==='mash')busy.push([n.t-.16,n.e+.22,9]);
    else if(n.ty==='hold')busy.push([n.t-.02,n.e+.14,hand||s<0?9:s,n.l]);
  }
  for(const h of g.haz)busy.push([h.t0-.3,h.t1+.1,-2,h.l]);            // 手電筒照著的床
  if(duo)for(let i=1;i<g.own.length;i++)busy.push([g.own[i].t-1.5,g.own[i].t+1.6,9]);
  // 本來就要全體停下來的地方不塞音
  for(const [i,n] of main.entries()){
    const next=main[i+1];
    if(next&&next.t-Math.max(n.e,n.t)>1.25)busy.push([n.t+.2,next.t-.3,9])
  }
  const all=main.map(n=>({t:n.t,l:n.l,s:n.l===9?9:side(n.l,n.t),slide:n.ty==='sw'&&n.k>0}));
  const made=[];
  const chord=b=>{
    // 第七關剪接過，和弦跟著原譜位置走
    let at=b;
    if(song===7){const q=main.findLast(n=>n.b<=b+.001&&n.reel!=null);if(q&&b-q.b<2)at=b+q.reel-q.b}
    // 短促的和弦之間，碎音沿用上一個和弦
    const h=j.harmony.findLast(x=>x[0]<=at+.001&&x[3].length);
    return h&&bm.T(at)-bm.T(h[0]+h[1])<1.3?h[3]:null
  };
  const lead=t=>{let q=null;for(const n of main){if(n.t>t+.01)break;if(n.T!=null&&!n.voice)q=n}return q&&t<q.t+(q.md||.4)+.1?q.T:null};
  const near=Math.max(.116,hand?.215:0),jack=.235,same=duo?.215:hand?.215:.185;
  const level=b=>{const x=clampLevel(b/g.mel.beats);return clampLevel(.52*(swellAt(song,b)-.66)/.56+.52*x)};
  let turn=0,prevLane=seats[0];

  function seat(b,t,double){
    let best=null;
    for(const l of seats){
      if(g.st.may&&!g.st.may(l,b))continue;                       // 這一關還沒輪到他
      const s=side(l,t);
      if(busy.some(([a,z,h,lane])=>a<t&&t<z&&(h===9||h===-2&&(lane===l||lane===9)||lane===l||h===s&&h>=0||s<0&&h!==-2)))continue;
      let cost=0,ok=true;
      for(const q of all){
        const d=Math.abs(q.t-t);
        if(d>.5)continue;
        if(!double&&d<near-.0005||double&&d>.002&&d<near){ok=false;break}
        if(q.l===l&&d<jack){ok=false;break}
        if(s>=0&&q.s===s&&d<same){ok=false;break}
        if(s<0&&d<same)cost+=.8;
        if(s>=0&&q.s===s)cost+=.5-d
      }
      if(!ok)continue;
      // 一串碎音像爬樓梯，左右手輪流
      const want=(prevLane+turn+g.lanes.length)%g.lanes.length;
      cost+=Math.abs(l-want)*.22+(l===prevLane?.5:0);
      if(!best||cost<best[0]-1e-9)best=[cost,l]
    }
    return best?.[1]
  }
  function add(b,double=false){
    const t=T(b);
    if(t<first+.1||t>last-.14)return false;
    const L=level(b),cap=(duo?3.4+3.8*L:hand?2.4+1.6*L:3.5+4.1*L)*2;
    for(const a of [t-1.99,t-1,t-.01]){
      let c=0;for(const q of all)if(!q.slide&&q.t>=a&&q.t<a+2)c++;
      if(c+1>cap)return false
    }
    const c=chord(b);if(!c)return false;
    const l=seat(b,t,double);if(l==null)return false;
    const top=lead(t),clash=m=>top!=null&&[1,11].includes(Math.abs(m-top)%12);
    const tones=[...new Set([...c,...c.map(m=>m+12)])].filter(m=>j.res[m]&&!clash(m)&&m<=74).sort((a,z)=>a-z);
    if(!tones.length)return false;
    const m=tones[Math.round(l/Math.max(1,g.lanes.length-1)*(tones.length-1))];
    turn=l>prevLane?1:l<prevLane?-1:turn||1;
    if(l===g.lanes.length-1)turn=-1;else if(l===0)turn=1;
    prevLane=l;
    all.push({t,l,s:side(l,t),ty:'tap'});
    made.push({b,ty:'tap',l,d:0,m,T:m,v:.5+.3*L,k:0,g:0,mh:0,voice:'mid',fine:true,part:.5,tones:[m],
      t,e:t,s:0,md:.22,boundary:t+.45,next:t+.45,...(double?{pair:true}:{})});
    return true
  }
  // 一個單位約半秒，再切到手指還跟得上的最細一格
  let b=Math.ceil(main[0].b);
  for(let q=0;b<end-.01;q++){
    const sec=T(b+1)-T(b);
    let u=1;while(sec*u<.36)u*=2;while(sec*u>.78)u/=2;
    const inside=main.filter(n=>n.b>b+.01&&n.b<b+u-.01&&!n.voice).map(n=>(n.b-b)/u);
    const triple=inside.some(x=>Math.abs(x*3-Math.round(x*3))<.03);
    let k=triple?3:2;
    while(sec*u/(k*2)>=.117)k*=2;
    const L=level(b),mid=k%2?null:k/2,want=[];
    const roll=L>=.82||(L>=.6?q%4!==3:L>=.36?q%2===1:L>=.16&&q%4===3);
    // 先排正拍雙押，再排半拍，最後才滾碎音
    if(L>=(song===3?.25:.4)&&!hand&&q%(L>.66||song===3?2:4)===0){
      const n=main.filter(n=>Math.abs(n.b-b)<.01);
      if(n.length===1&&n[0].ty==='tap'&&!n[0].voice&&n[0].T!=null&&!n[0].golden&&n[0].partner==null)add(b,true)
    }
    if(mid!=null&&(L>=.12||q%2))want.push(mid);
    want.push(0);
    if(roll)for(let i=k-1;i>0;i--)if(i!==mid)want.push(i);
    for(const i of want)add(Math.round((b+u*i/k)*1e4)/1e4);
    b=Math.round((b+u)*1e4)/1e4
  }
  if(!made.length)return g;
  g.N=[...main,...made].sort((a,z)=>a.t-z.t||(a.fine?1:0)-(z.fine?1:0));
  g.N.forEach((n,i)=>n.i=i);
  for(const lane of g.lanes)lane.a=g.N.filter(n=>n.l===lane.i);
  for(const n of made){
    g.tot+=g.w.tap*n.part;
    if(duo){n.c=[0,0];n.sd=g.who(n.l,n.t);g.D[n.sd].tot+=g.w.tap*n.part}
  }
  return g
}
