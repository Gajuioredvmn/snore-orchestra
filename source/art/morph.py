# 表情＝空間變形場：臉、鬍子、眉毛、面膜都吃同一個場，所以不會分離
import numpy as np
N=['open','close','puck','puff','pinch','sneer','browU','browD','smile','wob','wide']
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def g(v,c,r): d=(v-np.asarray(c))/np.asarray(r); return np.exp(-(d*d).sum(-1))
def field(k,v,P):
    x,y,z=v[:,0],v[:,1],v[:,2]; D=np.zeros_like(v); mw,mh,my,W=P['mw'],P['mh'],P['my'],P['W']; mz=.8+P['mz']; ny=-.2+P['nosey']; nl=P['nosel']; n=P['nose']
    low=ss(my+.05,my-.13,y)*ss(-.35,.3,z)*(1-ss(.55*W,.95*W,np.abs(x))*.6)
    if k=='open': # 下顎繞耳前轉軸往下
        a=np.radians(15)*low; Y,Z=y+.12,z+.1; D[:,1]=Y*np.cos(a)-Z*np.sin(a)-Y; D[:,2]=Y*np.sin(a)+Z*np.cos(a)-Z; q=g(v,(0,my+mh+.05,mz),(mw*1.5,.12,.3)); D[:,1]+=.035*q
    elif k=='close': # 下唇貼上唇
        lift=(2*mh+.012)*.88; core=np.exp(-((x/(mw*1.9))**2)**1.5)*ss(-.1,.35,z); w=ss(my+mh*.75,my-mh*.8,y)*ss(my-.62,my-mh-.08,y)*core; D[:,1]+=lift*w; up=np.exp(-(((y-my-mh-.05)/.12)**2))*core*(y>my); D[:,1]-=.03*up; D[:,2]+=-.02*w
    elif k=='puck': # 嘟嘴往前
        q=np.exp(-((x/(mw*1.7+.06))**2+((y-my)/(mh*1.8+.12))**2))*ss(.3,.75,z); D[:,0]-=x*.34*q; D[:,1]-=(y-my)*.36*q; D[:,2]+=.17*q
    elif k=='puff': # 鼓臉頰
        for s in(-1,1):
            c=np.array((s*.5*W,my+.13,.52)); q=g(v,c,(.34,.34,.42)); d=v-np.array((0,my+.15,.05)); d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-6; D+=d*q[:,None]*.24
        q=g(v,(0,my+.02,.85),(.3,.26,.3)); D[:,2]+=.05*q
    elif k=='pinch': # 鼻子被夾扁：夾口範圍內寬度壓到 ±.06，鼻頭往前擠
        ax=np.abs(x); wy=np.exp(-(((y-ny-.03)/(.20+.05*n))**4)); wz=ss(.60*nl,.80*nl,z); wx=1-ss(.30*n+.02,.46*n+.02,ax); q=wy*wz*wx; t=.058*np.tanh(ax/.085)+.012*ax
        D[:,0]+=np.sign(x)*(t-ax)*q; D[:,2]+=.05*q*np.exp(-(ax/.12)**2); D[:,1]-=.03*q*np.exp(-((y-ny+.12)/.1)**2)
    elif k=='sneer': # 吸氣：鼻翼撐開、上唇抬
        q=np.exp(-(((np.abs(x)-.13*n)/.1)**2+((y-ny+.03)/.12)**2+((z-.95*nl)/.2)**2)); D[:,0]+=np.sign(x)*.035*q; D[:,1]+=.045*q; q=g(v,(0,my+mh+.08,mz),(mw*1.6,.13,.3)); D[:,1]+=.05*q
        for s in(-1,1): q=g(v,(s*.36*W,-.12,.75),(.18,.16,.3)); D[:,1]+=.045*q; D[:,2]+=.02*q
    elif k=='browU':
        q=ss(P['eyey']+.13,P['eyey']+.3,y)*ss(1.05,.55,y)*ss(.1,.5,z); D[:,1]+=.13*q
    elif k=='browD':
        q=np.exp(-(((np.abs(x)-.16)/.2)**2+((y-P['eyey']-.29)/.16)**2))*ss(.3,.6,z); D[:,1]-=.12*q; D[:,0]-=np.sign(x)*.05*q*ss(0,.08,np.abs(x)); D[:,2]+=.03*q
    elif k=='smile':
        for s in(-1,1):
            q=g(v,(s*mw*1.05,my,mz-.05),(.2,.17,.3)); D[:,0]+=s*.09*q; D[:,1]+=.1*q; D[:,2]-=.03*q; q=g(v,(s*.42*W,-.2,.7),(.22,.2,.3)); D[:,1]+=.05*q; D[:,2]+=.035*q
        q=g(v,(0,my-mh-.05,mz),(mw,.1,.3)); D[:,1]-=.02*q
    elif k=='wob': # 頰肉往一邊甩
        q=ss(.05,-.5,y)*ss(-.3,.35,z)*(.45+.55*ss(.1,.45,np.abs(x))); D[:,0]+=.12*q; D[:,1]-=.02*q*np.sign(x)
    elif k=='wide': # 嘴往兩邊拉（咬牙、驚嚇）
        for s in(-1,1): q=g(v,(s*mw,my,mz-.05),(.17,.2,.3)); D[:,0]+=s*.1*q
        q=g(v,(0,my,mz),(mw*1.2,.3,.3)); D[:,1]+=(y-my)*.1*q
    return D
def nrm(k,v,n,P,e=.006):
    J=np.zeros((len(v),3,3))
    for a in range(3): d=np.zeros(3); d[a]=e; J[:,:,a]=(field(k,v+d,P)-field(k,v-d,P))/(2*e)
    J+=np.eye(3); de=np.linalg.det(J); J[np.abs(de)<.05]=np.eye(3); m=np.einsum('nji,nj->ni',np.linalg.inv(J),n); m/=np.linalg.norm(m,axis=1,keepdims=True)+1e-9; return m
