# 牆壁／地板樣本表 → 無縫貼圖（重疊淡入法）
import numpy as np
from PIL import Image
G={'floorA.png':(3,[(0,0),(0,1),(1,0),(1,1),(1,2),(2,1),(2,2)]),'floorB.jpg':(4,[(0,1),(1,0),(1,3),(2,3),(3,0)]),
   'wallA.png':(2,[(0,1),(1,0),(1,1)]),'wallB.png':(4,[(r,c) for r in range(4) for c in range(4) if (r,c) not in[(0,0),(3,3)]]),
   'wallC.jpg':(4,[(0,0),(0,1),(0,2),(0,3),(1,0),(1,1),(1,2),(1,3),(3,0),(3,1),(3,2)])}
def seam(a,k):
  n=a.shape[1]-k;o=a[:,:n].copy();t=np.linspace(0,1,k)[None,:,None];o[:,:k]=a[:,n:]*(1-t)+a[:,:k]*t
  a=o;n=a.shape[0]-k;o=a[:n].copy();t=np.linspace(0,1,k)[:,None,None];o[:k]=a[n:]*(1-t)+a[:k]*t;return o
def period(a):
  n=a.shape[1];g=a.mean(2)
  def best(M,axis):
    L=M.shape[axis];lo=int(L*.55);sc=[]
    for w in range(lo,L):
      d=np.abs(np.take(M,range(0,6),axis)-np.take(M,range(w-6,w),axis)).mean() if False else np.abs(np.take(M,[0,1,2],axis)-np.take(M,[w,w+1,w+2] if w+2<L else [w-3,w-2,w-1],axis)).mean()
      sc.append((d-w*0.004,w))
    return min(sc)[1]
  w=best(g,1);h=best(g,0);return a[:h,:w]
out=[];import sys;RAW=float(sys.argv[1]) if len(sys.argv)>1 else 0
for f,(n,keep) in G.items():
  im=np.array(Image.open(f).convert('RGB')).astype(float);S=im.shape[0]/n
  for r,c in keep:
    m=int(S*.035);a=im[int(r*S)+m:int((r+1)*S)-m,int(c*S)+m:int((c+1)*S)-m]
    a=period(a);a=seam(a,max(4,int(a.shape[0]*.04)));print(f,r,c,a.shape[:2]);out.append((f,r,c,Image.fromarray(a.clip(0,255).astype(np.uint8))))
fl=[x for x in out if x[0].startswith('floor')];wl=[x for x in out if x[0].startswith('wall')]
SC={'floorA.png':420/400,'floorB.jpg':420/300,'wallA.png':280/600,'wallB.png':220/300,'wallC.jpg':220/300}
rs=lambda f,t:t.resize((round(t.width*SC[f]),round(t.height*SC[f])),Image.LANCZOS)
for i,(f,r,c,t) in enumerate(fl):rs(f,t).save(f'../../assets/mh/f2_{54+i}.webp',quality=88);print('f2_%d'%(54+i),f,r,c)
for i,(f,r,c,t) in enumerate(wl):rs(f,t).save(f'../../assets/mh/w3_{87+i}.webp',quality=88);print('w3_%d'%(87+i),f,r,c)
