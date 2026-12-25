import sys; sys.path.insert(0,'/home/claude/snore/t'); from h import B
b=B(); 
for n in [int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1,2,3,4,5,6').split(',')]:
    print(n,b.js('''async n=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(n);await g.enter(n);const A=g.AT;return A?[A.y+A.h,A.H,Object.keys(A.m).length]:null}''',n))
print([e for e in b.err if 'stall' not in e and '404' not in e][:4]); b.end()
