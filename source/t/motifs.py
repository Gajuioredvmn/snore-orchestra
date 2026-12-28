"""用遊戲實際載入的單人熟睡譜與各關樂曲比對，防止慢速譜刪掉主題的短音。"""
from h import B

# 用各關譜內的拍數定位。第七關採疾馳段。
PHRASES = [(4,20), (8,20), (4,20), (16,48), (4,20), (8.5,16), (130,146), (.5,16)]
COVERAGE = """async ([n,lo,hi])=>{
  const {ready,A,newGame}=__g;
  A.boot();
  await ready(n);
  const g=newGame(n,false,{man:true});
  const playable=g.N.filter(x=>x.mh&&['tap','hold','fl','sw','ges','co'].includes(x.ty));
  const all=playable.flatMap(p=>[p,...(p.turns||[])]);
  const source=g.mel.mel.filter(([b],i,a)=>b>=lo&&b<hi&&(!i||b!==a[i-1][0]));
  const missing=source.filter(([b,d,m])=>!all.some(x=>Math.abs(x.b-b)<.003&&x.T===m+A.TU.tr(b)));
  const cues=new Set(playable.filter(q=>q.b>=lo&&q.b<hi).map(q=>q.b)).size;
  return [cues,source.length,missing.map(([b])=>b)];
}"""

if __name__=='__main__':
    b=B(port=8198)
    try:
        failed=[]
        for n,(lo,hi) in enumerate(PHRASES,1):
            count,total,lost=b.js(COVERAGE,[n,lo,hi])
            print(n,'按鍵時點',count,'譜面涵蓋',total-len(lost),'/',total,'遺漏',lost,flush=True)
            if lost or not total or not count:
                failed.append(n)
        assert not failed, failed
    finally:
        b.end()
