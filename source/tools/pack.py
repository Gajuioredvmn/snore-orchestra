# 素材打包：頭、寢具、頂點光、背景 → dist/a
import numpy as np,json,base64,sys,os,zlib
sys.path.insert(0,'/home/claude/snore/art'); 
from PIL import Image
A='/home/claude/snore/art/out/'; O='/home/claude/snore/dist/a/'; os.makedirs(O,exist_ok=True)
def blob(path,meta,arrs):
    b=b'';m=dict(meta);m['a']={}
    for k,a in arrs.items():
        a=np.ascontiguousarray(a); p=(-len(b))%4; b+=b'\0'*p; m['a'][k]=[len(b),a.size,a.dtype.str[1:]]; b+=a.tobytes()
    json.dump(dict(m=m,d=base64.b64encode(zlib.compress(b,9)).decode()),open(path,'w'),separators=(',',':')); return os.path.getsize(path)
def sq(c,s): return np.clip(np.sqrt(np.clip(c/s,0,1))*255+.5,0,255).astype('u1')
def head(k): # 公仔頭
    z=np.load(A+f'toy/{k}.npz'); v,n,c,f,m=z['v'],z['n'],z['c'],z['f'],z['m']; P=json.loads(str(z['P'][0])); Q=float(np.abs(v).max())*1.01
    if k=='guo': w_=(m==2)&(v[:,1]<.90)&(v[:,2]>.25)&(np.abs(v[:,0])<.40); v=v.copy(); v[w_]*=.86
    return blob(O+f'h_{k}.json',dict(k=k,nv=len(v),q=round(Q,5),P=P),dict(p=np.round(v/Q*32767).astype('i2'),n=np.concatenate([np.clip(np.round(n*127),-127,127).astype('i1'),m[:,None].astype('i1')],1),c=np.concatenate([sq(c,1.),(z['a'].clip(0,1)*255).astype('u1')[:,None]],1),i=f.astype('u2')))
def geo(D,k): # 頂點、底色、法線、面
    q=np.load(D+f'cl_{k}.npz') if os.path.exists(D+f'cl_{k}.npz') else np.load(A+f"toy/{HK[k[5:]]}.npz"); return q['v'],(q['c0'] if 'c0' in q.files else q['c']),q['n'],q['f']
HK={}; MOV=set(); OV=dict(s4=['quilt_baby'],c4=['quilt_baby'],s5=['quilt_'+k for k in 'ba cai baby dog du ma zhen xia hu yao fang lai'.split()])
SK5=dict(fan='#f3bd92',zhen='#fcd3b6',xia='#e9b388',lai='#f5c7a0',du='#f9cfa8',cai='#eebb92',hu='#edb487',fang='#f9cda6',yao='#f3c29b',ba='#eab389',ma='#fbd0b0',baby='#fddbc6',dog='#e8b06c')
def sh9(n): x,y,z=n.T; return np.stack([x*0+1,x,y,z,x*y,y*z,x*z,x*x-y*y,3*z*z-1],1)
FL=set(); CN={}
def recol(k,c):
    if k!='bust_yan': return c
    sk=c[:,0]>c[:,1]*1.30; wh=c.min(1)>.45; ol=np.array([.159,.205,.073]); return np.where((sk|wh)[:,None],c,ol[None]*np.clip(c.mean(1,keepdims=True)/ol.mean(),.80,1.02)).astype('f4')
