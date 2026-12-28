"""Build the mobile A/B player from two sets of actual gameplay recordings.

python tools/buildcarry.py BEFORE AFTER ../carry.html
Each folder holds 1E.wav ... 8E.wav and matching JSON (T0 = time of beat
zero in the recording, notes = [beat, onset seconds, end seconds, type,
lane, ...]). AFTER/frames holds 360x780 in-game screenshots.
"""
import argparse
import base64
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
# song, first beat, next phrase, screenshot, stage, cue, practice link
SCENES = [
    (5,140,196,0,'音樂廳','跟著〈快樂頌〉聽。原本一口唱完的兩個音，現在常由隔壁的人接第二音。','#practice-5'),
    (6,64,72.5,1,'圖書館','聽翻書和「噓」之間的空隙。紫羊撥一下，白羊就從另一排接話。','&part=2#practice-6'),
    (8,52.5,78,0,'安眠診所','開頭的長低音，先有一人接住，接著再往下沉一個八度。','#play-8'),
    (3,84,108,1,'教召寢室','聽兩張床輪流搶拍。點亮的床讓給班長巡房，其他人繼續唱。','#play-3'),
    (2,72,86,0,'末班區間車','進隧道前的四拍都要點。聽車輪旁邊的氣聲怎麼變成一低一高的呼嚕。','#play-2'),
    (1,120,138,1,'山屋通鋪','聽兩次問答。原本輕輕吸氣的地方，青羊現在用低沉的鼻音答一句。','#play-1')
]

def b64(path):
    return base64.b64encode(path.read_bytes()).decode('ascii')

def take(folder, song, first, until):
    src = folder / f'{song}E'
    data = json.loads(src.with_suffix('.json').read_text())
    assert data['score'] == 1000 and data['M'] == data['wrong'] == 0
    notes = data['notes']
    start = next(t for b,t,*_ in notes if b == first)
    stop = next(t for b,t,*_ in notes if b >= until)
    points = sorted(set(round(t-start,4) for b,t,*_ in notes if first <= b < until))
    length = stop-start
    with TemporaryDirectory() as tmp:
        mp3 = Path(tmp) / 'clip.mp3'
        subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-ss',str(data['T0']+start),
                        '-i',str(src.with_suffix('.wav')),'-t',str(length),'-af',
                        f'afade=t=in:d=0.005,afade=t=out:st={length-.032}:d=0.032',
                        '-threads','1','-c:a','libmp3lame','-q:a','2',str(mp3)],check=True)
        return {'points':points, 'length':length, 'audio':b64(mp3)}

def build(before, after, output):
    songs=[]
    for n,first,stop,frame,name,description,link in SCENES:
        pair=[take(folder,n,first,stop) for folder in [before,after]]
        assert abs(pair[0]['length']-pair[1]['length']) < .001
        photo=b64(after / 'frames' / f'{n}-{frame}.jpg')
        songs.append(dict(id=n,name=name,desc=description,pair=pair,photo=photo,link=link))
        print(name,*[len(t['points']) for t in pair])
    html=(HERE / 'carry.tpl').read_text()
    html=html.replace('@@FONT@@',b64(ROOT/'a/Huninn.woff2')).replace('@@ICON@@',b64(ROOT/'moon-192.png'))
    output.write_text(html.replace('@@SONGS@@',json.dumps(songs,ensure_ascii=False,separators=(',',':'))))

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    for key in ['before','after','output']:
        parser.add_argument(key,type=Path)
    build(**vars(parser.parse_args()))
