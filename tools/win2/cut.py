# 窗戶 wn_x21～40 換新圖（島主 12/14；粉色拱窗 wn_x22 用另一張 pink.png）：python3 tools/win2/cut.py
# 窗戶中間是空的，原圖在洞裡、邊上有很多黃色白色碎點和紅色色塊 → 只留大塊的本體，碎點丟掉，再修邊
import numpy as np,json,sys
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,'tools/redo');from defringe import defringe
AR={}
def junk(px):   # 純紅／純黃這種不是窗戶的顏色
  r,g,b=px[...,0].mean(),px[...,1].mean(),px[...,2].mean()
  return (r>200 and g<90 and b<90)
def clean(im):
  A=np.asarray(im).copy();a=A[...,3]
  lab,n=nd.label(a>150);sz=np.bincount(lab.ravel());sz[0]=0
  big=sz.max();keep=np.zeros_like(a,bool)
  for i in range(1,n+1):
    if sz[i]<max(400,big*.01):continue
    m=lab==i
    if junk(A[m].astype(float)):continue
    keep|=m
  soft=nd.binary_dilation(keep,iterations=2)
  A[...,3]=np.where(keep,a,np.where(soft&(a>60),a,0))
  ys,xs=np.where(A[...,3]>0);A=A[ys.min():ys.max()+1,xs.min():xs.max()+1]
  return defringe(Image.fromarray(A,'RGBA'),holes=True)
def blobs(path):
  im=np.asarray(Image.open(path).convert('RGBA'));a=im[...,3]
  lab,n=nd.label(nd.binary_closing(a>200,iterations=3));sz=np.bincount(lab.ravel());sz[0]=0
  big=[i for i in range(1,n+1) if sz[i]>8000];objs=nd.find_objects(lab)
  cen={i:((objs[i-1][0].start+objs[i-1][0].stop)/2,(objs[i-1][1].start+objs[i-1][1].stop)/2) for i in big}
  rows=sorted(big,key=lambda i:cen[i][0]);groups=[]
  for i in rows:
    if groups and abs(cen[i][0]-cen[groups[-1][0]][0])<120:groups[-1].append(i)
    else:groups.append([i])
  order=[i for g in groups for i in sorted(g,key=lambda i:cen[i][1])]
  out=[]
  for i in order:
    sl=objs[i-1];y0,y1,x0,x1=max(0,sl[0].start-6),sl[0].stop+6,max(0,sl[1].start-6),sl[1].stop+6
    out.append(Image.fromarray(im[y0:y1,x0:x1].copy(),'RGBA'))
  return out
def save(k,o):
  w=400;o=o.resize((w,round(w*o.height/o.width)),Image.LANCZOS);o.save(f'assets/mh/{k}.webp',quality=90);AR[k]=round(o.width/o.height,4);print(k,o.size)
L=blobs('tools/win2/sheet.png');print(len(L))
ks=['wn_x%02d'%i for i in range(21,41)]
for k,o in zip(ks,L):
  if k!='wn_x22':save(k,clean(o))
P=blobs('tools/win2/pink.png');save('wn_x22',clean(max(P,key=lambda o:o.width*o.height)))
json.dump(AR,open('tools/win2/ar.json','w'))
