# 音效：CC0 單段錄音＋合成 → sfx.mp3 一條、環境音 amb_*.mp3 迴圈
import numpy as np,soundfile as sf,json,os,subprocess
import snore as sn; from snore import SR,lp,hp,bp
D='/home/claude/dl/esc/'; O='/home/claude/snore/dist/a/'; r=np.random.default_rng(8)
def cl(p,a=0,b=5,f0=.004,f1=.05,pk=.8,sp=1.):
    import glob; w,sr=sf.read(glob.glob(D+p+'*.wav')[0]); w=w.mean(1) if w.ndim>1 else w; w=w[int(a*sr):int(b*sr)].astype('f8')
    if sp!=1: w=np.interp(np.arange(0,len(w)-1,sp),np.arange(len(w)),w)
    A,B=int(f0*SR),int(f1*SR); w[:A]*=np.linspace(0,1,A); w[-B:]*=np.linspace(1,0,B); return w/np.abs(w).max()*pk
def T(d): return np.arange(int(d*SR))/SR
def nz(d): return r.normal(size=int(d*SR))
def pad(*L): n=max(len(x)+int(o*SR) for x,o in L); y=np.zeros(n); [y.__setitem__(slice(int(o*SR),int(o*SR)+len(x)),y[int(o*SR):int(o*SR)+len(x)]+x) for x,o in L]; return y
def pop(f,d=.09,g=.7): t=T(d); return np.sin(2*np.pi*np.cumsum(f*(1+1.6*np.exp(-t*60))*(1+t*3))/SR)*np.exp(-t*46)*g+hp(nz(d),2500)*np.exp(-t*240)*.10
def drops(d=.3,g=.2): t=T(d); y=np.zeros(len(t)); 
def bell(f,d,g=.4,pr=((1,1,1),(2.76,.5,1.6),(5.4,.28,2.6),(8.9,.12,4))): t=T(d); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*q*4/d) for k,a,q in pr)*g*np.minimum(1,t*900)
def wood(f,d=.12,g=.6): t=T(d); return (np.sin(2*np.pi*f*t)*np.exp(-t*58)+.5*np.sin(2*np.pi*f*2.41*t)*np.exp(-t*90)+bp(nz(d),f*1.5,min(9000,f*6))*np.exp(-t*260)*.5)*g
def swish(d,a,b,g=.4,sh=2.): 
    n=int(d*SR); x=r.normal(size=n); t=np.linspace(0,1,n); y=np.zeros(n); K=12
    for i in range(K):
        u0,u1=i/K,(i+1)/K; f=a*(b/a)**((u0+u1)/2); w=np.clip(1-np.abs(t-(u0+u1)/2)*K,0,1); y+=bp(x,f*.6,min(16000,f*1.6))*w
    return y/np.abs(y).max()*np.sin(np.pi*t**(1/sh))*g
