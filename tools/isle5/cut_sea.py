# 切新小島海邊素材（12/18 島主 5 張，透明底有很多彩色雜點）：alpha>thr 開運算、只留大塊，照格子歸位，各存一張 assets/isle5/fx_<名>_NN.webp
from restore_sources import ensure_sources
ensure_sources()
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def cut(src,name,rows,cols,sc,thr=200,minarea=800,op=2):
    a=np.array(Image.open('tools/isle5/src/'+src).convert('RGBA')).astype(np.float32)
    m=nd.binary_opening(a[...,3]>thr,iterations=op);lab,n=nd.label(nd.binary_dilation(m,iterations=3))
    H,W=m.shape;cells={}
    for i,s in enumerate(nd.find_objects(lab),1):
        if (lab[s]==i).sum()<minarea:continue
        cy=(s[0].start+s[0].stop)/2;cx=(s[1].start+s[1].stop)/2
        cells.setdefault((min(rows-1,int(cy/(H/rows))),min(cols-1,int(cx/(W/cols)))),[]).append(i)
    out=[]
    for r in range(rows):
        for c in range(cols):
            k=np.isin(lab,cells.get((r,c),[]));k=nd.binary_dilation(k&(a[...,3]>30),iterations=1)&(a[...,3]>30)
            ys,xs=np.where(k);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
            b=a[y0:y1,x0:x1].copy();b[...,3]*=k[y0:y1,x0:x1];b[...,3][b[...,3]<40]=0
            im=Image.fromarray(b.astype(np.uint8));im=im.resize((max(1,int(im.size[0]*sc)),max(1,int(im.size[1]*sc))),Image.LANCZOS)
            fn=f'fx_{name}_{len(out):02d}';im.save(f'assets/isle5/{fn}.webp',quality=88);out.append((fn,im.size))
    print(name,out)
cut('bottle.png','bottle',1,3,.18)
cut('paper.png','paper',1,1,.6)
cut('crab.png','crab',2,4,.3)
cut('fish.png','fish',2,4,.4)
cut('cloud.png','cloud',2,4,.6,thr=230,op=3,minarea=5000)
# 走路／游泳的 4 格接成一條（每格同大小；魚置中、螃蟹貼底）
def strip(names,out,bottom=0):
    P=[Image.open(f'assets/isle5/{n}.webp') for n in names];cw=max(p.size[0] for p in P);ch=max(p.size[1] for p in P)
    o=Image.new('RGBA',(cw*len(P),ch))
    for i,p in enumerate(P):o.paste(p,(i*cw+(cw-p.size[0])//2,ch-p.size[1] if bottom else (ch-p.size[1])//2))
    o.save(f'assets/isle5/{out}.webp',quality=88);print(out,o.size)
strip([f'fx_fish_{i:02d}' for i in range(4)],'fx_fishw')
strip([f'fx_crab_{i:02d}' for i in range(4)],'fx_crabw',1)
