"""登記一關：python3 tools/reg.py N '{"who":["名字","#色"]}' '地點' '曲名' '怎麼玩' texts.txt [前一關號碼]（製作用）"""
import sys, json, re, pathlib
n, names, place, tune, how, txt = sys.argv[1:7]; names = json.loads(names); V = pathlib.Path('/home/claude/snore/voice')
def ed(p, *r):
    s = open(p).read()
    for a, b in r:
        if b in s: continue
        assert a in s, (p, a); s = s.replace(a, b, 1)
    open(p, 'w').write(s)
def after(p, pat, new):       # 插在比它小的最後一關後面
    s = open(p).read()
    if new.strip() in s: return
    m = [x for x in re.finditer(pat, s) if int(x.group(1)) < int(n)][-1]; s = s[:m.end()]+new+s[m.end():]; open(p, 'w').write(s)
after('src/tour.js', r"import s(\d+) from '\./tour/data\d+\.js';\n", f"import s{n} from './tour/data{n}.js';\n"); after('src/tour.js', r"(\d+): s\d+, ", f"{n}: s{n}, ")
after('src/tour/stories.js', r"import s(\d+) from '\./story\d+\.js';\n", f"import s{n} from './story{n}.js';\n"); after('src/tour/stories.js', r"(\d+):s\d+,", f"{n}:s{n},")
after('src/defs.js', r"import def(\d+) from '\./tour/def\d+\.js';\n", f"import def{n} from './tour/def{n}.js';\n"); after('src/defs.js', r"(\d+):def\d+\(basic\),", f"{n}:def{n}(basic),")
after('tools/audience.py', r"(\d+): \d+, ", f"{n}: 11, "); s = open('t/fine.py').read(); m = re.search(r'for n in \(([\d,]+)\)', s); L = sorted({*map(int, m.group(1).split(',')), int(n)}); open('t/fine.py', 'w').write(s.replace(m.group(1), ','.join(map(str, L))))
s = open('src/ui.js').read(); add = ''.join(f"{k}:{json.dumps(v[:2], ensure_ascii=False)}," for k, v in names.items() if f'{k}:[' not in s[s.index('NM={'):s.index('NM={')+6000]); open('src/ui.js', 'w').write(s.replace('NM={', 'NM={'+add, 1))
after('../README.md', r'\n\| \[(\d+)\]\([^\n]*', f"\n| [{n}](https://gajuioredvmn.github.io/snore-orchestra/#play-{n}) | {place} | {tune} | {how} |")
d = json.load(open('src/tx.json')); by = {}; ids = []; desc = {}
for l in open(txt).read().strip().split('\n'):
    if l.startswith('['): k, t = l[1:].split('] ', 1); desc[k] = l; continue
    a, b, c, *say = l.split('|'); d[a] = [b, c]; ids.append(a); by.setdefault(b, []).append((a.split('_', 1)[1], (say[0] if say else c).replace('……', '，').strip('，')))
json.dump(d, open('src/tx.json', 'w'), ensure_ascii=False, separators=(',', ':'))
cur = (V/'script.txt').read_text(); out = ''
for k, v in by.items():
    m = re.findall(r'^\['+k+r'\] .*$', cur, re.M); h = desc.get(k) or (m[-1] if m else None); assert h, '沒有說明 '+k; out += '\n'+h+'\n'+'\n'.join(f'{a}: {t}' for a, t in v)+'\n'
if f'm{n}: ' not in cur: open(V/'script.txt', 'a').write(out)
open(f'/tmp/ids{n}', 'w').write(','.join(ids)); print(n, len(ids), '句')
