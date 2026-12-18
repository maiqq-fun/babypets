import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("gym")
# 島主 12/13 新素材：泳池 2（隱藏家具）＋健身器材 32（綠色表 16、粉色表 16）。python3 tools/gym/cut.py → assets/mh/ 與 tools/gym/ar.json
import os,json,types
_s=open(os.path.join(os.path.dirname(__file__),'../ui6/cut.py'),encoding='utf8').read().split('\nJ={}')[0].replace("os.makedirs(OUT,exist_ok=True)",'')
U=types.ModuleType('U');U.__file__=os.path.join(os.path.dirname(__file__),'../ui6/cut.py');exec(_s,U.__dict__)
from PIL import Image
D=os.path.dirname(__file__);A=os.path.join(D,'../../assets/mh/')
GREEN=['跑步機','健身車','橢圓機','划船機','深蹲架','六角啞鈴架','壺鈴架','槓片架','拉力繩板','啞鈴椅','健身球','平衡半球','沙包架','綜合訓練器','踏板','瑜珈墊組']
PINK=['粉跑步機','粉健身車','粉橢圓機','粉划船機','粉深蹲架','粉啞鈴架','粉壺鈴架','粉槓片架','瑜珈墊掛架','健腹輪','紫色健身球','粉平衡半球','粉沙包架','粉收納架','粉踏板','瑜珈圈滾筒組']
WALL={'gym_g09','gym_p09'}   # 掛牆（拉力繩板、瑜珈墊掛架）；其他放地上
POOL=[('pool_01','泳池・瀑布',4.2),('pool_02','泳池・燭光',4.2)]
AR={};NAMES={}
def save(c,name):
    im=Image.fromarray(c,'RGBA');w,h=im.size;s=min(1,520/w,480/h)
    if s<1:im=im.resize((round(w*s),round(h*s)),Image.LANCZOS)
    im.save(A+name+'.webp',quality=90);AR[name]=round(im.size[1]/im.size[0],4)
for f,key in [('pool_a.png','pool_01'),('pool_b.png','pool_02')]:
    rg=U.key(os.path.join(D,'src',f),True);cs=U.grid(rg,1,1);save(cs[0],key)
for f,p,names in [('gym_green.png','g',GREEN),('gym_pink.png','p',PINK)]:
    rg=U.key(os.path.join(D,'src',f),True);cs=U.grid(rg,4,4)
    for i,(c,n) in enumerate(zip(cs,names)):
        k=f'gym_{p}{i+1:02d}';save(c,k);NAMES[k]=n
json.dump({'ar':AR,'names':NAMES,'pool':{k:[n,s] for k,n,s in POOL},'wall':sorted(WALL)},open(os.path.join(D,'ar.json'),'w'),ensure_ascii=False,indent=0);print(len(AR),'files')
