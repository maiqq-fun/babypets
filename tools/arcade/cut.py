import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("arcade")
# 玩個毛大廳新素材（12/14 再加 src/dance.png 舞池尋寶機台 → assets/arcade/arc_dance.webp）；12/14 src/catch.png 毛起來吃機台 → assets/arcade/arc_catch.webp
#（島主 12/14 GPT）：src/room.png → assets/arcade/arcade_room2.webp（848×1264）；src/machines.png（洋紅底 4 台）→ assets/arcade/arc_<pinball|pusher|cab|mole>.webp
import numpy as np
from PIL import Image
from scipy import ndimage as nd
im=Image.open('tools/arcade/src/room.png').convert('RGB')
W,H=848,1264;s=H/im.height;r=im.resize((round(im.width*s),H),Image.LANCZOS);x0=(r.width-W)//2
r.crop((x0,0,x0+W,H)).save('assets/arcade/arcade_room2.webp',quality=86);print('room',s,x0)
def cut(im,comps,lab,n,sz,a,G,names):
 for nm,i in zip(names,comps):
  m=nd.binary_fill_holes(lab==i)
  # 打地鼠旁邊的小光芒線也收進來
  near=nd.binary_dilation(m,iterations=40)
  keep=m.copy()
  for j in range(1,n+1):
    if j!=i and sz[j]>30 and (near&(lab==j)).any() and j not in comps:keep|=lab==j
  aa=a*nd.binary_dilation(keep,iterations=3)
  ys,xs=np.where(aa>.05);im2=im.copy();sp=(aa<1)&(aa>0)
  im2[sp,0]=np.minimum(im[sp,0],np.maximum(G[sp]*1.6,im[sp,1]+60));im2[sp,2]=np.minimum(im[sp,2],G[sp]*1.2)
  out=Image.fromarray(np.dstack([im2,aa*255]).astype(np.uint8),'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
  out=out.resize((360,round(360*out.height/out.width)),Image.LANCZOS);out.save(f'assets/arcade/arc_{nm}.webp',quality=88);print(nm,out.size)

def run(path,names):
  im=np.asarray(Image.open(path).convert('RGB')).astype(float)
  R,G,B=im[...,0],im[...,1],im[...,2];mg=np.minimum(R,B)-G
  a=np.clip((150-mg)/80,0,1)
  lab,n=nd.label(a>.5);sz=np.bincount(lab.ravel());sz[0]=0
  comps=[i for i in range(1,n+1) if sz[i]>20000];comps.sort(key=lambda i:np.where(lab==i)[1].mean())
  cut(im,comps,lab,n,sz,a,G,names)
run('tools/arcade/src/machines.png',['pinball','pusher','cab','mole'])
run('tools/arcade/src/dance.png',['dance'])
run('tools/arcade/src/catch.png',['catch'])
