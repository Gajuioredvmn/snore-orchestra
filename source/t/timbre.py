"""測試打包後的遊戲。用譜面時鐘快轉，監看實際送到 Web Audio 的聲音。"""
from h import B


# 直接檢查送到 Web Audio 的取樣。短句會先把同一個角色的主音和裝飾音
# 接到新緩衝區，再混入較晚進來的和聲。單獨的長音則可直接讀取音庫。
CHECK_VOICE = """
  function checkVoice(x,q,l,late=0){
    const {b:bank,j}=A.TU,sr=bank.b.sampleRate;
    const test=(ok,msg)=>check(ok,msg+' @'+q.b+' 聲部 '+l);
    const group=q.turns||[],lead=j.s[l].find(a=>a[0]===q.T);
    const end=q.ty==='hold'?q.e:q.boundary;
    test(lead&&x&&!x.source.loop&&x.rate===1,'缺少音高、變速或循環播放');
    // 只有同音漸弱的尾巴能越過換鍵。客廳白羊可唱完跨過獨立青羊的長音。
    const sustain=A.TU.n===4&&q.ty==='tap'&&q.md>end-q.t+.001&&q.next>end?
      Math.min(q.next,q.t+q.md+.20):end;
    const release=q.ty==='hold'?0:.036;
    test(x.len>.035&&x.len<=sustain-q.t-late+release+1/sr,'超過收音時間');
    if(x.buffer===bank.b){
      test(!group.length&&!(q.ty==='tap'&&q.mh&&j.res)&&
           Math.abs(x.off-bank.o-lead[1])<1e-5&&x.len<=lead[2]+1/sr,
           '音庫位置不符或快速樂句只剩第一音');
      return;
    }
    test(x.off===0&&x.buffer.sampleRate===sr&&x.buffer.numberOfChannels===(A.TU.n===4?1:2)&&
         Math.abs(x.buffer.duration-x.len)<=1/sr,'臨時聲音片段的起點、長度或聲道不符');
    const data=bank.b.getChannelData(0),out=x.buffer.getChannelData(0).slice();
    if(x.buffer.numberOfChannels===2){
      const r=x.buffer.getChannelData(1);
      for(let i=0;i<out.length;i++)out[i]=(out[i]+r[i])*.5;
    }
    const tones=[q,...group],last=tones.at(-1);
    if(q.reel!=null){
      // 電影院追逐段疊了高八度。左右聲道的聲像已知，獨唱時消掉高音再對照原取樣。
      const length=Math.min(q.line.span,end-q.t-late);
      test(Math.abs(x.len-length)<1/sr,'追逐段音長');
      const L=x.buffer.getChannelData(0),R=x.buffer.getChannelData(1);
      for(const [i,tone] of tones.entries()){
        const at=Math.round((tone.t-q.t)*sr*length/q.line.span);
        const until=tones[i+1]?.t??(q.t+q.line.span);
        const span=Math.min(until-tone.t,i?tone.e-tone.t:q.md)*length/q.line.span;
        const count=Math.floor(span*(span>.30?.99:span<.139?.86:.81)*sr);
        const clip=j.s[q.soloist??l].find(a=>a[0]===tone.T);
        test(clip&&at>=0&&at<L.length,'缺少追逐段取樣 '+tone.b);
        const ref=Math.round((bank.o+clip[1])*sr);
        let dot=0,ref2=0,signal=0;
        for(let k=0;k<Math.min(sr*.018,count)&&at+k<L.length;k++){
          const env=Math.min(1,k/(sr*.004),(count-k)/Math.min(.38*count,.029*sr));
          const a=L[at+k]*1.09-R[at+k]*.91,b=data[ref+k]*env*(.81+.34*(1-k/(sr*.07)));
          dot+=a*b;ref2+=b*b;signal+=a*a
        }
        test(signal>.00001&&Number.isFinite(dot),'追逐段沒有出聲 '+tone.b);
        if(AU.solo==='leads')test(dot/Math.sqrt(signal*ref2)>.998,'追逐段主音偏離原聲 '+tone.b)
      }
      return
    }
    const room=end-q.t,span=q.line.span;
    const scale=Math.min(1,(room-late)/(q.harmony?Math.min(.74,room):span));
    const stop=span>room?span-late:span*scale;
    const decay=q.line.linked?Math.min(.036,stop*.20):0;
    const written=group.length?last.e-q.t:q.md;
    test(span>=Math.min(room,written,last.next-q.t)-.0001,'樂句太短');
    test(span<=Math.min(written+.20,last.next-q.t,sustain-q.t)+.0001,'尾音侵入下一個音');
    test(Math.abs(x.len-stop-decay)<=1/sr,'樂句發聲長度與按鍵不符');
    for(const [i,tone] of tones.entries()){
      const sample=j.s[l].find(a=>a[0]===tone.T);
      test(sample,'找不到原始鼾聲 '+tone.T);
      const at=Math.round((tone.t-q.t)*sr*scale),ref=Math.round((bank.o+sample[1])*sr);
      const next=tones[i+1];
      const seconds=Math.min((next?next.t-tone.t:Infinity)*scale,x.len-at/sr,
                              group.length?(i?tone.e-tone.t:q.md)*scale:Infinity);
      // 第一段在和聲進來之前，第二段涵蓋可聽到音高的持續部分。
      for(const [window,minimum] of [[.007,.998],[.075,.60]]){
        // 連唱時前 14 ms 含上一個音的尾巴，取其後、和聲進入前的乾聲。
        const skip=i?Math.ceil(sr*.014):0;
        const count=Math.floor(sr*Math.min(window,(seconds-skip/sr)*.65));
        let dot=0,signal=0,reference=0;
        for(let j=0;j<count;j++){
          const a=out[at+skip+j],b=data[ref+skip+j];
          dot+=a*b;signal+=a*a;reference+=b*b;
        }
        const similarity=dot/Math.sqrt(signal*reference);
        test(count>40&&similarity>minimum,'第 '+(i+1)+' 音與聲部取樣不符 '+tone.T+' ('+similarity.toFixed(3)+')');
      }
    }
  }
"""

