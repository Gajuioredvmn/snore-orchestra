# 標籤模型的細部分數（對數），機率很小也看得出高低
import os,numpy as np,sherpa_onnx as S
D='/home/claude/dl/sherpa-onnx-ced-mini-audio-tagging-2024-04-19/'
_B=None
def allp(x,sr=44100):
    global _B
    if _B is None: _B=S.AudioTagging(S.AudioTaggingConfig(model=S.AudioTaggingModelConfig(ced=D+'model.int8.onnx',num_threads=2),labels=D+'class_labels_indices.csv',top_k=527))
    s=_B.create_stream(); s.accept_waveform(sr,(x/np.abs(x).max()*.6).astype('f4')); return {e.name:float(e.prob) for e in _B.compute(s)}
def L(p): p=np.clip(p,1e-6,1-1e-6); return float(np.log10(p/(1-p)))
G=dict(呼=['Snoring','Snort'],人=['Breathing','Wheeze','Groan','Grunt','Humming','Throat clearing','Gargling','Burping, eructation','Sigh','Gasp','Fart'],唱=['Singing','Male singing','Vocal music','Chant','Mantra','Choir','A capella','Yodeling'],弦=['Guitar','Plucked string instrument','Acoustic guitar','Bass guitar','Electric guitar','Sitar','Banjo'],合=['Synthesizer','Electronic music','Sampler','Electronic organ'],車=['Vehicle','Car','Engine','Motorcycle','Race car, auto racing','Accelerating, revving, vroom','Motorboat, speedboat','Truck'],樂=['Music'])
def sc(x): p=allp(x); return {k:round(max(L(p.get(q,0)) for q in v),1) for k,v in G.items()}
