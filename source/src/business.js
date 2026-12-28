// 只保留被褥和眼睛的謝幕演出。演奏區不疊加失誤道具。
import {sm} from './rig.js';
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
export function stageBusiness(g){
  if(!g?.run||g.mini||!g.ovation||g.dead)return;
  const st=g.st;
  const motion=reduced.matches?.1:1;
  // 被褥按實際命中時間反彈，最後一音才驚醒當事人。
  if(!g.act)g.act={last:-1};
  const d=g.act, last=g.lastPlayed;
  if(d.last!==last&&Number.isFinite(last)){
    d.last=last;
    if(last>g.end*.76){
      const final=!g.N.some(n=>n.s!==1&&n.t>g.t+.12);
      if(final)d.jump=g.t;
      if(motion===1)g.kick=Math.max(g.kick,final?.82:.11);
    }
  }
  const age=g.t-d.jump,shock=sm(.01,.14,age)*sm(.84,.44,age);
  for(const p of st.P){
    p.blinkSurprise=age>=0&&age<.84?shock:0;
    const bounce=g.t-last;
    p.quiltLift=bounce>=0&&bounce<.48?motion*sm(.61,.94,g.t/g.end)*sm(0,.085,bounce)*sm(.48,.085,bounce):0;
  }
}
