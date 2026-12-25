# 手機喇叭模擬：低音被切掉之後，伴奏還剩多少、旋律會不會太大聲  phone.py 首…
import sys,numpy as np; from scipy.signal import butter,sosfilt; from cmp_ import aw; from lg import sc
for n in sys.argv[1:]:
    sys.argv=['full.py',n,'E']; g={'__name__':'q'}; exec(open('full.py').read(),g); SR=44100; h=butter(4,380/(SR/2),'high',output='sos'); i0=int((g['x1']+1)*SR); w=6*SR; R=[]
    A=g['mus'].mean(1); M=g['mel'][:len(A)].mean(1); a=sosfilt(h,A); m=sosfilt(h,M); o0=aw(A[:i0],SR)
    for i in range(i0,len(A)-w,w): x,y,p,q=aw(A[i:i+w],SR),aw(M[i:i+w],SR),aw(a[i:i+w],SR),aw(m[i:i+w],SR); R.append((20*np.log10(y/x),20*np.log10(q/p),20*np.log10(p/x)))
    s=[sc((a+m)[i:i+w]) for i in range(i0,len(A)-w,2*w)]; R=np.array(R); print(f"{n} 旋律比伴奏 耳機{np.median(R[:,0]):+.1f}dB 手機{np.median(R[:,1]):+.1f}dB（最大{R[:,1].max():+.1f}） 伴奏在手機少{np.median(R[:,2]):+.1f}dB 手機聽起來 呼{np.mean([q['呼'] for q in s]):+.1f} 樂{np.mean([q['樂'] for q in s]):+.1f} 車{np.mean([q['車'] for q in s]):+.1f}",flush=True)
