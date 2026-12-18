import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("pusher")
# 推幣機新素材（12/14 島主 GPT 3 張洋紅底）：python3 tools/pusher/cut.py → assets/psh/
import os,numpy as np,types
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));U=os.path.join(D,'../ui6/cut.py')
C=types.SimpleNamespace(__file__=U);exec(open(U).read().split('\nJ={}')[0],C.__dict__)   # 借 key／grid
O=os.path.join(D,'../../assets/psh/');os.makedirs(O,exist_ok=True)
def sv(c,name,mw):
    im=Image.fromarray(c,'RGBA');w,h=im.size;s=min(1,mw/w)
    if s<1:im=im.resize((round(w*s),round(h*s)),Image.LANCZOS)
    im.save(O+name+'.webp',quality=90);print(name,im.size)
sv(C.grid(C.key(D+'/src/machine.png'),1,1,pad=0)[0],'machine',720)
sv(C.grid(C.key(D+'/src/pusher.png'),1,1,pad=0)[0],'pusher',720)
for n,c in zip(['coin','stack','token','chip5','chip10','bag','coin_up','spark','burst'],C.grid(C.key(D+'/src/items.png'),3,3,pad=2)):sv(c,n,200)
