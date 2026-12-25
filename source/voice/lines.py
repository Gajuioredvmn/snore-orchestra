import re,collections
def load(p='/home/claude/snore/voice/script.txt'):
    L=[];who=None;tone='';cnt=collections.Counter()
    for l in open(p,encoding='utf8'):
        l=l.strip()
        if not l or l.startswith('#'): continue
        m=re.match(r'\[(\w+)\]\s*(.*)',l)
        if m: who,tone=m.group(1),m.group(2); continue
        k,t=l.split(':',1); t,_,o=t.partition('|'); L.append([who,k.strip(),t.strip(),o.strip() or tone])
    n=collections.Counter((w,k) for w,k,_,_ in L); out=[]
    for w,k,t,o in L:
        if n[(w,k)]>1: cnt[(w,k)]+=1; i=f'{w}_{k}{cnt[(w,k)]}'
        else: i=f'{w}_{k}'
        out.append(dict(id=i,who=w,text=t,tone=o))
    return out
if __name__=='__main__':
    L=load(); print(len(L),collections.Counter(x['who'] for x in L)); print([k for k,n in collections.Counter(x['id'] for x in L).items() if n>1])
