import json,glob,sys
R='/home/claude/dl/pdmx/PDMX/data/'
F=dict(plum='d/Y/QmdYxyEsfpgnu6Z21cQhdryPtznLZtBaW173C1WnuQbesk',plum2='b/L/QmbLA2MYy2uysM4pm2Thqvz9rCKd6w2B8hDhFtnpifxERN',plum1='c/j/Qmcj8gXjgCTnbhZHt99y5ZFianqvgGw1RSJ45TQnL62XVt',tell='U/7/QmU7w88CbWwWirfa2fBPmK4AvtWUp7YxE4ZQdDvyME6o43',tell9='R/d/QmRddZnrddfUH4jfeAMiFaX7YGYQic6UiiFkr2KrcTzsPB',fate='Z/3/QmZ3tw7TSRUn4j6vw5LVafxWntnw2A1W9PcAmRUAQKvaNa',fate1='Y/E/QmYE1PgciP8F1iDxLFHiSyAXYFMxhZMeizejwUXZBggFwN',rad='X/E/QmXEX4PRkSRKpgibvKQTEkiErGaDjeYoEZvPQfas2Rs7Dy',rad8='d/P/QmdPyeLgh7LAnjn9F3PATUGBnn2So5vF81iMSLZFEK2cDJ',rad3='W/C/QmWCvH2nnDn4axGgPm8GKeXw8H2zrSaCUZsoKKTJXZX5aY',king='W/s/QmWsqnyqgpTvxHUrMhbmKPT8mgW5Me7p7CQyVoDhpLA9Hv',king5='a/i/Qmai6Z8LmsYhydvBb4D4teRjBdwVREjNoFGC8UufwPnLZP',ode='S/s/QmSsj7o5AWXjdDAgKkXpohjam3ZRYZhcteQXNBw6vsex7s',maid='S/8/QmS816mqZcUx1aRzqUNHhhBvEGkRWbP3nzGaajZD7jzVEC',lull='Q/f/QmQfSNFz8AaSrygNgBn9Y2Pm2kSSbxUT3Li2Ndf49Y2FXY',morn='V/H/QmVHzhRfP7v4UWWHcMw9z6K13ixmZXFFdV26SkBNpXNdVz',morn1='P/U/QmPUNHoPbosz4QLCQuAYoU1NmsCxVQGScfv9xKvq5sTYhV')
N='C C# D D# E F F# G G# A A# B'.split()
nm=lambda p:N[p%12]+str(p//12-1)
def load(k):
    d=json.load(open(R+F[k]+'.json')); q=d.get('resolution',480); T=[]
    for t in d['tracks']:
        T.append((t.get('name'),t.get('program'),t.get('is_drum'),sorted((round(n['time']/q,4),round(n['duration']/q,4),n['pitch'],n.get('velocity',64)) for n in t['notes'] if not n.get('is_grace'))))
    return d,T
if __name__=='__main__':
    for k in F:
        try: d,T=load(k)
        except FileNotFoundError: print(k,'--'); continue
        print(k,(d['metadata'] or {}).get('title'),'res',d.get('resolution'),'tempo',[(round(x['time']/d['resolution'],1),round(x['qpm'],1)) for x in d['tempos'][:6]],'ts',[(x['time']/d['resolution'],x['numerator'],x['denominator']) for x in d['time_signatures'][:4]],'key',[(x['time']/d['resolution'],x.get('root_str') or x.get('fifths'),x.get('mode')) for x in d['key_signatures'][:4]])
        for n,p,dr,t in T: print('   ',n,p,dr,len(t),(nm(min(x[2] for x in t)),nm(max(x[2] for x in t)),'end',max(x[0]+x[1] for x in t)) if t else '')
