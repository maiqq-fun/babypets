# 菜叔、公園服務處員工：透明底整張表 → 照輪廓切（alpha>40 的連通塊，依格子歸位），去掉 alpha 很低的雜點
# 用法：python3 tools/park2/cutnpc.py
import numpy as np
from PIL import Image
from scipy import ndimage
def cut(path,rows,cols):
    a=np.array(Image.open(path).convert('RGBA'));al=a[...,3];H,W=al.shape
    m=ndimage.binary_dilation(al>40,iterations=4);lab,n=ndimage.label(m)
    sizes=ndimage.sum(np.ones_like(al),lab,range(1,n+1));cents=ndimage.center_of_mass(m,lab,range(1,n+1))
    cells={}
    for i,(s,(cy,cx)) in enumerate(zip(sizes,cents)):
        if s<1500:continue
        r=min(rows-1,int(cy/H*rows));c=min(cols-1,int(cx/W*cols));cells.setdefault((r,c),[]).append(i+1)
    out={}
    for k,ids in cells.items():
        keep=np.isin(lab,ids)&(al>20);b=a.copy();b[...,3]=np.where(keep,np.where(al>=245,255,al),0)
        ys,xs=np.where(keep);out[k]=Image.fromarray(b[ys.min():ys.max()+1,xs.min():xs.max()+1])
    return out
def fit(im,h):return im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
def canvas(ims,h):  # 走路幾張放同大小的框、腳底對齊（跟舊圖一樣）
    sc=h/max(i.height for i in ims);ims=[i.resize((round(i.width*sc),round(i.height*sc)),Image.LANCZOS) for i in ims];w=max(i.width for i in ims)
    res=[]
    for i in ims:c=Image.new('RGBA',(w,h));c.paste(i,((w-i.width)//2,h-i.height));res.append(c)
    return res
S='tools/park2/src/'
v=cut(S+'veg_sheet.png',3,4);print('菜叔 格子',sorted(v))
fit(v[(1,0)],340).save('assets/shop2/npc_veg_stand.webp',quality=90,method=6)
for i,im in enumerate(canvas([v[(0,c)] for c in range(4)],330)):im.save('assets/shop2/npc_veg_walk%d.webp'%(i+1),quality=90,method=6)
s=cut(S+'staff_sheet.png',4,4);print('員工 格子',sorted(s))
fit(s[(1,0)],340).save('assets/park2/staff_stand.webp',quality=90,method=6)
fit(s[(2,3)],340).save('assets/park2/staff_wave.webp',quality=90,method=6)
# v9.42：Lily 走路 4 張（第 1 排，跟菜叔一樣同大小框、腳底對齊）＋抱著失物（第 4 排第 4 張）
for i,im in enumerate(canvas([s[(0,c)] for c in range(4)],330)):im.save('assets/park2/staff_walk%d.webp'%(i+1),quality=90,method=6)
fit(s[(3,3)],340).save('assets/park2/staff_get.webp',quality=90,method=6)
