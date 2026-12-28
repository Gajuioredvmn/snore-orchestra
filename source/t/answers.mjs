import fs from 'node:fs'
const read = s => JSON.parse(fs.readFileSync(s,'utf-8'))
const code = fs.readFileSync('src/answers.js','utf-8');
const {responseBank,shade}=await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'))
const sr=22050, roleMap=read('../a/inst.json')
const raw=new Float32Array(180*sr); for(let i=0;i<raw.length;i++) raw[i]=(i%255-127)/127;
const b={b:{sampleRate:sr,getChannelData:()=>raw},o:0}
for(let n=1;n<=8;n++){
 const j=read('../a/live'+n+'.json'), fake={I:roleMap}, tune={n,b,j};
 await responseBank(n,async ([name])=>fake['i_'+name]=b)
 const m=read('../a/m'+n+'.json'), counts={first:0,last:0,sergeant:0}
 let left=new Float32Array(2*sr),right=left.slice()
 for(let [i,[beat,d,midi]] of m.mel.entries()){
  let q={b:beat,T:midi+j.tr[0][1]},begin=.01,span=Math.max(.12,Math.min(.78,.5*d))
  left.fill(0);right.fill(0);
  shade(fake,tune,q,i%Object.keys(j.s).length,begin,span,1,left,right)
  for(let v of [left,right]) if(!v.every(Number.isFinite)||v.subarray(0,sr*begin).some(Boolean)||v.subarray(Math.ceil((begin+span)*sr)+1).some(Boolean))throw new Error(n+' at '+beat)
  if(left.some(Boolean)) counts[beat>.84*m.beats?'last':'first']++
  if(n===3){
   left.fill(0);shade({...fake,i_yan:null},tune,q,i%4,begin,span,1,left,null)
   let ch=left.slice();left.fill(0);shade(fake,tune,q,i%4,begin,span,1,left,null)
   if(left.some((v,k)=>v!==ch[k])){
    if(![190,192,196,198].includes(beat))throw new Error('unexpected sergeant at '+beat)
    counts.sergeant++
   }
  }
 }
 if(!counts.first||!counts.last||n===3&&counts.sergeant!==4) throw new Error(n+' response not found')
 console.log(n,counts)
}