S={}
S['pop0']=pop(520); S['pop1']=pop(640); S['pop2']=pop(760); S['popbig']=pad((pop(300,.16,.9),0),(hp(nz(.25),1800)*np.exp(-T(.25)*22)*.13,.004))
S['poke']=pop(260,.07,.35)
S['peg']=pad((wood(1500,.08,.5),0),(wood(2100,.09,.7),.045),(sn.bp(nz(.05),2000,7000)*np.exp(-T(.05)*90)*.2,.045))
S['unpeg']=pad((wood(2300,.06,.5),0),(swish(.16,900,3500,.2),.01))
S['spark']=pad((bell(2093,.5,.16),0),(bell(3136,.45,.12),.03),(bell(4186,.4,.08),.055))
S['gold']=pad(*[(bell(f,.7,.13),i*.045) for i,f in enumerate((1568,2093,2637,3136,4186))])
S['ui']=wood(980,.07,.45); S['ui2']=pad((wood(780,.07,.4),0),(wood(1240,.08,.5),.06)); S['back']=pad((wood(1100,.07,.4),0),(wood(700,.08,.45),.06))
S['paper']=pad((swish(.28,1800,6000,.33,1.4),0),(hp(nz(.05),3000)*np.exp(-T(.05)*80)*.16,.2))
S['swish']=swish(.3,500,3800,.36); S['tick']=wood(1850,.05,.35); S['tick2']=wood(1320,.05,.3)
S['moon']=pad(*[(bell(f,1.6,.11),i*.07) for i,f in enumerate((523.3,784,1046.5,1318.5,1568))])
S['down']=pad(*[(bell(f,.6,.14,((1,1,1),(2.,.3,1.5))),i*.11) for i,f in enumerate((392,370,349,311))])
t=T(1.6); S['fall']=np.sin(2*np.pi*np.cumsum(740*np.exp(-t*1.05))/SR)*np.exp(-t*1.1)*.28*np.minimum(1,t*60)
S['boing']=(lambda t:np.sin(2*np.pi*np.cumsum(190*(1+.55*np.exp(-t*5)*np.sin(2*np.pi*13*t)))/SR)*np.exp(-t*6)*.6)(T(.55))
S['heart']=pad((np.sin(2*np.pi*np.cumsum(62*(1+1.3*np.exp(-T(.2)*50)))/SR)*np.exp(-T(.2)*20)*.95,0),(np.sin(2*np.pi*np.cumsum(56*(1+1.3*np.exp(-T(.22)*50)))/SR)*np.exp(-T(.22)*19)*.75,.2))
S['torch']=pad((wood(2600,.04,.6),0),(wood(1700,.05,.5),.03)); S['peek']=swish(.22,300,1200,.2)
for i,(p,a,b,sp) in enumerate((('sheep/3-140199-C',.08,1.15,1.),('sheep/3-140199-C',2.56,3.6,1.18),('sheep/3-197408-B',.12,1.46,1.1),('sheep/3-197408-C',.0,1.2,1.35))): S[f'baa{i}']=cl(p,a,b,.01,.2,.5,sp)
S['boom0']=cl('fireworks/2-117615-C',3.36,4.6,.002,.5,.95); S['boom1']=cl('fireworks/2-117615-B',.34,1.2,.002,.4,.9); S['cracker']=cl('fireworks/2-117617-A',.12,4.5,.01,.5,.75); S['fuse']=hp(nz(1.6),4200)*(.3+.7*np.abs(lp(r.normal(size=int(1.6*SR)),30))/ .04).clip(0,1.6)*np.linspace(.4,1,int(1.6*SR))*.10
S['cry']=cl('crying_baby/2-151079-A',1.4,3.4,.02,.3,.75); S['cry2']=cl('crying_baby/2-151079-A',.42,.78,.01,.08,.55)
S['clap1']=cl('clapping/5-221567-A',0,4.5,.4,1.2,.7); S['knock']=cl('door_wood_knock/5-250026-A',.4,1.4,.003,.1,.9); S['rooster']=cl('rooster/5-200334-A',.6,2.44,.01,.2,.6)
S['boots']=cl('footsteps/4-218304-A',.5,1.9,.005,.1,.9); S['laugh']=cl('laughing/4-164243-A',.12,2.06,.01,.2,.6)
S['foot0']=pad((lp(nz(.06),900)*np.exp(-T(.06)*70)*2.2,0),(bp(nz(.05),900,3200)*np.exp(-T(.05)*110)*.6,0)); S['foot1']=pad((cl('clapping/2-25292-A',.1,.22,.002,.06,.55),0),(lp(nz(.09),700)*np.exp(-T(.09)*50)*2.6,0),(bp(nz(.07),900,4200)*np.exp(-T(.07)*80)*.9,0))
S['horn']=sum(np.sin(2*np.pi*f*T(.9))*a for f,a in((311,.3),(370,.28),(466,.2),(622,.1)))*sn.env(int(.9*SR),.06,.3)*.6
S['ring']=np.concatenate([np.concatenate([bell(f,.11,.3,((1,1,.4),(3,.3,.6))) for f in(880,1108.7)]*4),np.zeros(int(.35*SR))])
S['snap']=pad((hp(nz(.03),1500)*np.exp(-T(.03)*180)*.9,0),(wood(1200,.05,.4),0))
S['stir']=pad((swish(.34,260,900,.36,1.),0),(swish(.25,500,1400,.18),.12)); S['roll']=pad((swish(.6,200,700,.45),0),(sn.lp(nz(.2),200)*np.exp(-T(.2)*25)*2.,.42))
S['gasp']=swish(.32,700,2600,.4,.6); S['tuttiup']=pad(*[(bell(f,1.2,.08),i*.035) for i,f in enumerate((587,740,880,1175,1480,1760,2349))])
S['curtain']=pad((swish(1.4,160,900,.4,1.2),0),*[(wood(1400+90*i,.04,.12),.1+i*.07) for i in range(16)])
S['stamp']=pad((sn.lp(nz(.12),300)*np.exp(-T(.12)*40)*3.,0),(wood(420,.1,.6),0),(hp(nz(.05),2500)*np.exp(-T(.05)*100)*.2,.0))
S['grind']=sn.norm(sn.grind(.13,17,.25,3),.7,.16)
# ---- 安可場 ----
r2=np.random.default_rng(31); nz2=lambda d: r2.normal(size=int(d*SR))
S['door']=pad(*[(bell(f,1.1,.20,((1,1,1),(2.01,.35,1.8),(4.1,.12,4))),i*.34) for i,f in enumerate((784,659.3))]); S['call']=pad(*[(bell(f,.9,.20,((1,1,1),(2.,.4,1.6),(3.01,.2,2.6))),o) for f,o in((988,0),(784,.26),(1175,.52))])
for i,f in enumerate((900,1250,1650,2100)): S[f'corn{i}']=pad((pop(f*.42,.05,.55),0),(bp(nz2(.05),f,min(12000,f*5))*np.exp(-T(.05)*130)*.75,.001),(lp(nz2(.03),700)*np.exp(-T(.03)*150)*1.1,0))
S['crunch']=np.concatenate([bp(nz2(.045),700,6500)*np.exp(-T(.045)*r2.uniform(50,90))*r2.uniform(.3,.6) for _ in range(6)])
S['shush']=bp(nz2(.75),2200,9000)*np.interp(T(.75),[0,.05,.45,.75],[0,1,.8,0])*.20; S['tock']=pad((wood(620,.12,.7),0),(lp(nz2(.05),500)*np.exp(-T(.05)*80)*1.2,0)); S['kick']=pad((swish(.22,300,1700,.35),0),(wood(520,.12,.6),.16),(lp(nz2(.12),260)*np.exp(-T(.12)*38)*2.4,.16))
S['sneeze']=pad((bp(nz2(.35),600,2600)*np.interp(T(.35),[0,.30,.35],[0,.6,.1])*.35,0),(bp(nz2(.32),900,7000)*np.exp(-T(.32)*11)*1.0,.40),(lp(nz2(.2),420)*np.exp(-T(.2)*18)*1.2,.40)); S['flip2']=pad((swish(.16,2200,7000,.4,1.2),0),(hp(nz2(.04),3500)*np.exp(-T(.04)*110)*.35,.11))
S['reel']=np.concatenate([wood(1500+300*(i%2),.03,.30) for i in range(28)])*np.linspace(0,1,int(.03*SR)*28)**.5; S['bell2']=pad(*[(bell(f,.5,.16),i*.12) for i,f in enumerate((1046.5,1318.5,1568,2093))]); S['chime3']=pad(*[(bell(f,1.4,.13),i*.42) for i,f in enumerate((659.3,523.3,587.3,392))])
J={}; out=[np.zeros(int(.1*SR))]; out[0][int(.05*SR)]=.95; p=.1
for k,y in S.items(): y=np.tanh(y*1.0) if np.abs(y).max()>.95 else y; J[k]=[round(p,4),round(len(y)/SR,3)]; out+= [y,np.zeros(int(.05*SR))]; p+=len(y)/SR+.05
x=np.concatenate(out); sf.write('/tmp/sfx.wav',x,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/sfx.wav','-ac','1','-c:a','libmp3lame','-b:a','72k',O+'sfx.mp3'],check=True); json.dump(J,open(O+'sfx.json','w'),separators=(',',':')); print('sfx',round(len(x)/SR,1),'s',os.path.getsize(O+'sfx.mp3')//1024,'KB',len(S))
# 環境音：交叉淡接成無縫迴圈（前後各多留 60ms，遊戲裡用 loopStart/End）
def loop(name,parts,L,kb=48):
    n=int(L*SR); f=int(1.0*SR); y=np.zeros(n+f)
    for w,g in parts:
        w=w/ (np.sqrt((w**2).mean())+1e-9)*g; k=len(w); q=np.zeros(n+f+k); pos=0; xf=int(.8*SR)
        while pos<n+f: 
            s=w.copy(); 
            if k>2*xf: s[:xf]*=np.sin(np.linspace(0,np.pi/2,xf)); s[-xf:]*=np.cos(np.linspace(0,np.pi/2,xf))
            q[pos:pos+k]+=s; pos+=max(1,k-xf)
        y+=q[:n+f]
    e=y[n:n+f]; y=y[:n].copy(); a=np.linspace(0,np.pi/2,f); y[:f]=y[:f]*np.sin(a)+e*np.cos(a); pre=np.zeros(int(.1*SR)); pre[int(.05*SR)]=.95; g=int(.12*SR); z=np.concatenate([pre,y[-g:],y,y[:g]]); sf.write('/tmp/a.wav',np.tanh(z),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/a.wav','-ac','1','-c:a','libmp3lame','-b:a',f'{kb}k',O+f'amb_{name}.mp3'],check=True); print(name,L,os.path.getsize(O+f'amb_{name}.mp3')//1024,'KB')
raw=lambda p,a=0,b=5: cl(p,a,b,.001,.001,1.)
wind=lambda d,lo,hi: bp(nz(d),lo,hi)*(1+.7*np.interp(np.arange(int(d*SR)),np.linspace(0,d*SR,int(d*.6)+3),r.uniform(-1,1,int(d*.6)+3)))
loop('hut',[(raw('crickets/4-195707-A'),.018),(wind(16,90,420),.03)],12)
loop('train',[(raw('train/3-159445-A'),.06),(lp(nz(14),160),.05)],9)
loop('barrack',[(raw('crickets/4-163697-A'),.014),(lp(nz(12),240),.022)],10)
loop('home',[(raw('clock_tick/3-170377-A'),.012),(lp(nz(12),180),.016)],10)
loop('hall',[(lp(nz(12),300),.012)],8)

loop('lib',[(raw('clock_tick/3-170377-A'),.007),(lp(nz(12),210),.017),(wind(14,2500,7000),.0022)],10)
_t=T(12); loop('store',[(np.sin(2*np.pi*120*_t)*.6+np.sin(2*np.pi*240*_t)*.35+np.sin(2*np.pi*60*_t)*.5,.010),(lp(nz(12),500),.013)],10,40)
loop('cine',[(np.tile(np.r_[wood(1300,.02,.5),np.zeros(int(.0217*SR))],288),.006),(lp(nz(12),140),.026)],10,40)
loop('clinic',[(raw('clock_tick/3-170377-A'),.009),(lp(nz(12),260),.016),(bp(nz(12),300,1400)*(.5+.5*np.sin(2*np.pi*3.1*T(12)))*(np.sin(2*np.pi*.23*T(12))>.1),.0035)],10)
