# 做試做頁素材 test/isle5/a/：土地、房子（白天＋開燈同框切）、商店、公園、裝飾
from restore_sources import ensure_sources
ensure_sources()
import os,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
from pathlib import Path
from tempfile import TemporaryDirectory
from publish_preview import publish
S='tools/isle5/src/'
stage=TemporaryDirectory()
O=stage.name+os.sep
def boxes(im,minarea=3000):
    a=np.array(im.convert('RGBA'));m=a[:,:,3]>60
    lab,n=nd.label(nd.binary_dilation(m,iterations=6));B=[s for s in nd.find_objects(lab) if (s[0].stop-s[0].start)*(s[1].stop-s[1].start)>=minarea]
    B.sort(key=lambda s:(s[0].start+s[0].stop)/2);rows=[]
    for s in B:
        cy=(s[0].start+s[0].stop)/2
        if rows and abs(cy-rows[-1][0])<(s[0].stop-s[0].start)*.5:rows[-1][1].append(s)
        else:rows.append([cy,[s]])
    return [s for _,r in rows for s in sorted(r,key=lambda s:s[1].start)]
def save(im,name,maxw):
    if im.width>maxw:im=im.resize((maxw,round(im.height*maxw/im.width)),Image.LANCZOS)
    im.save(O+name+'.webp',quality=86,method=6);return im.size
M={}
for t in 'ABC':
    for p in ['dawn','day','sunset','night']:
        Image.open(S+f'{t}_{p}.png').convert('RGB').save(O+f'{t}_{p}.webp',quality=82,method=6)
def sheet(f,pre,cat,maxw,lit=True,skip=()):
    im=Image.open(S+f+'.png').convert('RGBA');li=Image.open(S+f+'_lit.png').convert('RGBA') if lit else None
    for i,s in enumerate(boxes(im)):
        if i in skip:continue
        k=f'{pre}{i:02d}';bb=(s[1].start,s[0].start,s[1].stop,s[0].stop)
        w,h=save(im.crop(bb),k,maxw)
        if li:save(li.crop(bb),k+'_l',maxw)
        M[k]=dict(c=cat,w=w,h=h,l=1 if li else 0)
sheet('house_a','ha','house',280);sheet('house_b','hb','house',280)
for x in 'abcd':sheet('mh_'+x,'m'+x,'mansion',340)
sheet('mh_e','me','mansion',340,skip=(0,1,2))
sheet('shops_lit','sh','shop',360,lit=False)
sheet('pk_deco_b','pk','park',300,lit=False)
sheet('deco1','d1','deco',300,lit=False);sheet('deco2','d2','deco',300,lit=False)
w,h=save(Image.open(S+'pk_gate.png').convert('RGBA'),'gate',520);M['gate']=dict(c='park',w=w,h=h,l=0)
for r in ['road_straight','road_wave']:
    w,h=save(Image.open(S+r+'.png').convert('RGBA'),r,900);M[r]=dict(c='road',w=w,h=h,l=0)
json.dump(M,open(O+'items.json','w'),separators=(',',':'))
print(len(M),{c:sum(1 for v in M.values() if v['c']==c) for c in set(v['c'] for v in M.values())})

publish(stage.name, Path('test/isle5'), Path('assets/isle5'))
stage.cleanup()
