# 大頭照切圖、床頭櫃、報紙照片
from PIL import Image,ImageFilter; import numpy as np,os,sys
A='/home/claude/snore/art/out/'; O='/home/claude/snore/dist/a/'
if os.path.exists(A+'port.png'):
    im=Image.open(A+'port.png').convert('RGB'); s=im.width//6
    for i,k in enumerate(['fan','zhen','xia','mo','lai','du','cai','ke','hu','meng','yao','fang','yan','ba','ma','jie','baby','dog']): im.crop((i%6*s,i//6*s,i%6*s+s,i//6*s+s)).resize((200,200),Image.LANCZOS).save(O+f'f_{k}.webp',quality=82,method=6)
    print('大頭照 ok')
if os.path.exists(A+'desk.png'): im=Image.open(A+'desk.png').convert('RGB'); im.save(O+'desk.webp',quality=84,method=6); print('床頭櫃',im.size,os.path.getsize(O+'desk.webp')//1024,'KB')
for i in(1,2): # 報紙網點
    p=f'/tmp/news{i}.png'
    if not os.path.exists(p): continue
    g=(np.asarray(Image.open(p).convert('RGB').resize((720,376),Image.LANCZOS)).astype('f4')/255)@np.array([.92,.16,-.08],'f4'); g=np.clip((g-g.min())/(np.percentile(g,99)-g.min()+1e-6),0,1)**.85; y,x=np.mgrid[0:376,0:720]; a=np.pi/4; u,v=(x*np.cos(a)+y*np.sin(a))/4.2,(-x*np.sin(a)+y*np.cos(a))/4.2; t=.5+.25*(np.cos(2*np.pi*u)+np.cos(2*np.pi*v)); h=np.clip((g-t)*5+.5,0,1); o=g*.35+h*.65; Image.fromarray((np.clip(o*.80+.10,0,1)*255).astype('u1')).filter(ImageFilter.GaussianBlur(.4)).save(O+f'news{i}.webp',quality=72,method=6); print('報紙',i,os.path.getsize(O+f'news{i}.webp')//1024,'KB')
