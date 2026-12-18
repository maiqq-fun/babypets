import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("catch")
# 毛起來吃素材第二版（島主 12/14 自己去背的透明 PNG，不要粉色光暈）：python3 tools/catch/cut2.py
# src/skills3.png 3×2 技能、src/items2.png 4×5（零食、磁鐵、便便、貓砂盆…）、src/shield2.png 泡泡護盾
# 每格只留主體（不透明的那一大塊＋邊緣 2px），光暈、雜點全部丟掉 → assets/catch/<名字>.webp（寬 220）
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def one(rgba,nm,soft=False):
  a=rgba[...,3].astype(float)
  core=a>(25 if soft else 160);lab,n=nd.label(core);sz=np.bincount(lab.ravel());sz[0]=0
  m=nd.binary_fill_holes(lab==sz.argmax())
  keep=nd.binary_dilation(m,iterations=2)
  if not soft:a=np.where(m,a,np.where(keep,a,0));a[a<60]=0
  else:a=np.where(keep,a,0)
  ys,xs=np.where(a>0);out=rgba.copy();out[...,3]=a.astype(np.uint8)
  out=out[ys.min():ys.max()+1,xs.min():xs.max()+1]
  o=Image.fromarray(out,'RGBA');o=o.resize((220,round(220*o.height/o.width)),Image.LANCZOS)
  o.save(f'assets/catch/{nm}.webp',quality=90);print(nm,o.size)
def sheet(path,cols,rows,names):
  im=np.asarray(Image.open(path).convert('RGBA'));H,W=im.shape[:2]
  for k,nm in enumerate(names):
    if not nm:continue
    c,r=k%cols,k//cols;one(im[int(r*H/rows):int((r+1)*H/rows),int(c*W/cols):int((c+1)*W/cols)],nm)
sheet('tools/catch/src/skills3.png',3,2,['coins','chest','star','rain','heart','poorain'])
sheet('tools/catch/src/items2.png',4,5,['can_y','bone','fish','bag','stick','can_b','','','','','litter','magnet','','','poo1','poo2','poo3','','',''])
one(np.asarray(Image.open('tools/catch/src/shield2.png').convert('RGBA')),'shield',soft=True)
