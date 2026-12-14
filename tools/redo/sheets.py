import json,sys
sys.path.insert(0,'/tmp/claude-0/s/318431777274/scratchpad/audit')
from mont import path
from PIL import Image
O='/tmp/claude-0/s/318431777274/scratchpad/redo/'
g=json.load(open('green.json'));s=json.load(open('split.json'));n=json.load(open('names.json'))
ids=list(g if isinstance(g,list) else g.keys())+['r_kettle']
big=set(s['big'])|{'rt_05','wn_shutter'}
sm=[k for k in ids if k not in big]
def sheet(ids,out,cols,W,pad=40,bg=(225,225,228)):
  rows=(len(ids)+cols-1)//cols;M=Image.new('RGB',(cols*W,rows*W),bg)
  for i,k in enumerate(ids):
    im=Image.open(path(k)).convert('RGBA');im.thumbnail((W-2*pad,W-2*pad),Image.LANCZOS)
    x=(i%cols)*W;y=(i//cols)*W
    M.paste(im,(x+(W-im.width)//2,y+(W-im.height)//2),im)
  M.save(O+out+'.png')
L=[]
for i in range(0,len(sm),20):
  part=sm[i:i+20];nm='A小%d'%(i//20+1);sheet(part,nm,5,400);L.append((nm,part))
BA=[['wn_x19','wn_x20','wn_x22','wn_x23','wn_x24','wn_x28'],
    ['wn_x29','wn_x30','wn_shutter','ub_06','uc_06','n_bookshelf','bd_21'],
    ['ub_02','uc_02','ub_04','uc_04','ub_05','rt_05']]
for j,p in enumerate(BA):
  nm='A大%d'%(j+1);sheet(p,nm,3,700);L.append((nm,p))
sheet(['bf_08','bf_06','bp_06'],'C重做',3,700);L.append(('C重做',['bf_08','bf_06','bp_06']))
json.dump(L,open(O+'map.json','w'),ensure_ascii=False)
for nm,p in L:print(nm,len(p),' '.join('%d.%s(%s)'%(i+1,k,n.get(k,'?')) for i,k in enumerate(p)))
