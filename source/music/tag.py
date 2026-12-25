import os,sys,numpy as np
def tagger():
    import sherpa_onnx as S; D='/home/claude/dl/sherpa-onnx-ced-mini-audio-tagging-2024-04-19/'; return S.AudioTagging(S.AudioTaggingConfig(model=S.AudioTaggingModelConfig(ced=D+'model.int8.onnx',num_threads=1),labels=D+'class_labels_indices.csv',top_k=int(os.environ.get('TK','12'))))
_T=None
def tag(x,sr=44100):
    global _T
    fd=os.dup(2); nl=os.open(os.devnull,os.O_WRONLY); os.dup2(nl,2)
    try:
        if _T is None: _T=tagger()
        s=_T.create_stream(); s.accept_waveform(sr,np.asarray(x,'f4')); r=[(e.name,round(float(e.prob),2)) for e in _T.compute(s)]
    finally: os.dup2(fd,2); os.close(fd); os.close(nl)
    return r
