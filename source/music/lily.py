# 讀 Mutopia 的 LilyPond（夠這份譜用）：回傳 [(拍,長,音高,力度標記)]，並用小節線驗算
import re
ST=dict(c=0,d=2,e=4,f=5,g=7,a=9,b=11)
def parse(path,rel0=62,bar=4.0):
    t=open(path).read(); t=re.sub(r'%[^\n]*','',t); t=re.sub(r'\\once\s+\\override[^=]*=\s*(##f|##t|#\S+|"[^"]*")','',t); t=re.sub(r'\\(override|set)[^=]*=\s*(##f|##t|#\S+|"[^"]*")','',t); t=re.sub(r'_"[^"]*"|\^"[^"]*"|_\\markup\s*\{[^}]*\}|\^\\markup\s*\{[^}]*\}','',t)
    m=re.search(r"\\relative\s+([a-g])([',]*)\s*\{",t); base=48+ST[m.group(1)]+12*m.group(2).count("'")-12*m.group(2).count(','); t=t[m.end():]
    tok=re.findall(r'\\repeat\s+volta\s+\d+|\\alternative|\\times\s+\d+/\d+|\\grace|\\acciaccatura|\\appoggiatura|\\mark\s*\\default|\\barNumberCheck\s*#\d+|\\bar\s*"[^"]*"|\\[a-zA-Z]+|<[^>]*>[\d.]*(?:\s*\*\s*\d+/\d+)?|[a-grsR](?:isis|eses|is|es|s)?[\',]*\d*\.*(?::\d+)?|:\d+|\||\{|\}|~|\(|\)|-\.|-\S|\[|\]|_|\^',t)
    out=[];b=0.;dur=1.;mul=[1.];stack=[];prev=(base,);grace=0;depth=0;pend=None;bars=[];tie=False;last_bar=0.;ref=base
    def pitch(s,ref):
        m=re.match(r"([a-g])(isis|eses|is|es|s)?([',]*)",s); st=ST[m.group(1)]; al={'is':1,'es':-1,'s':-1,'isis':2,'eses':-2,None:0}[m.group(2)]
        r0=ref; rs=(r0[0],r0[1]) # (step index absolute, midi)
        idx='cdefgab'.index(m.group(1)); a=rs[0]; k=a-(a%7)+idx
        while k-a>3: k-=7
        while a-k>3: k+=7
        k+=7*(m.group(3).count("'")-m.group(3).count(',')); return (k,(k//7)*12+st+al)
    k0='cdefgab'.index('cdefgab'[[0,2,4,5,7,9,11].index(base%12)]); ref=(base//12*7+k0,base)
    def durof(s,d):
        m=re.search(r'(\d+)(\.*)',s)
        if not m: return d
        x=4/int(m.group(1)); 
        return x*(2-.5**len(m.group(2)))
    i=0
    while i<len(tok):
        q=tok[i]; i+=1
        if q.startswith('\\times'): a,c=re.search(r'(\d+)/(\d+)',q).groups(); pend=('t',int(a)/int(c)); continue
        if q.startswith(('\\grace','\\acc','\\app')): pend=('g',0); continue
        if q=='{': 
            if pend and pend[0]=='t': stack.append(('t',mul[-1])); mul.append(mul[-1]*pend[1])
            elif pend and pend[0]=='g': stack.append(('g',dur)); grace+=1
            else: stack.append(('n',0))
            pend=None; continue
        if q=='}':
            if not stack: break
            a=stack.pop()
            if a[0]=='t': mul.pop()
            if a[0]=='g': grace-=1; dur=a[1]
            continue
        if q=='|': bars.append(b); continue
        if q=='~': tie=True; continue
        if q.startswith('\\'): 
            if q in('\\p','\\f','\\sf','\\pp','\\ff','\\roundF','\\sfp') and out: pass
            if q=='\\f' or q=='\\p' or q=='\\sf': out.append((b,0,q[1:],0))
            continue
        if q[0]==':' or q[0] in '-()[]_^': continue
        single=pend and pend[0]=='g'
        if q[0]=='<':
            ps=[];r=ref
            for w in re.findall(r"[a-g](?:isis|eses|is|es|s)?[',]*",q[1:q.index('>')]):
                r=pitch(w,r); ps.append(r)
            ref=ps[0]; d=durof(q[q.index('>')+1:],dur)
        elif q[0] in 'rsR': d=durof(re.sub(r'^[rsR]','',q),dur); ps=[]
        else: r=pitch(q,ref); ref=r; ps=[r]; d=durof(re.sub(r"^[a-g](isis|eses|is|es|s)?[',]*",'',q).split(':')[0],dur)
        if grace or single: 
            if single: pend=None
            continue
        dur=d; D=d*mul[-1]
        for p in ps:
            if tie:
                h=[j for j,x in enumerate(out) if isinstance(x[2],int) and x[2]==p[1] and abs(x[0]+x[1]-b)<1e-6]
                if h: x=out[h[-1]]; out[h[-1]]=(x[0],x[1]+D,x[2],x[3]); continue
            out.append((round(b,5),D,p[1],0))
        if ps or q[0] in 'rsR': tie=False
        b+=D
    bad=[(j+1,round(y-x,3)) for j,(x,y) in enumerate(zip([0]+bars,bars)) if abs((y-x)-bar)>1e-3]
    return out,bars,bad
if __name__=='__main__':
    D='/home/claude/dl/mutopia/ftp/MozartWA/KV525/MozartWA-KV525/MozartWA-KV525-lys/01_allegro/'
    N='C C# D D# E F F# G G# A A# B'.split()
    for p in('violin1','violin2','viola','cello'):
        o,b,bad=parse(D+p+'.ily'); n=[x for x in o if isinstance(x[2],int)]; print(p,len(n),'bars',len(b),'bad',bad[:12],'range',min(x[2] for x in n),max(x[2] for x in n)); print('  ',' '.join(f'{N[x[2]%12]}{x[2]//12-1}@{x[0]:g}' for x in n[:26]))
