// 看得見的合奏。跟著演奏時鐘，提早點也要等到音響起才發亮。
import {timing,shortAttack} from './phrases.js';
import {T} from './gl.js';
import {L} from './people.js';
import {sm} from './rig.js';

const mouth=new T.Vector3();
const gold=[1,.84,.38];
const mint=[.36,1,.87];
const beats=4;

export function sung(game,n,t){
  if(game.mini)return;
  if(n.golden)game.goldenHit=true;
  const unison=n.ty==='co'||n.ty==='ges';
  const notes=game.notesPlayed??=[];
  const brief=shortAttack(n,n.boundary-t);
  const dur=brief?.142:n.ty==='hold'&&!n.turns?n.e-t:n.md??.32;
  const b=game.bm.B(t),short=game.bm.B(t+dur)-b<.7;
  notes.push({n,t,dur,b,short,unison});
  if(n.turns&&!brief){
    const {scale:ratio}=timing(n,Math.max(0,(n.ty==='hold'?n.e:n.boundary)-t));
    for(const q of n.turns){
      const onset=t+(q.t-n.t)*ratio;
      notes.push({n:{...q,l:n.l,ty:'tap',mh:1},owner:n,t:onset,dur:Math.min(q.e-q.t,n.line.span+n.t-q.t)*ratio,
                  b:game.bm.B(onset),short:true,unison})
    }
  }
}

// 主旋律用金色，低音與和弦用青色。每人只用最亮的那一顆音。
function light(game,l,n,age,dur){
  const strength=1.75*(.55+.45*n.v);
  const release=age-(n.ty==='hold'&&n.s===3?dur:Math.min(dur,.45));
  if(release>=.26)return;
  const power=strength*(.52+.48*Math.exp(-age*9))*sm(.26,0,release);
  const lamp=L.glow.value[l];
  if(power<=lamp.w)return;
  game.st.P[l].mouth(mouth);
  mouth.lerp(L.eye.value,.023);
  lamp.set(mouth.x,mouth.y,mouth.z,power);
  L.glowC.value[l].set(...(n.voice?mint:gold));
}

export function drawMelody(game,t,dt){
  const notes=game.notesPlayed;
  if(!notes)return;
  for(let j=notes.length-1;j>=0;j--){
    const {n,t:start,b,dur,short,unison}=notes[j],age=t-start,elapsed=game.bt-b;
    if(age<0)continue;
    if(unison){
      // 合奏只有一個音符，參與的樂手一起亮。磨牙的床不唱音高。
      for(const lane of game.lanes)if(lane.k!=='yao')light(game,lane.i,n,age,dur);
    }else light(game,n.l,n,age,dur);
    if(elapsed>=beats){
      if(n.ty!=='hold'||n.s!==3)notes.splice(j,1);
      continue;
    }
  }
}
