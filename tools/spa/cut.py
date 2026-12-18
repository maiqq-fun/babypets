import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("spa")
# 島主 12/12 新素材：躺椅 10＋SPA 庭院 17（打叉的不做）。python3 tools/spa/cut.py → assets/mh/<id>.webp＋tools/spa/ar.json
import sys,os,json,types
# 借 tools/ui6/cut.py 的 key／grid（只拿函式，不跑它下面的切圖）
_s=open(os.path.join(os.path.dirname(__file__),'../ui6/cut.py'),encoding='utf8').read().split('\nJ={}')[0].replace("os.makedirs(OUT,exist_ok=True)",'')
U=types.ModuleType('U');U.__file__=os.path.join(os.path.dirname(__file__),'../ui6/cut.py');exec(_s,U.__dict__)
from PIL import Image
D=os.path.dirname(__file__);A=os.path.join(D,'../../assets/mh/')
L=['ls_01','ls_02','ls_03','ls_04','ls_05','ls_06','ls_07','ls_08','ls_09','ls_10']
S=[None,'ls_11','ls_12','ls_13','ls_14',  'ls_15','ls_16','ls_17','ls_18',None,  'ls_19',None,None,None,None,
   'ls_20',None,'wdx_81','wdx_82','wdx_83']
S2=['ls_21','ls_22','ls_23','ls_24',None,'ls_25']   # 最下面一排有 6 個（另外切）
AR={}
for f,R,C,names,y0,y1 in [('lounge.png',2,5,L,0,1),('spa.png',4,5,S,0,.795),('spa.png',1,6,S2,.795,1)]:
    rg=U.key(os.path.join(D,'src',f),True);H=rg.shape[0];rg=rg[int(H*y0):int(H*y1)];cs=U.grid(rg,R,C)
    for c,n in zip(cs,names):
        if not n:continue
        im=Image.fromarray(c,'RGBA');w,h=im.size;s=min(1,460/w,420/h)
        if s<1:im=im.resize((round(w*s),round(h*s)),Image.LANCZOS)
        im.save(A+n+'.webp',quality=90);AR[n]=round(im.size[1]/im.size[0],4)
json.dump(AR,open(os.path.join(D,'ar.json'),'w'),ensure_ascii=False,indent=0);print(AR)
