import sys; import pd as P
def bars(k,ti,a,z,bl=4.,mode='all',w=200):
    d,T=P.load(k); t=T[ti][3]
    for b in range(a,z):
        q=[x for x in t if b*bl-1e-3<=x[0]<(b+1)*bl-1e-3]; g={}
        for x in q: g.setdefault(x[0],[]).append(x)
        s=[]
        for tt in sorted(g):
            n=sorted(g[tt],key=lambda x:-x[2])
            if mode=='top': n=[y for y in n if y[2]>=int(top)][:1]
            if n: s.append(f"{tt-b*bl:g}:"+'+'.join(P.nm(y[2])+(f'/{y[1]:g}' if i==0 else '') for i,y in enumerate(n)))
        print(b+1,' '.join(s)[:w])
if __name__=='__main__':
    global top; top=sys.argv[6] if len(sys.argv)>6 else 0
    bars(sys.argv[1],int(sys.argv[2]),int(sys.argv[3])-1,int(sys.argv[4]),4.,sys.argv[5] if len(sys.argv)>5 else 'all')
