# 每首歌的「旋律鼾聲組」：每張床要唱的每一顆音，都做在旋律真正的音高上（整首只統一移一個八度，不再一人一個八度）
#   tune.py [首…]  → dist/a/t{n}.mp3 ＋ dist/a/tune.json
import sys,json,os,re,subprocess,numpy as np,soundfile as sf
os.chdir('/home/claude/snore/music'); import inst,snore as sn; from inst import I,best,Q_; from rs import grv,seg,U,hp,lp; from sing import V,fin,lev; SR=44100
R='/home/claude/snore/'; from band import tr_
JS=open(R+'src/defs.js',encoding='utf8').read()
def lanes(n): i=JS.index(f"{n}:{{set:'s{n}'"); return re.findall(r"'(\w+)'",re.search(r"lanes:\[([^\]]*)\]",JS[i:i+2500])[1])
def singer(n): # defs.js 的 singer 直接拿來跑
    i=JS.index(f"{n}:{{set:'s{n}'"); q=JS.index('singer:',i); j=q; d=0
    while True:
        c=JS[j]
        if c in'({[': d+=1
        if c in')}]': d-=1
        if c==',' and d==0: break
        j+=1
    return JS[q+7:j]
def clock(n):
    L=json.load(open(R+f'music/out/s{n}_mel.json')); g=np.arange(0,L['beats']+16,1/48); q=np.interp(g,[x for x,_ in L['tempo']],[y for _,y in L['tempo']]); tt=np.concatenate([[0],np.cumsum(60/q[:-1]/48)])[:len(g)]; return L,lambda b: float(np.interp(b,g,tt))
def need(n): # 這首歌每張床會唱到的音（真正唱出來的音高）：短、長（要多長）、夾鼻子（要多長）、放手
    L,T=clock(n); M=L['mel']; C=json.load(open(R+'dist/a/ch.json'))[str(n)]; ln=lanes(n); o=dict(s=set(),m={},l={},b=set()); f=singer(n); P=lambda b,m: m+tr_(n,b)
    r=json.loads(subprocess.run(['node','-e',f'const f={f};console.log(JSON.stringify({json.dumps([[b,m] for b,d,m,v in M])}.map(q=>[f(q[0],q[1],false),f(q[0],q[1],true)])))'],capture_output=True,text=True,check=True).stdout)
    def m_(k,d): o['m'][k]=max(o['m'].get(k,0),min(1.45,d))
    for h in'EHDX':
        used=set()
        for a in C[h]:
            t=P(a[0],a[4])
            if a[2]<len(ln) and a[1] in('tap','sw','fl','hold'):
                q=min(M,key=lambda m:abs(m[0]-a[0])+(0 if m[0]<=a[0]+.01 else .2)); d=T(q[0]+q[1])-T(q[0]); k=(a[2],t)
                if a[1]=='hold': # 長鼾：中間旋律動了就滑過去（滑高會比較快用完，錄長一點）；放手唱旋律當下那顆音
                    t0,t1=T(a[0]),T(a[0]+a[3]); p,kr,L_=t0,1.,0.
                    for q2 in M:
                        w=T(q2[0]); D=P(q2[0],q2[2])-t
                        if t0+.05<w<t1-.06 and abs(D)<=5.1: L_+=(w-p)*kr; p=w; kr=2**(D/12)
                    o['l'][k]=max(o['l'].get(k,0),L_+(t1-p+.35)*kr); o['b'].add(k)
                    for x in(t1-.07,t1+.07):
                        q2=[q3 for q3 in M if T(q3[0])<=x]
                        if q2: o['b'].add((a[2],P(q2[-1][0],q2[-1][2])))
                elif d<=.56 or not a[8]: o['s'].add(k)
                else: m_(k,d)
                if a[8]: used|={round(a[0]*16)+i for i in(-1,0,1)}
            if a[1]=='ges': o['s']|={(l,t) for l in range(len(ln))}
            if a[1]=='co': [m_((l,t),.62) for l in range(len(ln))]
        for (b,d,m,v),q in zip(M,r):
            if round(b*16) not in used:
                d=(T(b+d)-T(b))*.97; k=(q[1 if h in'HX' else 0],P(b,m))
                if d<=.56: o['s'].add(k)
                else: m_(k,d)
    return ln,o
SHAPE=dict(s=([0,.10,.30,.6,1.],[1.,.95,.72,.42,.14]),m=([0,.06,.35,.8,1.],[1.,.94,.84,.62,.30]),l=([0,.05,1.],[.46,.55,1.]),b=([0,.05,.3,1.],[1.,1.,.55,.05]))
RASP=float(os.environ.get('RASP','1.0')); WLK=float(os.environ.get('WLK','1.2')); DRY=float(os.environ.get('DRY','0'))
OCT={1:.7,4:.7}; SN=[0] # 這兩首旋律本來很高，喉嚨唱低八度、鼻哨唱原來的高度，兩個八度一起走
ODD=float(os.environ.get('ODD','.9'))
def odd(m,d,fl,s=0): # 鼻腔的「ㄥ——」：只有奇數倍的泛音。手機喇叭放不出低音，靠這些泛音才認得出是哪個八度
    n=int((d+.08)*SR); t=np.arange(n)/SR; r=np.random.default_rng(int(m)*13+s); f0=440*2**((m-69)/12); j=np.interp(t,np.arange(0,d+.2,.02),r.normal(size=len(np.arange(0,d+.2,.02)))*.0025); ph=2*np.pi*np.cumsum(f0*(1-.02*np.exp(-t/.03)+j))/SR; y=0
    for h in(1,3,5,7,9,11):
        f=f0*h
        if f<4200: y=y+np.sin(ph*h+h*.7)*(1/h**.75)*(1+.9*np.exp(-((f-900)/420)**2)+.7*np.exp(-((f-1900)/500)**2))
    return U(y*(1-.30*(.5+.5*np.cos(2*np.pi*fl*t))))
