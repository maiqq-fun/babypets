# 樓梯換圖（v10.09）：python3 tools/stairs/cut.py <GPT 完成圖資料夾>
# 裁到貼邊、縮成 960 寬，比例照原本的 assets/mh/st_*.webp（D.AR 不用改）；玻璃款在扶手下面的洞補半透明玻璃＋淡淡反光
import sys,glob,os,numpy as np
from PIL import Image
from scipy import ndimage as N
R=os.path.dirname(os.path.abspath(__file__))+'/../../assets/mh/'
for f in sorted(glob.glob(sys.argv[1]+'/st_*.png')):
  n=os.path.basename(f)[:-4];o=R+n+'.webp';W0,H0=Image.open(o).size
  i=Image.open(f).convert('RGBA');a=np.array(i);ys,xs=np.where(a[...,3]>20);i=i.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
  if 'glass' in n:
    a=np.array(i).astype(float);h,w=a.shape[:2];lab,c=N.label(np.pad(a[...,3]<128,1,constant_values=True));out=lab[0,0];lab=lab[1:-1,1:-1]
    big=np.zeros((h,w),bool);sz=np.bincount(lab.ravel(),minlength=c+1)
    for k in range(1,c+1):
      if k!=out and sz[k]>1500:big|=lab==k
    print(n,'玻璃',sorted([int(v) for k,v in enumerate(sz) if k and k!=out and v>1500]))
    big=N.binary_dilation(big,iterations=3);yy,xx=np.mgrid[:h,:w];p=((xx+yy*.9)/w*4.2)%1
    st=np.clip(1-np.abs(p-.45)/.09,0,1)**.6*.5+np.clip(1-np.abs(p-.62)/.03,0,1)*.4
    gA=np.where(big,66+st*95,0)/255;gc=np.stack([222+st*30,238+st*16,242+st*12],-1)
    sa=a[...,3]/255;oa=sa+gA*(1-sa);rgb=(a[...,:3]*sa[...,None]+gc*(gA*(1-sa))[...,None])/np.maximum(oa,1e-6)[...,None]
    i=Image.fromarray(np.dstack([np.clip(rgb,0,255),oa*255]).astype(np.uint8))
  i.convert('RGBa').resize((960,round(960*H0/W0)),Image.LANCZOS).convert('RGBA').save(o,quality=86,method=6)
