# 產生全部角色的頭：合併零件、骨頭編號、表情，存 npz
import sys,os,numpy as np,math; sys.path.insert(0,'/home/claude/snore/art'); import cast_art,head,morph
O='/home/claude/snore/art/out/heads/'; os.makedirs(O,exist_ok=True)
def make(k,skinf=13000,hairf=6500,smallf=1600):
    c=cast_art.ALL[k](); P=c['P']; V=[];F=[];N=[];C=[];B=[];M=[];off=0
    def add(m,b,mt):
        nonlocal off
        V.append(m['v']);N.append(m['n']);C.append(m['c']*(.55+.45*m['a'][:,None]) if 0 else m['c']);F.append(m['f']+off);B.append(np.full(len(m['v']),b,'u1'));M.append(np.full(len(m['f']),mt,'u1'));off+=len(m['v'])
    for q,s in c.items():
        if q in('P','_off'): continue
        nf={'skin':skinf,'hair':hairf,'scarf':4500,'mask':4500,'curl':7000,'cap':5200}.get(q,smallf)
        m=s.mesh((-1.75,-1.75,-1.5),(1.75,1.8,1.65),.017,nf)
        if q=='skin': # 脖子以下切掉看不到的
            keep=(m['v'][:,1]>-1.45); idx=np.cumsum(keep)-1; f=m['f'][keep[m['f']].all(1)]; m=dict(v=m['v'][keep],n=m['n'][keep],c=m['c'][keep],a=m['a'][keep],f=idx[f])
        add(m,0,0 if q=='skin' else 1)
    ec=np.array((P['eyew'],P['eyey'],.66)); r=P['eyer']; U,L=head.lids(P)
    if k=='dog': ec[2]=.62
    for i,sx in enumerate((-1,1)):
        for q,b in((U,1+i),(L,3+i)): add(dict(q,v=q['v']+ec*np.array((sx,1,1))),b,0)
    # 眼球（虹膜用著色器畫），朝 +z
    a=np.linspace(0,math.pi*.62,13); b=np.linspace(0,2*math.pi,25)[:-1]; ev=[(0,0,1)]+[(math.sin(p)*math.cos(t),math.sin(p)*math.sin(t),math.cos(p)) for p in a[1:] for t in b]; ev=np.array(ev); ef=[(0,1+j,1+(j+1)%24) for j in range(24)]
    for i in range(11): ef+=[(1+i*24+j,1+(i+1)*24+j,1+(i+1)*24+(j+1)%24) for j in range(24)]+[(1+i*24+j,1+(i+1)*24+(j+1)%24,1+i*24+(j+1)%24) for j in range(24)]
    for i,sx in enumerate((-1,1)): add(dict(v=ev*r+ec*np.array((sx,1,1)),n=ev,c=np.full(ev.shape,.8),a=np.ones(len(ev)),f=np.array(ef)),5+i,2)
    V=np.vstack(V).astype('f4');N=np.vstack(N).astype('f4');C=np.vstack(C).astype('f4');F=np.vstack(F).astype('i4');B=np.concatenate(B);M=np.concatenate(M); n0=int((B==0).sum())
    dP=[];dN=[]
    for q in morph.N:
        d=morph.field(q,V[:n0].astype('f8'),P); m=morph.nrm(q,V[:n0].astype('f8'),N[:n0].astype('f8'),P)-N[:n0]; d[np.abs(d).max(1)<2e-4]=0; m[np.abs(d).max(1)==0]=0; dP.append(d);dN.append(m)
    np.savez_compressed(O+k+'.npz',v=V,n=N,c=C,f=F,b=B,m=M,n0=n0,dp=np.array(dP,'f4'),dn=np.array(dN,'f4'),ec=ec,er=r,P=np.array([repr({a:b for a,b in P.items()})]))
    print(k,len(V),len(F),n0,flush=True)
if __name__=='__main__':
    for k in (sys.argv[1].split(',') if len(sys.argv)>1 else cast_art.ALL): make(k)
