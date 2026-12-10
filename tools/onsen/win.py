# 窗戶：綠底去背、玻璃挖空（看得到窗外風景）、做 _wm 遮罩
import sys,numpy as np
sys.path.insert(0,'../npcsrc')
from key import load,trim
from scipy import ndimage as nd
from PIL import Image
o=load('win.png');H,W=o.shape[:2]
# 3 欄 4 排，留：1 直格子、2 雪見、3 障子、5 燈籠窗、6 花頭窗、11 三角、12 雪景
keep={0:'wn_y01',1:'wn_y02',2:'wn_y03',4:'wn_y04',5:'wn_y05',10:'wn_y06',11:'wn_y07'}
for idx,k in keep.items():
  r,c=divmod(idx,3);c0=o[int(r*H/4):int((r+1)*H/4),int(c*W/3):int((c+1)*W/3)].copy()
  m=c0[...,3]>60;lab,n=nd.label(m);sz=nd.sum(m,lab,range(1,n+1));c0[...,3]=np.where(lab==np.argmax(sz)+1,c0[...,3],0)
  c0=trim(c0);rgb=c0[...,:3].astype(int);R,G,B=rgb[...,0],rgb[...,1],rgb[...,2]
  glass=(B>185)&(B-R>18)&(G>170)&(c0[...,3]>200)      # 淺藍玻璃
  glass=nd.binary_closing(glass,iterations=3)
  white=(R>225)&(G>225)&(B>225)                      # 玻璃上的反光（在玻璃區裡面）
  near=nd.binary_dilation(glass,iterations=6)
  g2=glass|(white&near&nd.binary_fill_holes(glass|white&near)) if k!='wn_y07' else glass   # 雪景窗：霜花保留
  g2=nd.binary_opening(g2,iterations=1)
  a=c0.copy();a[...,3]=np.where(g2,0,a[...,3])
  s=min(2.4,300/max(a.shape[:2]));im=Image.fromarray(a).resize((round(a.shape[1]*s),round(a.shape[0]*s)),Image.LANCZOS)
  im.save(f'../../assets/mh/{k}.webp',quality=90)
  mk=np.zeros(a.shape,np.uint8);mk[...,:3]=255;mk[...,3]=np.where(g2,255,0)
  Image.fromarray(mk).resize(im.size,Image.LANCZOS).save(f'../../assets/mh/{k}_wm.png')
  print(k,im.size,round(g2.mean(),2))
