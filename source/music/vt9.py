# 每個人唱一段旋律，聽起來像車子還是像人
from vt7 import *; import json
VEH=['Vehicle','Car','Race car, auto racing','Engine','Motorcycle','Accelerating, revving, vroom','Motor vehicle (road)','Motorboat, speedboat','Truck','Car passing by']; HUM=['Snoring','Snort','Grunt','Oink','Singing','Vocal music','Chant','Speech','Breathing','Groan','Human voice','Choir','A capella','Fart','Burping, eructation','Animal','Humming','Male singing','Gospel music','Throat clearing','Sheep','Bleat','Quack','Pig','Whistle','Whistling','Sigh','Roar','Wheeze','Gasp']
def big(x): 
    import tag as tg
    global _B
    try: _B
    except NameError:
        import sherpa_onnx as S; D='/home/claude/dl/sherpa-onnx-ced-mini-audio-tagging-2024-04-19/'; _B=S.AudioTagging(S.AudioTaggingConfig(model=S.AudioTaggingModelConfig(ced=D+'model.int8.onnx',num_threads=2),labels=D+'class_labels_indices.csv',top_k=60))
    s=_B.create_stream(); s.accept_waveform(SR,(x/np.abs(x).max()*.6).astype('f4')); return {e.name:float(e.prob) for e in _B.compute(s)}
def sc(x): r=big(x); return sum(r.get(k,0) for k in VEH),sum(r.get(k,0) for k in HUM),r.get('Music',0),sorted(((round(v,2),k) for k,v in r.items() if k in VEH+HUM),reverse=True)[:4]
MB=[(0,.5),(2,.5),(4,.5),(5,.5),(7,1),(4,.5),(0,.5),(5,.5),(4,.5),(2,.5),(0,1.5),(-1,.5),(0,.5),(4,.5),(7,.5),(12,1),(9,.5),(7,.5),(4,.5),(0,1.)]
def play(d,k,mid,bpm=120):
    w,sr=sf.read(f'{d}/{k}.wav'); J=json.load(open(f'{d}/{k}.json'))['s']; lo,hi=J[0][0],J[-1][0]; o=np.zeros(int(12*SR)); t=0.; b=60/bpm
    for q,l in MB:
        m=mid+q; 
        while m>hi+1: m-=12
        while m<lo-1: m+=12
        e=min(J,key=lambda e:abs(e[0]-m)); y=w[int(e[1]*SR):int((e[1]+e[2])*SR)]; r=2**((m-e[0])/12); y=np.interp(np.arange(int(len(y)/r))*r,np.arange(len(y)),y); j=int(t*SR); 
        if j+len(y)<len(o): o[j:j+len(y)]+=y
        t+=l*b
    return o[:int(t*SR)+8000]
if __name__=='__main__':
    ks=sys.argv[1].split(',') if len(sys.argv)>1 else list(json.load(open('/home/claude/snore/dist/a/inst.json')))
    for k in ks:
        J=json.load(open(f'inst/{k}.json'))['s']; mid=(J[0][0]+J[-1][0])//2-4; a=sc(play('/tmp/inst_old',k,mid)); b=sc(play('inst',k,mid)); print(f'{k:5}{mid} 舊 車{a[0]:.2f} 人{a[1]:.2f} 樂{a[2]:.2f}｜新 車{b[0]:.2f} 人{b[1]:.2f} 樂{b[2]:.2f}',b[3])
