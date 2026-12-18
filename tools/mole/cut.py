import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("mole")
# 打地鼠新素材（12/14 島主 GPT 3 張洋紅底）：python3 tools/mole/cut.py → assets/mole/
import os,numpy as np,types
# key／grid 借 tools/ui6/cut.py（只取函式，不跑它的切圖）
C=types.SimpleNamespace(__file__=os.path.join(os.path.dirname(__file__),'../ui6/cut.py'));exec(open(os.path.join(os.path.dirname(__file__),'../ui6/cut.py')).read().split('\nJ={}')[0],C.__dict__)
from PIL import Image
D=os.path.dirname(__file__);O=os.path.join(D,'../../assets/mole/');os.makedirs(O,exist_ok=True)
def sv(c,name,mw):
    im=Image.fromarray(c,'RGBA');w,h=im.size;s=min(1,mw/w)
    if s<1:im=im.resize((round(w*s),round(h*s)),Image.LANCZOS)
    im.save(O+name+'.webp',quality=90);print(name,im.size)
m=C.grid(C.key(D+'/src/machine.png'),1,1)[0];sv(m,'machine',760)
def big(c):  # 地鼠只留身體（最大塊），旁邊的閃光、暈眩星星另外用特效圖，大小才一致
    from scipy import ndimage as nd
    A=c[...,3]>40;lab,n=nd.label(A,structure=np.ones((3,3)))
    if n<2:return c
    k=1+int(np.argmax(nd.sum(A,lab,range(1,n+1))));m=nd.binary_dilation(lab==k,iterations=2)
    c=c.copy();c[...,3]=np.where(m,c[...,3],0);ys,xs=np.where(c[...,3]>0);return c[ys.min():ys.max()+1,xs.min():xs.max()+1]
N=['m1_up','m1_hit','m1_laugh','m2_up','m3_up','gold_up','hog_up','hog_hit','hog_mad']
for n,c in zip(N,C.grid(C.key(D+'/src/moles.png'),3,3)):sv(big(c),n,300)
F=['ham','ham_swing','ham_hit','pow','dizzy','dust']
for n,c in zip(F,C.grid(C.key(D+'/src/fx.png'),2,3)):sv(c,n,300)
