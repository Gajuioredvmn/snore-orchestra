// 看得見的合奏。跟著演奏時鐘，提早點也要等到音響起才發亮。
import {timing,shortAttack} from './phrases.js';
import {T,V} from './gl.js';
import {L} from './people.js';
import {im} from './fx.js';
import {sm} from './rig.js';

const mouth=new T.Vector3();
const tip=document.getElementById('tip');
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

// 同拍的兩個聲部共用橫座標。伴奏符幹朝下，和弦的符頭沿著符幹疊起來。
function backing(n,x,y,u,pulse,a){
  const chord=n.voice==='chord';
  const count=chord?n.tones.length:1;
  const top=chord?-15+3*Math.tanh((n.T-57)/4):-35+6*Math.tanh((n.T-42)/5);
  const s=u*24*(1+pulse*.14);
  if(pulse>.03)im({k:'dot',x,y:y+top*u,s:65*u,a:a*pulse*.75,add:1,c:mint});
  for(let i=0;i<count;i++){
    im({k:'crotchet',x:x-s*7/44,y:y+(top-i*16)*u-s*24/44,s,r:Math.PI,c:mint,a});
  }
}

export function drawMelody(game,t,dt){
  const notes=game.notesPlayed;
  if(!notes)return;
  // 相對於畫面底邊的五線譜。提示和躲藏時讓出畫面。
  const u=2*V.a/(V.S*1000),base=V.Y-1/V.S+108*u;
  const target=game.hand&&!game.watch||tip.classList.contains('on')||(game.st.song===3&&game.st.us)?0:1-(game.hide||0);
  game.staffAlpha=target+((game.staffAlpha??0)-target)*Math.exp(-dt*14);
  const alpha=game.staffAlpha*sm(game.end+1,game.end,t);
  const show=alpha>.01;
  if(show)im({k:'staff',x:V.X,y:base+12*u,s:120*u,a:alpha});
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
    if(!show||(!n.mh&&!n.voice))continue;
    const dx=400-860*elapsed/beats;
    const x=V.X+dx*u,line=base+10*u*Math.sin(dx*.006);
    const pulse=Math.exp(-age*6),a=alpha*sm(beats,beats-.85,elapsed);
    if(n.voice){
      backing(n,x,line,u,pulse,a);
      continue;
    }
    const y=line+u*(game.st.song===4?24+12*Math.tanh((n.T-65)/9):38*Math.tanh((n.T-67)/10));
    const s=u*34*(1+pulse*.45);
    const c=gold;
    if(age<.6)im({k:'dot',x,y,s:76*u,a:a*pulse*.85,add:1,c});
    im({k:short?'quaver':'crotchet',x:x+s*7/44,y:y+s*24/44,s,c,a});
  }
}
