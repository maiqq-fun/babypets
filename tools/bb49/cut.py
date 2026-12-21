# 12/21 島主給的盲盒 10 個系列（打叉的不要）→ assets/bb/49～58：python3 tools/bb49/cut.py
# 原圖每張上下兩個系列，左邊盒子、右邊 2×5 隻。照輪廓切（連通塊），小配件（飄的泡泡、線條、鈔票）歸給最近的那隻。
# 透明度 <TH 是殘留的光暈，當背景；邊緣半透明的顏色換成裡面最近的實色（清髒邊）。公仔高 360、盒子高 517（跟舊系列一樣）
import numpy as np
from PIL import Image
from scipy import ndimage
R='tools/bb49/src/'
# (系列, 圖, 上0下1)
SER=[(49,'s1',0),(50,'s1',1),(51,'s2',1),(52,'s3',1),(53,'s4',0),(54,'s4',1),(55,'s5',0),(56,'s5',1),(57,'s6',0),(58,'s6',1)]
TH=110
for s in sorted({x[1] for x in SER}):
  im=np.array(Image.open(R+s+'.png').convert('RGBA'));H,W=im.shape[:2];a=im[...,3].astype(float)
  m=a>=TH;lab,k=ndimage.label(m);sz=ndimage.sum(m,lab,range(1,k+1));obj=ndimage.find_objects(lab)
  big=[i+1 for i in range(k) if sz[i]>=6000]
  C={b:((obj[b-1][1].start+obj[b-1][1].stop)/2,(obj[b-1][0].start+obj[b-1][0].stop)/2) for b in big}
  # 小配件 → 最近的大塊（用輪廓距離，不是中心）
  B=np.where(np.isin(lab,big),lab,0);_,(jy,jx)=ndimage.distance_transform_edt(B==0,return_indices=True)
  own=np.zeros(k+1,int)
  for i in range(k):
    if i+1 in C:own[i+1]=i+1;continue
    if sz[i]<30:continue
    sl=obj[i];q=lab[sl]==i+1;yy,xx=np.where(q);v=B[jy[sl][q],jx[sl][q]];own[i+1]=np.bincount(v).argmax()
  O=own[lab];dist,(iy,ix)=ndimage.distance_transform_edt(a<235,return_indices=True)
  for sid,s2,half in SER:
    if s2!=s:continue
    L=[b for b in big if (C[b][1]>H*.505)==bool(half)];box=min(L,key=lambda b:C[b][0]);F=[b for b in L if b!=box]
    assert len(F)==10,(sid,len(F))
    ym=(min(obj[b-1][0].start for b in F)+max(obj[b-1][0].stop for b in F))/2
    F=sorted([b for b in F if C[b][1]<ym],key=lambda b:C[b][0])+sorted([b for b in F if C[b][1]>=ym],key=lambda b:C[b][0])
    for n,b in [('box',box)]+[(f'{i+1:02d}',b) for i,b in enumerate(F)]:
      sel=O==b;fill=ndimage.binary_fill_holes(sel)&~sel&(a>=50)&((O==0)|(O==b));sel|=fill   # 玻璃、泡泡裡面半透明的留著
      ys,xs=np.where(sel);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;c=np.s_[y0:y1,x0:x1]
      px=im[c].copy();al=np.where(sel[c],a[c],0);al=np.where(al>=225,255,al)
      edge=(al<255)&(al>0)&(dist[c]<=4)&ndimage.binary_dilation(~sel[c],iterations=4)
      px[...,:3][edge]=im[iy[c][edge],ix[c][edge],:3];px[...,3]=al.astype(np.uint8);t=Image.fromarray(px,'RGBA')
      h=517 if n=='box' else 360;w=round(t.width*h/t.height)
      if n!='box' and w>400:h=round(h*400/w);w=400
      t.resize((w,h),Image.LANCZOS).save(f'assets/bb/{sid}_{n}.webp',quality=88,method=6)
print('ok')
