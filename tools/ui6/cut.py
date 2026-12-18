# 洋紅底素材去背＋切格子：python3 tools/ui6/cut.py
# 每張表：key（洋紅程度→透明度、扣掉背景色）→ 去掉 GPT 加的外圍光暈（只留實心部分往外 2px，中間的洞照原本透明度）→ 照格子分
import numpy as np,os,json
from PIL import Image
from scipy import ndimage as nd
D=os.path.dirname(__file__);SRC=D+'/src/';OUT=D+'/out/';os.makedirs(OUT,exist_ok=True)
def key(path,hard=True):
    im=np.array(Image.open(path).convert('RGB')).astype(float);H,W,_=im.shape
    bg=np.median(np.array([im[3,3],im[3,W-4],im[H-4,3],im[H-4,W-4]]),0)
    r,g,b=im[...,0],im[...,1],im[...,2]
    sat=(np.minimum(r,b)-g)/np.maximum(np.maximum(r,b),1)   # 洋紅程度（不管亮暗：暗洋紅、粉光暈也算）
    lo,hi=(0.22,0.74) if hard else (0.5,0.82)   # hard＝有粉色光暈的家具表；其他（有紫色的招牌）溫和一點
    a=np.clip((hi-sat)/(hi-lo),0,1)
    core=nd.binary_fill_holes(nd.binary_opening(a>0.9,iterations=1))
    keep=nd.binary_dilation(core,iterations=2)
    a=np.where(keep,a,0)
    aa=np.maximum(a,1e-3)[...,None];col=np.clip((im-(1-aa)*bg)/aa,0,255)
    # 去洋紅邊：半透明、靠近透明處的像素，r、b 都比 g 高很多＝洋紅色偏，往下壓
    near=((a<0.99)|nd.binary_dilation(a<0.5,iterations=4)) if hard else (a<0.97)
    s2=np.minimum(col[...,0],col[...,2])-col[...,1];ex=np.clip(s2-18,0,None)*near
    col[...,0]-=ex;col[...,2]-=ex
    return np.dstack([col,a*255]).astype('uint8')
def grid(rgba,R,C,pad=4):
    H,W=rgba.shape[:2];A=rgba[...,3]>40
    lab,n=nd.label(A,structure=np.ones((3,3)));cm=nd.center_of_mass(A,lab,range(1,n+1));ar=nd.sum(A,lab,range(1,n+1))
    cells={}
    for i,(cy,cx) in enumerate(cm):
        if ar[i]<30:continue
        k=(min(R-1,int(cy/H*R)),min(C-1,int(cx/W*C)));cells.setdefault(k,[]).append(i+1)
    res=[]
    for rr in range(R):
        for cc in range(C):
            L=cells.get((rr,cc),[]);mask=np.isin(lab,L)
            mask=nd.binary_dilation(mask,iterations=2)
            ys,xs=np.where(mask);y0,y1,x0,x1=max(0,ys.min()-pad),min(H,ys.max()+1+pad),max(0,xs.min()-pad),min(W,xs.max()+1+pad)
            c=rgba[y0:y1,x0:x1].copy();c[...,3]=np.where(mask[y0:y1,x0:x1],c[...,3],0);res.append(c)
    return res
def save(c,name,maxw=None,maxh=None):
    im=Image.fromarray(c,'RGBA');w,h=im.size;s=1
    if maxw:s=min(s,maxw/w)
    if maxh:s=min(s,maxh/h)
    if s<1:im=im.resize((round(w*s),round(h*s)),Image.LANCZOS)
    im.save(OUT+name+'.png');return im.size
J={}
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("ui6")
for sh,R,C in [('icons',4,4),('signs',3,3),('wd_boards',4,4),('wd_bath1',4,4),('wd_bath2',4,4),('wd_bath3',4,4),('badge_pack',1,4),('cards',1,3),('logo',1,1)]:
    rg=key(SRC+sh+'.png',sh.startswith('wd_'));cs=grid(rg,R,C)
    for i,c in enumerate(cs):J[f'{sh}_{i+1:02d}']=save(c,f'{sh}_{i+1:02d}')
json.dump(J,open(OUT+'sizes.json','w'),indent=0)
print(len(J))
