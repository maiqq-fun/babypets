# 新公園（島主試做）素材：從 PARK_ASSETS 切掉透明邊、縮到遊戲用大小、轉 webp → assets/park2/
# 用法：python3 tools/park2/prep.py（在倉庫根目錄跑）
import json
from PIL import Image
S='PARK_ASSETS/';O='assets/park2/'
def box(im):return im.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox()
def out(im,name,w):
    if im.width>w:im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+name+'.webp',quality=88,method=6);return im.size
info={}
Image.open(S+'map/park-day-hd.png').convert('RGB').save(O+'map.webp',quality=86,method=6)  # 12/19 GPT 高清版 2320×2710（座標照舊用 1160×1355）
one={'bench':'park/bench','lamp':'park/lamp','trash':'park/trash','recycle':'park/recycle','sign':'park/sign','stump':'park/stump','lost':'park/lost',
 'apple':'park/appleTree','orange':'park/orangeTree','tree0':'v2/parts/tree0','tree1':'v2/parts/tree1','mush':'quest/mushroom',
 'beetle':'pets/beetle','ladybug':'pets/ladybug','koi':'pets/koi','koi2':'pets/koi2','bottle':'quest/bottle','can':'quest/can','paper':'quest/paper','peel':'quest/peel',
 'mush2':'quest/brown','chest':'quest/chest','bush':'quest/bush','fapple':'quest/apple','forange':'quest/orange','tmap':'quest/map',
 'patch0':'v2/parts/patch0','patch1':'v2/parts/patch1','patch2':'v2/parts/patch2','three':'v2/parts/three0','four':'v2/parts/four0'}
SMALL=('mush2','chest','bush','fapple','forange','tmap','beetle','ladybug','koi','koi2','bottle','can','paper','peel','patch0','patch1','patch2','three','four')
for k,f in one.items():
    im=Image.open(S+f+'.png').convert('RGBA');im=im.crop(box(im));info[k]=out(im,k,420 if k in('tree0','tree1','apple','orange') else 200 if k in SMALL else 360)
# 會飛的昆蟲：3 格排成一橫條（每格 160×167，同一個框才不會抖）
for k in ('butterfly','dragonfly','ladybug'):
    fr=[Image.open(S+'v2/parts/%s%d.png'%(k,i)).convert('RGBA').resize((160,167),Image.LANCZOS) for i in range(3)]
    sh=Image.new('RGBA',(480,167))
    for i,f in enumerate(fr):sh.paste(f,(i*160,0))
    sh.save(O+'fly_'+k+'.webp',quality=88,method=6)
# 服務處＋櫃檯前景（同一個框切）；記下櫃檯中心在切好圖裡的比例位置（原圖 627 框的 (394,425)）
o=Image.open(S+'main/office.png').convert('RGBA');b=box(o);fo=Image.open(S+'front/office.png').convert('RGBA')
info['office']=out(o.crop(b),'office',640);out(fo.crop(b),'office_f',640)
info['office_counter']=[(394-b[0])/(b[2]-b[0]),(425-b[1])/(b[3]-b[1])]
# 貓跳台（最新那座 v3 圓木樹屋）＋前景；九個貓位換成切好圖的比例
t=Image.open(S+'v3/tree.png').convert('RGBA');b=box(t);ft=Image.open(S+'v3/front.png').convert('RGBA')
info['tower']=out(t.crop(b),'tower',720);out(ft.crop(b),'tower_f',720)
seats=json.load(open(S+'v3/seats.json'))['seats'];bw,bh=b[2]-b[0],b[3]-b[1]
info['tower_seats']=[[round((x-b[0])/bw,4),round((y-b[1])/bh,4),round(w/bw,4)] for x,y,w,_ in seats]
# 噴水池（12/20 GPT 重畫的肉球噴水池，橫排 4 格，縮成每格 400）
Image.open(S+'fountain/fountain_sheet.png').convert('RGBA').resize((1600,400),Image.LANCZOS).save(O+'fountain.webp',quality=90,method=6)
# 新玩具 3 個 → 商店物品圖（跟網球 z6_67 一樣 320 寬）
for k,f in {'z6_69':'disc','z6_70':'rope','z6_71':'bone'}.items():
    im=Image.open(S+'pets/'+f+'.png').convert('RGBA');im=im.crop(box(im));im=im.resize((320,round(im.height*320/im.width)),Image.LANCZOS);im.save('assets/item/'+k+'.webp',quality=88,method=6)
# 撿到的失物（撿垃圾時有時撿到，拿去服務處）
for k in ('letter','chest','coin'):
    im=Image.open(S+'quest/'+k+'.png').convert('RGBA');im.thumbnail((120,120),Image.LANCZOS);im.save(O+'found_'+k+'.webp',quality=88)
json.dump(info,open('tools/park2/info.json','w'),indent=0)
print(json.dumps(info))
