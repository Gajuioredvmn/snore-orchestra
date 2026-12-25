# 腳掌重雕：腳底朝鏡頭、五根腳趾看得清楚；爸爸的襪子破一個洞
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import sculpt; from sculpt import S,hexc
def foot(sx,skin,sock=None):
    a=math.radians(17); ca,sa=math.cos(a),math.sin(a); O=np.array((0,0,.05)); T=lambda p:(p[0],(p[1])*ca+(p[2]-.05)*sa,.05+(p[2]-.05)*ca-p[1]*sa); R=(-17,0,0); base=sock or skin; pk=lambda c:tuple(np.array(hexc(c))*.70+np.array(hexc('#d8604c'))*.30)
    s=S(base); s.ell(T((0,0,.055)),(.060,.056,.060),R,k=0); s.cap(T((-sx*.018,.004,.07)),T((-sx*.012,.004,.21)),.044,.054,k=.035); s.ell(T((0,0,.232)),(.086,.040,.054),R,k=.035); s.ell(T((sx*.045,-.026,.14)),(.034,.036,.055),R,op='sub',k=.03,ck=-1)
    Q=((sx*.056,.318,.031,.040),(sx*.012,.322,.021,.030),(-sx*.022,.313,.0195,.028),(-sx*.051,.297,.018,.026),(-sx*.075,.274,.0165,.024))
    for i,(x,z,r,rz) in enumerate(Q): c=skin if (sock is None or i==0) else sock; s.ell(T((x,-.006,z)),(r,r*1.05,rz),R,k=.012 if i else .014,col=c,ck=.006)
    if sock: s.tor(T((sx*.056,-.002,.292)),.031,.031,.0065,1,(-17,0,0),k=.004,col=tuple(np.array(hexc(sock))*.7),ck=.003); s.ell(T((0,-.052,.055)),(.050,.020,.050),R,op='paint',k=.9,ck=.012,col=tuple(np.array(hexc(sock))*.55)); s.ell(T((0,-.036,.235)),(.075,.02,.040),R,op='paint',k=.35,ck=.02,col=tuple(np.array(hexc(sock))*.6))
    else:
        for x,z,r,rz in Q: s.ell(T((x,-.034,z-.002)),(r*.75,.012,rz*.62),R,op='paint',k=.65,ck=.010,col=pk(skin))
        s.ell(T((0,-.052,.053)),(.040,.016,.038),R,op='paint',k=.65,ck=.018,col=pk(skin)); s.ell(T((0,-.036,.236)),(.066,.016,.032),R,op='paint',k=.6,ck=.018,col=pk(skin)); [s.tube(T((-.035,-.045,.13+.028*i)),T((0,-.052,.135+.028*i)),T((.035,-.045,.13+.028*i)),.002,op='groove',k=.0045,ck=.007,col=tuple(np.array(hexc(skin))*.72)) for i in range(2)]
    s.cap((0,.03,.066),(0,.30,.115),.052,.060,k=.03,col=base,ck=.01); return s.mesh((-.14,-.11,-.02),(.14,.32,.40),.0072,3600,ao=.05)
if __name__=='__main__':
    R={}
    for k,x0,c,so in(('ba',-.78,'#bf8462','#8a929c'),('ma',-.26,'#d59f7e',None),('jie',.26,'#e2b092',None)):
        for q,n in((-1,'L'),(1,'R')): 
            m=foot(-q,c,so if (k!='ba' or 1) else None); v=m['v']*1.16+np.array((x0+q*.102,-1.86,.012)); R[f'foot_{k}_{n}_v']=v.astype('f4'); R[f'foot_{k}_{n}_n']=m['n']; R[f'foot_{k}_{n}_c']=m['c']*(.55+.45*np.clip(m['a'],0,1))[:,None]; R[f'foot_{k}_{n}_f']=m['f']; print(k,n,len(v))
    np.savez_compressed('out/s4/feet.npz',**R)
