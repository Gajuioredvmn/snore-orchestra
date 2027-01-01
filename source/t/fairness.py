"""Regression cases for patrol, the final chord and the real release window."""
from h import B

RUN = r"""async n=>{
 const e=__g,V=e.V,q=new e.T.Vector3(),issues=[];
 e.G.nd=1;e.G.g=null;e.A.boot();e.AU.mute=true;e.AU.fake=-2;
 await e.ready(n);await e.enter(n);e.camSet({o:1});e.step(1000);e.step(1050);
 for(const hard of [false,true])for(const duo of [false,true]){
   const mode='EHDX'[Number(hard)+2*Number(duo)];
   const check=(ok,msg)=>{if(!ok)issues.push(n+mode+' '+msg)};
   const tips=[],ui=new Proxy({man:true,tip:msg=>tips.push([g.t,msg])},
     {get:(o,k)=>o[k]||(()=>{})});
   const g=e.newGame(n,hard,ui,duo);
   g.run=true;
   const time=t=>{g.t=e.AU.fake=t;g.bt=g.bm.B(t)};
   const at=lane=>{
     g.st.path(lane,.75,q);
     const p=e.plate(q,{});
     return [(.5+(p.x-V.X)*V.S/V.a*.5)*V.w,(.5-(p.y-V.Y)*V.S*.5)*V.h]
   };
   if(n===3){
     const note=g.N.find(a=>a.b===112&&a.ty==='rub');
     time(note.t);
     const [x,y]=at(note.l),left=x-.16*V.w;
     // In solo, crossing into the adjacent lit bed is easy on a phone.
     check(g.laneAt(left,y)===2,'test rub did not cross lane boundary');
     if(!duo)check(g.lit(g.t,2),'patrol fixture changed');
     g.down(1,x,y,0);
     time(note.t+.08);g.move(1,left,y,0);
     time(note.t+.16);g.move(1,x,y,0);
     check(!g.caught&&note.stroke>=2&&note.s===3,'rub interrupted by patrol');
     if(!duo){
       const before=g.g;
       g.down(2,...at(2),0);
       check(g.caught===1&&g.g<before,'a second finger on a lit bed must still count');
       g.up(2,0);
     }
     g.up(1,0);
   }else{
     const chord=g.N.filter(a=>a.b===311),tail=g.N.at(-1);
     check((!(duo||hard)||chord.length===2)&&tail.ty==='hold','finale fixture changed');
     // 40 ms late is still perfect even on the stricter setting.
     for(const a of chord){
       time(a.t+.04);g.down(a.l,...at(a.l),0);
     }
     for(const a of chord)g.up(a.l,0);
     check(g.cP===chord.length&&!g.cW,'311 chord was redirected to another player');
     const window=g.W.g*1.25;
     for(const ev of g.ev)if(ev.t>=tail.t&&ev.t<tail.e-window){
       time(ev.t);ev.f(g);
     }
     for(const [t,msg] of tips){
       const cue=msg.replace(/<[^>]+>/g,'');
       check(!/^(?:放手|放開|鬆手|放！)/.test(cue),'early release prompt '+(tail.e-t).toFixed(2)+'s before end');
     }
     const perfect=g.cP;
     time(tail.t);g.down(9,...at(tail.l),0);
     const cue=t=>{
       time(t);e.SP.im.length=0;
       g.holdFx(g.lanes[tail.l],tail,(t-tail.t)/(tail.e-tail.t),t);
       return e.SP.im.some(sprite=>sprite.k==='let');
     };
     check(tail.s===3&&!cue(tail.e-window-.03)&&cue(tail.e-.03),'release cue mistimed');
     g.up(9,0);
     check(tail.s===1&&!g.cM&&g.cP===perfect+2,'final note not completed');
   }
   g.run=false;
 }
 return issues
}"""


if __name__ == '__main__':
    b = B(port=8923)
    try:
        issues = []
        for n in (3, 5):
            result = b.js(RUN, n)
            print(n, result or 'E H D X ok')
            issues.extend(result)
        assert not issues, issues
        assert not [s for s in b.err if s.startswith('PAGE ')], b.err
    finally:
        b.end()