def fix(z,D): # 去雜點：同一塊零件裡、位置與朝向相近的頂點互相平均；離群與無效值換掉
    from scipy.spatial import cKDTree; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc_; R={}
    for k in z.files:
        a=z[k].copy(); v,al,nm,f_=geo(D,k); b=~np.isfinite(a).all(1)
        if k in('tis_gan','slip_mo'): # 方方正正的小道具：一面一塊，不要跟別面混在一起
            al=np.clip(al,.02,1); e=np.nan_to_num(a)/al; al=np.repeat(al[:1],len(al),0) if k=='slip_mo' else al; g_=np.round(nm*4).astype(int)*np.array([1,100,10000])[None]; g_=g_.sum(1)
            for u in np.unique(g_): q=g_==u; e[q]=e[q].mean(0)*.8+e[q]*.2
            R[k]=(e*al).astype('f4'); continue
        if b.any(): a[b]=a[~b][cKDTree(v[~b]).query(v[b],k=4)[1]].mean(1)
        al=np.clip(al,.02,1); e=a/al; al=recol(k,np.clip(CN[k],.02,1) if k in CN else al); lu=e.mean(1); lb=cc_(coo_matrix((np.ones(len(f_)*2),(np.r_[f_[:,0],f_[:,1]],np.r_[f_[:,1],f_[:,2]])),shape=(len(v),len(v))),directed=False)[1]; F_=np.concatenate([v/np.abs(v).max()*3,nm*.6,lb[:,None]*9.],1); d,ix=cKDTree(F_).query(F_,k=22 if k.startswith('head_') else 14); L=lu[ix]; md=np.median(L,1); bad=(lu>1.35*md+.004)|(lu<.6*md-.002); w=np.exp(-((L-md[:,None])/(.28*md[:,None]+.01))**2)+1e-6; w/=w.sum(1,keepdims=True); sm=(e[ix]*w[...,None]).sum(1); t=.62 if k.startswith('head_') else .60
        e=np.where(bad[:,None],sm,(1-t)*e+t*sm)
        if k.startswith(('head_','body_','walk_','arm_','bust_','quilt','wrap')): # 皮膚與衣服：大範圍抹勻，太黑的角落拉回來
            sk=np.load(A+f"toy/{HK[k[5:]]}.npz")['m'] if k.startswith('head_') else None; n_=len(v); K=min(90,n_-1); T_=cKDTree(F_); d2,i2=T_.query(F_,k=K); big=np.median(e[i2],1); lb_=big.mean(1); lo=e.mean(1); fl=.66 if k.startswith('head_') else .60; f2=np.clip(fl*lb_/np.maximum(lo,1e-5),1,None); e=e*f2[:,None]
            if sk is not None:
                w=(sk==0)|(sk==3)
                for _ in range(2): e=np.where(w[:,None],.25*e+.75*e[i2[:,:46]].mean(1),e)
        if k.startswith(('body_','walk_','arm_','bust_')): # 蓋在被子裡的部分是全黑的，露出來一點點就會變黑邊：抄最近的亮處
            lu=e.mean(1); th=.16*np.percentile(lu,72); dk=lu<th
            if dk.any() and (~dk).sum()>40:
                T2=cKDTree(np.concatenate([v[~dk],nm[~dk]*.02],1)); d3,i3=T2.query(np.concatenate([v[dk],nm[dk]*.02],1),k=14); w=1/(d3+.004)**2; w/=w.sum(1,keepdims=True); fill=(e[~dk][i3]*w[...,None]).sum(1)*.78; mx=np.clip(lu[dk]/max(th,1e-6),0,1)[:,None]; e[dk]=np.maximum(e[dk],fill*(1-mx*.35))
                T3=cKDTree(F_); i4=T3.query(F_,k=16)[1]; e=np.where((lu<th*1.6)[:,None],e[i4].mean(1),e)
        if k.startswith(('quilt','wrap')): # 手和手機壓著的地方會黑成一塊：大範圍中位數當下限
            sub=np.random.default_rng(1).permutation(len(v))[:min(len(v),6000)]; T5=cKDTree(np.concatenate([v[sub],nm[sub]*.10],1)); i5=T5.query(np.concatenate([v,nm*.10],1),k=max(60,len(sub)//(14 if len(v)>3000 else 3)))[1]; lu=e.mean(1); m5=np.median(lu[sub][i5],1); f5=np.clip(.56*m5/np.maximum(lu,1e-5),1,None)
            if f5.max()>1:
                c5=np.median(e[sub][i5][:,:,:],1); mix_=np.clip((f5-1)/1.2,0,1)[:,None]; tgt=c5*(.60); e=np.where(f5[:,None]>1,e*(1-mix_)+np.maximum(tgt,e)*mix_,e); T6=cKDTree(F_); i6=T6.query(F_,k=12)[1]; e=np.where(f5[:,None]>1.02,e[i6].mean(1),e)
        if k.startswith(('quilt','wrap','body_','walk_','arm_')): # 色相抹勻，去掉零星的紅點
            lu=e.mean(1,keepdims=True); hu=e/np.maximum(lu,1e-5); T7=cKDTree(F_); i7=T7.query(F_,k=60)[1]; e=np.maximum(lu,1e-5)*(.15*np.clip(hu,.3,1.9)+.85*np.median(hu[i7],1))
        if k in FL: # 小被子原本被衣服蓋住的那幾排
            lu=e.mean(1); th=.42*np.percentile(lu,62); dk=lu<th; T2=cKDTree(np.concatenate([v[~dk],nm[~dk]*.05],1)); d3,i3=T2.query(np.concatenate([v[dk],nm[dk]*.05],1),k=24); w=1/(d3+.01)**2; w/=w.sum(1,keepdims=True); f3=(e[~dk][i3]*w[...,None]).sum(1)*.86; e[dk]=np.maximum(e[dk],f3); i4=cKDTree(F_).query(F_,k=26)[1]; e=np.where((lu<th*1.5)[:,None],e[i4].mean(1),e)
        if D.endswith('/s7/') and k in('body_bian','body_lei'): # 手伸進毯子底下：毯子裡面全黑的頂點，用外面亮的補
            lu=e.mean(1); th=.50*np.median(lu[(v[:,2]>.72)&(nm[:,1]<-.2)]); dk=lu<th; ok=(~dk)&(v[:,2]>.60); q=np.where(dk&(v[:,2]>.50))[0]; d3,i3=cKDTree(np.concatenate([v[ok],nm[ok]*.03],1)).query(np.concatenate([v[q],nm[q]*.03],1),k=16); w=1/(d3+.008)**2; w/=w.sum(1,keepdims=True); f3=(e[ok][i3]*w[...,None]).sum(1); t=np.clip((.075-d3[:,0])/.06,0,1)[:,None]; e[q]=e[q]*(1-t)+np.maximum(e[q],f3*.92)*t
        if D.endswith('/s8/') and k[:5] in('body_','shin_') and k[5:] in('hou','gan','guo','liu'): # 膝蓋：小腿是另一塊，兩塊疊在一起的地方烘成黑點，用旁邊亮的補再抹勻
            pv=np.array(json.load(open(D+'scene.json'))['qm']['shin_'+k[5:]]['pv']); r=np.linalg.norm(v-pv,axis=1); reg=r<.27; lu=e.mean(1); hf=nm[:,1]<.25; th=.72*np.percentile(lu[reg&hf],58); ok=(lu>=th)&(r<.36)&hf; q=np.where(reg&(lu<th))[0]
            d3,i3=cKDTree(np.concatenate([v[ok],nm[ok]*.035],1)).query(np.concatenate([v[q],nm[q]*.035],1),k=18); w=1/(d3+.012)**2; w/=w.sum(1,keepdims=True); f3=(e[ok][i3]*w[...,None]).sum(1); t=np.clip((.27-r[q])/.07,0,1)[:,None]*np.clip((.45-nm[q,1])/.5,.25,1)[:,None]; e[q]=e[q]*(1-t)+np.maximum(e[q],f3)*t
            if k[:5]=='shin_': # 鞋底貼著地是全黑的，踢起來會看到：用鞋子側面的光補
                sd=(v[:,2]<.12)&(nm[:,2]>-.2)&(nm[:,1]<.3); lu=e.mean(1); s0=np.median(e[sd],0); dk=(v[:,2]<.14)&(lu<.62*float(s0.mean())); e[dk]=np.maximum(e[dk],s0[None]*np.clip(.62+.30*nm[dk,2:3],.36,.62))
            i4=cKDTree(np.concatenate([v,nm*.05],1)).query(np.concatenate([v,nm*.05],1),k=20)[1]; t=np.clip((.24-r)/.08,0,1)[:,None]*.85
            for _ in range(2): e=e*(1-t)+e[i4].mean(1)*t
        if k in MOV: # 會到處走動的人：不能留著固定位置的影子，改成只跟面的朝向有關
            lu=e.mean(1); w=np.where(lu>.30*np.percentile(lu,94),1.,.10)[:,None]; B_=sh9(nm); C9=np.linalg.lstsq(B_*w,e*w,rcond=None)[0]; g_=B_@C9; e=np.maximum(g_,.18*np.percentile(e,80,axis=0)[None])*(.80+.20*np.clip(lu/np.maximum(g_.mean(1),1e-5),.55,1.1))[:,None]
            if D.endswith('/s6/'): cap=1.7*max(1e-4,float(np.median(e.mean(1)[nm[:,1]<-.55]))); L_=e.mean(1,keepdims=True); e=e*(cap*np.tanh(L_/cap)/np.maximum(L_,1e-6)) # 背後是窗，後腦勺不要過曝
        R[k]=(e*al).astype('f4')
    class Z(dict): files=property(lambda s:list(s))
    return Z(R)
def plates(s,D,H=1560,QL=90): # 背景；有高版（tp_）就用高版，不縮
    import cv2; ps={}; tot=0; E=0; T_=os.path.exists(D+'tp_L.npy'); pre='tp_' if T_ else 'pl_'; IP=D+('TI.png' if T_ else 'I.png')
    for g in('N','L','D0','D1','M','F'):
        p=D+f'{pre}{g}.npy'
        if not os.path.exists(p): continue
        a=np.load(p).astype('f4'); h,w=a.shape[:2]; S=float(np.clip(np.percentile(a[-1560:].max(2) if T_ else a.max(2),99.5),.02,6))*1.05; im=np.sqrt(np.clip(a/S,0,1))
        if T_: E=round((h-1560)/780,5)
        elif h!=H: im=cv2.resize(im,(int(round(w*H/h)),H),interpolation=cv2.INTER_AREA)
        r=np.random.default_rng(1); im=np.clip(im*255+r.uniform(-.5,.5,im.shape[:2])[...,None]+.5,0,255).astype('u1'); fn=O+f'{s}_{g}.webp'; Image.fromarray(im).save(fn,'WEBP',quality=QL if g!='F' else 72,method=6); ps[g]=[round(S,4),im.shape[1],im.shape[0]]; tot+=os.path.getsize(fn)
    if 'D1' in ps: # 夢裡有羊／沒羊的差異遮罩放進 D1 的透明度
        w_,h_=ps['D1'][1:]; I=np.asarray(Image.open(IP))[...,0]; I=cv2.resize(I,(w_,h_),interpolation=cv2.INTER_NEAREST); m=(cv2.dilate((I>0).astype('u1'),np.ones((5,5)))>0); m=cv2.GaussianBlur(m.astype('f4'),(0,0),1.0); fn=O+f'{s}_D1.webp'; rgb=np.asarray(Image.open(fn).convert('RGB')); Image.fromarray(np.dstack([rgb,(m*255).astype('u1')])).save(fn,'WEBP',quality=QL,method=6,exact=True,alpha_quality=80); tot+=os.path.getsize(fn)
    if os.path.exists(IP): import shutil; shutil.copy(IP,O+f'{s}_I.png'); ps['I']=[1]
    return ps,tot,E
def only(s): # 只換背景，不動人和被子
    ps,tot,E=plates(s,A+s+'/'); p=O+f'{s}.json'; J=json.load(open(p)); J['m']['pl']=ps; J['m']['E']=E; json.dump(J,open(p,'w'),separators=(',',':')); return tot,E,ps
def stage(s,H=1560,QL=90):
    D=A+s+'/'; J=json.load(open(D+'scene.json')); CN.clear(); CN.update({c:np.load(D+f'cl_{c}.npz')['c'] for c in J['cloth'] if 'c0' in np.load(D+f'cl_{c}.npz').files}); FL.clear(); FL.update(OV.get(s,[])); MOV.clear(); MOV.update({'s3':['head_yan','bust_yan'],'s6':['head_jing','bust_jing']}.get(s,[])); HK.clear(); HK.update({(h.get('id') or h['k']):h['k'] for h in J['heads']}); G=[g for g in 'NLDM' if os.path.exists(D+f'vb_{g}.npz')]; V={g:fix(np.load(D+f'vb_{g}.npz'),D) for g in G}
    scl={g:(float(np.percentile(np.concatenate([V[g][k].max(1) for k in V[g].files]),99.6))*1.15 if V[g].files else 1.) for g in G}; tot=0
    ar={};mt=dict(cam=J['cam'],g=G,vs=scl,heads=J['heads'],cloth=[],paths=J.get('paths') or {},occ=J.get('occ') or [])
    for h in J['heads']:
        k='head_'+(h.get('id') or h['k'])
        for g in G: ar[f'{k}_{g}']=sq(V[g][k],scl[g])
    for c in J['cloth']:
        z=dict(np.load(D+f'cl_{c}.npz')); (z['c'].__setitem__(slice(24,None),z['c'][0]) if c=='slip_mo' else None); z=type('Z',(dict,),{'files':property(lambda s_:list(s_))})(z); qm=J['qm'].get(c)
        if c in OV.get(s,()): # 小被子：推到衣服外面，不要互相穿過
            from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter as gf0; import colorsys; k_=c[6:]; b_=np.load(D+f'cl_body_{k_}.npz'); bc=b_['c']/np.linalg.norm(b_['c'],axis=1,keepdims=True); hx=SK5[k_].lstrip('#'); sk=np.array([(lambda q:q/12.92 if q<=.04045 else ((q+.055)/1.055)**2.4)(int(hx[i_:i_+2],16)/255) for i_ in(0,2,4)]); sk/=np.linalg.norm(sk); kp=np.linalg.norm(bc-sk,axis=1)>.10 if k_!='dog' else np.ones(len(bc),bool); B3=b_['v'][kp]; nu_=45 if len(z['v'])==1800 else 61; v_=z['v'].copy(); R_=.030 if s in('s4','c4') else .020
            nb=cKDTree(B3[:,:2]).query_ball_point(v_[:,:2],R_); need=np.array([max((B3[j_,2] for j_ in q_),default=-9) for q_ in nb])+(.010 if s in('s4','c4') else .008); up=np.clip(need-v_[:,2],0,.12).reshape(-1,nu_); up=np.maximum(gf0(up,1.6),up*.98); v_[:,2]+=up.reshape(-1); z['v']=v_
            G3=v_.reshape(-1,nu_,3); n3=np.cross(np.gradient(G3,axis=1),np.gradient(G3,axis=0)); n3/=np.linalg.norm(n3,axis=2,keepdims=True)+1e-9; n3*=np.sign((n3*z['n'].reshape(-1,nu_,3)).sum(2,keepdims=True)+1e-9); z['n']=n3.reshape(-1,3)
        if qm and qm.get('kind')=='q': # 花色座標改用布面實際長度，才不會被拉長
            nu=qm.get('nu') or (45 if len(z['v'])==1800 else 61); P_=z['v'].reshape(-1,nu,3); cn=nu//2; dv=np.linalg.norm(np.diff(P_,axis=0),axis=2); sl=np.vstack([np.zeros((1,nu)),np.cumsum(dv,0)]); k_=np.ones(9)/9; Lc=float(sl[-1,cn]); S_=1-(sl[-1][None]-sl)/Lc; du=np.linalg.norm(np.diff(P_,axis=1),axis=2); cu=np.hstack([np.zeros((len(P_),1)),np.cumsum(du,1)]); la=cu-cu[:,cn:cn+1]; W_=float(np.percentile(np.abs(la),99.8)); la=la/W_
            from scipy.ndimage import gaussian_filter as gf; S_=gf(S_,(0,1.2),mode='nearest'); la=gf(la,(1.6,0),mode='nearest'); z['s']=np.clip(S_,0,1.5).reshape(-1).astype('f4'); z['lat']=np.clip(la,-1,1).reshape(-1).astype('f4'); qm=dict(qm,L=round(Lc,4),W=round(W_,4),nu=nu)
        Q=float(np.abs(z['v']).max())*1.01; nv=len(z['v']); mt['cloth'].append(dict(n=c,q=Q,m=qm,**({'L':float(z['L'])} if 'L' in z.files else {}))); ar[c+'_p']=np.round(z['v']/Q*32767).astype('i2'); ar[c+'_n']=np.concatenate([np.clip(np.round(z['n']*127),-127,127).astype('i1'),np.zeros((nv,1),'i1')],1); ar[c+'_c']=np.concatenate([sq(recol(c,z['c']),1.),np.zeros((nv,1),'u1')],1); ar[c+'_i']=z['f'].astype('u2'); dd=z['dd'] if 'dd' in z.files else np.zeros((nv,3)); ar[c+'_d']=np.concatenate([np.clip(np.round(dd*127),-127,127).astype('i1'),np.zeros((nv,1),'i1')],1); ar[c+'_s']=np.round(np.stack([np.clip(z['s'],0,1.5)/1.5,z['lat']*.5+.5],1)*65535).astype('u2')
        for g in G:
            C_=V[g][c]
            if c.startswith('quilt'): # 邊緣幾排貼著腳跟下巴會烘成黑的，改抄內側
                nu=61 if nv==61*112 else ((qm or {}).get('nu') or 61); al=np.clip(z['c'],.02,1); E=(C_/al).reshape(-1,nu,3); n_=len(E); a_,b_=max(4,int(n_*.055)),max(3,int(n_*.03)); E=E.copy(); md=np.median(E[a_:a_+6],0); w=np.linspace(0,1,a_)[:,None,None]
                for j in range(a_): E[j]=np.maximum(E[j],md*(.60+.40*j/a_))
                mt_=np.median(E[n_-b_-6:n_-b_],0)
                for j in range(n_-b_,n_): E[j]=np.maximum(E[j],mt_*.80)
                E[:,0]=np.maximum(E[:,0],E[:,3]*.55); E[:,1]=np.maximum(E[:,1],E[:,3]*.75); E[:,-1]=np.maximum(E[:,-1],E[:,-4]*.55); E[:,-2]=np.maximum(E[:,-2],E[:,-4]*.75); C_=(E.reshape(-1,3)*al).astype('f4')
            ar[f'{c}_{g}']=sq(C_,scl[g])
    ps,tot,E=plates(s,D,H,QL)
    if E: mt['E']=E
    mt['pl']=ps; return blob(O+f'{s}.json',mt,ar),tot,scl,ps
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a[:3]=='pl:': print(a,only(a[3:])); continue
        if a=='heads': print({f[:-4]:head(f[:-4]) for f in sorted(os.listdir(A+'toy')) if f.endswith('.npz')})
        else: print(a,stage(a))
