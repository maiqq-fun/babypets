# 表情貼紙切圖：sheet.png（4×3）→ assets/mh/emo_*.webp，去掉背景的白色雜點
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import os
R=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(R,'../../assets/mh')
NM=['sweat','hearts','heart','mad','excl','q','note','spark','zz','love','cry','angry']
im=Image.open(os.path.join(R,'sheet.png')).convert('RGBA');a=np.array(im);A=a[:,:,3]
m=A>200;m=nd.binary_opening(m,iterations=2);lab,n=nd.label(m);sz=nd.sum(m,lab,range(1,n+1))
H,W=A.shape;cw,ch=W/4,H/3;cells={}
for i,s in enumerate(sz,1):
    if s<1500:continue
    ys,xs=np.where(lab==i);cx,cy=xs.mean(),ys.mean();k=int(cy//ch)*4+int(cx//cw);cells.setdefault(k,[]).append(i)
for k,ids in sorted(cells.items()):
    keep=np.isin(lab,ids);keep=nd.binary_fill_holes(keep);keep=nd.binary_dilation(keep,iterations=3)
    b=a.copy();b[:,:,3]=np.where(keep,A,0);ys,xs=np.where(b[:,:,3]>8);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    c=Image.fromarray(b[y0:y1,x0:x1]);s=240/max(c.size);c=c.resize((max(1,round(c.size[0]*s)),max(1,round(c.size[1]*s))),Image.LANCZOS)
    c.save(os.path.join(OUT,f'emo_{NM[k]}.webp'),quality=92);print(NM[k],c.size,len(ids))
