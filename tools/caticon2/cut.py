# 分類圖示第二批 12 個（島主 12/17 透明底 4×3，背景有很淡的雜點：alpha≤40 當透明）→ assets/icon_<名>.webp。用法：python3 tools/caticon2/cut.py
from PIL import Image;import numpy as np
from scipy import ndimage as nd
N='groom storage clean aroma sweets books sport instrument paint tub towel ornament'.split();C,R=4,3
a=np.array(Image.open('tools/caticon2/sheet.png').convert('RGBA'));a[a[...,3]<=40]=0;M=a[...,3]>0
lb,n=nd.label(M,np.ones((3,3)));ar=nd.sum(M,lb,range(1,n+1));bx=nd.find_objects(lb)
big=sorted(np.argsort(-ar)[:C*R],key=lambda i:bx[i][0].start+bx[i][0].stop)
rows=[sorted(big[r*C:r*C+C],key=lambda i:bx[i][1].start) for r in range(R)];O=[i for r in rows for i in r]
own={i:[i] for i in O}
def gap(i,j):
    p,q=bx[i],bx[j];return sum(max(0,max(p[k].start,q[k].start)-min(p[k].stop,q[k].stop))**2 for k in(0,1))
for i in range(n):
    if i in own or ar[i]<60:continue
    own[min(O,key=lambda j:gap(i,j))].append(i)
for nm,i in zip(N,O):
    m=np.isin(lb,[k+1 for k in own[i]]);b=a.copy();b[~m]=0
    y,x=np.where(b[...,3]>8);c=Image.fromarray(b[y.min():y.max()+1,x.min():x.max()+1]);c.thumbnail((160,160),Image.LANCZOS)
    c.save(f'assets/icon_{nm}.webp',quality=92,method=6);print(nm,c.size,len(own[i]))
