# 紅色愛心 → 金色愛心（毛起來吃「不怕便便」道具，v8.20）：照亮度換成金色漸層，貓掌留奶油白，加高光和小亮星
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, colorsys, os
R=os.path.join(os.path.dirname(__file__),'../../assets/catch/')
im=Image.open(R+'heart.webp').convert('RGBA');a=np.asarray(im).astype(float)/255
rgb,al=a[...,:3],a[...,3];mx,mn=rgb.max(2),rgb.min(2);sat=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0);lum=rgb@[.3,.59,.11]
m=al>.5;lo,hi=np.percentile(lum[m&(sat>.4)],[2,98]);t=np.clip((lum-lo)/(hi-lo),0,1)
S=np.array([[.80,.47,.08],[.95,.66,.14],[1,.80,.27],[1,.91,.52],[1,.97,.80]]);xs=[0,.3,.6,.85,1]
gold=np.stack([np.interp(t,xs,S[:,i]) for i in range(3)],2)
r_,g_,b_=rgb[...,0],rgb[...,1],rgb[...,2]
k=np.maximum(np.clip((sat-.45)/.15,0,1),np.clip(((r_-g_)-(g_-b_)+.005)/.03,0,1))[...,None]        # 越紅越換成金色；奶油色描邊幾乎不動
out=rgb*(1-k)+gold*k
h,w=al.shape;yy,xx=np.mgrid[0:h,0:w]
sh=np.exp(-(((xx/w-.27)/.13)**2+((yy/h-.26)/.085)**2))*.55   # 左上亮光
out=out+(1-out)*(sh*np.clip(al,0,1))[...,None]
o=Image.fromarray((np.dstack([np.clip(out,0,1),al])*255).astype('uint8'),'RGBA')
def star(cx,cy,r):
    n=4;L=Image.new('RGBA',(w*n,h*n));d=ImageDraw.Draw(L);c=.2
    P=[];import math
    for i in range(8):
        q=r if i%2==0 else r*c;P.append(((cx*w+math.sin(i*math.pi/4)*q*w)*n,(cy*h-math.cos(i*math.pi/4)*q*w)*n))
    d.polygon(P,fill=(255,255,255,255));L=L.resize((w,h),Image.LANCZOS);g=L.filter(ImageFilter.GaussianBlur(w*.018));o.alpha_composite(g);o.alpha_composite(L)
star(.79,.22,.115);star(.64,.12,.055)
o.save(R+'gheart.webp',quality=92,method=6);print(w,h)
