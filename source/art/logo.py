# 枕頭字：打呼交響樂團（每個字不同花布，會凹會鼓，邊上有滾邊）
import sys,numpy as np,math; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl
from kit import *
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as nd
CH='打呼交響樂團'; F='/home/claude/dl/fonts/'
def glyph(c,px=300,font='Huninn-Regular.ttf',fat=13):
    f=ImageFont.truetype(F+font,px); im=Image.new('L',(px+120,px+120)); d=ImageDraw.Draw(im); d.text((60+px/2,60+px/2),c,fill=255,font=f,anchor='mm',stroke_width=fat,stroke_fill=255); return np.asarray(im)>127
def puff(c,mat,edge,x,y,rot,sz=1.,z=0,col='logo',ink=None,fat2=2):
    from skimage.measure import find_contours
    g0=glyph(c,fat=19); g=nd.zoom(g0.astype('f4'),.5,order=1)>.5; g=nd.binary_fill_holes(g); D=nd.distance_transform_edt(g); n=g.shape[0]; h=np.sqrt(np.clip(1-(1-np.clip(D/11,0,1))**2,0,1))*9+np.clip(D-11,0,30)*.10; h=nd.gaussian_filter(h,1.3); r=np.random.default_rng(ord(c)); w=nd.gaussian_filter(r.normal(size=g.shape),4.); w/=np.abs(w).max(); h+=w*1.7*np.clip(D/6,0,1)
    idx=-np.ones(g.shape,int); G=nd.binary_dilation(g,iterations=1); ys,xs=np.where(G); idx[ys,xs]=np.arange(len(ys)); s=sz/(300*.5)
    g2=glyph(c,fat=fat2); g2b=nd.binary_dilation(nd.zoom(g2.astype('f4'),.5,order=1)>.5,iterations=2); h-=nd.gaussian_filter(g2b.astype('f4'),1.6)*1.6 # 繡線把布壓下去
    H=np.where(g,h,-1.5); v=np.stack([(xs-n/2)*s,-(ys-n/2)*s,H[ys,xs]*s],1); a=idx[:-1,:-1];b=idx[:-1,1:];c2=idx[1:,1:];d=idx[1:,:-1]; m=(a>=0)&(b>=0)&(c2>=0)&(d>=0); f=np.stack([a[m],d[m],c2[m],b[m]],1)
    def place(o): o.location=(x,y,z); o.rotation_euler=(0,0,math.radians(rot)); return put(o,col)
    place(bl.mesh('L'+c,v,f,mat=mat))
    for k in find_contours(nd.gaussian_filter(g.astype('f4'),1.3),.5):
        if len(k)>24: place(curve([((b_-n/2)*s,-(a_-n/2)*s,.8*s) for a_,b_ in k[::3]],2.3*s,edge,None,True))
    # 繡字：全解析度
    N=g2.shape[0]; s2=s/2; hb=nd.zoom(h,2,order=1)[:N,:N]; D2=nd.distance_transform_edt(g2); hh=hb*2+np.sqrt(np.clip(1-(1-np.clip(D2/6,0,1))**2,0,1))*7.; G=nd.binary_dilation(g2,iterations=1); ys,xs=np.where(G); idx=-np.ones(g2.shape,int); idx[ys,xs]=np.arange(len(ys)); HH=np.where(g2,hh,hb*2-2)
    v=np.stack([(xs-N/2)*s2,-(ys-N/2)*s2,HH[ys,xs]*s2],1); a=idx[:-1,:-1];b=idx[:-1,1:];c2=idx[1:,1:];d=idx[1:,:-1]; m=(a>=0)&(b>=0)&(c2>=0)&(d>=0); f=np.stack([a[m],d[m],c2[m],b[m]],1); place(bl.mesh('E'+c,v,f,mat=ink))
