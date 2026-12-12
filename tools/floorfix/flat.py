# 地板磚拉平明暗：python3 tools/floorfix/flat.py f2_30 [模糊大小 14]
# 1) 上下、左右邊緣亮度不一樣（重複鋪時接縫變成一條明暗帶）→ 整張乘一個線性漸層讓邊緣對得上
# 2) 背景亮的像素算大片明暗（週期性模糊），除掉
import sys,numpy as np
from PIL import Image
def blur(x,s):
  H,W=x.shape;fy=np.fft.fftfreq(H)[:,None];fx=np.fft.fftfreq(W)[None,:]
  return np.real(np.fft.ifft2(np.fft.fft2(x)*np.exp(-2*(np.pi*s)**2*(fx**2+fy**2))))
k=sys.argv[1];s=float(sys.argv[2]) if len(sys.argv)>2 else 14;p=f'assets/mh/{k}.webp'
a=np.asarray(Image.open(p).convert('RGB')).astype(float);H,W=a.shape[:2];B=24
bg=lambda L:L>212
for ax in (0,1):
  L=a.mean(2);m=bg(L);n=L.shape[ax]
  e0=np.median(L.take(range(B),ax)[m.take(range(B),ax)]);e1=np.median(L.take(range(n-B,n),ax)[m.take(range(n-B,n),ax)])
  t=(np.arange(n)+.5)/n;f=1/(e0+(e1-e0)*t)*(e0+e1)/2   # 讓開頭跟結尾一樣亮
  a*= f[:,None,None] if ax==0 else f[None,:,None]
L=a.mean(2);m=bg(L).astype(float);ill=blur(L*m,s)/np.maximum(blur(m,s),1e-3);tgt=(L*m).sum()/m.sum()
a*=(tgt/ill)[...,None]
Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(p,quality=92);print(k,'ok')
