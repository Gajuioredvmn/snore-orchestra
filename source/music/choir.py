"""各關演奏穩定後的伴奏。聲部只從已附的 CC0 鼾聲取樣，不讀取原曲音軌。
在 source 執行 python music/choir.py [關卡編號]。
"""
import sys,json
import numpy as np
from breaths import A,D,SR,song,throat,edge,norm,bp,encode,raw

def render(n):
    s,T=song(n)
    next_in=[0,0]
    events=json.loads((D/f'h{n}.json').read_text())
    if n==4: events=[[b,2 if b<352 else 1 if b<354 else 2.8,m,ch] for b,m,ch in events]
    result=np.zeros((round((T(s['beats'])+.72)*SR),2),dtype='f4')
    rng=np.random.default_rng(57*n)
    def put(x,tm,g,pan):
        i=round((tm+.1)*SR)
        wave=x[:len(result)-i,None]*g
        result[i:i+len(wave)]+=wave*np.sqrt([.5-pan*.5,.5+pan*.5])
    def breath(name,tm,d,g,pan,full=False):
        a,core=raw(name);l=round(d*SR);t=np.arange(l)/SR
        # 保留原始鼾聲的完整起伏。長句用一整口氣，短句用一小聲鼻噴。
        if full:
            x=np.interp(t/d,np.arange(len(a))/len(a),a)
        else:
            x=np.interp((core-.06+t*rng.uniform(.9,1.08))*SR,np.arange(len(a)),a)
        x=norm(bp(x,130 if full else 380,5600))*edge(t,.033 if full else .006,d,min(.12,d*.25))
        put(np.tanh(x*.44)/.39,tm,g,pan)
    for ix,(b,span,bass,ch) in enumerate(events):
        tm=T(b);period=T(b+span)-tm;rel=b/s['beats']
        islast=ix==len(events)-1
        stab=(n==4 and b>=352) or (n==8 and not 60<=b<206) or (n==3 and span<2) or period<.32 or islast
        soft=(n==4 and 192<=b<256) or (n==7 and 84<=b<114)
        amp=(.72 if soft else .93+.15*rel)*(.91+.09*(b%4==0))
        if n==3:amp*=.69+.5*rel
        if n==8 and (b<16 or b>=206):amp*=1.22
        if islast:amp*=1.22
        if n==4 and b%256 in (4,6,10,14) and b<272:amp*=.76
        if n==5 and b>212:amp*=1.12
        # 每一組的首拍有一聲低鼾，回拍由鼻音和口腔共鳴接力。
        low=('deep','pup') if n==4 else [('low','burr'),('rough','low'),('deep','burr'),None,('deep','low'),('hum','low'),('pup','rough'),('burr','deep')][n-1]
        left=ix%2==0
        d=min(1.82,max(.103,period*(.96 if stab else .61 if soft else .56)))
        if bass is not None:
            name=low[ix%2]
            x=throat(name,bass,d,ix+n*573,'bass')
            put(x,tm,.108*amp,-.30 if left else .29)
            if ix%4==0 or (n in (3,7,8) and ix%2==0):
                # 一口較低的喉顫回應重拍，保留沒有定音的顎動。
                breath('burr' if ix%8==0 else 'rasp',tm+.003,min(.32,d*.94),.056*amp,.18 if left else -.20)
        for j,m in enumerate(ch):
            arp=soft and n==7
            off=0 if stab else span*((1+j*.5)/3 if arp else .5)
            at=T(b+off)
            length=min(1.84,(tm+period-at)*(.94 if stab else .58 if not soft else .76))
            if length<.065:continue
            name=('nose','high','hum')[(j+ix)%3]
            x=throat(name,m,length,ix*7+j+137*n,'chord')
            put(x,at+.009*j,amp*(.051 if stab else .043)*(.94 if j else 1.16),(-.44,.36,.08)[j%3])
        if not stab and period>.34:
            half=T(b+span/2)
            breath('nose' if left else 'high',half,min(.225,period*.34),.058*amp,-.17 if left else .26)
        # 每一句都聽得到一口明顯的長鼾，下一句由另一個人接，間隔留白。
        if tm>=next_in[0] and period>.28:
            alt=next_in[1]%6
            name=('deep','nose','low','rasp','pup','hum')[alt]
            if n==4:name=('deep','pup','nose','deep','high','pup')[alt]
            d0=min(len(raw(name)[0])/SR*1.08,max(.75,T(b+4)-tm-.08))
            d0=min(d0,T(s['beats'])-tm)
            breath(name,tm,d0,(.106 if name in ('deep','low','hum') else .080)*amp,(-.47,.44,-.2,.42,.28,-.31)[alt],True)
            next_in[:]=[tm+d0+(.85 if n in (3,4,7,8) else 1.24),next_in[1]+1]
    # 聲音維持近距離的顆粒，僅留很短的房間反射。
    for delay,gain in ((.035,.064),(.058,.033)):
        k=round(delay*SR);result[k:]+=result[:-k,::-1]*gain
    scale=[0,.9,1.15,1.12,1.1,1.26,.8,1.28,.86][n]
    w=.94*np.tanh(result/(.94*scale))
    encode(A/f'choir{n}.mp3',w,128)
    print(n,len(events),'events',round(T(s['beats']),2),'s',round(np.abs(w).max(),3),round(20*np.log10(np.mean(w*w)**.5),1),'dB',flush=True)

if __name__=='__main__':
    for n in map(int,sys.argv[1:] or range(1,9)):
        render(n)
