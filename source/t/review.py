"""Check touch coordinates, thumb adaptation and the worst phrase in every level."""
from h import B

RUN=r"""async song=>{
  const e=__g,{V,G,AU,A,testing}=e;
  A.boot();AU.mute=true;G.nd=1;G.g=null;AU.fake=-2;AU.off=0;
  await e.ready(song);await e.enter(song);e.camSet({o:1});e.step(1230);
  const ui=new Proxy({man:true},{get:(o,k)=>o[k]||(()=>{})});
  const check=(x,label)=>{if(!x)throw Error(song+' '+label)};
  const tested=[];
  for(const hand of [1,2]){
    G.sv.reach={};AU.fake=-3;
    const g=e.newGame(song,false,ui,false,false,hand);
    g.ev=[];g.run=true;
    const tape=testing.record(g);
    e.step(1300);
    const p=g.pad,w=p.w/p.cols,y=p.y+p.h*.5;
    const isolated=g.N.filter(q=>q.ty==='tap'&&!q.pair&&q.l<p.cols-1&&
      !g.N.some(n=>n!==q&&Math.abs(n.t-q.t)<.23));
    const sample=g.N.filter(q=>q.ty==='tap'&&!q.pair).slice(0,6);
    check(sample.length===6,'training taps');
    for(const n of sample){
      g.t=AU.fake=n.t;
      g.down(n.i,p.x+(n.l+.704)*w,y,0);
      g.up(n.i,0);
      check(n.s===1,'training missed '+[hand,n.b,n.l,n.s,g.cW,g.cM,p.x,p.y,g.t])
    }
    check(g.reach.hits===6&&g.reach.dx>.18,'thumb profile');
    const goal=isolated.find(q=>q.t>sample.at(-1).t);
    check(goal,'need an isolated key');
    const x=p.x+(goal.l+1)*w;
    check(g.laneAt(x+3,y,goal.t)===goal.l,'did not rescue a boundary touch');
    check(g.laneAt(x+7,y,goal.t)===goal.l+1,'stole a neighbour');
    check(g.laneAt(x+3,y,'pad')===goal.l+1,'slide moved');
    const adjacent=g.lanes[goal.l+1];
    adjacent.hold={ty:'hold'};
    check(g.laneAt(x+3,y,goal.t)===goal.l+1,'stole a held key');
    adjacent.hold=null;
    const m=e.newGame(song,false,ui,false,false,hand);
    m.run=true;m.ev=[];const t=testing.record(m);AU.fake=-3;e.step(1450);
    const q=m.N[goal.i];g.run=false;
    const at=q.t-.25,px=p.x+(q.l+.5)*w;
    m.t=AU.fake=at;
    for(const n of m.N)if(n.t<q.t)n.s=1;
    m.down(77,px,y,0);m.up(77,0);
    m.t=AU.fake=q.t+.29;m.update(.017);
    const data=testing.reportCard(m,t),entry=data?.list.find(x=>x.b===q.b);
    check(entry?.why==='早 250 毫秒','review time '+entry?.why);
    check(Math.abs(entry.press.x*V.w-px)<.01&&Math.abs(entry.press.y*V.h-y)<.01,'touch moved');
    check(data.first<=q.b&&data.last>q.b&&data.last-data.first===8,'practice bounds');
    let go=0;
    const panel=document.querySelector('#res');
    testing.mountStudy(panel,data,()=>go++);
    panel.querySelector('.inspect').click();
    check(document.querySelector('#review.on'),'dialog');
    document.querySelector('#review-go').click();
    check(go===1,'drill action');
    const drill=e.newPractice(song,false,false,2,ui,[data.first,data.last]);
    check(drill.N.some(p=>p.b===q.b),'practice skipped missed beat');
    testing.mountStudy(panel,null,()=>go++);
    check(panel.querySelector('.inspect').hidden,'stale review');
    tested.push([hand,q.b,data.first,data.last])
  }
  return tested
}"""

if __name__=='__main__':
    b=B(w=320,h=568,port=8696)
    try:
        for n in range(1,9):
            print(n,b.js(RUN,n),flush=True)
        assert not [e for e in b.err if e.startswith('PAGE ')],b.err
    finally:
        b.end()
