# 貓抓板去背：先跑 rembg（birefnet-general）把 sheet.png 去背存 scr_rm_birefnet-general.png，再跑這支切 20 格
from PIL import Image
import numpy as np
from scipy import ndimage as nd
src=np.array(Image.open('/home/user/babypets/tools/scratch/sheet.png').convert('RGB')).astype(float)
a=np.array(Image.open('scr_rm_birefnet-general.png'))[...,3].astype(float)
H,W=a.shape;cw,ch=W/5,H/4
m=nd.binary_fill_holes(a>40)
core=nd.binary_erosion(m,iterations=3)
A=np.where(core,255,np.where(m,np.clip(np.maximum(a,60)*1.4,0,255),0))
lab,n=nd.label(m)
SZ=nd.sum(m,lab,range(1,n+1));CM=nd.center_of_mass(m,lab,range(1,n+1))
prev=Image.new('RGB',(5*240,4*200),(255,0,255))
for r in range(4):
  for c in range(5):
    x0,y0,x1,y1=int(c*cw),int(r*ch),int((c+1)*cw),int((r+1)*ch)
    keep=[i+1 for i,(cy,cx) in enumerate(CM) if SZ[i]>200 and x0<=cx<x1 and y0<=cy<y1]
    # 用整個連通塊（可能跨格）
    mk=np.isin(lab,keep)&(A>0)
    ys,xs=np.where(mk);o=np.zeros((ys.max()-ys.min()+1,xs.max()-xs.min()+1,4))
    sl=(slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1))
    o[...,:3]=src[sl];o[...,3]=np.where(mk[sl],A[sl],0)
    img=Image.fromarray(o.astype('uint8'),'RGBA');img.save(f'scr_{r*5+c+1:02d}.png')
    t=img.copy();t.thumbnail((230,190));bg=Image.new('RGBA',t.size,(255,0,255,255));bg.alpha_composite(t);prev.paste(bg.convert('RGB'),(c*240+5,r*200+5))
    print(r*5+c+1,img.size,len(keep))
prev.save('scr_prev.png')
