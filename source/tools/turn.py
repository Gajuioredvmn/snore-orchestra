# 會轉身的人：光只看面的朝向，轉到哪一面都對。 turn.py 場景 人 ：先跑過 export，這裡打包後把那個人換成朝向光
import sys,json,numpy as np; sys.path.insert(0,'/home/claude/snore/tools'); import pack as K
import base64,zlib
def unpack(p):
    j=json.load(open(p)); b=zlib.decompress(base64.b64decode(j['d'])); T=dict(i1='<i1',u1='<u1',i2='<i2',u2='<u2',f4='<f4'); m=j['m']; return m,{k:np.frombuffer(b,T[t],n,o).copy() for k,(o,n,t) in m['a'].items()}
def light(D,w,vs):
    J=json.load(open(D+'scene.json')); K.CN.clear(); K.FL.clear(); K.MOV.clear(); K.HK.clear(); K.HK.update({(h.get('id') or h['k']):h['k'] for h in J['heads']}); H=next(h for h in J['heads'] if h['k']==w); M=np.array(H['M'])[:3,:3]; M/=np.linalg.norm(M[:,0]); out=dict(h=[],b=[])
    for g in 'NLDM':
        z=np.load(D+f'vb_{g}.npz'); hk,bk='head_'+w,'bust_'+w
        class Q(dict): files=property(lambda s:list(s))
        R=K.fix(Q({hk:z[hk],bk:z[bk]}),D)
        def fit(k,rot):
            _,al,nl,_=K.geo(D,k); e=R[k]/np.clip(al,.02,1); n=nl@rot.T if rot is not None else nl; lu=e.mean(1); wt=np.where(lu>.30*np.percentile(lu,94),1.,.10)[:,None]
            # 背面在烘焙時對著牆，補幾個虛擬方向，讓它不會全黑也不會爆亮
            B=K.sh9(n); lo=np.percentile(e,35,axis=0); bk=np.array([[0,1,0],[.6,.8,0],[-.6,.8,0],[0,.8,.6]],float); B2=K.sh9(bk/np.linalg.norm(bk,axis=1)[:,None]); s=np.sqrt(len(n)*.05)
            C=np.linalg.lstsq(np.vstack([B*wt,B2*s]),np.vstack([e*wt,np.repeat(lo[None],4,0)*s]),rcond=None)[0]; return C,.22*np.percentile(e,80,axis=0),lu
        for k,key,rot in((hk,'h',M),(bk,'b',None)):
            C,fl,lu=fit(k,rot); print(g,key,'亮度',np.round(np.percentile(lu,[20,50,90]),3),'正/背/左',[np.round(float((K.sh9(np.array([d]))@C).mean()),3) for d in((0,-1.,0),(0,1.,0),(-1.,0,0))]); out[key]+=[[round(float(x)/vs[g],5) for x in row] for row in np.vstack([C,fl[None]])]
    return {k:[x for row in v for x in row] for k,v in out.items()}
if __name__=='__main__':
    s,w=sys.argv[1:3]; P=K.O+s+'.json'; print(K.stage(s)[0]); m,ar=unpack(P); m.pop('a'); m['sh']=light(K.A+s+'/',w,m['vs'])
    for h in m['heads']:
        if h['k']==w: h['sh']='h'
    for c in m['cloth']:
        if c['n']=='bust_'+w: c['m']=dict(c['m'],sh='b')
    for g in 'NLDM': ar.pop(f'head_{w}_{g}',None); ar.pop(f'bust_{w}_{g}',None) if 0 else None
    print(K.blob(P,m,ar))
