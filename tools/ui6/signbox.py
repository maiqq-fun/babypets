# 量每張招牌中間奶油色板子的位置（給文字框用）
import sys,json
from PIL import Image
import numpy as np
from scipy import ndimage as nd
out={}
for i in range(1,10):
    im=np.asarray(Image.open(f'tools/ui6/out/signs_{i:02d}.png').convert('RGBA')).astype(int)
    r,g,b,a=[im[...,j] for j in range(4)]
    m=(a>200)&(r>235)&(g>205)&(b>160)&(r-b<85)
    m=nd.binary_opening(m,iterations=2)
    lab,n=nd.label(m)
    if not n: continue
    sz=nd.sum(m,lab,range(1,n+1));k=int(np.argmax(sz))+1
    ys,xs=np.where(lab==k);H,W=m.shape
    out[f'{i:02d}']=[round(xs.min()/W*100,1),round(ys.min()/H*100,1),round(xs.max()/W*100,1),round(ys.max()/H*100,1)]
print(json.dumps(out))
