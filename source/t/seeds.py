"""新手用不同亂數多試幾次：python3 t/seeds.py 14,15 [H|E]"""
import re,sys; from h import B
JS=re.search(r"JS='''(.*?)'''",open('botn.py').read() if __import__('os').path.exists('botn.py') else open('t/botn.py').read(),re.S).group(1); b=B(port=8152)
for n in map(int,sys.argv[1].split(',')):
    r=[b.js(JS,[n,(sys.argv[2:] or ['H'])[0]=='H',.075,.12,.02,s]) for s in (3,11,29,57)]; print(n,'過',sum(x['end']=='ok' for x in r),'/4',[(x['end'],x['at'],x['gmin'],x['s']) for x in r],flush=True)
b.end()
