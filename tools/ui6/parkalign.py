# 找 GPT 修好的公園圖要縮多少、放哪裡才跟原圖對齊（用花車、路燈那塊比）
import numpy as np,sys
from PIL import Image
from scipy.signal import fftconvolve
crop=sys.argv[1];fix=sys.argv[2]
A=np.asarray(Image.open(crop).convert('L')).astype(float)
P=A[60:300,60:560].copy();P-=P.mean()
best=None
for s in np.arange(2.10,2.30,.004):
    F=Image.open(fix).convert('L');F=np.asarray(F.resize((round(F.width/s),round(F.height/s)),Image.LANCZOS)).astype(float)
    num=fftconvolve(F,P[::-1,::-1],mode='valid')
    ones=np.ones_like(P);S1=fftconvolve(F,ones,mode='valid');S2=fftconvolve(F*F,ones,mode='valid');n=P.size
    var=np.maximum(S2-S1*S1/n,1e-6);ncc=num/np.sqrt(var*(P*P).sum())
    j=np.unravel_index(np.argmax(ncc),ncc.shape);v=ncc[j]
    if best is None or v>best[0]: best=(v,s,j[1]-60,j[0]-60,F.shape)
print(best)
