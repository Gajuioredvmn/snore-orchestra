# 穿模檢查：每一對即時物件，A 的頂點有多少鑽進 B 裡面、多深（最近頂點的法線方向）
import json,numpy as np,sys,itertools; from scipy.spatial import cKDTree
A='/home/claude/snore/art/out/'; s=sys.argv[1]; J=json.load(open(A+s+'/scene.json')); O={}
for h in J['heads']:
    z=np.load(A+f"toy/{h['k']}.npz"); M=np.array(h['M']); v=(z['v']@M[:3,:3].T)+M[:3,3]; R=M[:3,:3]; n=z['n']@R.T; n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9; O['head_'+(h.get('id') or h['k'])]=(v,n)
for c in J['cloth']:
    z=np.load(A+s+f'/cl_{c}.npz'); O[c]=(z['v'],z['n'])
R=[]
for a,b in itertools.permutations(O,2):
    va,_=O[a]; vb,nb=O[b]; lo,hi=vb.min(0)-.01,vb.max(0)+.01; m=((va>lo)&(va<hi)).all(1)
    if m.sum()<5: continue
    q=va[m]; d,i=cKDTree(vb).query(q); dp=((q-vb[i])*nb[i]).sum(1); ins=(dp<-.006)&(d<.09)
    if ins.sum()>8: R.append((round(float(-dp[ins].min())*100,1),int(ins.sum()),a,b,np.round(q[ins].mean(0),2).tolist()))
for r in sorted(R,reverse=True)[:40]: print('深%.1fcm 頂點%d  %s 進到 %s  位置%s'%r)
