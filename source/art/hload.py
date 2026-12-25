import numpy as np,math,morph
H='/home/claude/snore/art/out/heads/'
def load(k): z=np.load(H+k+'.npz',allow_pickle=False); d={q:z[q] for q in z.files}; d['P']=eval(str(d['P'][0])); return d
def pose(d,w={},lid=0.,look=(0,0),lidl=None):
    """w：表情權重；lid 0 閉 1 全開；回傳頂點"""
    v=d['v'].copy().astype('f8'); n0=int(d['n0'])
    for k,a in w.items(): v[:n0]+=d['dp'][morph.N.index(k)]*a
    for i,sx in enumerate((-1,1)):
        c=d['ec']*np.array((sx,1,1)); op=lid if (lidl is None or i==0) else lidl
        for b,ang in((1+i,-66*op),(3+i,20*op)):
            q=d['b']==b; a=math.radians(ang); R=np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]]); v[q]=(v[q]-c)@R.T+c
    return v
