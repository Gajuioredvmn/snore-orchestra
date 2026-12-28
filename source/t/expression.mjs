// 在 source 執行 node t/expression.mjs。用相同的鼾聲輸入隔離角色音色與音量的改變。
import assert from 'node:assert/strict';
import fs from 'node:fs';
const load = async file => import('data:text/javascript;base64,' + fs.readFileSync('src/' + file + '.js').toString('base64'));
const read = file => JSON.parse(fs.readFileSync('../a/' + file + '.json','utf8'));
const {arc, distance, colour} = await load('expression');
const {responseBank, shade, rally} = await load('answers');
const rate = 22050;
const pcm = Float32Array.from({length:rate*32},(_,i)=>.22*Math.sin(i*.076)+.09*Math.cos(i*.53));
const bank = { b:{sampleRate:rate,getChannelData:()=>pcm},o:0 };
const cameos = {
  3:['yan',184,190,0],
  4:['cai',48,56,1],
  6:['jing',86,91,1],
  8:['mian',250,256,1],
};
for (let n=1;n<=8;n++){
  const j = read('live'+n), tune = {n,j,b:bank};
  const {beats} = read('m'+n);
  assert(arc(n,beats) > 1.72*arc(n,0), '強弱落差不足');
  assert(distance(n,beats) > distance(n,0));
  for(let b=0;b<=beats;b+=.25){
    assert(arc(n,b) > .55 && arc(n,b) < 1.36);
    assert(Math.abs(arc(n,b+.25)-arc(n,b)) < .06);
  }
  for (const lane of Object.keys(j.s)){
    const take = focus => colour(n,Number(lane),{b:beats-4},pcm,0,rate/2,rate,focus);
    const loud = take(true),soft = take(false);
    assert(loud.every(Number.isFinite));
    const lead = Math.floor(rate*.023);
    assert.deepEqual(loud.subarray(0,lead),pcm.subarray(0,lead),'起音遭到修改');
    assert(loud.some((x,i)=>Math.abs(x-soft[i])>.015),'輕聲和奔放沒有分別');
  }
  if (n===6) {
    assert(arc(n,45)<arc(n,42)*.75 && arc(n,53)<arc(n,50)*.75,'館員噓聲未收斂');
  }
  const au={I:read('inst'),focus:true};
  await responseBank(n,async ([k])=>au['i_'+k]=bank);
  assert(Object.keys(au).filter(k=>k.startsWith('i_')).length<=9,'超過手機音庫上限');
  const compare=(role,b,lane=0)=>{
    assert(au['i_'+role]);
    const q={b,T:j.s[lane][0][0]};
    const out = new Float32Array(rate), dry = out.slice();
    shade(au,tune,q,lane,.1,.4,1,out,null);
    shade({...au,['i_'+role]:null},tune,q,lane,.1,.4,1,dry,null);
    return out.some((v,k)=>v!==dry[k]);
  };
  if (cameos[n]) {
    const [role,earlier,beat,lane] = cameos[n];
    assert.equal(compare(role,earlier,lane),false,role+' 提前入場');
    assert.equal(compare(role,beat,lane),true,role+' 缺少應答');
  }
  if(n===2){
    // 隧道反射只用這一口的原聲，第 104 拍車窗亮了就不再回送。
    for(const beat of [76,80,104]){
      const q={b:beat,T:j.s[0][0][0]}, out=new Float32Array(rate), dry=out.slice();
      shade(au,tune,q,0,0,.38,1,out,null);
      shade(au,{...tune,j:{...j,s:{0:[]}}},q,0,0,.38,1,dry,null);
      const first=out.findIndex((v,k)=>v!==dry[k]);
      if(beat===104)assert.equal(first,-1,'出隧道還有回聲');
      else assert(first>=rate*.113&&first<rate*.12,'隧道反射時間不符');
    }
  }
  if(n===5||n===8){
    const guests=n===5 ? {ba:37,xia:68,dog:140,ma:134}
                       : {fan:18,cai:34,meng:52.5,jie:64,tong:80,mi:96};
    for(const [role,b] of Object.entries(guests)){
      assert(!compare(role,n===5?4:2),role+' 開頭搶唱');
      assert(compare(role,b),role+' 缺少客串');
    }
  }
  // 每一級在快速連音都守住這一鍵。只測連擊聲部，保留主音前 22 ms。
  const q={b:n===8?.5:4,T:j.s[0][0][0],ty:'tap'};
  for(const combo of [20,50,80,100,150]){
    for(const span of [.095,.28,.9]){
      const left=new Float32Array(rate),right=left.slice(),begin=.052;
      rally(au,tune,combo,q,q,0,begin,span,1,left,right);
      for(const v of [left,right]){
        assert(v.every(Number.isFinite));
        assert(!v.subarray(0,Math.floor(rate*(begin+.022))).some(Boolean),'應答搶先');
        assert(!v.subarray(Math.ceil(rate*(begin+span))+1).some(Boolean),'應答跨鍵');
      }
      if(n===3){
        const muted=new Float32Array(rate);
        rally({...au,i_yan:null},tune,combo,q,q,0,begin,span,1,muted,new Float32Array(rate));
        assert.deepEqual(left,muted,'班長參與連擊獎勵');
      }
    }
  }
  console.log('第 '+n+' 關強弱、音色與客串檢查通過');
}
