import numpy as np
from PIL import Image
from scipy import ndimage as nd
def load(p):   # 透明底的 PNG 直接用原本的透明；沒有透明就當綠底去背
  q=Image.open(p)
  if q.mode in('RGBA','LA','P'):
    q=np.array(q.convert('RGBA'))
    if (q[...,3]<30).mean()>.1:q[...,3]=np.where(q[...,3]<20,0,np.where(q[...,3]>=245,255,q[...,3]));return q
  a=np.array(Image.open(p).convert('RGB')).astype(float);r,g,b=a[...,0],a[...,1],a[...,2]
  k=g-np.maximum(r,b);al=np.clip((150-k)/90,0,1);a[...,1]=np.where((al<1)|(k>25),np.minimum(g,np.maximum(r,b)+8),g)
  return np.dstack([np.clip(a,0,255),al*255]).astype(np.uint8)
def comps(o,minsz=8000,dil=6):
  m=o[...,3]>80;lab,n=nd.label(nd.binary_dilation(m,iterations=dil));sl=nd.find_objects(lab);sz=nd.sum(m,lab,range(1,n+1))
  out=[]
  for i,s in enumerate(sl):
    if sz[i]<minsz:continue
    c=o[s].copy();c[...,3]=np.where(lab[s]==i+1,c[...,3],0);out.append(((s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2,c))
  return out
def trim(c):
  ys,xs=np.where(c[...,3]>8);return c[ys.min():ys.max()+1,xs.min():xs.max()+1]
