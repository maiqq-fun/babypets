import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("catch")
# 毛起來吃素材（島主 12/14 GPT，洋紅底）：python3 tools/catch/cut.py
# src/items1.png 4×5（只用一般零食、貓砂盆、磁鐵、泡泡、3 種便便）、src/skills2.png 3×2（技能重畫版）
# 照格子切、半透明光暈用「去掉洋紅混色」還原顏色 → assets/catch/<名字>.webp（寬 220）
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def sheet(path,cols,rows,names):
  im=np.asarray(Image.open(path).convert('RGB')).astype(float);H,W=im.shape[:2]
  R,G,B=im[...,0],im[...,1],im[...,2];mg=np.minimum(R,B)-G
  bgm=(mg>200);bg=np.median(im[bgm],0);mb=np.minimum(bg[0],bg[2])-bg[1]
  a=np.clip((mb-12-mg)/(mb-12-50),0,1)
  a[a<.04]=0
  A=np.maximum(a,1e-3)[...,None];col=np.clip((im-(1-A)*bg)/A,0,255)
  for k,nm in enumerate(names):
    if not nm:continue
    c,r=k%cols,k//cols;x0,x1=int(c*W/cols),int((c+1)*W/cols);y0,y1=int(r*H/rows),int((r+1)*H/rows)
    sa=a[y0:y1,x0:x1].copy();lab,n=nd.label(sa>.3);sz=np.bincount(lab.ravel());sz[0]=0
    main=sz.argmax();keep=nd.binary_dilation(lab==main,iterations=60)
    sa[~keep]=0;ys,xs=np.where(sa>.04)
    out=np.dstack([col[y0:y1,x0:x1],sa*255]).astype(np.uint8)[ys.min():ys.max()+1,xs.min():xs.max()+1]
    o=Image.fromarray(out,'RGBA');o=o.resize((220,round(220*o.height/o.width)),Image.LANCZOS)
    o.save(f'assets/catch/{nm}.webp',quality=90);print(nm,o.size)
sheet('tools/catch/src/items1.png',4,5,['can_y','bone','fish','bag','stick','can_b','','','','','litter','magnet','','shield','poo1','poo2','poo3','','',''])
sheet('tools/catch/src/skills2.png',3,2,['coins','chest','star','rain','heart','poorain'])
