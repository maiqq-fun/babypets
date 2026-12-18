# 12/18 島主：A 接 B 的地方（海特別明顯）有一條線 → A 的右邊、C 的左邊慢慢調成跟 B 接得起來
# 做法：每一列算交界顏色差（上下模糊），往內 R 格慢慢加回去（只調顏色、不會疊影）；最邊邊 X 格再跟 B 交叉淡化接紋路
# 原圖在 git 歷史（v8.70 以前）。跑一次就好，跑兩次沒關係（差已經是 0）
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d
D='assets/isle5/';R=150;X=14
def fix(img,ref,side):
    a=img.astype(float);b=ref.astype(float)
    if side=='R':  # img 的右邊要接 ref 的左邊（ref 是可以重複的 B，所以目標＝ref 最右邊那幾欄）
        tgt=b[:,-4:].mean(1);cur=a[:,-4:].mean(1);cols=[a.shape[1]-1-k for k in range(R)];xf=b[:,-X:]
    else:
        tgt=b[:,:4].mean(1);cur=a[:,:4].mean(1);cols=list(range(R));xf=b[:,:X]
    d=gaussian_filter1d(tgt-cur,6,axis=0)
    for k,c in enumerate(cols):
        w=(1-k/R)**1.5;a[:,c]+=d*w
    for k in range(X):
        w=(1-k/X)*.85
        c=a.shape[1]-1-k if side=='R' else k
        src=xf[:,X-1-k] if side=='R' else xf[:,k]
        a[:,c]=a[:,c]*(1-w)+src*w
    return np.clip(a,0,255).astype(np.uint8)
for p in ['day','dawn','sunset','night']:
    B=np.asarray(Image.open(D+'B_%s.webp'%p).convert('RGB'))
    for t,side in [('A','R'),('C','L')]:
        im=Image.open(D+'%s_%s.webp'%(t,p));mode=im.mode;arr=np.asarray(im.convert('RGB'))
        Image.fromarray(fix(arr,B,side)).save(D+'%s_%s.webp'%(t,p),quality=90)
print('ok')
