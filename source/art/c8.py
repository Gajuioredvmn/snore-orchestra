# 圖書館近景：莫眠跟敖葉坐在長桌後面；莫眠的書拿反了
import s6; from s6 import *
CAM=dict(at=(0,-.10,1.12),el=9,dist=5.0,fov=26.4); GROUPS=['N','L','M']; dream=None; OCC=[(-2.4,2.4,-.66,.02,.0,T)]
def who():
    m=sl2.mo_b(-.30,.250,book=True); a=sl2.ao_b(.30,.245); x=-.30; f=.877
    # 倒過來的書：封面朝鏡頭，字是反的
    c=(x,-.135,T+.165); R=sculpt_rot(14,0,0); B=[]
    for q in(-1,1): B+=[(tuple(np.array(c)+R@np.array((q*.082,.010-.010*0,0))),(.080,.0035,.112),R@sculpt_rot(0,0,-q*9),{'*':'#2f6f8f','y+':'#fff8e6'}),(tuple(np.array(c)+R@np.array((q*.080,.019,0))),(.074,.006,.106),R@sculpt_rot(0,0,-q*9),'#fff8e6')]
    B+=[(tuple(np.array(c)+R@np.array((-.080,-.0065,.050))),(.050,.0012,.012),R@sculpt_rot(0,0,9),'#ffe08a'),(tuple(np.array(c)+R@np.array((-.080,-.0065,.018))),(.036,.0012,.006),R@sculpt_rot(0,0,9),'#ffe08a'),(tuple(np.array(c)+R@np.array((-.080,-.0065,-.050))),(.040,.0012,.032),R@sculpt_rot(0,0,9),'#e58a5a')]
    sl2.crisp('book_mo',B); print('\n'.join(sl.LOG),flush=True)
from sculpt import rot as sculpt_rot
def build(): 
    s6.WHO=who; s6.build()
    for o in list(bpy.data.objects): # 拿掉四個人面前的書跟會翻的紙
        if o.name.startswith('page_') or o.name.startswith('ob_') : bpy.data.objects.remove(o)
    actors.CL[:]=[c for c in actors.CL if not c['name'].startswith('page_')]
    cn=bl.mat('can',H('#7a3a22'),rough=.3,metal=.4); cyl((.46,-.36,T),(.46,-.36,T+.105),.031,cn,col='set',seg=28,bev=.003); cyl((.46,-.36,T+.103),(.46,-.36,T+.108),.026,bl.mat('cant',H('#c8ccd4'),rough=.25,metal=1.),col='set',seg=28); box((.46,-.392,T+.055),(.030,.004,.044),bl.mat('canl',H('#f6e7c4'),rough=.5),.001,'set')
def camera(): s6.camera(CAM)
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c8_{g}.png')
