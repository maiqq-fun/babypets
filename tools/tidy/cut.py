# 整理毛毛櫃：島主的櫃子圖（紫色底）去背 → assets/tidy/cab.webp，並量 30 格的位置
# python3 tools/tidy/cut.py
import numpy as np
from PIL import Image
from scipy import ndimage as nd
im=np.asarray(Image.open('tools/tidy/src/cabinet.png').convert('RGB')).astype(float)
r,g,b=im[...,0],im[...,1],im[...,2]
pur=np.minimum(r-g,b-g)            # 紫／洋紅程度
cand=pur>30
lab,n=nd.label(cand)
edge=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
bg=np.isin(lab,list(edge))
bg=nd.binary_dilation(bg,iterations=2)&(pur>12)
a=np.ones(bg.shape)
a[bg]=0
# 邊緣柔化
d=nd.distance_transform_edt(~bg)
a=np.clip(d/2.0,0,1)
out=np.dstack([im,a*255]).astype(np.uint8)
Image.fromarray(out,'RGBA').save('assets/tidy/cab.webp',quality=88)
print('ok')
