# 表情貼紙切圖：tools/emo 的貼紙表 → assets/mh/emo_*.webp，去掉背景的白色雜點
# 檔名後面 _s＝旁邊有符號（動作線）的版本
import numpy as np, os
from PIL import Image
from scipy import ndimage as nd
R=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(R,'../../assets/mh')
JOBS=[('sheet.png',4,3,['sweat','hearts','heart','mad','excl','q','note','spark','zz','love','cry','angry']),
      ('sheet_s.png',4,3,[None]*9+['love_s','cry_s','angry_s']),
      ('face2_s.png',4,1,['tease_s','shy_s','smug_s','sigh_s']),
      ('face2.png',4,1,['tease','shy','smug','sigh'])]
for f,C,Rw,NM in JOBS:
    a=np.array(Image.open(os.path.join(R,f)).convert('RGBA'));A=a[:,:,3]
    m=nd.binary_opening(A>200,iterations=2);lab,n=nd.label(m);sz=nd.sum(m,lab,range(1,n+1))
    H,W=A.shape;cells={}
    for i,s in enumerate(sz,1):
        if s<500:continue
        ys,xs=np.where(lab==i);k=int(ys.mean()//(H/Rw))*C+int(xs.mean()//(W/C))
        cells.setdefault(k,[]).append((s,i))
    for k,L in cells.items():
        if k>=len(NM) or not NM[k]:continue
        big=max(s for s,_ in L);ids=[i for s,i in L if s>big*.01]
        keep=nd.binary_dilation(nd.binary_fill_holes(np.isin(lab,ids)),iterations=3)
        b=a.copy();b[:,:,3]=np.where(keep,A,0);ys,xs=np.where(b[:,:,3]>8)
        c=Image.fromarray(b[ys.min():ys.max()+1,xs.min():xs.max()+1]);s=240/max(c.size)
        c=c.resize((round(c.size[0]*s),round(c.size[1]*s)),Image.LANCZOS);c.save(os.path.join(OUT,f'emo_{NM[k]}.webp'),quality=92);print(NM[k],c.size,len(ids))
