# 第三關班長：換成會轉身、拿手電筒的模型。只改 s3.json 裡班長的部分，其他人和背景不動
import sys,json,base64,zlib,numpy as np; sys.path.insert(0,'/home/claude/snore/tools'); import pack as K
D=K.A+'s3/'; P='/home/claude/snore/dist/a/s3.json'
def unpack(p):
    j=json.load(open(p)); b=zlib.decompress(base64.b64decode(j['d'])); T=dict(i1='<i1',u1='<u1',i2='<i2',u2='<u2',f4='<f4'); m=j['m']; return m,{k:np.frombuffer(b,T[t],n,o).copy() for k,(o,n,t) in m['a'].items()}
def light(vs): # 每一種光：只看朝向的 9 個係數（世界座標），頭和身體各一組
    J=json.load(open(D+'scene.json')); K.CN.clear(); K.FL.clear(); K.HK.clear(); K.HK.update({(h.get('id') or h['k']):h['k'] for h in J['heads']}); H=next(h for h in J['heads'] if h['k']=='yan'); M=np.array(H['M'])[:3,:3]; M/=np.linalg.norm(M[:,0]); out=dict(h=[],b=[])
    for g in 'NLDM':
        z=np.load(D+f'vb_{g}.npz'); K.MOV.clear(); F={k:z[k] for k in('head_yan','bust_yan')}
        class Q(dict): files=property(lambda s:list(s))
        R=K.fix(Q(F),D); _,al,nl,_=K.geo(D,'head_yan'); e=R['head_yan']/np.clip(al,.02,1); n=nl@M.T; lu=e.mean(1); w=np.where(lu>.30*np.percentile(lu,94),1.,.10)[:,None]; B=K.sh9(n); C=np.linalg.lstsq(B*w,e*w,rcond=None)[0]; fl=.18*np.percentile(e,80,axis=0)
        _,ab,nb,_=K.geo(D,'bust_yan'); eb=R['bust_yan']/np.clip(K.recol('bust_yan',np.clip(ab,.02,1)),.02,1); pr=np.maximum(K.sh9(nb)@C,fl); q=(nb[:,1]<-.2)&(eb.mean(1)>.2*np.percentile(eb.mean(1),90)); r=float(np.median(eb[q].mean(1)/pr[q].mean(1))); r=min(1.25,max(.6,r)); print(g,'頭亮度',np.round(np.percentile(lu,[20,50,90]),3),'背面(+y)預測',np.round(np.maximum(np.array([[0,.94,.34]])@np.eye(3)*0+K.sh9(np.array([[0,.94,.34]]))@C,fl),3),'身體比例',round(r,2))
        for k,s in(('h',1.),('b',r)): out[k]+=[[round(float(x)*s/vs[g],5) for x in row] for row in np.vstack([C,fl[None]])]
    return {k:[x for row in v for x in row] for k,v in out.items()}
def cloth(m,ar,n,L=2.,**kw):
    z=np.load(K.A+f'yan/{n}.npz'); v,nm,c,f=z['v'],z['n'],z['c'],z['f']; nv=len(v); Q=float(np.abs(v).max())*1.01; o=np.zeros((nv,1),'i1'); m['cloth']=[x for x in m['cloth'] if x['n']!=n]+[dict(n=n,q=Q,m=dict(kind='b',sh='b',**kw),L=L)]
    for k in [k for k in ar if k.startswith(n+'_')]: del ar[k]
    ar[n+'_p']=np.round(v/Q*32767).astype('i2'); ar[n+'_n']=np.concatenate([np.clip(np.round(nm*127),-127,127).astype('i1'),o],1); ar[n+'_c']=np.concatenate([K.sq(c,1.),o.astype('u1')],1); ar[n+'_i']=f.astype('u2'); ar[n+'_d']=np.zeros((nv,4),'i1'); ar[n+'_s']=np.tile(np.array([[int(1.4/1.5*65535),32767]],'u2'),(nv,1))
if __name__=='__main__':
    m,ar=unpack(P); m.pop('a'); m['sh']=light(m['vs']); 
    for h in m['heads']:
        if h['k']=='yan': h['sh']='h'
    for g in 'NLDM': ar.pop(f'head_yan_{g}',None)
    import importlib; sys.path.insert(0,'/home/claude/snore/art'); import yan as Y
    cloth(m,ar,'bust_yan'); cloth(m,ar,'arm_yan',pv=[round(float(x),4) for x in Y.SH]); cloth(m,ar,'fore_yan',pv=[round(float(x),4) for x in Y.EL],lens=[round(float(x),4) for x in Y.LENS],tilt=round(Y.TILT*np.pi/180,4)); print(K.blob(P,m,ar))