SONG = """async n => {
  const {A, AU, MU, ready, newGame} = __g;
  const check=(ok,msg)=>{if(!ok)throw Error('第'+n+'關 '+msg)};
""" + CHECK_VOICE + """
  A.boot();
  await ready(n);
  const {b,j}=A.TU;
  for(const focus of [false,true]){
    AU.focus=focus;
    await A.loadTune(n);
    check(b===A.TU.b && b===await A.get('live'+n+'.mp3') &&
          j===A.TU.j && j===await A.json('live'+n+'.json'),'音色設定改變了旋律音庫');
  }
  const pulse=await A.get('pulse'+n+'.mp3');
  check(MU.buf.length===1&&MU.buf[0]===pulse,'伴奏只能有無定音的節拍');
  check(MU.curtain===await A.get('curtain'+n+'.mp3')&&MU.curtain.b.duration<2.6,'開場引子錯誤');
  check(AU.rogue===await A.get('runaway.mp3')&&AU.strays===await A.json('runaway.json'),'失控聲音庫錯誤');
  const samples=[b,AU.S,pulse,MU.curtain,AU.rogue];
  check(samples.every(x=>x&&Math.abs(x.o)<.04),'音效定位偏移');
  const bm=newGame(n,false,{}).bm;
  A.play(.1);

  // 記錄實際交給 Web Audio 的片段，檢查音庫位置、速率及音長。
  const proto=AudioBufferSourceNode.prototype,start=proto.start,clips=[];
  proto.start=function(t,offset,dur){
    if(this.buffer!==AU.S.b){
      clips.push({source:this,buffer:this.buffer,off:offset,len:dur,rate:this.playbackRate.value});
    }
    return start.apply(this,arguments)
  };
  const times=[];
  try{
    for(const duo of [false,true]) for(const hard of [false,true]){
      const g=newGame(n,hard,{man:true},duo);
      const mode=(duo?'雙人':'單人')+(hard?'淺眠':'熟睡');
      const test=(ok,msg,q)=>check(ok,mode+' '+msg+(q?' @'+q.b:''));
      const players=g.N.filter(x=>['tap','hold','sw','fl','ges','co'].includes(x.ty));
      const score=g.mel.mel.filter((q,i,a)=>!i||q[0]!==a[i-1][0]);
      // 電影院片頭與預告片借用本關快板，回查來源音高。其餘音仍比對位置及音長。
      const cut=b=>n===7&&[[0,16],[24,40],[48,56],[64,72],[79.5,88],[129,130]].some(([a,z])=>b>=a&&b<z);
      const local=g.mt.filter(q=>!cut(q.b)),written=score.filter(([b])=>!cut(b));
      test(local.length===written.length,'旋律長度');
      for(const q of g.mt.filter(q=>cut(q.b))){
        const raw=score.find(([b])=>b===q.reel);
        test(raw&&q.T===raw[2]&&q.m===raw[2]&&q.e>q.t,'引用快板的音高或音長',q)
      }
      for(const [i,q] of local.entries()){
        const [beat,d,m]=written[i],shift=j.tr.findLast(([x])=>x<=beat)[1];
        test(q.b===beat&&q.m===m&&q.T===m+shift&&q.e===bm.T(beat+d),'音高或音長',q);
      }
      test(!g.auto?.length,'仍有自動接唱的音符');
      for(const [i,q] of g.N.entries()){
        if(q.ty==='rub'||q.ty==='mash'){
          const next=g.N[i+1],rest=q.ty==='rub'?.5:1;
          test(!next||next.b-q.b-q.d>=rest-.001,'換手時間不足',q);
        }
      }
      for(const q of players){
        if(q.voice){
          const h=j.harmony.findLast(x=>x[0]<=q.b);
          if(n!==4){
            test(q.voice==='bass'&&q.m===h[2]&&q.T===h[2]&&j.res[h[2]]&&j.res[h[2]+12],
              '獨立低音與譜面不符',q);
            AU.fake=q.t;clips.length=0;g.sing(q);
            const x=clips[0],wave=x?.buffer?.getChannelData(0);
            test(clips.length===1&&x.rate===1&&x.len<=q.boundary-q.t&&wave.some(v=>Math.abs(v)>.04),
              '沒有聽到獨立低音或侵入下一拍',q);
            const start=Math.round((b.o+j.res[q.T][0])*b.b.sampleRate);
            test(wave.subarray(0,Math.floor(.022*b.b.sampleRate)).every((v,i)=>v===b.b.getChannelData(0)[start+i]),
              '低音不是原來的打呼取樣',q);
            continue;
          }
          test(n===4&&q.ty==='tap'&&!q.mh&&!q.turns&&q.T===q.m&&
               q.T===(q.voice==='bass'?h[2]:h[3].at(-1)),'伴奏音高',q);
          const other=g.N.find(x=>x!==q&&x.t===q.t);
          test(!other||other.leadOnly&&other.mh&&!other.voice,'青羊和主旋律未分開',q);
          test(q.boundary===(g.N.find(a=>a.t>q.t+.002)?.t??Infinity),'伴奏收音位置',q);
          const family=j.family[q.l];
          test(q.tones.every(m=>family[m]),'缺少伴奏音色',q);
          continue;
        }
        const curr=q.reel!=null?g.mt[q.source]:q.mh?g.mt.find(x=>Math.abs(x.b-q.b)<.13&&q.m===x.m)
                       :g.mt.findLast(x=>x.t<=q.t+.0001);
        const note=curr&&q.t<curr.e?curr:null;
        test(q.T===(note?.T??null),'額外拍點改變旋律或休止',q);
        if(note)test(q.next===note.next&&Math.abs(q.md+q.t-note.e)<1e-6,'換音時間',q);
        if(q.T==null)continue;
        const end=g.N.find(a=>a.t>q.t+.002)?.t??Infinity;
        test(q.boundary===end,'未依下一個不同時刻的操作收音',q);
        if(!q.turns)continue;
        if(q.reel!=null){
          const run=g.mt.filter(a=>a.t>q.t+.001&&a.t<Math.min(end,q.ty==='hold'?q.e:Infinity)-.001);
          test(run.length===q.turns.length&&run.every((x,k)=>x===q.turns[k]),'追逐段漏音或越過下一拍',q);
          continue
        }
        test(q.mh&&(['tap','fl','ges','co','hold'].includes(q.ty)||q.ty==='sw'&&q.k===3&&[7,8].includes(n))&&
             q.turns.length<=(q.ty==='hold'?7:q.ty==='sw'?4:3),'不該帶裝飾音',q);
        const expected=g.mt.filter(a=>a.t>q.t+.003&&a.t<end-.004);
        for(const [k,a] of q.turns.entries()){
          test(a===expected[k]&&a.t<end&&(q.ty==='hold'?a.t<q.e:a.t-q.t<=1.065),'裝飾音跳過旋律或越過下一顆羊',q);
        }
      }
      if(n===4){
        // 新譜拆開連音之後，逐一核對主旋律的所有起音、音高、順序與音庫。
        const sung=players.filter(q=>q.mh).flatMap(q=>[q,...(q.turns||[])]);
        test(sung.length===g.mt.length,'主音遺漏或重複');
        for(const [i,q] of sung.entries()){
          const target=g.mt[i];
          test(q.b===target.b&&q.T===target.T,'手動接唱沒有保留原譜',q);
          test(Object.values(j.s).every(voice=>voice.some(([m])=>m===q.T)),'缺少主音取樣',q);
        }
      }
      const taps=players.filter(q=>q.ty==='tap'&&q.mh);
      const plain=taps.find(q=>!q.turns),groups=taps.filter(q=>q.turns);
      test(plain&&groups.length>=3,'缺少單音或快速樂句');
      const fastest=groups.reduce((a,b)=>a.boundary-a.t<b.boundary-b.t?a:b);
      const fullest=groups.reduce((a,b)=>a.turns.length>b.turns.length?a:b);
      const examples=new Set([taps[0],plain,groups[0],groups[groups.length>>1],groups.at(-1),fastest,fullest,
        ...players.filter(q=>q.ty==='hold'&&q.turns||q.ty==='tap'&&q.mh&&q.md>.78)]);
      for(const tap of examples){
        for(const late of tap===fastest?[0,g.W.g-.001]:[0]){
          // 主旋律波形驗證剔除同時發聲的低音。完整混音與各部的相加另行比對。
          AU.solo='leads';
          AU.fake=tap.t+late;clips.length=0;
          g.sing(tap);
          test(clips.length===1,'一次點擊啟動多個音源或沒有發聲',tap);
          checkVoice(clips[0],tap,tap.l,late);
          AU.solo=null;
        }
      }

      if(n!==4){
        // 逐聲道驗證實際點擊的混音等於主音加應答，左右聲部確實不同。
        let spatial=0,heard=0;
        for(const q of examples){
          const take=solo=>{
            AU.fake=q.t;AU.solo=solo;clips.length=0;
            g.sing(q);AU.solo=null;
            return clips[0]?.buffer
          };
          const mixed=take(null),single=take('leads'),layers=take('parts');
          test(mixed?.numberOfChannels===2&&single.length===mixed.length&&layers.length===mixed.length,
              '主唱與和聲長度不同',q);
          let delta=0,total=0;
          for(let k=0;k<2;k++){
            const x=mixed.getChannelData(k),a=single.getChannelData(k),y=layers.getChannelData(k);
            const z=layers.getChannelData(1-k);
            for(let i=0;i<x.length;i++){
              delta=Math.max(delta,Math.abs(x[i]-a[i]-y[i]));
              total+=y[i]*y[i];spatial+=Math.abs(y[i]-z[i])
            }
          }
          test(delta<.00001,'混音有未預期的聲音',q);
          if(total>.0001*mixed.length)heard++;
        }
        test(heard>=3&&spatial>1,'缺少不同方位的和聲');
      }
      if(n===4){
        function sing(q,solo){
          AU.fake=q.t;AU.solo=solo;clips.length=0;
          g.sing(q);AU.solo=null;
          return clips[0]?.buffer
        }
        const examples=[0,14,16,18,54,160,197,204,209,220,229,236,241,249,272,304,336];
        const energy=x=>x.reduce((s,v)=>s+v*v,0)/x.length;
        for(const q of players.filter(q=>q.ty==='tap'&&examples.includes(q.b)&&q.T!=null)){
          const joint=sing(q,null),single=sing(q,'leads'),accompaniment=sing(q,'parts');
          const mix=joint?.getChannelData(0),lead=single?.getChannelData(0),part=accompaniment?.getChannelData(0);
          test(mix&&energy(mix)>.0004,'合奏沒有聲音',q);
          if(q.mh&&q.md>q.boundary-q.t+.01&&q.next>q.boundary){
            const sr=b.b.sampleRate,at=Math.round((q.boundary-q.t+.03)*sr);
            const tail=lead.subarray(at,at+Math.round(.1*sr));
            test(tail.length>=sr*.08&&energy(tail)>.0004,'獨立的低音鍵截斷了主音',q);
          }
          if(q.voice)test(!lead&&part&&energy(part)>.0004,'伴奏羊唱了旋律或沒有聲音',q);
          if(q.leadOnly)test(!part&&lead,'白羊擅自補唱同拍的伴奏',q);
          if(!q.voice&&!q.leadOnly)test(lead&&part,'單按沒有合成伴奏',q);
          for(let ch=0;ch<joint.numberOfChannels;ch++){
            const scale=joint.numberOfChannels===2?Math.SQRT1_2:1;
            const y=accompaniment?.getChannelData(ch),x=joint.getChannelData(ch);
            const error=x.reduce((e,v,k)=>Math.max(e,Math.abs(v-scale*(lead?.[k]||0)-(y?.[k]||0))),0);
            test(error<.00001,'合奏波形與兩聲部不符',q);
          }
        }
      }
      // 休止時只能用不帶音高的氣聲，放手或連點也一樣。
      const rest=players.find(q=>q.T==null)??{t:-1,T:null};
      AU.fake=rest.t; clips.length=0;
      g.part(rest,0,1);g.respond(0,rest.t,1,.2);
      A.tune(0,g.mt[0].T,{gap:.02});
      test(clips.length===3&&clips.every(x=>x.buffer===b.b&&Math.abs(x.off-b.o-j.air[0][0])<1e-5&&
            x.rate===1&&x.len>0&&x.len<=j.air[0][1]),'休止出現有音高的聲音',rest);

      // 略過人物繪圖，保留雙人合奏和揮拍的實際發聲路徑。
      const singers=g.lanes.filter(l=>l.k!=='yao');
      const P=g.lanes.map(()=>({puff(){}}));
      g.st={...g.st,P,all:P};g.word=()=>{};g.coAt=()=>[0,0];
      for(const ty of ['co','ges']){
        if(ty==='co'?!duo:n!==5)continue;
        const q=players.filter(x=>x.ty===ty&&x.T!=null).sort((a,b)=>(a.next-a.t)-(b.next-b.t))[0];
        test(q&&Number.isFinite(q.next),'沒有可測的合奏 '+ty);
        AU.fake=g.t=q.t; clips.length=0;AU.solo='leads';
        if(ty==='co'){g.coTap(q,0,q.t);g.coTap(q,1,q.t)}
        else g.st.onGes(g,q);
        test(clips.length===singers.length,'合奏人數 '+ty,q);
        singers.forEach(({i},k)=>checkVoice(clips[k],q,i));AU.solo=null;
      }
      times.push(players.length);
    }
  }finally{proto.start=start;AU.fake=null;A.stop()}
  return times
}"""


