"""Mobile head touches from 3D face landmarks, with two-finger Chromium input."""
from h import B

RUN = r"""async stage=>{
  const e=__g,cv=document.querySelector('#c'),rect=cv.getBoundingClientRect();
  document.querySelector('#load').classList.add('off');
  e.G.nd=1;e.G.g=null;e.A.boot();e.AU.mute=true;e.AU.fake=-2;e.AU.off=0;
  await e.ready(stage);await e.enter(stage);e.camSet({o:1});e.step(1000);e.step(1020);
  const ui=new Proxy({man:true},{get:(o,k)=>o[k]||(()=>{})});
  const points=(p,landmark)=>{
    // Use the character's dimensions, pose and the live camera, independent of hit testing.
    const {W,H,bx,byy,top}=p.P;
    const local={
      forehead:[0,H*.66,.72],chin:[0,-H*.80,.55],crown:[0,top*.85,.16],
      left:[-bx,byy,.70],right:[bx,byy,.70],
      leftEdge:[-W*.84,-H*.12,.46],rightEdge:[W*.84,-H*.12,.46]
    };
    const v=p.h.pt(...local[landmark],new e.T.Vector3()).project(e.cam);
    return [rect.left+(.5+v.x*.5)*rect.width,rect.top+(.5-v.y*.5)*rect.height]
  };
  const summary={fingers:0,oldLaneMisses:0,chords:0,trusted:0,errors:0,examples:[]};
  let current;
  const begin=([hard,duo,ids,parts,offset,row])=>{
    const g=e.newGame(stage,hard,ui,duo);
    g.run=true;g.ev=[];e.testing.record(g);
    const notes=ids.map(i=>g.N[i]);
    // Isolate the target chord, retaining its real lanes, beat, hazards and judgement.
    for(const q of g.N)if(!ids.includes(q.i))q.s=1;
    e.AU.fake=notes[0].t+offset;
    g.update(1/60);
    const heads=notes[0].ty==='co'?[0,g.lanes.length-1]:notes.map(n=>n.l);
    const coords=heads.map((l,i)=>points(row==null?g.st.P[l]:g.st.grp[l][row],parts[i]));
    const description=[stage,hard?'hard':'easy',duo?'duo':'solo',notes[0].b,
       Math.round(offset*1000),notes.map(n=>n.l),parts,row];
    current={g,notes,coords,offset,description};
    return coords
  };
  const verify=(condition,reason)=>{
    if(condition)return;
    summary.errors++;
    if(summary.examples.length<8)summary.examples.push([reason,...current.description])
  };
  const inspect=()=>{
    const {g,notes,offset}=current;
    if(notes[0].ty==='co'){
      verify(g.cP===1&&g.got===1.5&&g.D.every(p=>p.P===1)&&!g.cW,'two-player chord');
      return
    }
    const started=notes[0].ty==='rub';
    verify(!g.cW&&!g.cM&&!g.caught,'wrong, missed or caught');
    verify(notes.every(n=>n.s===(started?3:1)),'wrong head');
    if(!started){
      const perfect=Math.abs(offset)<=(g.hard?.052:.070);
      verify(g.cP===(perfect?notes.length:0)&&g.cG===(perfect?0:notes.length),'grade');
      verify(g.got===notes.length*(perfect?1:.62),'score')
    }
  };
  const pointer=(kind,id,x,y)=>cv.dispatchEvent(new PointerEvent('pointer'+kind,{
    pointerId:id,pointerType:'touch',clientX:x,clientY:y,bubbles:true,cancelable:true
  }));
  const trial=spec=>{
    const coords=begin(spec),{g,notes}=current;
    coords.forEach(([x,y],i)=>{
      verify(document.elementFromPoint(x,y)===cv,'outside canvas');
      const previous=g.st.pick(x-rect.left,y-rect.top,g);
      if(previous!==notes[i].l){
        summary.oldLaneMisses++;
        if(!summary.firstReroute)summary.firstReroute=[...current.description,previous,i];
      }
      pointer('down',51+i,x,y);
      verify(g.ptr.get(51+i)?.l===notes[i].l,'wrong pointer lane');
      summary.fingers++
    });
    inspect();
    if(coords.length===2)summary.chords++;
    coords.forEach(([x,y],i)=>pointer('up',51+i,x,y));
    verify(!g.ptr.size,'stuck pointer')
  };
  const trusted=[];
  for(const hard of [false,true])for(const duo of [false,true]){
    const chart=e.newGame(stage,hard,ui,duo),edge=hard?.169:.204;
    const offsets=[-edge,0,edge],face=['forehead','left','right','chin','leftEdge','rightEdge','crown'];
    for(const lane of chart.lanes){
      const q=lane.a.find(n=>n.ty==='tap')||lane.a.find(n=>n.ty==='rub');
      if(!q)throw Error('No touch fixture for stage '+stage+' lane '+lane.i);
      for(const part of face)for(const dt of offsets)
        trial([hard,duo,[q.i],[part],dt]);
      if(stage===5){
        const lead=lane.a.find(n=>n.ty==='tap'&&n.b>132&&n.b<200);
        for(const row of [0,1,2])for(const part of face)
          trial([hard,duo,[lead.i],[part],0,row]);
      }
    }
    const taps=chart.N.filter(q=>q.ty==='tap');
    const pairs=new Map();
    for(const q of taps){
      const other=taps.find(r=>r.b===q.b&&r.l>q.l);
      if(other&&!pairs.has(q.l+':'+other.l))pairs.set(q.l+':'+other.l,[q.i,other.i])
    }
    for(const ids of pairs.values())for(const dt of offsets){
      trial([hard,duo,ids,['rightEdge','leftEdge'],dt]);
      trial([hard,duo,[...ids].reverse(),['chin','forehead'],dt])
    }
    // Chromium's own touch pipeline also tests canvas hit targeting and pointer capture.
    if(pairs.size){
      trusted.push([hard,duo,pairs.values().next().value,['right','left'],0])
    }else{
      if(stage>2)throw Error('Expected a charted two-finger tap on stage '+stage);
      if(duo)trusted.push([hard,duo,[chart.other.find(n=>n.ty==='co').i],['right','left'],0]);
      else trusted.push([hard,duo,[taps[0].i],['chin'],edge])
    }
  }
  const fingers=new Set();
  const track=ev=>{if(ev.isTrusted&&ev.pointerType==='touch')fingers.add(ev.pointerId)};
  cv.addEventListener('pointerdown',track);
  window.__headTest={
    start:spec=>{fingers.clear();return begin(spec)},
    check(){
      verify(fingers.size===current.coords.length,'missing trusted pointerdown');
      summary.trusted+=fingers.size;
      inspect()
    },
    finish(){
      cv.removeEventListener('pointerdown',track);
      return summary
    }
  };
  return trusted
}"""


def check():
    browser=B(w=360,h=780,port=8479)
    try:
        session=browser.c.new_cdp_session(browser.pg)
        failures=[]
        for stage in range(1,9):
            for spec in browser.js(RUN,stage):
                xy=browser.js('s=>__headTest.start(s)',spec)
                touches=[dict(id=i+1,x=x,y=y) for i,(x,y) in enumerate(xy)]
                session.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=touches))
                browser.js('()=>__headTest.check()')
                session.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
            stats=browser.js('()=>__headTest.finish()')
            print(stage,stats,flush=True)
            if stats['errors']:
                failures.append((stage,stats))
        assert not failures,failures
        assert not [m for m in browser.err if m.startswith('PAGE ')],browser.err
    finally:
        browser.end()


if __name__=='__main__':
    check()
