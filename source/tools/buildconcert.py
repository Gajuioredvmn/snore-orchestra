"""python buildconcert.py path/to/recordings  (WAVs + rec.log)"""
import ast,base64,json,re,sys,subprocess,wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
ASSETS=ROOT/'a'
TRACKS=[
 ('小夜曲','莫札特','山屋通鋪','fan zhen xia'),
 ('丟丟銅仔','宜蘭民謠','末班區間車','lai cai du ke'),
 ('山大王的宮殿','葛利格','教召寢室','hu meng fang yao'),
 ('拉德茨基進行曲','老約翰・史特勞斯','老家客廳','ba ma jie dog'),
 ('快樂頌','貝多芬','音樂廳','fan meng jie ke'),
 ('糖梅仙子之舞','柴可夫斯基','圖書館','wen bao lun tong'),
 ('威廉・泰爾序曲','羅西尼','電影院','yu mi bian lei'),
 ('命運','貝多芬','安眠診所','hou gan guo liu')]
sys.path.insert(0,str(HERE.parent))
from chart.duo import clock

def waveform(x):
    bins=np.array([np.mean(b*b)**.5 for b in np.array_split(x,84)])
    return np.rint(3+30*bins/bins.max()).astype(int).tolist()

def inline(p):
    return base64.b64encode(p.read_bytes()).decode('ascii')

def build(folder):
    log=(folder/'rec.log').read_text()
    records={int(n):ast.literal_eval(info) for n,info in re.findall(r'(?m)^([1-8]) E 高手 (\{[^\n]+?\})',log)}
    def encode(n):
        title,author,place,characters=TRACKS[n-1]
        perf=records[n]
        assert perf['end']=='ok' and perf['wild']==0 and perf['score']==1000, perf
        chart=json.loads((ASSETS/'ch.json').read_text())[str(n)]['E']
        note=next(q for q in chart if q[:3]==[4,'tap',3]) if n==4 else chart[0]
        stamp=clock(json.loads((ASSETS/f'm{n}.json').read_text()))
        miss_at=stamp(note[0])+.16
        beat,label=[(104,'三床接力'),(76,'車輪對答'),(140,'全寢合奏'),(272,'全家反拍'),
                    (72,'四排輪唱'),(56,'長按轉音'),(130,'疾馳合奏'),(84,'滑奏接力')][n-1]
        src=folder/f's{n}_E_高手.wav'
        with wave.open(str(src)) as f:
            assert f.getsampwidth()==2
            start=round(perf['T0']*f.getframerate())
            f.setpos(start)
            seconds=(f.getnframes()-start)/f.getframerate()
            x=np.frombuffer(f.readframes(f.getnframes()),'<i2').astype('f4')
        # 同一個起點，切換到節拍音軌或漏一個指定音的實錄。
        def take(source,offset,length=None,volume=1):
            cmd=['ffmpeg','-loglevel','error','-i',str(source),'-ss',str(offset)]
            if length:
                cmd+=['-t',str(length),'-af',f'volume={volume},afade=t=out:st={length-.24}:d=0.22']
            return subprocess.check_output(cmd+['-ar','44100','-ac','2','-f','s16le','-'])
        def pack(raw):
            blob=subprocess.check_output(['ffmpeg','-loglevel','error','-ar','44100','-ac','2','-f','s16le','-i','pipe:0','-c:a','libmp3lame','-b:a','128k','-f','mp3','pipe:1'],input=raw)
            return dict(mp3=base64.b64encode(blob).decode('ascii'),seconds=len(raw)/(4*44100),wave=waveform(np.frombuffer(raw,'<i2').astype('f4')))
        lost=folder/f's{n}_E_漏拍.wav'
        tracks=[pack(x.astype('<i2').tobytes()),pack(take(ASSETS/f'pulse{n}.mp3',.1,12,.68)),pack(take(lost,perf['T0'],12))]
        assert all(abs(t['seconds']-12)<.01 for t in tracks[1:])
        print(n,title,'漏拍',round(miss_at,2),round(seconds,2),flush=True)
        return dict(title=title,author=author,spot=round(stamp(beat),3),label=label,place=place,cast=[inline(ASSETS/f'f_{k}.webp') for k in characters.split()],seconds=seconds,when=round(miss_at,3),lane=note[2],tracks=tracks)
    with ThreadPoolExecutor(max_workers=2) as pool:
        data=list(pool.map(encode,range(1,9)))
    html=(HERE/'concert.tpl').read_text().replace('@@LOGO@@',inline(ASSETS/'logo.webp')).replace('@@FONT@@',inline(ASSETS/'Huninn.woff2')).replace('@@SONGS@@',json.dumps(data,ensure_ascii=False,separators=(',',':')))
    (ROOT/'concert.html').write_text(html)
if __name__=='__main__':
    build(Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path('recordings'))
