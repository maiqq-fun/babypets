import numpy as np,sys,json
from PIL import Image
from scipy import ndimage as nd
def key(path):
    im=np.array(Image.open(path).convert('RGB')).astype(float)
    H,W,_=im.shape
    corners=np.array([im[3,3],im[3,W-4],im[H-4,3],im[H-4,W-4]]);bg=np.median(corners,0)
    r,g,b=im[...,0],im[...,1],im[...,2]
    m=np.minimum(r,b)-g                       # 洋紅程度
    mb=min(bg[0],bg[2])-bg[1]
    a=np.clip((mb*0.82-m)/(mb*0.82-mb*0.35),0,1)   # m 很高=背景
    # 去洋紅邊：把背景色從半透明像素裡扣掉
    aa=np.maximum(a,1e-3)[...,None]
    col=(im-(1-aa)*bg)/aa
    col=np.clip(col,0,255)
    edge=(a>0)&(a<1)
    # 邊緣像素再壓一下洋紅：r,b 不超過 max(g+? , 原本)
    out=np.dstack([col,a*255]).astype('uint8')
    return out
def comps(rgba,minA=0.5,minArea=400):
    A=rgba[...,3]>minA*255
    lab,n=nd.label(A,structure=np.ones((3,3)))
    sl=nd.find_objects(lab);areas=nd.sum(A,lab,range(1,n+1))
    big=[i for i in range(n) if areas[i]>=minArea]
    cents={i:nd.center_of_mass(A,lab,i+1) for i in range(n)}
    groups={i:[i] for i in big}
    for i in range(n):
        if i in big:continue
        cy,cx=cents[i];j=min(big,key=lambda k:(cents[k][0]-cy)**2+(cents[k][1]-cx)**2);groups[j].append(i)
    res=[]
    for j,mem in groups.items():
        mask=np.isin(lab,[k+1 for k in mem])
        # 也收邊緣半透明：膨脹 2px
        mask2=nd.binary_dilation(mask,iterations=3)
        ys,xs=np.where(mask2);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        crop=rgba[y0:y1,x0:x1].copy();crop[...,3]=np.where(mask2[y0:y1,x0:x1],crop[...,3],0)
        res.append((cents[j],crop))
    return res
