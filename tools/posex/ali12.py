import numpy as np
from PIL import Image
from scipy import ndimage as nd
U='/root/.claude/uploads/98091f58-2d26-54a4-8d9e-77e91c6c9adb/'
def load(f):return np.array(Image.open(U+f)).astype(np.uint8)
def piece(a,box,k):
  x0,y0,x1,y1=box;p=a[y0:y1,x0:x1].copy();al=p[...,3]
  core=nd.binary_opening(al>200,iterations=2);lab,n=nd.label(core);sz=nd.sum(core,lab,range(1,n+1));main=lab==(np.argmax(sz)+1)
  keep=al>=40;lab2,_=nd.label(nd.binary_dilation(keep,iterations=3)&keep|main,structure=np.ones((3,3)))
  ids=set(np.unique(lab2[main]))-{0};m=np.isin(lab2,list(ids))
  # 再把離主體太遠的去掉（貼著鬍鬚的保留）
  near=nd.binary_dilation(main,iterations=40);m&=near
  p[...,3]=np.where(m,al,0);p[~m]=0
  ys,xs=np.nonzero(p[...,3]>8);p=p[ys.min():ys.max()+1,xs.min():xs.max()+1]
  im=Image.fromarray(p);return im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS)
g=load('070eb747-image.png');a1=load('eb0352de-image.png');a2=load('68267009-image.png')
G=[(0,0,430,420),(430,0,860,420),(860,0,1254,420),(0,420,440,800),(440,420,880,800),(880,400,1254,800),(0,800,430,1254),(430,800,850,1254),(830,780,1254,1254)]
P=[piece(g,b,1) for b in G]
# 第10～12格：站著舒服臉、翻肚肚（圖1）、洗臉（圖2左）
ks=P[0].height/ (829-52); kg=P[2].height/(849-12)
P+= [piece(a1,(0,0,775,887),ks),piece(a1,(770,0,1774,887),ks),piece(a2,(0,0,880,887),kg)]
for i,p in enumerate(P):print(i,p.size)
cw=max(p.width for p in P)+40;ch=max(p.height for p in P)+40
S=Image.new('RGBA',(cw*3,ch*4),(0,0,0,0))
for i,p in enumerate(P):S.alpha_composite(p,((i%3)*cw+(cw-p.width)//2,(i//3)*ch+ch-20-p.height))
S.save('ali12.png');print(S.size)
b=Image.new('RGBA',S.size,(0,0,0,255));b.alpha_composite(S);b.convert('RGB').resize((S.width//2,S.height//2)).save('ali12_blk.png')
