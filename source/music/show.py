import sys; import pd as P
def show(k,tis,a,z,bl=4.,w=170):
    d,T=P.load(k)
    for b in range(a,z):
        print(f'-- 小節 {b+1} (拍 {b*bl:g})')
        for ti in tis:
            q=[x for x in T[ti][3] if b*bl-1e-3<=x[0]<(b+1)*bl-1e-3]; g={}
            for x in q: g.setdefault(x[0],[]).append(x)
            s=' '.join(f"{t-b*bl:g}:"+'+'.join(P.nm(y[2])+(f'/{y[1]:g}' if i==0 else '') for i,y in enumerate(sorted(g[t],key=lambda x:-x[2]))) for t in sorted(g))
            if s: print(f'   {T[ti][0][:12]:12s}{ti:2d}| {s[:w]}')
if __name__=='__main__': show(sys.argv[1],[int(x) for x in sys.argv[2].split(',')],int(sys.argv[3])-1,int(sys.argv[4]),float(sys.argv[5]) if len(sys.argv)>5 else 4.)