def tone(k,m,d,q,wl=.32,rasp=RASP):
    fn,rl=I[k][2],I[k][3]; n=int(d*SR); y=best(fn,m,d+.06,6 if q!='l' else 3)[:n+900]
    if rl: y=y+inst.real(rl[0],d+.06,rl[1]*(1 if m<60 else 1.5)*(2. if q=='b' else 1.),rl[2])[:len(y)]
    y=U(y); y=U(y+hp(y,1100)*.45+hp(y,520)*float(np.interp(m,[50,68],[1.1,0]))); p=V[k]; w_=ODD*float(np.interp(m,[66,76],[1,0]))
    if w_>.01: o=odd(m,d,p[3]); L=min(len(y),len(o)); y=U(y[:L]+o[:L]*w_)
    sn.rng=np.random.default_rng(77+int(m)); hi=OCT.get(SN[0]); wm=m+12 if m<=66 or hi else m; w=U(sn.whistle(wm,d+.08,p[8],.985,p[9],p[10],a=.012,r=.05,h2=.10))*WLK; L=min(len(y),len(w)); y=y[:L]+w[:L]*(hi*(1 if m<72 else .8) if hi else wl if m>66 else float(np.interp(m,[50,58,66],[.80,.58,.36]))) # 鼻哨：讓音高更好認；越低的音加越多，手機喇叭也聽得到
    r=grv(m,.22,'dog' if p[0]=='fart' else p[0],p[1],'ㄍ',p[3],.85,.30,glide=.95,seed=5)[:int(.17*SR)]; r=r*np.interp(np.arange(len(r))/SR,[0,.004,.05,.17],[0,1,.8,0]); z=min(len(r),L); 
    if q!='l': y[:z]+=hp(r[:z],250)*rasp # 一開口的「ㄍㄏ」
    if DRY: x=hp(seg(p[0] if p[0]!='fart' else 'dog',d+.1,p[1],int(m)),500)[:L]; y[:len(x)]+=U(x)*DRY # 墊一點真打呼錄音的沙沙聲
    t=np.arange(L)/SR
    if q=='b': f=1-.55*(.5+.5*np.sin(2*np.pi*(17-7*t)*t))*np.clip(t/.1,0,1); y=y*f
    y=y*np.interp(t/d,*SHAPE[q]); a=int((.005 if q!='l' else .03)*SR); y[:a]*=np.linspace(0,1,a); y=y[:n]; z=int((.05 if d<.8 else .10)*SR); y[-z:]*=np.cos(np.linspace(0,np.pi/2,z))**1.3; return y
REF=dict(s=.105,m=.100,l=.075,b=.120)
def build(n):
    SN[0]=n
    ln,o=need(n); S=np.zeros(int(.1*SR)); S[int(.05*SR)]=.95; out=[S]; pos=.1; J=dict(tr=tr_tab(n))
    for q in'smlb':
        J[q]={}
        K=[(k,.52) for k in sorted(o['s'])] if q=='s' else [(k,.95) for k in sorted(o['b'])] if q=='b' else [(k,round(d+(.10 if q=='m' else 0),2)) for k,d in sorted(o[q].items())]
        for (l,m),d in K:
            if ln[l]=='yao': continue
            y=fin(tone(ln[l],m,d,q),REF[q]); J[q].setdefault(str(l),[]).append([m,round(pos,4),round(len(y)/SR,3)]); g=np.zeros(int(.03*SR)); out+=[y,g]; pos+=(len(y)+len(g))/SR
    x=np.concatenate(out); w=R+f'music/tune/t{n}.wav'; sf.write(w,x,SR); mp=R+f'dist/a/t{n}.mp3'; subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-c:a','libmp3lame','-b:a','64k',mp],check=True); print(n,ln,{q:len(o[q]) for q in o},round(pos,1),'秒',os.path.getsize(mp)//1024,'KB','峰',round(float(np.abs(x[9000:]).max()),2),'最不清楚',sorted(Q_)[:4],flush=True); Q_.clear(); json.dump(J,open(R+f'music/tune/t{n}.json','w')); return J
def tr_tab(n): from band import TRB; return [list(x) for x in TRB[n]]
if __name__=='__main__':
    for n in ([int(a) for a in sys.argv[1:]] or range(1,9)): build(n)
    json.dump({n:json.load(open(R+f'music/tune/t{n}.json')) for n in range(1,9) if os.path.exists(R+f'music/tune/t{n}.json')},open(R+'dist/a/tune.json','w'),separators=(',',':'))
