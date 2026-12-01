from cut import *
def save(img,name,maxw=None):
    im=Image.fromarray(img,'RGBA')
    if maxw and im.width>maxw: im=im.resize((maxw,round(im.height*maxw/im.width)),Image.LANCZOS)
    im.save(f'out/{name}.webp','WEBP',quality=90,method=6);return im.size
def order(res,rows):
    res.sort(key=lambda t:t[0][0]);n=len(res);per=n//rows;out=[]
    for r in range(rows):out+=sorted(res[r*per:(r+1)*per],key=lambda t:t[0][1])
    return out
t=key('raw/tree.png');R=comps(t,minArea=5000);R.sort(key=lambda x:-x[1].shape[0]*x[1].shape[1]);print('tree',save(R[0][1],'xt_tree',700))
O=comps(key('raw/orn.png'),minArea=1500);print('orn',len(O))
names=['red','gold','pink','mint','blue','bell','bow','cane','ginger','snow','pine','gift','paw','fish','bone','heart']
for (c,img),n in zip(order(O,4),names):print(n,save(img,'xo_'+n,200))
for f,ns in [('top1',['star','cat','flake']),('top2',['moon','hat','deer'])]:
    T=comps(key(f'raw/{f}.png'),minArea=4000);print(f,len(T))
    for (c,img),n in zip(sorted(T,key=lambda x:x[0][1]),ns):print(n,save(img,'xs_'+n,300))
G=comps(key('raw/gar.png'),minArea=3000);print('gar',len(G))
for (c,img),n in zip(order(G,3),['warm','color','sequin','velvet','pearl','pom']):print(n,save(img,'xg_'+n,400))