def pat(name,kind,c1,c2,c3=None,sc=1.):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; p=nt.nodes['Principled BSDF']; n=bl.node; tc=n(nt,'ShaderNodeTexCoord'); sp=n(nt,'ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'],sp.inputs[0])
    def th(sock,k,t): a=n(nt,'ShaderNodeMath',operation='MULTIPLY'); a.inputs[1].default_value=k; nt.links.new(sock,a.inputs[0]); s=n(nt,'ShaderNodeMath',operation='SINE'); nt.links.new(a.outputs[0],s.inputs[0]); g=n(nt,'ShaderNodeMath',operation='GREATER_THAN'); g.inputs[1].default_value=t; nt.links.new(s.outputs[0],g.inputs[0]); return g.outputs[0]
    def mx(f,a,b): q=n(nt,'ShaderNodeMix',data_type='RGBA'); nt.links.new(f,q.inputs[0]); [nt.links.new(v,q.inputs[i]) if hasattr(v,'links') else setattr(q.inputs[i],'default_value',(*H(v),1)) for i,v in((6,a),(7,b))]; return q.outputs[2]
    X,Y=sp.outputs[0],sp.outputs[1]
    if kind=='stripe': c=mx(th(X,46*sc,.35),c1,c2)
    if kind=='plaid': c=mx(th(Y,38*sc,.55),mx(th(X,38*sc,.55),c1,c2),c3 or c2)
    if kind=='dot': v=n(nt,'ShaderNodeTexVoronoi',inp={'Scale':9.*sc,'Randomness':.12}); nt.links.new(tc.outputs['Object'],v.inputs['Vector']); g=n(nt,'ShaderNodeMath',operation='LESS_THAN'); g.inputs[1].default_value=.27; nt.links.new(v.outputs['Distance'],g.inputs[0]); c=mx(g.outputs[0],c1,c2)
    if kind=='flower': v=n(nt,'ShaderNodeTexVoronoi',inp={'Scale':6.5*sc,'Randomness':.7}); nt.links.new(tc.outputs['Object'],v.inputs['Vector']); r=n(nt,'ShaderNodeValToRGB'); r.color_ramp.interpolation='CONSTANT'; e=r.color_ramp.elements; e[0].color=(*H('#f7c93a'),1); e[1].position=.10; e[1].color=(*H('#fde4ec'),1); [setattr(e.new(a),'color',(*H(q),1)) for a,q in((.20,'#f28fb0'),(.33,'#2f8a4e'),(.40,c1))]; nt.links.new(v.outputs['Distance'],r.inputs[0]); c=r.outputs[0]
    nt.links.new(c,p.inputs['Base Color']); p.inputs['Roughness'].default_value=.85; p.inputs['Sheen Weight'].default_value=.5; p.inputs['Specular IOR Level'].default_value=.2; t=n(nt,'ShaderNodeTexNoise',inp={'Scale':150.,'Detail':2}); b=n(nt,'ShaderNodeBump',inp={'Strength':.16,'Distance':.01}); nt.links.new(tc.outputs['Object'],t.inputs['Vector']); nt.links.new(t.outputs[0],b.inputs['Height']); nt.links.new(b.outputs[0],p.inputs['Normal']); return m
if __name__=='__main__':
    bl.reset(48,(1200,900)); bpy.context.scene.render.film_transparent=True
    M=[pat('p0','stripe','#2f5fa8','#3f74c0'),pat('p1','plaid','#d9652f','#e67a42','#c9541f'),pat('p2','flower','#c2182b','#fff',sc=.8),pat('p3','dot','#1f8580','#58b3a6',sc=1.3),pat('p4','plaid','#d9487a','#e8648f','#c43566'),pat('p5','stripe','#55703c','#67844a',sc=.8)]
    E=[bl.mat('e%d'%i,H(c),rough=.6,sheen=.3) for i,c in enumerate(('#f3e6c8','#f7d9a0','#f7c93a','#f6efda','#ffe0ea','#e6e2b8'))]
    ink=bl.mat('ink',H('#fff1cf'),rough=.45,spec=.4,sheen=.4); nt=ink.node_tree; p=nt.nodes['Principled BSDF']; w=bl.node(nt,'ShaderNodeTexWave',inp={'Scale':46.,'Distortion':.4}); w.bands_direction='DIAGONAL'; tc=bl.node(nt,'ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],w.inputs[0]); bp=bl.node(nt,'ShaderNodeBump',inp={'Strength':.35,'Distance':.012}); nt.links.new(w.outputs[1],bp.inputs['Height']); nt.links.new(bp.outputs[0],p.inputs['Normal'])
    P=[(-.60,.58,7,1.12),(.60,.54,-6,1.12),(-1.29,-.62,-5,.84),(-.44,-.68,4,.86),(.43,-.61,-4,.86),(1.29,-.68,6,.84)]
    for i,c in enumerate(CH): x,y,r,s=P[i]; puff(c,M[i],E[i],x,y,r,s,ink=ink,fat2=(9,4,8,1,1,2)[i])
    bl.world((.55,.6,.8),.45); bl.area((-2.6,3.2,3.6),(0,0,0),1.2,210,(1,.93,.82)); bl.area((3.,-1.5,3.2),(0,0,0),2.,60,(.6,.7,1.)); bl.area((0,-3.2,2.),(0,0,0),1.5,40,(1,.8,.7))
    bl.cam((0,-1.0,7.6),(0,-.03,0),25.4,sensor_v=False); s=bpy.context.scene; s.render.image_settings.color_mode='RGBA'; bl.render('/home/claude/snore/art/out/logo.png')
