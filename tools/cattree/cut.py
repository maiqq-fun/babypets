# 12/22 島主：貓跳台 bf_05 原圖上面被切到 → 換新圖。python3 tools/cattree/cut.py（去掉光暈、清髒邊）
import numpy as np
from PIL import Image
from scipy import ndimage as N
im=np.array(Image.open('tools/cattree/bf_05_src.png').convert('RGBA'));a=im[...,3].astype(float);m=a>=110
lab,k=N.label(m);m=lab==1+np.argmax(N.sum(m,lab,range(1,k+1)))
iy,ix=N.distance_transform_edt(~(m&(a>=235)),return_distances=False,return_indices=True)
e=m&N.binary_dilation(~m,iterations=3)&(a<250);im[e,:3]=im[iy[e],ix[e],:3]
im[...,3]=np.where(m,np.where(a>=225,255,a),0);ys,xs=np.where(m)
t=Image.fromarray(im).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));t=t.resize((480,round(480*t.height/t.width)),Image.LANCZOS)
t.save('assets/mh/bf_05.webp',quality=90,method=6);print(t.size,round(t.width/t.height,4),k)
