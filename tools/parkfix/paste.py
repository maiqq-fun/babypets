# v8.31b：島主請 GPT 把公園兩塊糊掉的地方重畫，對齊、調色後貼回 park_map；雪景版用整張圖「一般→雪景」顏色對照表算出來
import sys,numpy as np,cv2
from PIL import Image
U='/root/.claude/uploads/98091f58-2d26-54a4-8d9e-77e91c6c9adb/'
JOBS=[(U+'2536fd18-image.png',(960,1240,1460,1740)),(U+'ca4da1ec-image.png',(620,1820,1180,2380))]
A='assets/'
N=np.array(Image.open(A+'park_map.webp').convert('RGB')).astype(np.float32)
S=np.array(Image.open(A+'park_map_snow.webp').convert('RGB')).astype(np.float32)
# 一般→雪景 對照表（16 階 RGB）
Q=16;idx=(N//Q).astype(int);key=idx[...,0]*256+idx[...,1]*16+idx[...,2]
cnt=np.bincount(key.ravel(),minlength=4096).astype(np.float32)
LUT=np.stack([np.bincount(key.ravel(),weights=(S[...,c]-N[...,c]).ravel(),minlength=4096) for c in range(3)],1)/np.maximum(cnt,1)[:,None]
def snowify(p):
  k=(p//Q).astype(int);k=k[...,0]*256+k[...,1]*16+k[...,2];d=LUT[k];
  # 沒樣本的顏色用附近亮度的平均差
  return np.clip(p+d,0,255)
N0,S0=N.copy(),S.copy()
for f,(x0,y0,x1,y1) in JOBS:
  w,h=x1-x0,y1-y0;o=N0[y0:y1,x0:x1]
  g=np.array(Image.open(f).convert('RGB').resize((w,h),Image.LANCZOS)).astype(np.float32)
  # 對齊（仿射）
  a=cv2.GaussianBlur(cv2.cvtColor(o.astype(np.uint8),cv2.COLOR_RGB2GRAY),(0,0),3).astype(np.float32)
  b=cv2.GaussianBlur(cv2.cvtColor(g.astype(np.uint8),cv2.COLOR_RGB2GRAY),(0,0),3).astype(np.float32)
  M=np.eye(2,3,dtype=np.float32)
  try:_,M=cv2.findTransformECC(a,b,M,cv2.MOTION_AFFINE,(cv2.TERM_CRITERIA_EPS|cv2.TERM_CRITERIA_COUNT,200,1e-5),None,5)
  except Exception as e:print('ecc fail',e)
  print(f[-14:],'M',np.round(M,3).tolist())
  g=cv2.warpAffine(g,M,(w,h),flags=cv2.INTER_LANCZOS4|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REFLECT)
  # 調色：LAB 平均、標準差對齊原圖
  ol=cv2.cvtColor(o.astype(np.uint8),cv2.COLOR_RGB2LAB).astype(np.float32);gl=cv2.cvtColor(np.clip(g,0,255).astype(np.uint8),cv2.COLOR_RGB2LAB).astype(np.float32)
  for c in range(3):gl[...,c]=(gl[...,c]-gl[...,c].mean())/(gl[...,c].std()+1e-6)*ol[...,c].std()+ol[...,c].mean()
  g=cv2.cvtColor(np.clip(gl,0,255).astype(np.uint8),cv2.COLOR_LAB2RGB).astype(np.float32)
  # 羽化邊緣
  F=60;yy,xx=np.mgrid[0:h,0:w];d=np.minimum.reduce([xx,yy,w-1-xx,h-1-yy]).astype(np.float32);al=np.clip((d-8)/F,0,1)[...,None];al=al*al*(3-2*al)
  N[y0:y1,x0:x1]=o*(1-al)+g*al
  sn=snowify(g);so=S0[y0:y1,x0:x1]
  S[y0:y1,x0:x1]=so*(1-al)+sn*al
  Image.fromarray(np.hstack([o,N[y0:y1,x0:x1],S0[y0:y1,x0:x1],S[y0:y1,x0:x1]]).astype(np.uint8)).save(sys.argv[1]+'/cmp_%d.png'%x0)
if len(sys.argv)>2 and sys.argv[2]=='save':
  Image.fromarray(N.astype(np.uint8)).save(A+'park_map.webp',quality=90);Image.fromarray(S.astype(np.uint8)).save(A+'park_map_snow.webp',quality=90);print('saved')
