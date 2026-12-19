# 繽紛茶壺 r_kettle 換新圖、把壺嘴的煙拿掉（島主 12/14）：python3 tools/kettle/cut.py
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
c=np.asarray(Image.open('tools/kettle/sheet.png').convert('RGBA').crop((0,100,560,600))).astype(float).copy()
r,g,b,a=c[...,0],c[...,1],c[...,2],c[...,3];H,W=a.shape;yy,xx=np.mgrid[:H,:W]
mn=np.minimum(np.minimum(r,g),b);mx=np.maximum(np.maximum(r,g),b)
reg=(xx<230)&(yy<230)
steam=(reg&(mn>200)&((mx-mn)<28))|(reg&(yy<170))
body=(a>200)&~steam
lab,n=nd.label(body);sz=np.bincount(lab.ravel());sz[0]=0;main=lab==sz.argmax()
hl,hn=nd.label(nd.binary_fill_holes(main)&~main);hs=np.bincount(hl.ravel());hs[0]=0
small=np.isin(hl,[i for i in range(1,hn+1) if hs[i]<1500])   # 只補小洞（壺嘴口），把手中間的大洞留透明
filled=main|small
_,(iy,ix)=nd.distance_transform_edt(~main,return_indices=True)
for ch in range(3):c[...,ch]=np.where(small,c[...,ch][iy,ix],c[...,ch])
keep=nd.binary_dilation(filled,iterations=2)&~nd.binary_fill_holes(filled)|filled
keep=nd.binary_dilation(filled,iterations=2)&~(nd.binary_fill_holes(filled)&~filled)
na=np.where(filled,255,np.where(keep&~steam,a,0));na[(~filled)&(na<90)]=0;c[...,3]=na
# 壺嘴口冒出來那條細煙：一排一排用左右兩邊的顏色補
a=c[...,3];r,g,b=c[...,0],c[...,1],c[...,2];mn=np.minimum(np.minimum(r,g),b);mx=np.maximum(np.maximum(r,g),b)
ys,xs=np.where(a>0);oy,ox=ys.min(),xs.min()
w=(xx-ox>=14)&(xx-ox<=40)&(yy-oy>=40)&(yy-oy<=100)&(a>0)&(mn>185)&((mx-mn)<40)
for y in range(H):
  row=np.where(w[y])[0]
  if len(row) and row.max()-row.min()>16:w[y]=False
for y in range(H):
  xs2=np.where(w[y])[0]
  if not len(xs2):continue
  L,R=xs2.min()-1,xs2.max()+1;okL=a[y,L]>200;okR=R<W and a[y,R]>200
  for x in xs2:
    if okL and okR:t=(x-L)/(R-L);c[y,x,:3]=c[y,L,:3]*(1-t)+c[y,R,:3]*t;c[y,x,3]=255
    else:c[y,x,3]=0
a=c[...,3];r,g,b=c[...,0],c[...,1],c[...,2];mn=np.minimum(np.minimum(r,g),b);mx=np.maximum(np.maximum(r,g),b)
box=(xx-ox>=18)&(xx-ox<=40)&(yy-oy>=78)&(yy-oy<=98)
bad=box&nd.binary_fill_holes(a>200)&((a<250)|((mn>170)&((mx-mn)<45)))
good=(a>200)&~bad;_,(iy,ix)=nd.distance_transform_edt(~good,return_indices=True)
for ch in range(3):c[...,ch]=np.where(bad,c[...,ch][iy,ix],c[...,ch])
c[...,3]=np.where(bad,255,a)
bl=np.asarray(Image.fromarray(c.astype(np.uint8),'RGBA').filter(ImageFilter.GaussianBlur(1.2))).astype(float);m=nd.binary_dilation(bad)
for ch in range(3):c[...,ch]=np.where(m,bl[...,ch],c[...,ch])
ys,xs=np.where(c[...,3]>0);o=Image.fromarray(c.astype(np.uint8),'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
w0=max(Image.open('assets/item/r_kettle.webp').width,320);o=o.resize((w0,round(w0*o.height/o.width)),Image.LANCZOS);o.save('assets/item/r_kettle.webp',quality=90);print(o.size)
