import sys; from rs import *; from tag import tag
rm=np.random.default_rng(0)
def P(x,*ks): r=dict(tag(x/np.abs(x).max()*.6)); return ' '.join(f'{k}:{r.get(k,0):.2f}' for k in ks)+' ｜'+' '.join(f'{k}{v}' for k,v in list(r.items())[:4])
def bed(y,g=.004): n=sosfilt(butter(1,[80/(SR/2),2500/(SR/2)],'band',output='sos'),rm.normal(size=len(y))); return y+U(n)*g*np.abs(y).max()
def fade(x,a,b): y=x.copy(); i=int(a*SR); j=int(b*SR); y[:i]*=np.sin(np.linspace(0,np.pi/2,i))**1.5; y[-j:]*=np.cos(np.linspace(0,np.pi/2,j))**1.5; return y
MEL=(0,2,4,5,7,5,4,2)
def melody(f,m0,step=.5,d=.42):
    o=np.zeros(int((len(MEL)*2*step+.6)*SR))
    for i,q in enumerate(MEL*2): y=fade(f(m0+q,d,i),.008,.10); j=int(i*step*SR); o[j:j+len(y)]+=y
    return bed(o)
def long(f,m,cy=2.6,n=4,d=1.25):
    o=np.zeros(int((cy*n+.5)*SR))
    for i in range(n): y=fade(f(m,d,i),.12,.22); j=int(i*cy*SR); o[j:j+len(y)]+=y; b=U(sn.breath(int(.9*SR),300,3000))*np.interp(np.linspace(0,1,int(.9*SR)),[0,.2,1],[0,1,0])*.12; j+=len(y)+int(.1*SR); q=min(len(b),len(o)-j); o[j:j+q]+=b[:q]
    return bed(o)
if __name__=='__main__':
    for k,fs,m0 in(('nasal',1.1,62),('nasal',1.25,70),('light',1.15,67),('man',1.0,53),('snap',1.05,57),('nasal2',1.2,72),('dog',1.1,60),('mid',1.1,60)):
        for rt,dry,voc in((.3,.35,.35),(.3,.7,.2),(.18,.5,.3),(.5,.5,0)):
            f=lambda m,d,s: snr(k,m,d,fs,rt,dry,voc,s=s); print(k,fs,m0,'共鳴',rt,'原',dry,'聲',voc,'｜準',round(np.mean([pit(f(m0+q,.42,0),m0+q) for q in(0,4,7)]),2),'｜旋律',P(melody(f,m0),'Snoring','Music'),'｜長',P(long(f,m0),'Snoring')[:40])
