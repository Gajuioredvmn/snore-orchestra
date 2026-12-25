import sys; n,a,b=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]); sys.argv=['x']
import arr,band
from collections import Counter
def rr(s,*x,**k):
    C=Counter(); L=[]
    for st,kd,bb,t,d,m,v,g,kk in s.ev:
        if a<=t<b:
            r=band.role(kk,m,d) if kd=='n' else kd+':'+str(kk); C[(st,r)]+=1
            if d and d>1.2 or kd=='r': L.append((st,r,round(t,1),round(d,1),m,round(v if not isinstance(v,tuple) else v[1],2),round(g,2)))
    print(sorted(C.items())); print(L[:40]); raise SystemExit
arr.Song.render=rr; exec(open(f'song{n}.py').read())
