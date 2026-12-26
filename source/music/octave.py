# 每一段旋律該在哪個八度唱：讓音落在 61~78（人聲好認、手機喇叭放得出來、打呼也自然），只在樂句之間換八度
import json,sys,numpy as np
R='/home/claude/snore/'
def table(n,lo=61,hi=78,mid=69,opts=(-24,-12,0,12,24),show=1):
    M=json.load(open(R+f'music/out/s{n}_mel.json'))['mel']; K=len(M); INF=1e9; C=np.zeros((K,len(opts))); B=np.zeros((K,len(opts)),int)
    for i,(b,d,m,v) in enumerate(M):
        w=min(1.5,max(.4,d))*(.6+.4*v)
        for j,o in enumerate(opts):
            t=m+o; c=w*(max(0,lo-t)**1.3*.5+max(0,t-hi)**1.3*.6+.035*abs(t-mid))
            if i==0: C[i,j]=c; continue
            gap=b-(M[i-1][0]+min(M[i-1][1],1.)); L=M[i-1][1]; sw=9. if gap>=.45 or L>=1.4 else 16. if L>=.9 or gap>.2 else 40.
            q=[C[i-1,k]+(0 if k==j else sw+abs(k-j)*4) for k in range(len(opts))]; k=int(np.argmin(q)); C[i,j]=c+q[k]; B[i,j]=k
    j=int(np.argmin(C[-1])); P=[j]
    for i in range(K-1,0,-1): j=B[i,j]; P.append(j)
    P=P[::-1]; T=[]; 
    for i,j in enumerate(P):
        if not T or T[-1][1]!=opts[j]: T.append((0 if i==0 else round(M[i][0]-.02,3),opts[j]))
    if show:
        for a,(b,o) in enumerate(T): e=T[a+1][0] if a+1<len(T) else 1e9; q=[m+o for x,d,m,v in M if b<=x<e]; print('  ',n,f'{b:g}拍起 {o:+d} → 唱 {min(q)}~{max(q)} 中 {int(np.median(q))}（{len(q)} 音）')
    return T
if __name__=='__main__':
    for n in ([int(a) for a in sys.argv[1:]] or range(1,9)): print(n,table(n))
