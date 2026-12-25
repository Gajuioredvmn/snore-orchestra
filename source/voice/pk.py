# 挑最好的一次、去頭尾、統一音量、口型軌 → 依關卡合成一條 mp3
import json,numpy as np,soundfile as sf,os,sys,subprocess,re; sys.path.insert(0,'/home/claude/snore/voice'); import lines
from scipy.signal import butter,sosfilt,resample_poly
SR=44100; W='/home/claude/vo/out/'; O='/home/claude/snore/dist/a/'
J=json.load(open(W+'log.json')); L=lines.load(); miss=[]
G={'1':lambda i:i.startswith(('me_p','me_t','me_a','fan_','zhen_','xia_','hut_','news_','nar_title')),'2':lambda i:i.startswith(('me_b','lai_','du_','cai_','ke_','car_')),'3':lambda i:i.startswith(('me_c','hu_','meng_','yao_','fang_','yan_','hu2_')),'4':lambda i:i.startswith(('me_d','ba_','ma_','jie_','lin_','tel_')) and not i.startswith('me_dn'),'5':lambda i:i.startswith(('me_e','me_f')) and not i.startswith('me_fail'),'6':lambda i:bool(re.match(r'(me|ao)_[gh]\d',i)) or i.startswith(('jing_','wen_','bao_','lun_','tong_')),'7':lambda i:bool(re.match(r'(me|ao)_i\d',i)) or i.startswith(('yu_','mi_','lei_','bian_','dan_','nar_v')),'8':lambda i:bool(re.match(r'(me|ao)_j\d',i)) or i.startswith(('hou_','gan_','guo_','liu_','hao_','mian_')),'0':lambda i:True}
EXTRA5=('fan_o2','fan_o3','zhen_o2','xia_o2','cai_o2','yan_o3','news_h2')
def best(k):
    R=J.get(k,{}); ok=[(v['per'],0 if v['ok'] else 1,s) for s,v in R.items()]
    return sorted(ok,key=lambda x:(x[1],x[0]))[0] if ok else None
def proc(k,s,who,tone):
    w,sr=sf.read(W+f'{k}_{s}.wav',dtype='float32'); w=w if w.ndim==1 else w.mean(1)
    if sr!=SR: from math import gcd; g=gcd(sr,SR); w=resample_poly(w,SR//g,sr//g).astype('f4')
    w=sosfilt(butter(2,70/(SR/2),'high',output='sos'),w); h=441; e=np.sqrt(np.convolve(w**2,np.ones(h*2)/(h*2),'same'))[::h]; th=max(e.max()*.035,.0012); on=np.where(e>th)[0]; a=max(0,on[0]*h-int(.05*SR)); b=min(len(w),on[-1]*h+int(.12*SR)); w=w[a:b]; f=int(.012*SR); w[:f]*=np.linspace(0,1,f); w[-f*4:]*=np.linspace(1,0,f*4)
    q=np.sort(np.convolve(w**2,np.ones(4410)/4410,'same'))[-max(1,int(len(w)*.35)):].mean()**.5; tg=.105 if ('氣音' in tone or '小聲' in tone or '含糊' in tone) else .15 if ('大' in tone and ('吼' in tone or '叫' in tone or '喊' in tone)) else .125; w=w/q*tg; w=np.tanh(w/.85)*.85
    n=int(len(w)/SR*25)+1; E=[];R=[]
    for i in range(n):
        x=w[int(i*SR/25):int((i+1)*SR/25)+800]; r=np.sqrt((x**2).mean()) if len(x)>99 else 0; E.append(r)
        if len(x)>256: S=np.abs(np.fft.rfft(x*np.hanning(len(x)))); fr=np.fft.rfftfreq(len(x),1/SR); m=fr<4000; R.append((S[m]*fr[m]).sum()/(S[m].sum()+1e-9))
        else: R.append(900)
    E=np.array(E); E=np.clip(E/(np.percentile(E,92)+1e-9),0,1)**.62; E[E<.12]=0; R=np.clip((1000-np.array(R))/520,0,1)*E; return w.astype('f4'),[round(float(v),2) for p in zip(E,R) for v in p]
done=set(); V={}; tot=0
for g in '123456780':
    X=[np.zeros(int(.1*SR),'f4')]; X[0][int(.05*SR)]=.95; pos=.1
    for x in L:
        k=x['id']; ex=g=='5' and k in EXTRA5
        if (k in done and not ex) or not (G[g](k) or ex): continue
        b=best(k)
        if not b: miss.append(k); done.add(k); continue
        try: w,m=proc(k,b[2],x['who'],x['tone']); key=k
        except Exception as ex: print('壞檔',k,ex); miss.append(k); done.add(k); continue
        if ex: V[k+'@5']=dict(f='5',o=round(pos,4),d=round(len(w)/SR,3),m=m)
        else: V[k]=dict(f=g,o=round(pos,4),d=round(len(w)/SR,3),m=m); done.add(k)
        X+= [w,np.zeros(int(.06*SR),'f4')]; pos+=len(w)/SR+int(.06*SR)/SR
    if len(X)<2: continue
    y=np.concatenate(X); sf.write('/tmp/v.wav',y,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-ac','1','-c:a','libmp3lame','-b:a','64k',O+f'v_{g}.mp3'],check=True); s=os.path.getsize(O+f'v_{g}.mp3'); tot+=s; print(g,round(len(y)/SR,1),'s',s//1024,'KB')
json.dump(dict(L=V),open(O+'vo.json','w'),separators=(',',':')); print('缺',len(miss),miss[:20],'合計',tot//1024,'KB','json',os.path.getsize(O+'vo.json')//1024,'KB')
bad=[(k,best(k)[0]) for k in J if best(k) and (best(k)[0]>.2 or best(k)[1])]; print('聽寫不太像的',bad)
