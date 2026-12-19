import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("arcade")
# 玩個毛遊戲名稱小圖示（島主 12/14 GPT，洋紅底 3×3）：python3 tools/arcade/icons.py → assets/arcade/arcic_<名字>.webp（寬 128）
import numpy as np
from PIL import Image
from scipy import ndimage as nd
im=np.asarray(Image.open('tools/arcade/src/icons.png').convert('RGB')).astype(float);H,W=im.shape[:2]
R,G,B=im[...,0],im[...,1],im[...,2];mg=np.minimum(R,B)-G
bg=np.median(im[mg>200],0);mb=np.minimum(bg[0],bg[2])-bg[1]
a=np.clip((mb-12-mg)/(mb-12-50),0,1);a[a<.06]=0
A=np.maximum(a,1e-3)[...,None];col=np.clip((im-(1-A)*bg)/A,0,255)
names=['pinball','catch','dance','tidy','mole','pusher','rank','job','']
for k,nm in enumerate(names):
  if not nm:continue
  c,r=k%3,k//3;x0,x1=int(c*W/3),int((c+1)*W/3);y0,y1=int(r*H/3),int((r+1)*H/3)
  sa=a[y0:y1,x0:x1].copy();lab,n=nd.label(sa>.3);sz=np.bincount(lab.ravel());sz[0]=0
  keep=nd.binary_dilation(lab==sz.argmax(),iterations=45);lab2=np.isin(lab,[i for i in range(1,n+1) if sz[i]>60 and (keep&(lab==i)).any()])
  sa[~nd.binary_dilation(lab2,iterations=2)]=0;ys,xs=np.where(sa>.04)
  out=np.dstack([col[y0:y1,x0:x1],sa*255]).astype(np.uint8)[ys.min():ys.max()+1,xs.min():xs.max()+1]
  o=Image.fromarray(out,'RGBA');s=128/max(o.size);o=o.resize((round(o.width*s),round(o.height*s)),Image.LANCZOS)
  o.save(f'assets/arcade/arcic_{nm}.webp',quality=90);print(nm,o.size)
