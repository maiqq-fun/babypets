# 島主 5 隻的 3 個新姿勢（站著舒服臉、翻肚肚、洗臉理毛）→ assets/posex/<代號>.webp，印出每格位置貼進 index.html 的 POSEX
# 艾里、布里用島主 12/16 重給的原圖；胖奇、布丁、香香用 12/15 那批（重排，讀現在的 assets/posex）
from PIL import Image
import numpy as np, json, os
from scipy import ndimage as nd
D=os.path.dirname(os.path.abspath(__file__));A=D+'/../../assets/posex/'
def parts(im):
    a=np.array(im.convert('RGBA'));l,n=nd.label(a[:,:,3]>30,np.ones((3,3)));s=nd.sum(np.ones(l.shape),l,range(1,n+1));r=[]
    for i in np.argsort(-s)[:3]:
        if s[i]<8000: continue
        m=nd.binary_dilation(l==i+1,iterations=2)&((l==i+1)|(l==0));b=a.copy();b[~m]=0
        ys,xs=np.where(b[:,:,3]>8);r.append((xs.min(),Image.fromarray(b).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))))
    return [p for _,p in sorted(r,key=lambda t:t[0])]
out={}
for k,f,g in [('ali','ali_1',0),('buri','buri_1',1),('pk',0,0),('pd',0,0),('xx',0,0)]:
    old=parts(Image.open(A+k+'.webp'));P=old
    if f:
        two=parts(Image.open(f'{D}/{f}.webp'));P=[two[0],two[1],parts(Image.open(D+'/groom.webp'))[g]]
    assert len(P)==3 and len(old)==3,(k,len(P),len(old))
    H=old[0].height;S=360/H;Z=[p.resize((max(1,round(p.width*o.height*S/p.height)),round(o.height*S)),Image.LANCZOS) for p,o in zip(P,old)]
    if not f and abs(H-360)<2: Z=P
    W=sum(z.width+8 for z in Z);M=max(z.height for z in Z);c=Image.new('RGBA',(W,M));x=0;R=[]
    for z in Z:
        y=M-z.height;c.paste(z,(x,y));R.append([x,y,z.width,z.height]);x+=z.width+8
    c.save(A+k+'.webp',quality=92,method=6);out[k]=R;print(k,c.size,os.path.getsize(A+k+'.webp')//1024,'KB')
print(json.dumps(out,separators=(',',':')))
