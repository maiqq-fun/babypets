# 新居民 12 格素材表切圖（3 排×4：走1～4／站／坐／蹲摸／睡頭／哭／生氣／擔心／困擾）。用法：python3 tools/npcsrc/cut.py [r11 ...]（不給＝全部）
# 站姿縮成 360 高，其他照同一比例；走路 4 張照頭中心對齊；f_* 頭像＝全身圖上面 60%（高 220）；睡覺只有 bed1、吃東西用 stand（遊戲裡 npcSrc 處理），不另存 bed2／eat／pet
import sys,json,numpy as np
from PIL import Image
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/')
from key import load,comps
U=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/'
R=[('r%02d'%i,'r%02d'%i) for i in range(1,76)]   # (代號, 原圖 rNN.webp)；新居民往後加
P=['walk1','walk2','walk3','walk4','stand','sitc','pet2','bed1','cry','angry','worry','trouble']
O=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/'+'../../assets/npc/';META={}
def trim(c):ys,xs=np.where(c[...,3]>8);return c[ys.min():ys.max()+1,xs.min():xs.max()+1]
from scipy import ndimage
def despark(pi):   # 去掉旁邊黃色「!」小記號、和零星小點（不連在身上的小塊）
  a=np.array(pi);lab,n=ndimage.label(a[...,3]>40)
  if n<2:return pi
  sz=ndimage.sum(np.ones(lab.shape),lab,range(1,n+1));mi=int(np.argmax(sz))+1
  for i,s in enumerate(sz,1):
    if i==mi or s>sz.max()*.03:continue
    m=lab==i;px=a[m][:,:3].astype(int);r,g,b=px.mean(0)
    if (r>170 and g>130 and b<120) or s<40:a[ndimage.binary_dilation(m,iterations=2)&(lab!=mi)]=0
  return Image.fromarray(a)
for key,src in sys.argv[1:] and [r for r in R if r[0] in sys.argv[1:]] or R:
  o=load(U+src+'.webp');H0,W0=o.shape[:2]
  for f in (1/3,2/3):   # 上下兩排黏在一起時：在排與排之間找最空的那條橫線切開
    y0=int(H0*f);rg=range(y0-90,y0+90);al=o[...,3]>80;yb=min(rg,key=lambda y:al[y].sum());o[yb-7:yb+8,:,3]=0
  al=o[...,3]>80
  for r in range(3):   # 左右兩格黏在一起時（例如蹲摸的頭髮碰到睡頭）：每排在格與格之間找最空的直線切開（那條線很少東西才切）
    ya,yb2=int(H0*r/3),int(H0*(r+1)/3)
    for k in (1,2,3):
      x0=int(W0*k/4);xb=min(range(x0-90,x0+90),key=lambda x:al[ya:yb2,x].sum())
      if al[ya:yb2,xb].sum()<80:o[ya:yb2,xb-5:xb+6,3]=0
  cs=comps(o,15000,6)
  cells={}
  for cy,cx,c in cs:
    r=min(2,int(cy/(H0/3)));col=min(3,int(cx/(W0/4)));i=r*4+col
    if i in cells:  # 同一格多塊：合併取大的
      if (c[...,3]>80).sum()<(cells[i][...,3]>80).sum():continue
    cells[i]=c
  assert len(cells)==12,(key,sorted(cells))
  im={P[i]:trim(cells[i]) for i in range(12)}
  st=im['stand'].shape[0];s=360/st;hs={}
  # 走路 4 張：照頭中心對齊、同一張畫布
  fr=[]
  for n in ['walk1','walk2','walk3','walk4']:
    c=im[n];a=c[...,3]>80;hx=np.where(a[:int(a.shape[0]*.4)])[1].mean();fr.append((n,c,hx))
  L=max(hx for _,c,hx in fr);Rr=max(c.shape[1]-hx for _,c,hx in fr);HH=max(c.shape[0] for _,c,_ in fr);W=int(L+Rr)+2
  for n,c,hx in fr:
    can=np.zeros((HH,W,4),np.uint8);ox=int(round(L-hx));can[HH-c.shape[0]:,ox:ox+c.shape[1]]=c;im[n]=can
  out={}
  for n,c in im.items():
    pi=Image.fromarray(c);h=round(c.shape[0]*s);w=round(c.shape[1]*s);pi=pi.resize((w,h),Image.LANCZOS);out[n]=pi
    hs[n]=round(c.shape[0]/st,3)
  for f,b in [('f_happy','stand'),('f_angry','angry'),('f_sad','cry'),('f_worry','worry'),('f_wow','trouble')]:
    p=out[b];cr=p.crop((0,0,p.width,int(p.height*.6)));cr=cr.resize((round(cr.width*220/cr.height),220),Image.LANCZOS);out[f]=cr
  b=np.array(out['bed1']).astype(int);h=b.shape[0];t=b[int(h*.8):];k=t[...,1]-np.maximum(t[...,0],t[...,2]);t[...,3][k>6]=0;b[int(h*.8):]=t
  out['bed1']=Image.fromarray(b.astype(np.uint8))   # 睡頭最下緣的綠邊
  for n in list(out):out[n]=despark(out[n])
  if key=='r31':   # 丸子身上沒有綠色：頭髮邊緣沾到的綠幕顏色壓掉；嘴邊的黃色小記號拿掉
    for n in list(out):
      a=np.array(out[n]).astype(int);r,g,b=a[...,0].copy(),a[...,1].copy(),a[...,2].copy()
      if n=='pet2':a[ndimage.binary_dilation((r>190)&(g>175)&(b<95),iterations=2)&(b<150)&(g>150),3]=0
      m=np.maximum(r,b);a[...,1]=np.minimum(g,m)
      e=(g>r*.96)&(b<r*.86)&(np.maximum(r,g)>80);h=np.maximum(r,g)   # 黃綠色的髮尾 → 她的奶茶髮色
      a[...,0]=np.where(e,h,a[...,0]);a[...,1]=np.where(e,h*.88,a[...,1]);a[...,2]=np.where(e,np.maximum(b,h*.77),a[...,2]);out[n]=Image.fromarray(a.astype(np.uint8))
  for n,p in out.items():p.save(O+key+'_'+n+'.webp',quality=82,method=6)
  META[key]={k:hs[k] for k in ['walk1','sitc','pet2','cry','angry','worry','trouble']}
  print(key,st,{k:out[k].size for k in ['stand','walk1','bed1','pet2']})
import json as J;old=J.load(open(U+'meta.json')) if __import__('os').path.exists(U+'meta.json') else {}
for k,v in META.items():old.setdefault(k,{})['hs']=v
J.dump(old,open(U+'meta.json','w'),ensure_ascii=False,indent=1)
