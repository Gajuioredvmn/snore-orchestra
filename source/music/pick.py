# 每個人試好幾種配方，挑最像打呼、最準、最不像車子和吉他的  pick.py 人,人…
import sys,json,os,numpy as np,soundfile as sf; import inst,snw,snore as sn
from vt9 import play; from vt17 import row
GL=inst.GL
def build(k,fn,rl,d_,n=1):
    lo,hi=inst.I[k][:2]; out=[np.zeros(4410)]; pos=.1; J=[]
    for m in range(lo,hi+1,2):
        d=.46 if m<58 else .40; y=inst.best(fn,m,d+.02) if n>1 else fn(m,d+.02)
        if rl: y=y[:int(d*inst.SR)]+inst.real(rl[0],d,rl[1]*(1 if m<60 else 1.5),rl[2])[:int(d*inst.SR)]
        y=inst.fin(y,d,.007,.13); J.append([m,round(pos,4),round(len(y)/inst.SR,3)]); out+= [y,np.zeros(int(.05*inst.SR))]; pos+=(len(y)+int(.05*inst.SR))/inst.SR
    os.makedirs(d_,exist_ok=True); sf.write(f'{d_}/{k}.wav',np.concatenate(out),inst.SR); json.dump(dict(s=J,l=[],b=[]),open(f'{d_}/{k}.json','w')); return J
def score(r): h,p,s,g,sy,c,mu,q=r; return h*.9+p*.5+s*.25-.7*max(g,-3.5)-.35*max(sy,-2.5)-1.5*max(c,-2.4)+.7*min(mu,.5)+4.*q
if __name__=='__main__':
    for k in sys.argv[1].split(','):
        a,b=inst.OLD_[k],inst.NEW_[k]; C=[('舊',a[2],a[3],0.),('舊淨',a[2],None,.95),('共鳴',b[2],b[3],0.)]+[(f'顆粒{i}',f,None,0.) for i,f in enumerate(inst.GR_.get(k,[]))]; R=[]
        for nm,fn,rl,gl in C:
            GL[0]=gl; J=build(k,fn,rl,'/tmp/cand/'+nm); mid=(J[0][0]+J[-1][0])//2-4; r=row('/tmp/cand/'+nm,k,mid); r2=row('/tmp/cand/'+nm,k,mid+4); r=list((np.array(r)+np.array(r2))/2); R.append((score(r),nm,r))
        R.sort(key=lambda q:-q[0]); print(k); [print('   ',f'{s:+.2f} {nm:5}',' '.join(f'{n}{v:+.1f}' for n,v in zip('呼人唱弦合車樂',r)),f'準{r[-1]:.2f}') for s,nm,r in R]; sys.stdout.flush()
