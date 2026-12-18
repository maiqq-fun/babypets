# 右邊島尾 C2：C 原圖（沙灘、日落太陽、月亮）＋A 左右翻的收尾（島主 12/18：要正確的 C）
# 用法：python3 tools/isle5/mkc2.py x assets/isle5（在 babypets 資料夾跑）
from PIL import Image,ImageFilter;import numpy as np,sys
S=sys.argv[1];OUT=sys.argv[2]
A=lambda p:Image.open(f'assets/isle5/A_{p}.webp').convert('RGB').transpose(Image.FLIP_LEFT_RIGHT)
ad=np.array(A('day')).astype(int)
la=((ad[:,:,0]>=ad[:,:,2]-5)).astype(np.uint8)*255;la[:600]=0
la=np.array(Image.fromarray(la).filter(ImageFilter.MinFilter(5)))
LA=np.array(Image.fromarray(la).filter(ImageFilter.GaussianBlur(1.5))).astype(float)/255
H,W=LA.shape;y=np.arange(H)[:,None];x=np.arange(W)[None,:];HZ=772
for p in ['day','night','dawn','sunset']:
  c=np.array(Image.open(f'assets/isle5/C_{p}.webp').convert('RGB')).astype(float);a=np.array(A(p)).astype(float)
  oB=c[1720:1770].mean(0)-a[1720:1770].mean(0)
  oB=np.array(Image.fromarray(np.clip(oB+128,0,255).astype(np.uint8)[None].repeat(8,0)).filter(ImageFilter.GaussianBlur(10)))[4].astype(float)-128
  a2=a+oB[None]*(1-LA[:,:,None])*(y>=HZ)[:,:,None]
  g=a[:,875]-a[665,875]                      # 天空往下變亮的程度（右邊乾淨那一欄）
  sky=c[665][None]+g[:,None]
  ys=(y>=665)&(y<HZ)
  a2=np.where(ys[:,:,None]&(LA[:,:,None]<.5),sky,a2)
  t=np.clip((x-500)/200,0,1);t=t*t*(3-2*t)
  sea=1-np.clip((x-420)/60,0,1)
  wc=(1-t)*LA+(1-LA)*sea
  wc=np.maximum(wc,np.clip((675-y)/12,0,1))
  m=c*wc[:,:,None]+a2*(1-wc)[:,:,None]
  Image.fromarray(m.clip(0,255).astype(np.uint8)).save(f'{OUT}/C2_{p}.webp',quality=88)
