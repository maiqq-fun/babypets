import numpy as np
from PIL import Image
from scipy import ndimage as nd
def defringe(im,band=2.5,reach=6,holes=False):
  A=np.array(im.convert('RGBA')).astype(float);a=A[...,3]
  out=a<8
  # background = transparent region connected to image border
  lab,_=nd.label(out);bl=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
  bg=np.isin(lab,list(bl))
  if holes:
    sz=nd.sum(np.ones_like(a),lab,index=np.arange(lab.max()+1))
    big=np.where(sz>=40)[0];big=big[big>0]
    bg=bg|np.isin(lab,big)
  dist=nd.distance_transform_edt(~bg)
  ring=(~bg)&(dist<=band)
  core=(a>=200)&(dist>band)
  if core.sum()<100:return im
  cd,(iy,ix)=nd.distance_transform_edt(~core,return_indices=True)
  sel=ring&(cd<=reach)
  A[sel,:3]=A[iy[sel],ix[sel],:3]
  # trim outermost pixel softly
  f=np.clip((dist-0.5)/1.5,0,1)
  A[...,3]=np.where(sel,a*f,a)
  return Image.fromarray(A.clip(0,255).astype('uint8'))
