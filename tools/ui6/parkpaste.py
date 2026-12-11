# 把 GPT 修好的那棵粉紅樹貼回公園大圖（只貼樹＋樹幹，邊緣淡化）
import numpy as np,sys
from PIL import Image,ImageFilter
from scipy import ndimage as nd
mp,fix,s,dx,dy=sys.argv[1],sys.argv[2],float(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
X0,Y0,W,H=620,1940,620,532
M=Image.open(mp).convert('RGB');A=np.asarray(M.crop((X0,Y0,X0+W,Y0+H))).astype(float)
F=Image.open(fix).convert('RGB');F=F.resize((round(F.width/s),round(F.height/s)),Image.LANCZOS)
B=np.asarray(F.crop((dx,dy,dx+W,dy+H))).astype(float)
def pink(I):r,g,b=I[...,0],I[...,1],I[...,2];return (r>190)&(r-g>35)&(b>130)&(b-g>5)
m=np.zeros((H,W),bool);m[275:,190:515]=pink(A)[275:,190:515]|pink(B)[275:,190:515]
m=nd.binary_opening(m,iterations=2);lab,n=nd.label(m)
if n:
    sz=nd.sum(m,lab,range(1,n+1));keep=[i+1 for i,v in enumerate(sz) if v>4000];m=np.isin(lab,keep)
m=nd.binary_fill_holes(nd.binary_closing(m,iterations=6))
m[430:,318:430]=True   # 樹幹
m=nd.binary_dilation(m,iterations=8)
a=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(7))).astype(float)/255
a[-12:]=np.maximum(a[-12:],a[-13:-12])   # 最下面是圖的邊，不用淡
C=A*(1-a[...,None])+B*a[...,None]
M.paste(Image.fromarray(C.clip(0,255).astype(np.uint8)),(X0,Y0))
M.save(mp,quality=88,method=6)
Image.fromarray(np.concatenate([A,C],1).astype(np.uint8)).save(sys.argv[6])
