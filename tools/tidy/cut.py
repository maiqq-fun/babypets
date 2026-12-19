import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("tidy")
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
# 封格木板（洋紅底）→ assets/tidy/plank.webp（裁掉外圍、寬 600）
im=np.asarray(Image.open('tools/tidy/src/plank.png').convert('RGB')).astype(float)
r,g,b=im[...,0],im[...,1],im[...,2]
mg=np.minimum(r,b)-g                     # 洋紅程度
a=np.clip((150-mg)/80,0,1)
lab,n=nd.label(a>.5);big=lab==(np.bincount(lab.ravel())[1:].argmax()+1);a=a*nd.binary_dilation(big,iterations=3)
ys,xs=np.where(a>.05);im2=im.copy()
sp=(a<1)&(a>0);im2[sp,0]=np.minimum(im[sp,0],np.maximum(g[sp]*1.6,im[sp,1]+60));im2[sp,2]=np.minimum(im[sp,2],g[sp]*1.2)   # 邊緣去洋紅
out=Image.fromarray(np.dstack([im2,a*255]).astype(np.uint8),'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
out=out.resize((600,round(600*out.height/out.width)),Image.LANCZOS);out.save('assets/tidy/plank.webp',quality=88);print('plank',out.size)
# 玩個毛大廳裡的機台（洋紅底）→ assets/arcade/tidy_machine.webp（裁掉外圍、寬 380）
im=np.asarray(Image.open('tools/tidy/src/machine.png').convert('RGB')).astype(float)
r,g,b=im[...,0],im[...,1],im[...,2]
mg=np.minimum(r,b)-g
a=np.clip((150-mg)/80,0,1)
lab,n=nd.label(a>.5);big=lab==(np.bincount(lab.ravel())[1:].argmax()+1);big=nd.binary_fill_holes(big);a=a*nd.binary_dilation(big,iterations=3)
ys,xs=np.where(a>.05);im2=im.copy()
sp=(a<1)&(a>0);im2[sp,0]=np.minimum(im[sp,0],np.maximum(g[sp]*1.6,im[sp,1]+60));im2[sp,2]=np.minimum(im[sp,2],g[sp]*1.2)
out=Image.fromarray(np.dstack([im2,a*255]).astype(np.uint8),'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
out=out.resize((380,round(380*out.height/out.width)),Image.LANCZOS);out.save('assets/arcade/tidy_machine.webp',quality=88);print('machine',out.size)
