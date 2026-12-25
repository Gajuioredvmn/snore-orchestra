# 模擬有人完美演奏時，玩家實際會聽到的完整混音： full.py 首 E|H [音檔輸出]
import sys,json,re,subprocess,numpy as np,soundfile as sf
R='/home/claude/snore/'; n=int(sys.argv[1]); hard=sys.argv[2]; SR=44100
js=open(R+'src/defs.js',encoding='utf8').read(); i=js.index(f"{n}:{{set:'s{n}'"); D=js[i:i+1500]; lanes=re.findall(r"'(\w+)'",re.search(r"lanes:\[([^\]]*)\]",D)[1]); tr=re.search(r"tr:\[([^\]]*)\]",js[i:(js.index(f"{n+1}:{{set:'s{n+1}'") if n<8 else len(js))]); tr=[float(x) for x in tr[1].split(',')] if tr else [0]*len(lanes)
sg=json.loads(re.search(r"const SG=(\[[^\]]*\])",open(R+'src/audio.js').read())[1].replace('[.','[0.').replace(',.',',0.'))[n]
RG={k:(int(a),int(b)) for k,a,b in re.findall(r"(\w+):\[(\d+),(\d+)\]",re.search(r"RG=\{(.*?)\};",open(R+'src/audio.js').read())[1])}
J=json.load(open(R+'dist/a/inst.json')); W={k:sf.read(R+f'music/inst/{k}.wav',dtype='f4')[0] for k in set(lanes) if k in J}
L=json.load(open(R+f'music/out/s{n}_mel.json')); g=np.arange(0,L['beats']+16,1/48); q=np.interp(g,[x for x,_ in L['tempo']],[y for _,y in L['tempo']]); tt=np.concatenate([[0],np.cumsum(60/q[:-1]/48)]); T=lambda b: float(np.interp(b,g,tt))
def fold(k,m):
    a,b=RG[k]
    while m<a: m+=12
    while m>b: m-=12
    return m
def smp(k,m,q='s',g=1.,dur=None):
    m=fold(k,m); S=J[k][q] or J[k]['s']; e=min(S,key=lambda x:abs(x[0]-m)); r=2**((m-e[0])/12); d=min(dur*r,e[2]) if dur else e[2]; w=W[k][int(e[1]*SR):int((e[1]+d)*SR)]; N=int(len(w)/r); y=np.interp(np.arange(N)*r,np.arange(len(w)),w); f=min(N,int(.05*SR)); y[-f:]*=np.linspace(1,0,f); return y*g
st=[sf.read(R+f'music/out/s{n}_{k}.wav',dtype='f4')[0] for k in 'ABC']; N=min(map(len,st)); x1=T(max(L['x'].values())); x0=T(min(L['x'].values())); t=np.arange(N)/SR-.1; o=1-np.clip((t-x0+.4)/(x1-x0+.8),0,1); G=66; sm=lambda a,b,v: np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1)); lv=[1.,(.25+.75*sm(22,50,G))*(1-o)+o,sm(52,78,G)*(1-o)+o]; mus=sum(s[:N]*np.asarray(l)[...,None] if np.ndim(l) else s[:N]*l for s,l in zip(st,lv))*.81*sg
mel=np.zeros((N+SR*4,2),'f4')
def put(t,y,pan): j=int((t+.1)*SR); a=(pan+1)*np.pi/4; e=min(len(y),len(mel)-j); mel[j:j+e,0]+=y[:e]*np.cos(a)*1.2; mel[j:j+e,1]+=y[:e]*np.sin(a)*1.2
C=json.load(open(R+'dist/a/ch.json'))[str(n)][hard]; nl=len(lanes); used=set()
for a in C:
    b,ty,l,d,m,v=a[:6]; 
    if len(a)>8 and a[8]: used.add(round(b*16))
    if l>=nl or ty in('foot','ges','ear','mash','rub'): continue
    pan=(l-(nl-1)/2)/nl*1.1; k=lanes[l]
    if k not in J: continue
    if ty=='hold': y=smp(k,m+tr[l],'l',.95*(.62+.4*v),T(b+d)-T(b)); put(T(b),y,pan); put(T(b+d),smp(k,m,'b',1.05),pan)
    else: put(T(b),smp(k,m+tr[l],'s',.62+.4*v),pan)
for b,d,m,v in L['mel']:
    if any(round(b*16)+o in used for o in(-1,0,1)): continue
    l=[i for i in range(nl) if lanes[i] in J][min(1,sum(x in J for x in lanes)-1)]; put(T(b),smp(lanes[l],m,'s',(.58 if T(b)>x1 else .36)*(.6+.5*v),max(.16,min(.5,(T(b+d)-T(b))*.95))),0)
mix=mus+mel[:N]; 
if __name__=='__main__':
    sys.path.insert(0,R+'music'); from cmp_ import aw,chroma; from tag import tag
    w=8*SR; print(f'{n} {hard} 倍率{sg} 退場 {x0:.1f}~{x1:.1f}s 全長 {N/SR:.0f}s'); 
    for i in range(0,N-w,w): a,b=aw(mus[i:i+w].mean(1),SR),aw(mel[i:i+w].mean(1),SR); print(f'  {i/SR:4.0f}s 伴奏{a*1000:4.0f} 旋律{b*1000:4.0f} 旋律比伴奏 {20*np.log10(b/a):+.1f}dB  ',[f'{k}{v}' for k,v in tag(mix[i:i+w].mean(1)/np.abs(mix[i:i+w]).max()*.7)[:5]])
    if len(sys.argv)>3: z=np.tanh(mix/1.1)*.9; sf.write('/tmp/f.wav',z,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/f.wav','-b:a','128k',sys.argv[3]])
