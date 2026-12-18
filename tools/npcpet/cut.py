import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("npcpet")
# NPC 毛孩切圖：素材表本身是透明背景，照不透明的大塊切開（小碎片如鬍鬚歸給最近的那隻），存成 out/s<表>_<n>.png（高 360）
import os,numpy as np
from PIL import Image
from scipy import ndimage
D=os.path.dirname(os.path.abspath(__file__));os.makedirs(D+'/out',exist_ok=True)
for s in range(1,5):
    a=np.array(Image.open(f'{D}/src/sheet{s}.png').convert('RGBA'));m=a[...,3]>40
    lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=1));sz=ndimage.sum(np.ones_like(lab),lab,range(1,n+1))
    big=[i+1 for i in range(n) if sz[i]>20000];B=np.where(np.isin(lab,big),lab,0)
    _,ind=ndimage.distance_transform_edt(B==0,return_indices=True);near=B[ind[0],ind[1]]
    objs=[(ndimage.find_objects((B==i).astype(int))[0],i) for i in big]
    objs.sort(key=lambda o:(round(o[0][0].start/250),o[0][1].start))
    for k,(_,i) in enumerate(objs):
        b=a.copy();b[...,3]=np.where((near==i)&(a[...,3]>=12),a[...,3],0)
        o=Image.fromarray(b);o=o.crop(o.getbbox());h=360;o=o.resize((round(o.width*h/o.height),h),Image.LANCZOS)
        o.save(f'{D}/out/s{s}_{k+1}.png');print(s,k+1,o.size)