SESSION = """async n => {
  const {A,AU,MU,newGame,enter}=__g;
  const check=(ok,msg)=>{if(!ok)throw Error('第'+n+'關 '+msg)};
""" + CHECK_VOICE + """
  await enter(n);
  await AU.ctx.resume();
  // 不依賴音量來判斷有沒有放原曲。記錄真正啟動的來源、切片和輸出端。
  const node=AudioNode.prototype,connect=node.connect,edges=new WeakMap();
  const src=AudioBufferSourceNode.prototype,start=src.start,stop=src.stop;
  const clips=[],stopped=new Set();
  node.connect=function(dest){edges.set(this,dest);return connect.apply(this,arguments)};
  src.start=function(t,off,len){
    let bus=this;
    for(let i=0;i<4&&bus&&!([AU.mus,AU.sn,AU.loose,AU.sfx,AU.vo].includes(bus));i++)bus=edges.get(bus);
    clips.push({source:this,buffer:this.buffer,t,off,len,bus,rate:this.playbackRate.value});
    return start.apply(this,arguments)
  };
  src.stop=function(){stopped.add(this);return stop.apply(this,arguments)};
  const pulse=MU.buf[0];
  const isPulse=x=>x?.buffer===pulse.b&&x.bus===AU.mus&&x.rate===1&&
    Math.abs(x.off-pulse.o-.1)<1e-6&&x.t===MU.t0&&!x.source.loop;
  const roleClip=(x,k)=>x?.bus===AU.loose&&x.buffer===AU.rogue.b&&
    AU.strays[k].clips.some(([o,d])=>Math.abs(x.off-AU.rogue.o-o)<1e-6&&Math.abs(x.len-d)<1e-6);
  const game=(duo=false)=>{
    const g=newGame(n,false,{man:true},duo);
    g.run=true;
    g.ev=[]; // 略過過場及提示，保留判定、動作和發聲。
    return g
  };
  const tick=(g,t)=>{AU.fake=t;g.update(1/60)};
  try{
    // 隔離場景打擊與切句。t/room.py 另驗證開啟場景時的聲道和時序。
    AU.vol.scene=0;
    const g=game(),bm=g.bm;
    A.present();
    const card=clips.pop();
    check(card?.buffer===MU.curtain.b&&card.len<=2.24&&card.bus===AU.mus,'標題卡引子不符');
    A.play(.5-bm.T(-4));
    A.present();
    check(stopped.has(card.source)&&!MU.card,'引子未停止或演奏中再次啟動');
    check(clips.length===1&&isPulse(clips[0])&&MU.L.length===1&&MU.L[0].s===clips[0].source,
          '遊戲啟動了節拍之外的音軌或起點不對');
    check(clips[0].len>=g.end,'節拍過早結束');
    const original=clips.pop().source;
    A.countIn(bm);
    check(clips.length===4&&clips.every((x,i)=>x.bus===AU.sfx&&x.buffer===AU.S.b&&
          Math.abs(x.off-AU.S.o-AU.Sj.tick[0])<1e-6&&Math.abs(x.t-MU.t0-bm.T(i-4))<.001),'倒數未對齊');
    const ticks=clips.splice(0);
    const t0=MU.t0;
    await A.pause(true);
    const frozen=AU.ctx.currentTime;
    await new Promise(r=>setTimeout(r,35));
    check(AU.ctx.state==='suspended'&&AU.ctx.currentTime===frozen,'暫停時音訊時鐘仍在走');
    await A.pause(false);
    check(AU.ctx.state==='running'&&MU.t0===t0&&clips.length===0&&!stopped.has(original),
          '恢復演奏時重播或切斷了節拍');

    // 沒有輸入時，譜上未交給玩家的旋律也不能自行啟動。
    // 先走完未輸入的開頭，觀察真正的超時判定。
    const first=g.N[0];
    tick(g,first.t-.05);
    check(!clips.length,'未點擊就有旋律');
    tick(g,first.t+g.hitWindow+.005);
    check(!g.cM&&!clips.length,'觸控事件尚在排隊時就觸發漏拍聲');
    tick(g,first.t+g.hitWindow+g.queueGrace+.005);
    check(g.cM>0&&clips.length>0&&clips.every(x=>x.bus===AU.loose&&x.buffer===AU.rogue.b),
          '錯過開頭時唱出了旋律或沒有失控');
    // 排除判定事件，在每一個旋律起點檢查是否還會自動接唱。
    const idle=game();
    for(const q of idle.N)q.s=1;
    clips.length=0;
    for(const q of idle.mt)tick(idle,q.t);
    check(!clips.length&&!idle.notesPlayed?.length,'空拍有自動發聲或記譜');

    // 只按第一隻羊。全部起音須早於下一隻羊，僅允許上一音漸弱。
    // 放過下一隻羊，只能聽見牠所屬角色的失控鼾聲。
    const one=game();
    const key=one.N.find(q=>q.ty==='tap'&&q.turns&&!one.lit(q.t,q.l)&&
      one.N.some(a=>a.t===q.boundary&&a.ty==='tap'));
    check(key,'找不到連音之後可漏拍的片段');
    const skipped=one.N.find(a=>a.t===key.boundary&&a.ty==='tap');
    for(const q of one.N)if(q!==key&&q!==skipped)q.s=1;
    one.laneAt=()=>key.l;
    tick(one,key.t);
    check(!clips.length,'連音在按鍵前自行起唱');
    one.down(1,0,0,0);
    one.up(1,0);
    check(key.s===1&&clips.length===1&&clips[0].bus===AU.sn,'單次命中沒有只唱一口');
    checkVoice(clips[0],key,key.l);
    check(one.notesPlayed.length===1+key.turns.length&&one.notesPlayed.every(x=>x.t<skipped.t),
          '五線譜上的連音數量或時間錯誤');
    for(const x of key.turns)tick(one,x.t);
    tick(one,skipped.t);
    check(!skipped.s&&clips.length===1,'下一拍尚未評分就自動接唱');
    tick(one,skipped.t+one.hitWindow+one.queueGrace+.005);
    check(skipped.s===2&&clips.length===2&&roleClip(clips[1],one.lanes[skipped.l].k),
          '連音跨過漏拍或下一拍漏按卻沒有失控');

    // 長音提前放開要立即截斷，不能再發出下一顆定音鼾聲。
    const held=game();
    const hold=held.N.find(q=>q.ty==='hold'&&q.mh&&q.e-q.t>.4&&!held.lit(q.t,q.l));
    if(hold){
      for(const q of held.N)if(q!==hold)q.s=1;
      clips.length=0;
      held.laneAt=()=>hold.l;
      AU.fake=held.t=hold.t;
      held.down(2,0,0,0);
      check(hold.s===3&&clips.length===1&&clips[0].bus===AU.sn,'長音沒有起唱');
      checkVoice(clips[0],hold,hold.l);
      AU.fake=held.t=hold.t+(hold.e-hold.t)*.65;
      held.up(2,0);
      check(hold.s===1&&stopped.has(clips[0].source)&&clips.length===1,
            '放開後沒有截斷長音或多唱一顆音');
    }

    // 在實際轉音前 15 ms 放開，取消後續音符和五線譜提示。
    const releaseTest=game(),bend=releaseTest.N.find(q=>q.ty==='hold'&&q.turns);
    if(bend){
      clips.length=0;
      releaseTest.laneAt=()=>bend.l;
      AU.fake=releaseTest.t=bend.t;
      releaseTest.down(3,0,0,0);
      check(bend.s===3&&releaseTest.notesPlayed.length>1&&clips.length===1,'長按連音沒有起唱');
      const snd=clips[0].source;
      AU.fake=releaseTest.t=bend.turns[0].t-.015;
      releaseTest.up(3,0);
      check(stopped.has(snd)&&releaseTest.notesPlayed.length===1&&
            clips.filter(c=>c.bus===AU.sn).length===1,'鬆手後留下轉音或音符提示');
    }
    // 每條軌道實際漏掉一個拍點。只可啟動該角色的原始呼吸。
    const roles=[];
    for(const {i,k} of g.lanes){
      const miss=game(),q=miss.lanes[i].a[0];
      check(q&&AU.strays[k]?.clips.length>1,'角色缺少失控音效 '+k);
      if(k==='dog')check(AU.strays[k].voice==='pup','狗使用了人聲');
      for(const a of miss.N)if(a!==q)a.s=1;
      clips.length=0;
      tick(miss,miss.deadline(q)+miss.queueGrace+.005);
      check(q.s===2&&clips.length===1&&roleClip(clips[0],k),'漏拍聲部或輸出錯誤 '+k);
      const loose=clips[0];
      tick(miss,q.t+.31);
      check(clips.length===1,'同一拍重複失控 '+k);
      // 同一人再漏拍，應換另一個片段，不可疊加舊聲音。
      miss.lose({...q,strayed:undefined},i,1);
      check(clips.length===2&&roleClip(clips[1],k)&&clips[1].off!==loose.off&&
            stopped.has(loose.source),'連續漏拍重播舊聲 '+k);
      if(k!=='yao'){
        const tap=miss.lanes[i].a.find(a=>a.ty==='tap'&&a.mh);
        AU.fake=tap.t;
        AU.solo='leads';
        miss.sing(tap);AU.solo=null;
        check(clips.length===3&&clips[2].bus===AU.sn&&
              stopped.has(clips[1].source)&&!miss.strays.has(i),'重新點中仍有失控聲 '+k);
        checkVoice(clips[2],tap,i);
      }
      roles.push(k)
    }
    if(n===4)check(roles.includes('dog'),'未測到狗的漏拍');

    // 即使姊姊的長音漏掉，下一拍也能點爸爸的低鼾，再讓狗狗接回旋律。
    if(n===4)for(const beat of [193,225]){
      const family=game();
      const [hold,bass,dog]=family.N.filter(x=>x.b>=beat&&x.b<=beat+2);
      for(const q of family.N)if(q.b<beat)q.s=1;
      clips.length=0;
      tick(family,hold.t+family.hitWindow+family.queueGrace+.005);
      check(family.cM===1&&family.unruly===1&&clips.length===1&&roleClip(clips[0],'jie'),
            '漏長音多播了旋律或其他角色 @'+beat);
      check(bass.t-hold.t<.33&&bass.voice==='bass'&&bass.l===0&&dog.l===3&&dog.mh,'沒有接唱 @'+beat);
      for(const q of [bass,dog]){
        clips.length=0;
        family.laneAt=()=>q.l;
        AU.fake=family.t=q.t;
        family.down(17,0,0,0);
        family.up(17,0);
        // 漏拍留下的失控鼾聲會在下一個成功鍵上被模仿一次。
        const echo=clips.filter(c=>c.bus===AU.sn&&c.buffer===AU.rogue.b);
        check(echo.length===(q===bass?1:0)&&echo.every(c=>c.len/c.rate<=.1851),'模仿聲次數或長度 @'+q.b);
        const sung=clips.filter(c=>c.bus===AU.sn&&c.buffer!==AU.rogue.b);
        check(q.s===1&&sung.length===1&&sung[0].len>.12&&sung[0].len<=q.boundary-q.t+(q.voice?0:.036)+.0001,
              '接唱無聲或越過下一拍 @'+q.b);
      }
      check(family.cM===1&&family.cP===2&&family.combo===2,'漏拍後未重新累積連擊');
    }

    // 雙人合奏一側漏拍，只讓那一側回應，兩邊漏拍則各一聲。
    for(const partial of [false,true]){
      const d=game(true),q=d.other.find(a=>a.ty==='co'&&a.t>0);
      check(q,'沒有雙人合奏');
      for(const a of d.N)if(a!==q)a.s=1;
      clips.length=0;
      if(partial)d.coTap(q,0,q.t);
      tick(d,d.deadline(q)+d.queueGrace+.005);
      const sides=partial?[1]:[0,1];
      check(clips.length===sides.length&&sides.every(side=>d.lanes.some(l=>
        d.who(l.i,q.t)===side&&l.k!=='yao'&&clips.some(x=>roleClip(x,l.k)))),
        '雙人漏拍分配錯誤或有多餘的旋律');
    }

    const loose=clips[0].source;
    // 客廳的小插曲只對命中的按鍵回話，不因走到該拍自動播放。
    if(n===4){
      const tv=game(),home=A.TU.j.home;
      const cues=[[6,'cry0'],[8,'1'],[10,'2'],[12,'3'],[14,'4'],
        [40,'news0'],[44,'news1'],[54,'cry1'],[204,'cry2']];
      for(const [b,k] of cues){
        clips.length=0;
        for(const q of tv.N.filter(q=>q.b===b)){
          AU.fake=tv.t=q.t;
          tv.st.onHit(tv,q,'P')
        }
        const [off,d]=home[k];
        check(clips.length===1&&clips[0].bus===AU.vo&&clips[0].buffer===A.TU.b.b&&
              Math.abs(clips[0].off-off-A.TU.b.o)<1e-6&&
              Math.abs(clips[0].len-d)<1e-6,'電視或莫哭的回應不符 '+k);
        if(b>=8&&b<=14)check(tv.broadcast.value===+k,'報數畫面不符');
        if(b===40)check(tv.broadcast.kind==='news','未顯示新聞');
        clips.length=0;
      }
      const quiet=game();
      quiet.st.onHit(quiet,quiet.N.find(q=>q.b===44),'P');
      check(!clips.length,'漏了前半句還自動播出新聞後半句');
      const saved=AU.vol.vo;
      AU.vol.vo=0;
      quiet.st.onHit(quiet,quiet.N.find(q=>q.b===6),'P');
      AU.vol.vo=saved;
      check(!clips.length,'關閉說話音量後仍有插話');
    }
    if(n===3||n===5){
      const test=game(),r=test.N.find(q=>q.ty==='rub');
      test.laneAt=()=>r.l;
      clips.length=0;AU.fake=test.t=r.t;
      test.down(77,100,300,0);
      check(r.s===3&&!clips.length,'沒搓動時就出聲');
      const move=(x,t)=>{AU.fake=test.t=r.t+t;test.move(77,x,300,0)};
      move(145,.065);
      const grit=clips[0],note=clips[1];
      check(clips.length===2&&grit.bus===AU.sfx&&grit.buffer===AU.grit.b&&
        note.bus===AU.sn&&note.buffer.numberOfChannels===2,'搓動缺少齒擦或接唱');
      move(145,.10);move(145,.13);
      check(clips.length===2,'按住不動自動發聲');
      move(60,.16);
      check(clips.length===3&&clips[2].buffer===AU.grit.b&&grit.off!==clips[2].off&&
            stopped.has(grit.source),'換向沒有換聲或重唱');
      test.up(77,0);
      check(stopped.has(note.source)&&stopped.has(clips[2].source),'放手仍有磨牙聲');
    }
    // 第三關的原聲與鼾聲走不同的聲道，空手不放巡房或夢話。
    if(n===3){
      await A.loadVoice('3');
      const story=await __story(),barracks=game(),ui=story.UI(n);
      clips.length=0;
      AU.fake=barracks.t=1;
      ui.say('yan_q3','yan');ui.zz(1);
      check(!clips.length,'未演奏已播放巡房或夢話');
      barracks.lastPlayed=1;
      ui.say('yan_q3','yan');ui.zz(1);
      const match=(c,id)=>{
        const v=AU.V.L[id],bank=AU.v_3;
        return c?.buffer===bank.b&&c.bus===AU.vo&&c.rate===1&&
               Math.abs(c.off-bank.o-v.o)<1e-5&&Math.abs(c.len-v.d)<1e-5
      };
      check(clips.length===2&&match(clips[0],'yan_q3')&&
            Object.keys(AU.V.L).some(k=>k.startsWith('meng_z')&&match(clips[1],k)),
            '班長或夢話未使用原始聲音');
      const saved=AU.vol.vo;
      AU.vol.vo=0;
      ui.say('yan_q1','yan');ui.zz(1);
      AU.vol.vo=saved;
      check(clips.length===2,'靜音後仍播放巡房或夢話');
    }
    // 重玩時清掉前一局的倒數、失控聲和已排程的定音片段。
    const hit=A.tune(0,g.mt[0].T,{when:AU.ctx.currentTime+1,dur:.25});
    clips.length=0;
    A.play(.1);
    check([original,loose,hit.s,...ticks.map(t=>t.source)].every(s=>stopped.has(s)),
          '重玩未清除上局聲音');
    check(clips.length===1&&isPulse(clips[0])&&clips[0].source!==original,'重玩沒有從第一拍開始');
    A.stop();
    check(!MU.on&&!MU.L.length&&stopped.has(clips[0].source),'離場後仍有節拍');
    return roles
  }finally{
    AU.vol.scene=1;node.connect=connect;src.start=start;src.stop=stop;
    AU.fake=null;A.stop()
  }
}"""


def check():
    b = B(port=8195)
    try:
        for song in range(1, 9):
            print(song, '玩家音符數', b.js(SONG, song), flush=True)
            print(song, '節拍、漏拍、暫停與重玩通過', b.js(SESSION, song), flush=True)
        b.pg.route('**/live2.mp3*', lambda r: r.fulfill(status=404))
        b.pg.route('**/live3.json*', lambda r: r.fulfill(status=404))
        b.js("""async () => {
          const {A, AU}=__g;
          delete AU.J['live3.json'];
          for(const n of [2,3]){
            await A.loadTune(n);
            if(A.TU.b!==await A.get('t'+n+'.mp3')||!A.TU.j.s)throw Error('載不到時沒有切換備用音庫');
            if(A.air(0)||!A.tune(0,null)?.rest)throw Error('備用音庫在休止時加了音高');
            if(!A.tune(0,A.TU.j.s[0][0][0])?.s)throw Error('備用音庫無法發聲');
          }
        }""")
        errors = [e for e in b.err if e.startswith('PAGE ')]
        assert not errors, errors
        print('音庫備援通過')
    finally:
        b.end()


if __name__ == '__main__':
    check()
