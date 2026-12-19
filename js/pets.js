// 毛很多｜毛孩表單、活潑版毛孩（九宮格動作圖、畫圖指令）
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 毛孩表單 =================
const PROMPT_BODY=p=>`請參考我附的毛孩照片，把牠做成「羊毛氈手作公仔」風格的 3D 角色：看起來像真的用羊毛一針一針戳出來的，全身毛茸茸、看得到細細的羊毛纖維，柔軟蓬鬆、像黏土一樣圓潤的手作質感，顏色溫暖柔和。
一定要保留牠本來的毛色、花紋和斑紋位置、眼睛顏色和特徵（例如白色胸毛、白襪子、耳朵形狀、尾巴長短、毛的長短）。

【比例】
- 像小時候的牠：頭稍微大一點、腳短短的，但身體還是真實動物的比例，不要變成頭超大的卡通 Q 版
- 圓圓亮亮的大眼睛，有自然的反光；嘴巴閉著，表情乖巧可愛
- 鬍鬚、耳朵裡的毛照照片的樣子做出來

【姿勢】
- 全身入鏡，包括耳朵、四隻腳和尾巴，不能被切到
- 四隻腳站在地上，身體側面朝向畫面右邊，頭轉過來看鏡頭（3/4 側面）
- 尾巴自然地翹起或垂下，照牠平常的樣子

【背景（很重要）】
- 請直接在真正透明背景上生成創作，輸出 PNG（RGBA／Alpha）。背景必須完全透明，不得使用白底、色底、黑底、棋盤格或綠幕，不得先畫底色再去背。不得有背景色暈染陰影或髒邊。
- 不要地板、不要任何其他物件

【規格】
- 正方形 1:1
- 只畫一隻，置中，腳底在畫面約 90% 高度的位置，四周留一點空白
- 不要變成真實照片，也不要扁平插畫
- 不要任何文字`;
async function fileToImg(file){const url=URL.createObjectURL(file);try{return await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url})}finally{setTimeout(()=>URL.revokeObjectURL(url),1000)}}
async function makeHead(file){
  const img=await fileToImg(file);const side=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=240;
  c.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,240,240);return c.toDataURL('image/jpeg',0.82);
}
async function makeBody(file){
  const img=await fileToImg(file);const W=Math.min(900,img.width),H=Math.round(img.height*W/img.width);
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0,W,H);
  const d=x.getImageData(0,0,W,H),a=d.data;
  // 判斷：已透明？綠底？其他底色？
  let tr=0,gr=0,cn=0;const corners=[[2,2],[W-3,2],[2,H-3],[W-3,H-3],[W>>1,2]];
  for(const [cx,cy] of corners){const i=(cy*W+cx)*4;cn++;if(a[i+3]<30)tr++;else if(a[i+1]>150&&a[i+1]-Math.max(a[i],a[i+2])>70)gr++}
  let mode='none';
  if(tr>=3)mode='alpha';else if(gr>=3){mode='green';
    for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2],m=Math.max(r,b),k=(g-m)/255;
      let al=1-(k-0.12)/0.2;al=Math.max(0,Math.min(1,al));a[i+3]=Math.round(a[i+3]*al);if(g>m)a[i+1]=Math.min(g,m+6)}
    x.putImageData(d,0,0)}
  // 裁掉透明邊
  const d2=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;
  for(let yy=0;yy<H;yy+=2)for(let xx=0;xx<W;xx+=2){if(d2[(yy*W+xx)*4+3]>40){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy}}
  if(x1<=x0||y1<=y0){x0=0;y0=0;x1=W-1;y1=H-1}
  const cw=x1-x0+1,ch=y1-y0+1,OW=420,OH=Math.round(ch*OW/cw),o=document.createElement('canvas');o.width=OW;o.height=OH;
  o.getContext('2d').drawImage(c,x0,y0,cw,ch,0,0,OW,OH);
  let url=o.toDataURL('image/webp',0.85);if(!url.startsWith('data:image/webp'))url=o.toDataURL('image/png');
  return {url,mode};
}
// ================= v7.73：活潑版毛孩（九宮格動作圖） =================
// 玩家上傳九宮格（透明或綠底）→ 手機上切成 9 個動作，排成一張圖上傳。pet.pose＝{u:圖,r:[[x,y,寬,高]×9],a:[站姿頭的中心 %],h:[[頭中心 x%,y%,大小]|0 ×9],s:站姿圖,b:一般版全身圖備份,on:1 活潑版／0 一般版}
const POSES=['stand','walk','sit','lie','sleep','pet','stretch','play','jump','happy','belly','groom'],POSE_NM=['站著','走路','坐著','趴下','睡覺','被摸好舒服','伸懶腰','翹屁屁想玩','開心跳起來','站著舒服臉','翻肚肚','洗臉理毛'],POSE_FB={happy:'pet',belly:'lie',groom:'sit'};
const POSEC={};
function poseOf(q){const o=q&&q.pose;if(!o||!+o.on||!o.u||!o.r||(o.r.length!==9&&o.r.length!==12))return null;const x=posexOf(q),ck=o.u+(x?'|'+x.k:'');let c=POSEC[ck];if(!c){c=POSEC[ck]={st:0,n:0,wn:0};poseLoad(o,c,x)}else if((c.st===3||c.xf)&&Date.now()>c.rt&&c.n<3){c.st=0;c.xf=0;poseLoad(o,c,x)}if(c._wa!==o.wa){c._wa=o.wa;c.wa=o.wa&&typeof o.wa==='object'?o.wa:null;c.wn++}c.bk=Array.isArray(o.bk)&&o.bk.length>=4?o.bk:null;{const nw=+o.nw===1;if(c.nw!==nw){c.nw=nw;c.wn++}}return c.st===2?c:null}
// v8.31：每個姿勢的小圖改成 blob 網址（原本 12 張 data 網址塞進衣櫃的 HTML，每點一下都要重新解析好幾 MB＝卡卡的）
function d2bU(d){try{const j=d.indexOf(','),b=atob(d.slice(j+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:d.slice(5,d.indexOf(';'))}))}catch(e){return d}}
function poseLoad(o,c,x){c.st=1;c.n++;let X=null;const i=new Image();if(/^https?:/.test(o.u)&&!o.u.startsWith(location.origin))i.crossOrigin='anonymous';
  i.onload=()=>{try{c.u={};c.w={};c.ar={};c.hd={};const rs=o.r[0],CVS=[],xk=X?rs[3]/x.r[0][3]:1;c.r=X?o.r.concat(x.r.map(q=>[q[0],q[1],Math.round(q[2]*xk),Math.round(q[3]*xk)])):o.r;c.x=c.r.length>=12?1:0;c.a=o.a||[50,30];
    const HM=(o.h||[]).slice();POSES.forEach((k,j)=>{const r=c.r[j],xr=X&&j>8?x.r[j-9]:null;if(!r)return;const cv=document.createElement('canvas');CVS.push(cv);cv.width=r[2];cv.height=r[3];const cx=cv.getContext('2d');if(xr){cx.imageSmoothingQuality='high';cx.drawImage(X,xr[0],xr[1],xr[2],xr[3],0,0,r[2],r[3])}else cx.drawImage(i,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);if(j===1&&poseMir(CVS[0],cv)){const t=document.createElement('canvas');t.width=r[2];t.height=r[3];t.getContext('2d').drawImage(cv,0,0);cx.clearRect(0,0,r[2],r[3]);cx.save();cx.translate(r[2],0);cx.scale(-1,1);cx.drawImage(t,0,0);cx.restore();if(HM[1])HM[1]=[+(100-HM[1][0]).toFixed(1),HM[1][1],HM[1][2]];c.mir=1}c.u[k]=d2bU(cv.toDataURL('image/webp',.9));c.w[k]=r[2]/rs[2];c.ar[k]=r[3]/r[2];c.hd[k]=HM[j]||0});
    POSES.forEach(k=>{if(!c.u[k])return;const im=new Image();im.src=c.u[k]});c.rot={};c.st=2;setTimeout(()=>{if(X)try{const g=poseHeads([CVS[0],CVS[9],CVS[10],CVS[11]],0,0,[2]).h;if(g[1])HM[9]=c.hd.happy=g[1];if(g[3])HM[11]=c.hd.groom=g[3]}catch(e){}try{const HH=HM.slice(),R=poseRot(CVS,c.a,HH);POSES.forEach((k,j)=>{c.rot[k]=R[j]||0;if(!c.hd[k]&&HH[j])c.hd[k]=HH[j]});c.wn++}catch(e){}try{const S=poseHeads([CVS[0],CVS[4]],9,1).h[1];c.sh=S?S[0]:66;const T=poseTopX(CVS[4]);if(T>60&&c.sh<40)c.sh=70;else if(T<40&&c.sh>60)c.sh=30}catch(e){c.sh=66}},300)}catch(e){c.st=3;c.rt=Date.now()+30000}};
  i.onerror=()=>{c.st=3;c.rt=Date.now()+30000};if(x){const xi=new Image();xi.onload=()=>{X=xi;i.src=o.u};xi.onerror=()=>{c.xf=1;c.rt=Date.now()+30000;i.src=o.u};xi.src=x.u}else i.src=o.u}
// v7.96：睡覺那張外形最上面那一段（通常是耳朵）在左還右（%）；找頭比錯邊時（艾里全身同色，頭比到左邊身體）用這個修正，被子才不會蓋到臉
function poseTopX(cv){const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data;let y0=-1;for(let y=0;y<h&&y0<0;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>128){y0=y;break}if(y0<0)return 50;let s=0,n=0;const y1=Math.min(h,y0+Math.max(2,Math.round(h*.08)));for(let y=y0;y<y1;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>128){s+=x;n++}return n?s/n/w*100:50}
// 走路圖跟站姿方向相反（AI 畫反了）＝輪流換時像在原地翻面：縮成 24×24 剪影比對，鏡射後比較像站姿就翻過來
function poseMir(A,B){const S=24,g=t=>{const c=document.createElement('canvas');c.width=S;c.height=S;c.getContext('2d').drawImage(t,0,0,S,S);const d=c.getContext('2d').getImageData(0,0,S,S).data,o=new Float32Array(S*S);for(let q=0;q<S*S;q++)o[q]=d[q*4+3]/255*(.5+(d[q*4]+d[q*4+1]+d[q*4+2])/1530);return o};const a=g(A),b=g(B);let e0=0,e1=0;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const v=a[y*S+x];e0+=Math.abs(v-b[y*S+x]);e1+=Math.abs(v-b[y*S+S-1-x])}return e1<e0*.85}
// 配件跟著頭走：把「站姿大小的配件層」移到這個動作頭的位置；回傳 null＝這個動作不戴（睡覺、伸懶腰、對不準的）
function poseWear(c,k){if(k==='stand')return '';const h=c.hd[k];if(!h)return null;const i=POSES.indexOf(k),rs=c.r[0],rk=c.r[i],Lw=100*rs[2]/rk[2],Lh=100*rs[3]/rk[3],hx=c.a[0],hy=c.a[1];
  return `left:${(h[0]-hx/100*Lw).toFixed(2)}%;top:${(h[1]-hy/100*Lh).toFixed(2)}%;right:auto;bottom:auto;width:${Lw.toFixed(2)}%;height:${Lh.toFixed(2)}%;transform-origin:${hx}% ${hy}%;transform:rotate(${(c.rot&&c.rot[k])||0}deg) scale(${h[2]})`}
function poseSkin(box,c,k,img,wear){if(!c.u[k])k=c.u[POSE_FB[k]]?POSE_FB[k]:'stand';if(img&&img.getAttribute('src')!==c.u[k])img.src=c.u[k];const w=wear||box.querySelector(':scope>.wear');if(w){const L=[...w.querySelectorAll('.acc')];L.forEach(a=>{if(a.dataset.o)a.style.cssText=a.dataset.o});
  if((c.wa&&c.wa[k]||c.nw)&&k!=='stand'){w.style.cssText='';w.dataset.k='stand';L.forEach(a=>{if(!a.dataset.o)a.dataset.o=a.style.cssText;const b=poseBox(c,k,a.dataset.s,a.dataset.id,JSON.parse(a.dataset.b));if(b)Object.assign(a.style,{display:'',left:b.x+'%',top:b.y+'%',width:b.w+'%',transform:accT(b)});else a.style.display='none'})}
  else{const s=poseWear(c,k);if(s===null)w.style.display='none';else{w.style.cssText=s}w.dataset.k=k}}}
// v8.00：活潑版每個姿勢的服飾分開調。pose.wa＝{姿勢:{部位:0（拿掉）｜[x,y,寬,角度,左右傾,上下傾,翻轉,拉長]}}（那張姿勢圖的 %；存的是「部位」的位置，換別頂帽子也沿用），沒記的＝自動
// 自動：站姿的位置跟著頭移過去（b＝站姿的框）；找不到頭的姿勢、脖子類除了站和走＝先不戴（島主選 B），force＝玩家按「戴上」時給一個起點
const POSE_PUT={sleep:[0,38,8],stretch:[74,42,0],belly:[78,42,62],pet:[70,32,0]};
function poseAuto(c,k,s,b,force){if(k==='stand')return Object.assign({},b);let h=c.hd[k],g=(c.rot&&c.rot[k])||0;if(!force&&(!h||(s==='neck'&&k!=='walk')))return null;if(!h){const d=POSE_PUT[k]||[c.a[0],30,0];h=[k==='sleep'?(c.sh||66):d[0],d[1],1];g=d[2]*(c.a[0]<45?-1:1)}
  const rs=c.r[0],rk=c.r[POSES.indexOf(k)],A=g*Math.PI/180,px=(b.x-c.a[0])/100*rs[2]*h[2],py=(b.y-c.a[1])/100*rs[3]*h[2];
  return Object.assign({},b,{x:h[0]+(px*Math.cos(A)-py*Math.sin(A))/rk[2]*100,y:h[1]+(px*Math.sin(A)+py*Math.cos(A))/rk[3]*100,w:b.w*rs[2]/rk[2]*h[2],r:(((b.r||0)+g+540)%360)-180})}
function poseOfs(c,k,id,w,f,r){const it=ACC[id]||{},rk=c.r[POSES.indexOf(k)],rs=c.r[0],W=w/100*rk[2],dx=(f?-1:1)*(it.ox||0)/100*W,dy=(it.oy||0)/100*.9*W*rs[3]/rs[2],A=(r||0)*Math.PI/180;return [(dx*Math.cos(A)-dy*Math.sin(A))/rk[2]*100,(dx*Math.sin(A)+dy*Math.cos(A))/rk[3]*100]}
// v8.31：第一次從一般版變活潑版的毛孩（pose.nw）預設每個姿勢都戴，睡覺、趴下、翻肚肚、伸懶腰不戴，玩家自己再拿掉／戴上
const NW_OFF=new Set(['sleep','lie','belly','stretch']);
function poseBox(c,k,s,id,b){const v=c.wa&&c.wa[k]&&c.wa[k][s];if(v===0)return null;if(!Array.isArray(v))return c.nw?(NW_OFF.has(k)?null:poseAuto(c,k,s,b,1)):poseAuto(c,k,s,b);const f=!!v[6],o=poseOfs(c,k,id,v[2],f,v[3]);return {x:v[0]+o[0],y:v[1]+o[1],w:v[2]*((ACC[id]||{}).ow||1),r:v[3]||0,tx:v[4]||0,ty:v[5]||0,f,sy:v[7]||1}}
function poseUnbox(c,k,id,b){const w=b.w/((ACC[id]||{}).ow||1),o=poseOfs(c,k,id,w,b.f,b.r),n=x=>Math.round(x*10)/10;return [n(b.x-o[0]),n(b.y-o[1]),n(w),Math.round(b.r||0),Math.round(b.tx||0),Math.round(b.ty||0),b.f?1:0,Math.round((b.sy||1)*100)/100]}
function poseWearHTML(c,p,k){let o='';SLOTS3.forEach(s=>{const id=(p.wear||{})[s];if(!id||!ACC[id])return;const b=poseBox(c,k,s,id,accBox(p,s,id));if(b)o+=`<img class="acc a-${s}" data-s="${s}" src="${accImg(id)}" alt="" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;transform:${accT(b)}">`});return o?`<div class="wear">${o}</div>`:''}
function setPoseWa(p,k,s,v){const W=JSON.parse(JSON.stringify((p.pose&&p.pose.wa)||{}));if(v===undefined){if(W[k])delete W[k][s]}else(W[k]=W[k]||{})[s]=v;if(W[k]&&!Object.keys(W[k]).length)delete W[k];p.pose=Object.assign({},p.pose,{wa:W});poseOf(p);cdirty(p)}
// v7.96：島主自己調整活潑版睡覺蓋被子的位置（拖被子移動、拖右上角圓點改大小、翻面）；存在 pose.bk＝[左,下,寬,高,翻面,角度]（睡覺圖的 %；v7.99 加角度，繞被子下緣中間轉）；v0＝沒調過時從哪裡開始
async function bkEdit(o,done,v0){const r=o.r[4];const im=await new Promise((ok,no)=>{const i=new Image();if(/^https?:/.test(o.u)&&!o.u.startsWith(location.origin))i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>no();i.src=o.u}).catch(()=>null);if(!im)return toast('讀不到動作圖，晚點再試');
  const cv=document.createElement('canvas');cv.width=r[2];cv.height=r[3];cv.getContext('2d').drawImage(im,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);let v=(o.bk||v0||[-6,-6,64,92,0]).slice();while(v.length<6)v.push(0);
  const ov=document.createElement('div');ov.className='bkov';ov.innerHTML=`<div class="bkc"><b>調整被子</b><div class="hint">拖被子移動位置，拖圓點改大小，拉下面的橫條轉角度</div><div class="bks" style="aspect-ratio:${r[2]}/${r[3]}"><img class="bkp" src="${cv.toDataURL()}" alt=""><img class="bkb" src="assets/mh/blkh_01.webp" alt=""><i class="bkh"></i></div><label class="bkrot"><span>角度</span><input type="range" min="-60" max="60" step="1"><b></b></label><div class="bkr"><button type="button" data-a="f">翻面</button><button type="button" data-a="r">恢復自動</button><button type="button" data-a="c">取消</button><button type="button" class="primary" data-a="ok">完成</button></div></div>`;document.body.appendChild(ov);
  const S=ov.querySelector('.bks'),B=ov.querySelector('.bkb'),Hd=ov.querySelector('.bkh'),dr=()=>{Object.assign(B.style,{left:v[0]+'%',bottom:v[1]+'%',width:v[2]+'%',height:v[3]+'%',scale:v[4]?'-1 1':'',rotate:v[5]+'deg'});const A=v[5]*Math.PI/180,ar=r[3]/r[2],hx=v[2]/2,hy=v[3]*ar;Object.assign(Hd.style,{left:(v[0]+v[2]/2+hx*Math.cos(A)+hy*Math.sin(A))+'%',bottom:(v[1]+(hy*Math.cos(A)-hx*Math.sin(A))/ar)+'%'});Rg.value=v[5];Rt.textContent=v[5]+'°'},Rg=ov.querySelector('.bkrot input'),Rt=ov.querySelector('.bkrot b');dr();Rg.oninput=()=>{v[5]=+Rg.value;dr()};
  const drag=(el,fn)=>{el.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const W=S.clientWidth,H=S.clientHeight,x0=e.clientX,y0=e.clientY,v0=v.slice();el.setPointerCapture(e.pointerId);el.onpointermove=m=>{fn(v0,(m.clientX-x0)/W*100,(m.clientY-y0)/H*100);dr()};el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null}}};
  drag(B,(v0,dx,dy)=>{v[0]=Math.max(-40,Math.min(100,v0[0]+dx));v[1]=Math.max(-40,Math.min(100,v0[1]-dy))});drag(Hd,(v0,dx,dy)=>{v[2]=Math.max(15,Math.min(160,v0[2]+dx));v[3]=Math.max(10,Math.min(160,v0[3]-dy))});
  ov.querySelector('.bkr').onclick=e=>{const t=e.target.closest('button');if(!t)return;const a=t.dataset.a;if(a==='f'){v[4]=v[4]?0:1;dr();return}ov.remove();if(a==='r')done(null);else if(a==='ok')done(v.map(n=>Math.round(n*10)/10))}}
// ---------- 切九宮格 ----------
async function makePose(file,n3){
  const img=await fileToImg(file),S=Math.min(1,1300/Math.max(img.width,img.height)),W=Math.round(img.width*S),H=Math.round(img.height*S);
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0,W,H);const d=x.getImageData(0,0,W,H),a=d.data,N=W*H;
  let tr=0,gr=0;for(const [cx,cy] of [[2,2],[W-3,2],[2,H-3],[W-3,H-3],[W>>1,2],[2,H>>1]]){const i=(cy*W+cx)*4;if(a[i+3]<30)tr++;else if(a[i+1]>150&&a[i+1]-Math.max(a[i],a[i+2])>70)gr++}
  let mode='alpha';if(tr<3){if(gr>=3){mode='green';for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2],m=Math.max(r,b),k=(g-m)/255;let al=1-(k-0.12)/0.2;al=Math.max(0,Math.min(1,al));a[i+3]=Math.round(a[i+3]*al);if(g>m)a[i+1]=Math.min(g,m+6)}}else throw new Error('背景要是透明或綠色的，這張好像有底色')}
  // 去掉雜點：先縮再放（開運算），再找一塊一塊的
  let m=new Uint8Array(N);for(let i=0;i<N;i++)m[i]=a[i*4+3]>160?1:0;
  const morph=(src,r,er)=>{const t=new Uint8Array(N),o=new Uint8Array(N);for(let y=0;y<H;y++){const row=y*W;
      for(let xx=0;xx<W;xx++){let v=er?1:0;for(let k=-r;k<=r;k++){const q=xx+k;const s=q<0||q>=W?0:src[row+q];if(er?!s:s){v=er?0:1;break}}t[row+xx]=v}}
    for(let xx=0;xx<W;xx++)for(let y=0;y<H;y++){let v=er?1:0;for(let k=-r;k<=r;k++){const q=y+k;const s=q<0||q>=H?0:t[q*W+xx];if(er?!s:s){v=er?0:1;break}}o[y*W+xx]=v}return o};
  m=morph(morph(m,2,1),2,0);
  const lab=new Int32Array(N),C=[],st=new Int32Array(N);let n=0;
  for(let i=0;i<N;i++){if(!m[i]||lab[i])continue;n++;let sp=0,ar=0,x0=W,y0=H,x1=0,y1=0,sx=0,sy=0;st[sp++]=i;lab[i]=n;
    while(sp){const j=st[--sp],jx=j%W,jy=(j/W)|0;ar++;sx+=jx;sy+=jy;if(jx<x0)x0=jx;if(jx>x1)x1=jx;if(jy<y0)y0=jy;if(jy>y1)y1=jy;
      if(jx>0&&m[j-1]&&!lab[j-1]){lab[j-1]=n;st[sp++]=j-1}if(jx<W-1&&m[j+1]&&!lab[j+1]){lab[j+1]=n;st[sp++]=j+1}if(jy>0&&m[j-W]&&!lab[j-W]){lab[j-W]=n;st[sp++]=j-W}if(jy<H-1&&m[j+W]&&!lab[j+W]){lab[j+W]=n;st[sp++]=j+W}}
    C.push({id:n,ar,x0,y0,x1,y1,cx:sx/ar,cy:sy/ar})}
  const NM=n3?3:9,big=C.filter(o=>o.ar>N*.002).sort((p,q)=>q.ar-p.ar);if(big.length<NM)throw new Error(n3?`只找到 ${big.length} 隻，要 3 隻分開的動作`:`只找到 ${big.length} 隻，要 12 隻分開的動作`);
  const ref=big[NM-1].ar,bodies=big.filter(o=>o.ar>=ref*.3);if(n3?bodies.length!==3:(bodies.length!==9&&bodies.length!==12))throw new Error(n3?`找到 ${bodies.length} 隻，要剛好 3 隻（彼此不能黏在一起）`:`找到 ${bodies.length} 隻，要剛好 12 隻（彼此不能黏在一起）`);
  const NR=bodies.length/3;bodies.sort((p,q)=>p.cy-q.cy);const B=[];for(let r=0;r<NR;r++)B.push(...bodies.slice(r*3,r*3+3).sort((p,q)=>p.cx-q.cx));
  const own=new Int32Array(n+1);B.forEach((o,j)=>{own[o.id]=j+1;o.g=[o]});
  C.filter(o=>!own[o.id]&&o.ar>N*.00015).forEach(o=>{let best=-1,bd=1e9;B.forEach((b,j)=>{const mx=(b.x1-b.x0)*.12,my=(b.y1-b.y0)*.12;if(o.cx<b.x0-mx||o.cx>b.x1+mx||o.cy<b.y0-my||o.cy>b.y1+my)return;const dd=Math.hypot(o.cx-b.cx,o.cy-b.cy);if(dd<bd){bd=dd;best=j}});if(best>=0){own[o.id]=best+1;B[best].g.push(o)}});
  // 每一隻：照自己的那幾塊（補洞、外擴 2px）保留原本的透明度
  const P=B.map((b,j)=>{const x0=Math.max(0,Math.min(...b.g.map(o=>o.x0))-4),y0=Math.max(0,Math.min(...b.g.map(o=>o.y0))-4),x1=Math.min(W-1,Math.max(...b.g.map(o=>o.x1))+4),y1=Math.min(H-1,Math.max(...b.g.map(o=>o.y1))+4),w=x1-x0+1,h=y1-y0+1;
    const k=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const l=lab[(y0+y)*W+x0+xx];if(l&&own[l]===j+1)k[y*w+xx]=1}
    const out=new Uint8Array(w*h),q=new Int32Array(w*h);let sp=0;const push=i=>{if(!k[i]&&!out[i]){out[i]=1;q[sp++]=i}};
    for(let xx=0;xx<w;xx++){push(xx);push((h-1)*w+xx)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
    while(sp){const i=q[--sp],ix=i%w;if(ix>0)push(i-1);if(ix<w-1)push(i+1);if(i>=w)push(i-w);if(i<w*(h-1))push(i+w)}
    const keep=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){let v=0;for(let dy=-2;dy<=2&&!v;dy++)for(let dx=-2;dx<=2;dx++){const yy=y+dy,x2=xx+dx;if(yy>=0&&yy<h&&x2>=0&&x2<w&&!out[yy*w+x2]){v=1;break}}keep[y*w+xx]=v}
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cx=cv.getContext('2d'),id=cx.createImageData(w,h);
    let ax0=w,ay0=h,ax1=0,ay1=0;for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const i=y*w+xx,s=((y0+y)*W+x0+xx)*4;if(!keep[i]||a[s+3]<8)continue;id.data.set([a[s],a[s+1],a[s+2],a[s+3]],i*4);if(xx<ax0)ax0=xx;if(xx>ax1)ax1=xx;if(y<ay0)ay0=y;if(y>ay1)ay1=y}
    cx.putImageData(id,0,0);const t=document.createElement('canvas');t.width=ax1-ax0+1;t.height=ay1-ay0+1;t.getContext('2d').drawImage(cv,ax0,ay0,t.width,t.height,0,0,t.width,t.height);return t});
  if(n3)return {prev:P};
  // 同一個比例縮小（站著那張最高 360）、一排一排拼成一張
  const sc=Math.min(1,360/Math.max(...P.map(t=>t.height)),420/Math.max(...P.map(t=>t.width))),Z=P.map(t=>[Math.max(1,Math.round(t.width*sc)),Math.max(1,Math.round(t.height*sc))]);
  const rows=[...Array(NR).keys()].map(r=>({w:Z.slice(r*3,r*3+3).reduce((s,z)=>s+z[0]+4,0),h:Math.max(...Z.slice(r*3,r*3+3).map(z=>z[1]))})),AW=Math.max(...rows.map(r=>r.w)),AH=rows.reduce((s,r)=>s+r.h+4,0);
  const at=document.createElement('canvas');at.width=AW;at.height=AH;const ax=at.getContext('2d');ax.imageSmoothingQuality='high';const R=[];let yy=0;
  for(let r=0;r<NR;r++){let xx=0;for(let j=r*3;j<r*3+3;j++){ax.drawImage(P[j],xx,yy,Z[j][0],Z[j][1]);R.push([xx,yy,Z[j][0],Z[j][1]]);xx+=Z[j][0]+4}yy+=rows[r].h+4}
  const ft=poseFit(at,R),u=ft.u;R.splice(0,R.length,...ft.r);
  const bw=Math.min(420,P[0].width),bc=document.createElement('canvas');bc.width=bw;bc.height=Math.round(P[0].height*bw/P[0].width);bc.getContext('2d').drawImage(P[0],0,0,bc.width,bc.height);let body=bc.toDataURL('image/webp',.85);if(!body.startsWith('data:image/webp'))body=bc.toDataURL('image/png');
  const hd=poseHeads(P);
  return {u,r:R,a:hd.a,h:hd.h,body,mode,prev:P.map(t=>t)}}
// v7.99：動作圖存檔：iPhone 不能存 webp、只能存 PNG，12 格常常超過小島一張圖 1.5MB 的上限（「圖片太大了」）→ 超過就整張等比縮小到放得下，格子位置跟著縮
function poseFit(at,R){const enc=c=>{const u=c.toDataURL('image/webp',.88);return u.startsWith('data:image/webp')?u:c.toDataURL('image/png')};let u=enc(at),r=R,k=1;while(u.length*.75>1.4e6&&k>.45){k*=Math.min(.94,Math.sqrt(1.3e6/(u.length*.75)));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(at.width*k));c.height=Math.max(1,Math.round(at.height*k));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(at,0,0,c.width,c.height);u=enc(c);r=R.map(q=>q.map((n,i)=>i<2?Math.ceil(n*k):Math.max(1,Math.floor(n*k))))}return {u,r}}
// 找頭：站著那張上面那一塊最大的（頭＋耳朵），到其他動作裡比對位置和大小（縮小比對比較快）
// 頭歪的角度：照站姿的頭（樣板）轉 −40～40 度，在已經找到的頭附近比對，挑最像的角度（帽子跟著轉）
function poseRot(P,a,H){const f=.22,G=t=>{const w=Math.max(4,Math.round(t.width*f)),h=Math.max(4,Math.round(t.height*f)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(t,0,0,w,h);return {w,h,d:x.getImageData(0,0,w,h).data}};
  const S=P[0],sw=S.width,sh=S.height,hw=Math.round(sw*.38),hh=Math.round(sh*.42),hx0=Math.max(0,Math.round(a[0]/100*sw-hw/2)),T=document.createElement('canvas');T.width=hw;T.height=hh;T.getContext('2d').drawImage(S,hx0,0,hw,hh,0,0,hw,hh);
  const cost=(Pd,Td,ox,oy)=>{let e=0,wt=0;for(let y=0;y<Td.h;y++)for(let x=0;x<Td.w;x++){const ti=(y*Td.w+x)*4,ta=Td.d[ti+3]/255;if(ta<.3)continue;const px=ox+x,py=oy+y;wt+=ta;if(px<0||py<0||px>=Pd.w||py>=Pd.h){e+=ta;continue}const pi=(py*Pd.w+px)*4,pa=Pd.d[pi+3]/255;
      e+=ta*((1-pa)+pa*(Math.abs(Td.d[ti]-Pd.d[pi])+Math.abs(Td.d[ti+1]-Pd.d[pi+1])+Math.abs(Td.d[ti+2]-Pd.d[pi+2]))/765)}return wt?e/wt:1};
  const full=(t,j)=>{const Pd=G(t);let bb={e:9};for(let g=-30;g<=30;g+=10)for(let sc=.9;sc<=1.11;sc+=.1){const tw=Math.max(3,Math.round(hw*sc)),th=Math.max(3,Math.round(hh*sc)),c=document.createElement('canvas');c.width=tw;c.height=th;const x=c.getContext('2d');x.translate(tw/2,th/2);x.rotate(g*Math.PI/180);x.drawImage(T,-tw/2,-th/2,tw,th);const Td=G(c);
      for(let oy=-Math.round(Td.h*.2);oy<=Pd.h*.6-Td.h/2;oy++)for(let ox=-Math.round(Td.w*.2);ox<=Pd.w-Td.w*.8;ox++){const e=cost(Pd,Td,ox,oy);if(e<bb.e)bb={e,g,ox,oy,sc,tw:Td.w,th:Td.h}}}
    return bb.e<=.2&&bb.g?{h:[+((bb.ox+bb.tw/2)/Pd.w*100).toFixed(1),+((bb.oy+bb.th/2)/Pd.h*100).toFixed(1),+bb.sc.toFixed(2)],g:bb.g}:null};
  return P.map((t,j)=>{const h=H[j];if(!j||j===4||j===6||j===10)return 0;if(!h){if(j===5)return 0;const r=full(t,j);if(r){H[j]=r.h;return r.g}return 0}const Pd=G(t),tw=Math.max(3,Math.round(hw*h[2])),th=Math.max(3,Math.round(hh*h[2])),cx=h[0]/100*Pd.w,cy=h[1]/100*Pd.h;let b0=9,bb={e:9,g:0};
    for(let g=-40;g<=40;g+=5){const c=document.createElement('canvas');c.width=tw;c.height=th;const x=c.getContext('2d');x.translate(tw/2,th/2);x.rotate(g*Math.PI/180);x.drawImage(T,-tw/2,-th/2,tw,th);const Td=G(c);let be=9;
      const ox0=Math.round(cx-Td.w/2),oyA=Math.round(cy-Td.h/2-Td.h*.3),oyB=Math.round(cy-Td.h/2+3);for(let oy=oyA;oy<=oyB;oy++)for(let ox=ox0-4;ox<=ox0+4;ox++){const e=cost(Pd,Td,ox,oy);if(e<be)be=e}
      if(!g)b0=be;if(be<bb.e)bb={e:be,g}}
    return b0-bb.e>.012?bb.g:0})}
function poseHeads(P,thr,all,ex){thr=thr||.24;ex=ex||[4,6,10];const f=.22,G=t=>{const w=Math.max(4,Math.round(t.width*f)),h=Math.max(4,Math.round(t.height*f)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(t,0,0,w,h);return {w,h,d:x.getImageData(0,0,w,h).data}};
  const S=P[0],sw=S.width,sh=S.height,sd=S.getContext('2d').getImageData(0,0,sw,sh).data,hw=Math.round(sw*.38),hh=Math.round(sh*.42),col=new Float64Array(sw);
  for(let x=0;x<sw;x++){let v=0;for(let y=0;y<hh;y++)v+=sd[(y*sw+x)*4+3];col[x]=v}let hx0=0,bv=-1,run=0;for(let x=0;x<sw;x++){run+=col[x];if(x>=hw)run-=col[x-hw];if(x>=hw-1&&run>=bv*.999){bv=run;hx0=x-hw+1}}
  const hy0=0,T=document.createElement('canvas');T.width=hw;T.height=hh;T.getContext('2d').drawImage(S,hx0,hy0,hw,hh,0,0,hw,hh);
  const a=[+((hx0+hw/2)/sw*100).toFixed(1),+((hy0+hh/2)/sh*100).toFixed(1)];
  const cost=(Pd,Td,ox,oy)=>{let e=0,wt=0;for(let y=0;y<Td.h;y++)for(let x=0;x<Td.w;x++){const ti=(y*Td.w+x)*4,ta=Td.d[ti+3]/255;if(ta<.3)continue;const px=ox+x,py=oy+y;wt+=ta;if(px<0||py<0||px>=Pd.w||py>=Pd.h){e+=ta;continue}const pi=(py*Pd.w+px)*4,pa=Pd.d[pi+3]/255;
      e+=ta*((1-pa)+pa*(Math.abs(Td.d[ti]-Pd.d[pi])+Math.abs(Td.d[ti+1]-Pd.d[pi+1])+Math.abs(Td.d[ti+2]-Pd.d[pi+2]))/765)}return wt?e/wt:1};
  const h=P.map((t,j)=>{if(j===0)return [a[0],a[1],1];if(!all&&ex.includes(j))return 0;const Pd=G(t);let bst={e:9};
    for(let s=.8;s<=1.25;s+=.05){const tw=Math.max(3,Math.round(hw*s)),th=Math.max(3,Math.round(hh*s)),c=document.createElement('canvas');c.width=tw;c.height=th;c.getContext('2d').drawImage(T,0,0,tw,th);const Td=G(c);
      for(let oy=-Math.round(Td.h*.3);oy<=Math.min(Pd.h-Td.h*.7,Pd.h*.56-Td.h/2);oy++)for(let ox=-Math.round(Td.w*.3);ox<=Pd.w-Td.w*.7;ox++){const e=cost(Pd,Td,ox,oy);if(e<bst.e)bst={e,ox,oy,s,tw:Td.w,th:Td.h}}}
    const top=(D,w,h,x0,x1)=>{for(let y=0;y<h;y++)for(let x=Math.max(0,x0);x<Math.min(w,x1);x++)if(D[(y*w+x)*4+3]>128)return y;return 0},Sd=G(S),ds=Math.round(Sd.h*a[1]/100)-top(Sd.d,Sd.w,Sd.h,Math.round(Sd.w*hx0/sw),Math.round(Sd.w*(hx0+hw)/sw)),yt=top(Pd.d,Pd.w,Pd.h,bst.ox,bst.ox+bst.tw),cy=Math.max(bst.oy+bst.th/2-bst.th*.25,Math.min(bst.oy+bst.th/2,yt+ds*bst.s));if(!all&&yt+ds*bst.s<bst.oy+bst.th*.2)return 0;
    const r=[+((bst.ox+bst.tw/2)/Pd.w*100).toFixed(1),+(cy/Pd.h*100).toFixed(1),+Math.max(.92,Math.min(1.08,bst.s)).toFixed(2)];return bst.e>thr?0:r});
  return {a,h}}
// ---------- 畫圖指令（照動物換說法） ----------
function poseKind(sp,br){br=br||'';if(/企鵝/.test(br))return 'pg';if(sp==='靈長類'||/猴|猩/.test(br))return 'mk';if(sp==='狗'||sp==='貓'||sp==='兔')return 'cd';if(sp==='倉鼠')return 'hm';if(sp==='鳥')return 'bd';
  if(/鼠|刺蝟|蜜袋|龍貓|花枝|黃金|天竺/.test(br))return 'hm';if(/鳥|鸚鵡|雞|鴨|鵝|文鳥/.test(br))return 'bd';if(/貓|狗|犬|兔|狐|貂|浣熊/.test(br))return 'cd';return 'gn'}
const POSE_TXT={
  cd:['站著：四隻腳站地上，身體側面朝右，頭轉過來看鏡頭（3/4 側面），嘴巴閉著','走路：跟 1 一樣的角度，正在往右走一步：一隻前腳抬起往前、對角的後腳往後','坐著：屁股坐地、前腳併攏直直撐著，抬頭看鏡頭，尾巴繞在腳邊','趴下：肚子貼地趴著，前腳往前伸，頭抬起來、眼睛張開，很放鬆','睡覺：身體捲成一圈側躺，眼睛閉上，表情安穩，尾巴圍著身體','被摸好舒服：趴著，眼睛瞇成彎彎的線（咪咪眼），臉微微往上抬，嘴角上揚，一臉陶醉（只有毛孩，不要出現人、手或任何其他東西，舒服的感覺只用表情表現）','伸懶腰：前腳往前伸直、胸口壓低、屁股抬高，眼睛閉著、嘴巴張開打哈欠','翹屁屁想玩：前半身趴低、屁股翹高、尾巴翹起，眼睛睜大很興奮，像準備撲過去玩','開心跳起來：四隻腳離地往上蹦，眼睛亮亮、嘴巴張開笑','站著舒服臉：跟第 1 格一樣四隻腳站著、一樣的角度和大小，但眼睛瞇成彎彎的線（咪咪眼）、嘴角上揚，一臉被摸得好舒服','翻肚肚：躺在地上翻過來、肚子朝上，四隻腳放鬆彎在胸前，頭在右邊、眼睛瞇瞇的很撒嬌，露出肚子的毛色','舔爪洗臉：坐著，抬起一隻前腳到嘴邊，伸出小舌頭舔爪子，眼睛閉著'],
  hm:['站著：四隻腳站地上，身體側面朝右，頭轉過來看鏡頭（3/4 側面）','走路：跟 1 一樣的角度，小碎步往右走，一隻前腳抬起','坐著：後腳站起來坐著，兩隻前爪縮在胸前，看鏡頭','趴下：肚子貼地攤平趴著，頭抬起來、眼睛張開','睡覺：縮成一團小圓球，眼睛閉上，表情安穩','被摸好舒服：趴著，眼睛瞇成彎彎的線（咪咪眼），嘴角上揚，一臉陶醉（只有毛孩，不要出現人、手或任何其他東西）','伸懶腰：前腳往前伸直、身體拉長，眼睛閉著、嘴巴張開打哈欠','翹屁屁想玩：前半身趴低、屁股翹高，眼睛睜大很興奮','開心跳起來：原地往上蹦，四隻腳離地，眼睛亮亮','站著舒服臉：跟第 1 格一樣站著、一樣的角度和大小，但眼睛瞇成彎彎的線（咪咪眼）、嘴角上揚，一臉陶醉','翻肚肚：仰躺露出肚子，四隻小腳縮起來，頭在右邊、眼睛瞇瞇的','洗臉：後腳坐著，兩隻前爪捧著臉搓搓洗臉，眼睛閉著'],
  bd:['站著：兩隻腳站在地上，身體側面朝右，頭轉過來看鏡頭（3/4 側面）','走路：跟 1 一樣的角度，一隻腳抬起，往右跳著走','坐著：蹲低、羽毛蓬起來，縮成圓圓一團，眼睛張開','趴下：肚子貼地趴著，羽毛蓬鬆，很放鬆','睡覺：頭埋進翅膀裡，眼睛閉上，縮成一團','被摸好舒服：眼睛瞇成彎彎的線（咪咪眼），羽毛蓬鬆，一臉陶醉（只有牠，不要出現人、手或任何其他東西）','伸懶腰：張開一邊翅膀往旁邊伸展，眼睛閉著','想玩：壓低身體、尾羽翹起，眼睛睜大很興奮','開心跳起來：拍著翅膀往上跳，腳離地，很開心','站著舒服臉：跟第 1 格一樣站著、一樣的角度和大小，但眼睛瞇成彎彎的線（咪咪眼），一臉陶醉','蓬成一顆球：羽毛全部蓬起來、縮成圓滾滾一團，眼睛瞇瞇的很放鬆','理毛：轉頭用嘴整理翅膀的羽毛，眼睛閉著'],
  pg:['站著：挺直站好，身體側面朝右，頭轉過來看鏡頭（3/4 側面）','走路：跟 1 一樣的角度，搖搖擺擺往右走，翅膀微微張開','坐著：肚子貼地蹲坐，看鏡頭','趴下：肚子貼地整隻趴著，很放鬆','睡覺：站著縮起脖子、眼睛閉上睡覺','被摸好舒服：眼睛瞇成彎彎的線（咪咪眼），翅膀放鬆垂下，一臉陶醉（只有牠，不要出現人、手或任何其他東西）','伸懶腰：兩邊翅膀往後伸直，眼睛閉著、嘴巴張開打哈欠','想玩：身體往前傾、拍拍翅膀，很興奮','開心跳起來：拍著翅膀往上跳，腳離地','站著舒服臉：跟第 1 格一樣站著、一樣的角度和大小，但眼睛瞇成彎彎的線（咪咪眼），一臉陶醉','肚子貼地滑行：肚子貼地趴著、翅膀往後張開，像在冰上滑，眼睛瞇瞇的很開心','理毛：低頭用嘴整理胸口的羽毛，眼睛閉著'],
  mk:['站著：四肢站在地上，身體側面朝右，頭轉過來看鏡頭（3/4 側面）','走路：跟 1 一樣的角度，四肢往右走一步','坐著：坐在地上、雙手抱著膝蓋，看鏡頭','趴下：趴在地上、下巴靠在手上，眼睛張開','睡覺：抱著尾巴縮成一團，眼睛閉上','被摸好舒服：眼睛瞇成彎彎的線（咪咪眼），嘴角上揚，一臉陶醉（只有牠，不要出現人、手或任何其他東西）','伸懶腰：雙手舉高伸懶腰，眼睛閉著、嘴巴張開打哈欠','想玩：蹲低、雙手拍地，很興奮','開心跳起來：雙手舉高往上跳，腳離地','站著舒服臉：跟第 1 格一樣站著、一樣的角度和大小，但眼睛瞇成彎彎的線（咪咪眼）、嘴角上揚，一臉陶醉','翻肚肚：仰躺在地上露出肚子，手腳放鬆，頭在右邊、眼睛瞇瞇的','洗臉：坐著用雙手搓臉洗臉，眼睛閉著'],
  gn:['站著：照牠平常站著的樣子站好，整個身體側面朝右，頭可以稍微轉過來看鏡頭（3/4 側面）','走路：跟第 1 格完全一樣的方向和角度，正在往右邊走一步，看得出腳在動','坐著：用牠最自然的坐姿，身體一樣朝右，看鏡頭','趴下：肚子貼地趴著休息，頭朝右、眼睛張開，很放鬆','睡覺：用牠最自然的睡姿，眼睛閉上，睡得很熟','被摸好舒服：眼睛瞇成彎彎的線（咪咪眼），一臉陶醉（只有牠，不要出現人、手或任何其他東西）','伸懶腰：伸展身體、打哈欠，眼睛閉著','想玩：身體往前傾、很興奮，像準備撲過去玩','開心跳起來：往上跳，腳離地，很開心','站著舒服臉：跟第 1 格一樣站著、一樣的角度和大小，但眼睛瞇成彎彎的線（咪咪眼），一臉陶醉','翻肚肚：躺著翻過來露出肚子，很放鬆、眼睛瞇瞇的（不會翻肚的動物就用牠最放鬆的躺姿）','洗臉理毛：用牠最自然的方式整理自己（舔毛、洗臉或理毛），眼睛閉著']};
// v8.23：島主 12/16 定的新指令（真正透明背景 RGBA PNG、一次 12 個）。貓狗兔用島主寫的 12 個動作（POSE_CD），其他動物照 POSE_TXT 換動作那段
const POSE_CD=['站立： 四腳站立，身體側面朝右，頭轉向鏡頭，嘴巴閉合。','走路： 朝右跨出一步，一隻前腳抬起，對角後腳向後。','坐著： 屁股著地，前腳併攏，抬頭看鏡頭，長尾巴自然繞在腳邊（短尾巴照原本的樣子）。','趴著： 肚子貼地，前腳向前伸，抬頭睜眼。','睡覺： 身體捲成一圈側躺，閉眼，長尾巴圍著身體（短尾巴照原本的樣子）。','舒服臉： 趴著，眼睛瞇成彎線，臉微微抬起，嘴角上揚。','伸懶腰： 前腳向前伸直，胸口壓低、屁股抬高，閉眼打哈欠。','翹屁股： 前半身壓低、屁股翹高、尾巴上揚（短尾巴照原本的樣子），睜大眼睛準備玩耍。','開心跳躍： 四腳離地向上跳，眼睛明亮、嘴巴開心張開。','站立舒服臉： 與第 1 格相同站姿，眼睛瞇起、嘴角上揚。','翻肚肚： 躺著露出肚子，四腳放鬆彎曲，頭在右邊，呈現撒嬌表情。','舔爪洗臉： 坐著抬起一隻前腳至嘴邊，伸舌頭舔爪，閉眼。'];
// v8.25：鳥（不含企鵝）用島主 12/16 寫的鳥類專用指令
const PROMPT_BIRD=`🐦 毛很多｜鳥類 3D 角色素材生成指令

請參考我附上的鳥類照片，將牠製作成精緻可愛的 3D 羊毛氈手作公仔，並生成 12 個不同動作的角色素材。

【美術風格與材質】
3D 黏土造型結合真實羊毛氈質感。角色圓潤、柔軟、蓬鬆，全身看得到細緻的羊毛纖維，像真正用羊毛一針一針戳製的手工公仔。保留立體感與自然光影，使用溫暖柔和的色彩。
重點：造型像 3D 黏土公仔，表面必須是真正毛茸茸的羊毛氈質感，不可以有光滑塑膠感、橡膠感或樹脂感。翅膀與尾羽也要呈現細緻柔軟的纖維質感，不要像塑膠片。

【角色外觀】
必須完整保留照片中鳥類原本的羽毛顏色、花紋位置、眼睛顏色、鳥喙顏色與形狀、頭型、身體比例、翅膀、尾羽長度及腳爪特徵，不可自行改變品種特徵或重新設計。
比例採用可愛的幼年動物比例：頭部稍大、身體圓潤，但保留原本鳥類的身體結構。眼睛圓潤明亮，有自然反光。
如果另外附有已完成的角色圖，請以該圖為最高優先級，保持外觀一致。

【鳥類身體結構】
所有動作必須符合正常鳥類的身體結構。鳥類只有兩隻腳、兩隻翅膀，翅膀是前肢，不可誤畫成額外的腳或手。必須保留正確的頭部、頸部、身體、翅膀、尾羽及腳爪位置。不可套用貓狗的四肢姿勢，也不可出現多餘肢體、翅膀或羽毛。

【12 個固定動作】
同一隻鳥製作 12 個動作，排列為 4 排 × 3 格。所有角色的大小、羽毛顏色、花紋、鳥喙、眼睛、身體比例、材質與光線必須一致，只改變姿勢和表情。

第一排：
1. 站立： 兩隻腳自然站立，身體側面朝右，頭轉向鏡頭，呈現 3/4 側面。
2. 走路： 身體朝右，一隻腳抬起，呈現向右跨步、輕快移動的姿勢。
3. 蹲坐： 身體自然蹲低，雙腳收在身體下方，羽毛稍微蓬鬆，縮成圓圓一團，眼睛張開。

第二排：
4. 趴著： 身體低伏，腹部靠近地面，雙腳自然收在身體下方，羽毛蓬鬆，表情放鬆。
5. 睡覺： 身體自然蹲坐，雙腳收在身體下方。頭部向後轉，輕輕靠在背部或肩膀的羽毛上，鳥喙藏入翅膀側邊的羽毛中，眼睛閉上，呈現安穩熟睡的表情。頭部輪廓必須清楚可見，不可讓整顆頭消失在身體裡，也不可變成沒有頭的毛球。
6. 舒服臉： 眼睛瞇成彎彎的線，羽毛自然蓬鬆，頭部微微抬起，呈現陶醉、享受的表情。只有鳥本身，不可出現人、手或其他物件。

第三排：
7. 伸懶腰： 張開一邊翅膀向旁邊伸展，眼睛閉著，呈現放鬆的伸展動作。
8. 想玩： 身體保持自然站立，重心稍微向前傾，雙腳微微彎曲且仍踩在地面上，頭部向前探，尾羽向上翹起，眼睛睜大，呈現興奮、準備向前跳躍的姿勢。可以微微張開翅膀增加動感，但翅膀不可變成腳。
9. 開心跳躍： 拍動雙翅向上跳起，雙腳離地，翅膀自然展開，呈現開心活潑的表情。

第四排：
10. 站立舒服臉： 與第 1 格相同站姿、角度及大小，但眼睛瞇成彎彎的線，呈現陶醉、滿足的表情。
11. 蓬成一顆球： 全身羽毛自然蓬起，身體縮成圓滾滾一團，雙腳收在身體下方，頭部與鳥喙仍然清楚可見，眼睛瞇瞇的，呈現放鬆可愛的模樣。不可讓頭部與身體完全融合。
12. 整理羽毛： 坐著，頭部轉向身體側後方，用鳥喙輕輕整理翅膀上的羽毛，眼睛閉著，呈現專心理毛的動作。

【角色方向】
12 個動作的身體全部統一側面朝向畫面右邊，鳥喙與胸口朝右，尾羽位於身體後方左側。不可出現朝左的角色，也不可使用左右翻轉的方式製作其他動作。頭部可以轉向鏡頭或因動作需要轉向後方，但身體仍須朝右。
除了睡覺、伸懶腰及蓬成一顆球外，其餘動作的頭部大小與基本角度盡量一致。翅膀、尾羽及腳爪必須符合鳥類正常的身體結構。

【透明背景與邊緣品質】
必須直接在真正透明的背景上創作，輸出具有 Alpha 通道的 RGBA PNG。
* 角色以外的所有區域必須完全透明（Alpha = 0）。
* 不可出現棋盤格、白底、黑底、綠幕或任何實色背景。
* 不可先畫背景再去背，也不可用棋盤格模擬透明。
* 角色邊緣必須乾淨自然，保留細緻羽毛纖維。
* 不可有白邊、黑邊、彩色光暈、背景殘留、雜訊或色彩污染。
* 不可為了去背而犧牲細小羽毛與羽毛邊緣。

【構圖與輸出】
直式 3:4，4 排 × 3 格。每隻角色置中、大小一致、全身完整入鏡，頭頂、翅膀、腳爪及尾羽都不能裁切。角色彼此保留足夠空間，不可碰撞或重疊。
整張圖只有 12 隻鳥，不要格線、邊框、地板、陰影、底座、玩具、人手、文字、水印或其他裝飾。

最終交付：12 個一致的 3D 羊毛氈鳥類角色，排列整齊，真正透明背景、乾淨無雜質的 RGBA PNG。`;
// v8.26：種類選倉鼠的用島主 12/16 寫的倉鼠專用指令（其他動物品種被歸到鼠類的照舊）
const PROMPT_HAM=`🐹 毛很多｜倉鼠 3D 角色素材生成指令

請參考我附上的倉鼠照片，將牠製作成精緻可愛的 3D 羊毛氈手作公仔，並生成 12 個不同動作的角色素材。

【美術風格與材質】
3D 黏土造型結合真實羊毛氈質感。角色圓潤、柔軟、蓬鬆，全身看得到細緻的羊毛纖維，像真正用羊毛一針一針戳製的手工公仔。保留立體感與自然光影，使用溫暖柔和的色彩。
重點：造型像 3D 黏土公仔，表面必須是真正毛茸茸的羊毛氈質感，不可以有光滑塑膠感、橡膠感或樹脂感。毛髮必須細緻自然，不能像塑膠絨毛玩具。

【角色外觀】
必須完整保留照片中倉鼠原本的毛色、花紋位置、眼睛顏色、臉型、鼻子、圓耳朵、鬍鬚、身體比例及四肢特徵，不可自行改變品種特徵或重新設計。
比例採用可愛的幼年動物比例：頭部稍大、身體圓潤飽滿、四肢短短的，保留倉鼠原本胖嘟嘟的身體結構。臉頰自然圓潤，眼睛圓亮，有自然反光。
特別注意倉鼠的尾巴：
* 倉鼠只有非常短小、不明顯的尾巴。
* 尾巴通常藏在屁股後方的毛髮裡，幾乎看不見。
* 不可畫成一般老鼠細長的尾巴。
* 不可出現粉紅色裸露長尾巴或明顯彎曲的尾巴。
* 如果原始照片看不見尾巴，就不要刻意畫出尾巴。
* 12 個動作都必須維持相同的短尾巴特徵。
如果另外附有已完成的角色圖，請以該圖為最高優先級，保持外觀一致。

【倉鼠身體結構】
必須符合正常倉鼠的身體結構：
* 只有四隻短小的腳，前腳與後腳位置必須正確。
* 前腳可以拿起、捧臉或整理毛髮，但不可變成額外的手臂。
* 身體呈現圓潤飽滿的橢圓形，不可變成細長老鼠身形。
* 耳朵圓潤小巧，臉頰自然飽滿。
* 不可多長出腳、手、耳朵或尾巴。
* 不可套用一般老鼠的細長身體、長尾巴或修長四肢。

【12 個固定動作】
同一隻倉鼠製作 12 個動作，排列為 4 排 × 3 格。所有角色的大小、毛色、花紋、眼睛、耳朵、鼻子、身體比例、材質與光線必須一致，只改變姿勢和表情。

第一排：
1. 站立： 四隻腳自然站立，身體側面朝右，頭轉向鏡頭，呈現 3/4 側面。
2. 走路： 與第 1 格相同的角度，身體朝右小碎步前進，一隻前腳自然抬起。
3. 坐著： 後腳支撐身體，臀部坐地，上半身自然直立，兩隻前爪縮在胸前，抬頭看鏡頭。

第二排：
4. 趴著： 肚子貼地，身體自然攤平，前腳自然放在身體前方，頭抬起、眼睛張開。
5. 睡覺： 身體自然蜷縮成一團圓球，頭靠近身體，眼睛閉上，表情安穩。四肢自然收起，不要把頭埋進身體或做出不自然的扭曲姿勢。
6. 舒服臉： 身體趴著，眼睛瞇成彎彎的線，嘴角微微上揚，臉頰圓潤，呈現陶醉、享受的表情。只有倉鼠本身，不可出現人、手或其他物件。

第三排：
7. 伸懶腰： 前腳向前伸直，身體自然拉長，屁股稍微抬起，眼睛閉著，嘴巴張開打哈欠。
8. 翹屁股想玩： 前半身壓低，兩隻前腳貼近地面，屁股自然翹高，眼睛睜大，呈現興奮、準備玩耍的姿勢。必須維持正常四足動物結構，不可多長出腳或變成奇怪的站姿。
9. 開心跳躍： 原地向上蹦跳，四隻腳全部離地，身體自然伸展，眼睛明亮，呈現開心活潑的表情。

第四排：
10. 站立舒服臉： 與第 1 格相同的站姿、角度及大小，四隻腳自然站立，但眼睛瞇成彎彎的線，嘴角上揚，呈現陶醉、滿足的表情。
11. 翻肚肚： 仰躺，圓滾滾的腹部朝上，四隻短小的腳自然彎曲縮在胸前，頭部位於身體右側，眼睛瞇瞇的，呈現放鬆、撒嬌的表情，清楚呈現原本腹部的毛色。
12. 洗臉： 後腳坐地，上半身直立，兩隻前爪抬到臉部兩側，輕輕捧著臉搓揉洗臉，眼睛閉上，呈現可愛的清潔動作。必須清楚呈現只有兩隻前爪，不可多長出手腳。

【角色方向】
12 個動作的身體全部統一側面朝向畫面右邊，鼻子、嘴巴及胸口朝右，身體後方位於左側。不可出現朝左的角色，也不可使用左右翻轉的方式製作其他動作。頭部可以轉向鏡頭，但身體仍須朝右。
除了睡覺、伸懶腰及翻肚肚外，其餘動作的頭部大小與基本角度盡量一致。
所有動作必須維持相同的倉鼠品種特徵、圓胖身形及短小尾巴，不可在不同格中改變身體結構。

【透明背景與邊緣品質】
必須直接在真正透明的背景上創作，輸出具有 Alpha 通道的 RGBA PNG。
* 角色以外的所有區域必須完全透明（Alpha = 0）。
* 不可出現棋盤格、白底、黑底、綠幕或任何實色背景。
* 不可先畫背景再去背，也不可用棋盤格模擬透明。
* 角色邊緣必須乾淨自然，保留細緻毛髮。
* 不可有白邊、黑邊、彩色光暈、背景殘留、雜訊或色彩污染。
* 不可為了去背而犧牲細小毛髮及輪廓邊緣。

【構圖與輸出】
直式 3:4，4 排 × 3 格。每隻角色置中、大小一致、全身完整入鏡，耳朵、腳及身體輪廓都不能裁切。角色彼此保留足夠空間，不可碰撞或重疊。
整張圖只有 12 隻倉鼠，不要格線、邊框、地板、陰影、底座、玩具、人手、文字、水印或其他裝飾。

最終交付：12 個一致的 3D 羊毛氈倉鼠角色，排列整齊，真正透明背景、乾淨無雜質的 RGBA PNG。`;
// v8.27：靈長類（種類選靈長類、或品種有猴／猩）用島主 12/16 寫的靈長類專用指令
const PROMPT_MK=`🐒 毛很多｜靈長類 3D 角色素材生成指令

請參考我附上的猴子照片，製作精緻可愛的 3D 羊毛氈手作公仔，生成同一隻猴子的 12 個不同動作。

【美術風格與材質】
3D 黏土造型結合真實羊毛氈質感。身體圓潤、柔軟、蓬鬆，看得到細緻的羊毛纖維，像真正用羊毛一針一針戳製的手工公仔。
必須有立體感，表面呈現真正毛茸茸的羊毛氈質感，不可像塑膠、橡膠或樹脂玩具。
臉部、耳朵、手掌及腳掌保留自然的柔軟皮膚質感，不可全部覆蓋羊毛。臉部裸皮與身體毛髮自然銜接。

【角色外觀與身體結構】
完整保留照片中的毛色、花紋、臉部膚色、眼睛顏色、臉型、耳朵、鼻子、嘴巴、尾巴及品種特徵。
採用可愛幼年比例：頭稍大、身體圓潤、四肢稍短，但不可過度 Q 版。
嚴格遵守猴類解剖結構：
* 全身只能有兩隻手臂、兩隻腿。
* 兩隻手各有一個手掌及自然的手指。
* 兩隻腳各有一個腳掌及自然的腳趾。
* 不可多長出手、腳、手指、腳趾或其他肢體。
* 不可讓手腳重疊融合，造成額外肢體的錯覺。
* 每個動作都必須能清楚辨認兩隻手與兩隻腳。
* 尾巴依照照片保留正確長度與形狀。

【12 個固定動作】
同一隻猴子製作 12 個動作，排列為 4 排 × 3 格。12 隻的外觀、毛色、花紋、頭部比例、光線及材質完全一致，只改變姿勢和表情。

第一排：
1. 站立： 四肢自然站立，身體側面朝右，頭轉向鏡頭，呈現 3/4 側面。
2. 走路： 身體朝右自然跨步，兩隻手臂與兩隻腿交替移動，四肢數量清楚正確。
3. 坐著： 臀部坐地，雙腿自然彎曲，兩隻手分別抱著自己的膝蓋，抬頭看鏡頭。

第二排：
4. 趴下： 身體低伏，腹部靠近地面，兩隻手臂向前伸展，下巴靠在手臂上，眼睛張開。
5. 睡覺： 身體側躺，自然蜷縮成舒適的 C 字形，頭部側靠在自己的前臂上，眼睛閉上。兩隻手臂自然收在胸前，兩條腿自然彎曲並收在腹部附近。頭部、手掌與腳掌必須能辨認，不可全部藏進身體或毛髮裡。尾巴依照照片自然擺放，不可拿尾巴當枕頭，不可用尾巴包住身體。禁止畫成四肢混在一起的毛球。
6. 舒服臉： 身體自然放鬆，眼睛瞇成彎彎的線，嘴角微微上揚，呈現陶醉、享受的表情。只有猴子本身，不可出現人、手或其他物件。

第三排：
7. 伸懶腰： 雙手高舉過頭，手臂自然伸展，身體稍微拉長，眼睛閉著，嘴巴張開打哈欠。兩隻手必須分開，不可融合。
8. 想玩： 身體蹲低，兩隻手掌自然撐在地面，屁股稍微抬起，眼睛睜大，呈現興奮、準備玩耍的姿勢。清楚呈現兩隻手與兩隻腳。
9. 開心跳躍： 雙手高舉，身體向上跳起，兩隻腳全部離地，四肢自然分開，呈現開心活潑的表情。

第四排：
10. 站立舒服臉： 與第 1 格完全相同的站姿、角度及大小，但眼睛瞇成彎彎的線，嘴角上揚。
11. 翻肚肚： 身體自然仰躺，腹部朝上，頭部位於畫面右側。兩隻手臂分別彎曲，放在胸口兩側；兩條腿分別彎曲，放在腹部兩側。四肢必須彼此分開，清楚看見兩隻手掌及兩隻腳掌。不可讓手腳交疊、藏在身體下面或融合成一團。必須嚴格只有兩隻手、兩隻腳，不能多出任何肢體。眼睛瞇瞇的，呈現放鬆撒嬌的表情，露出原本腹部毛色。
12. 洗臉： 坐在地上，上半身自然直立，使用兩隻手掌輕輕捧著臉部搓揉洗臉，眼睛閉上。兩隻手各自連接一條手臂，手掌與手指結構清楚，不可多長出手臂或手掌。

【角色方向】
12 個動作的身體統一側面朝向畫面右邊，臉部與胸口朝右，尾巴位於身體後方左側。不可出現朝左的角色，也不可左右翻轉。
頭部可以轉向鏡頭，但身體仍須朝右。
除了睡覺、伸懶腰及翻肚肚外，其餘動作的頭部大小與基本角度盡量一致。

【透明背景與品質】
直接在真正透明的背景上創作，輸出具有 Alpha 通道的 RGBA PNG。
* 角色以外所有像素必須完全透明，Alpha = 0。
* 不可出現白底、灰底、黑底、綠幕、棋盤格或任何背景圖案。
* 不可先繪製背景再去背，也不可用棋盤格假裝透明。
* 不可出現背景殘留、灰色雜訊、白色碎屑、黑色髒邊或彩色光暈。
* 毛髮輪廓必須乾淨自然，保留細緻羊毛纖維。
* 不可為了去背而裁掉細毛。
* 透明區域必須保持純透明，不可混入任何背景顏色。
若無法產生真正透明的 Alpha 背景，不可用白底、灰底或棋盤格假裝透明。

【構圖與輸出】
直式 3:4，4 排 × 3 格，每隻角色置中、大小一致、全身完整入鏡，頭部、耳朵、手掌、腳掌及尾巴不可裁切。
角色彼此保留足夠空間，不可碰撞或重疊。12 隻角色不可互相遮擋。
整張圖只有 12 隻猴子，不要格線、邊框、地板、陰影、底座、玩具、人手、文字、水印或其他裝飾。

最終交付：12 個外觀一致、肢體結構正確的 3D 羊毛氈猴類角色，真正透明背景、乾淨無雜質的 RGBA PNG。`;
const PROMPT_POSE=p=>{const k=poseKind(p.species,p.breed);if(k==='bd')return PROMPT_BIRD;if(k==='mk')return PROMPT_MK;if(p.species==='倉鼠')return PROMPT_HAM;const T=k==='cd'?POSE_CD:POSE_TXT[k],L=i=>`${i+1}. ${T[i]}`;
  return `🐾 毛很多｜寵物 3D 角色素材生成指令

請參考我附上的毛孩照片，將牠製作成精緻可愛的 3D 羊毛氈手作公仔，並生成 12 個不同動作的角色素材。

【美術風格與材質】
3D 黏土造型結合真實羊毛氈質感。角色圓潤、柔軟、蓬鬆，全身有細緻可見的羊毛纖維，像真正用羊毛一針一針戳製的手工公仔。保留立體感與自然光影，使用溫暖柔和的色彩。
重點：造型像 3D 黏土公仔，表面必須是真正毛茸茸的羊毛氈質感，不可以光滑塑膠感、橡膠感或樹脂感。

【角色外觀】
必須保留照片中毛孩原本的毛色、花紋位置、眼睛顏色、臉型、耳朵、鼻子、尾巴及其他辨識特徵，不可自行改變花色或重新設計。
比例採用可愛的幼年動物比例：頭部稍大、身體圓潤，但保留品種原本的身體比例與四肢特徵。短腿品種必須保留短腿，不可擅自拉長。眼睛圓潤明亮，有自然反光。
如果另外附有已完成的角色圖，請以該圖為最高優先級，保持外觀一致。

【12 個固定動作】
同一隻毛孩製作 12 個動作，排列為 4 排 × 3 格。所有角色的大小、毛色、花紋、臉型、材質與光線必須一致，只改變姿勢和表情。

第一排：
${L(0)}
${L(1)}
${L(2)}

第二排：
${L(3)}
${L(4)}
${L(5)}

第三排：
${L(6)}
${L(7)}
${L(8)}

第四排：
${L(9)}
${L(10)}
${L(11)}

【角色方向】
12 個動作的身體全部統一側面朝向畫面右邊，鼻子、嘴巴及胸口朝右，有尾巴則位於身體後方左側。不可出現朝左的角色，也不可用左右翻轉的方式製作動作。頭部可以轉向鏡頭，但身體仍須朝右。除睡覺、伸懶腰及翻肚肚外，其餘動作的頭部大小與角度盡量一致。

【透明背景與邊緣品質】
必須直接在真正透明的背景上創作，輸出具有 Alpha 通道的 RGBA PNG。
* 角色以外的所有區域必須完全透明（Alpha = 0）。
* 不可出現棋盤格、白底、黑底、綠幕或任何實色背景。
* 不可先畫背景再去背，也不可用棋盤格模擬透明。
* 角色邊緣必須乾淨自然，保留細緻毛髮，不可有白邊、黑邊、彩色光暈、背景殘留或雜色污染。
* 不可為了去背而裁掉細毛。

【構圖與輸出】
直式 3:4，4 排 × 3 格。每隻角色置中、大小一致、全身完整入鏡，耳朵、腳及尾巴不可裁切。角色彼此保留足夠空間，不可碰撞或重疊。
整張圖只有 12 隻毛孩，不要格線、邊框、地板、陰影、底座、玩具、人手、文字、水印或其他裝飾。

最終交付：12 個一致的 3D 羊毛氈毛孩角色，排列整齊，真正透明背景、乾淨無雜質的 RGBA PNG。`};
function petForm(hid,pid){
  if(!isFamily(hid))return toast('只有家人可以新增或編輯毛孩');
  const p=pid?{...pet(pid)}:{species:'狗',sex:'',card:CARD_COLORS[0][1],head:'',body:''};const isNew=!pid,P0U=!!(p.pose&&p.pose.u);
  openModal(`<h3>${isNew?'🐾 新增毛孩':'✏️ 編輯 '+esc(p.name)}</h3><p class="lead">打 * 的必填，其他之後再補也可以</p>
    ${fld('pn','名字 *',`<input id="pn" maxlength="10" value="${esc(p.name||'')}">`)}
    <div class="field"><div class="flabel">種類 *</div>${choiceGroup('psp',SPECIES.map(s=>s[0]),p.species)}</div>
    <div class="two">${fld('pb','品種',`<input id="pb" maxlength="12" value="${esc(p.breed||'')}" placeholder="例如：米克斯">`)}
      ${fld('pc','毛色',`<input id="pc" maxlength="10" value="${esc(p.color||'')}" placeholder="例如：黑橘玳瑁">`)}</div>
    ${fld('pd','生日',`<input id="pd" type="date" max="${todayTW()}" value="${esc(p.birthday||'')}">`,'不確定就填大概')}
    <div class="field"><div class="flabel">性別</div>${choiceGroup('psx',['♂ 男生','♀ 女生'],p.sex==='♂'?'♂ 男生':p.sex==='♀'?'♀ 女生':'')}</div>
    <div class="field"><div class="flabel">是否結紮</div>${choiceGroup('pfx',['已結紮','未結紮','不確定'],p.fixed||'')}</div>
    <div class="field"><div class="flabel">個性（會影響牠在家裡的行為）</div>${choiceGroup('ptr',TRAITS,p.trait||'')}<div class="hint">貪吃：常盯著碗　愛睡：常睡覺　活潑：常暴衝轉圈　高冷：摸頭會閃開　黏人：摸頭特別開心　調皮：很過動，一直衝來衝去、跳來跳去</div></div>
    ${fld('pa','跟大家打聲招呼',`<textarea id="pa" rows="3" maxlength="90" placeholder="一行一句，最多 3 句&#10;例如：聽到罐頭聲會衝出來">${esc(p.about||'')}</textarea>`,'會不時從毛孩頭上冒出來，也會印在身分證上')}
    <div class="two">${fld('pchip','晶片號碼 🔒',`<input id="pchip" maxlength="20" inputmode="numeric" value="${esc(p.chip||'')}">`)}
      ${fld('pal','過敏／注意事項 🔒',`<input id="pal" maxlength="30" value="${esc(p.allergy||'')}">`)}</div>
    <div class="hint" style="margin:-6px 4px 12px">🔒 只有家人看得到</div>
    <div class="field"><div class="flabel">身分證顏色</div><div class="swatches" id="pcc">${CARD_COLORS.map(([n,c])=>`<button style="background:${ccShow(c)}" data-c="${c}" class="${c===p.card?'on':''}" aria-label="${n}" title="${n}"></button>`).join('')}</div></div>
    <div class="field"><div class="flabel">身分證大頭照</div>
      <div class="photo"><div class="pv round" id="hpv"><img src="${petHead(p)}" alt=""></div>
      <div class="info">一般照片就可以，會自動裁成正方形。沒放的話用預設圖<div class="btns"><label>選照片<input type="file" accept="image/*" id="hin" hidden></label>${p.head?'<button id="hdel">移除</button>':''}</div></div></div></div>
    <div class="field"><div class="flabel">在家裡走動的 Q 版全身圖（選填）</div>
      <div class="pmode" id="pmode"><button type="button" data-m="one"><b>一般版</b><small>一張圖</small></button><button type="button" data-m="live"><b>活潑版</b><small>會走路、趴下、睡覺</small></button></div>
      <div class="pmexp" id="pmexp"></div>
      <div id="pm_one">      <div class="guide" id="bguide">
        <div class="gstep"><b>1</b><span>複製畫圖指令</span><button type="button" id="pcopy">📋 複製</button></div>
        <div class="gstep"><b>2</b><span>貼給 AI，附上照片</span><a href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a><a href="https://gemini.google.com/app" target="_blank" rel="noopener">Gemini</a></div>
        <div class="gstep"><b>3</b><span>上傳 AI 畫好的透明背景圖</span><label>⬆️ 上傳<input type="file" accept="image/*" id="bin" hidden></label></div>
        <details><summary>看指令內容</summary><div class="prompt" id="ptxt"></div></details>
      </div>
      <div class="photo" style="margin-top:8px"><div class="pv check" id="bpv"><img src="${petBody(p)}" alt=""></div>
      <div class="info" id="binfo">${p.body?'已上傳全身圖':'還沒上傳，會先用預設圖'}<div class="btns">${p.body?'<button id="bdel">移除</button>':''}</div></div></div>
      <div class="hint">想直接用自己喜歡的圖也可以，透明背景效果最好</div></div>
      <div id="pm_live">
      <div class="guide" id="lguide">
        <div class="gstep"><b>1</b><span>複製動作圖指令（12 個動作）</span><button type="button" id="lcopy">📋 複製</button></div>
        <div class="gstep"><b>2</b><span>貼給 ChatGPT，附上照片（有全身圖也附上，會更像）</span><a href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a></div>
        <div class="gstep"><b>3</b><span>上傳 AI 畫好的透明背景動作圖</span><label>⬆️ 上傳<input type="file" accept="image/*" id="lin" hidden></label></div>
        <details><summary>看指令內容</summary><div class="prompt" id="ltxt"></div></details>
      </div>
      <div class="pgrid" id="lpv"></div>
      <button type="button" class="lbk" id="lbk" hidden>自己調整睡覺蓋被子的位置</button>
      <div class="hint" id="linfo"></div></div></div>
    <div class="err" id="perr"></div>
    ${isNew?'':'<button class="btn-d" id="pdel" style="margin-bottom:6px">刪除這隻毛孩的所有資料</button>'}
    <div class="row2 sticky"><button data-close>取消</button><button class="primary" id="psave">${isNew?'加入這個家':'儲存'}</button></div>`,false,p.card);
  let pm=p.pose&&+p.pose.on?'live':'one',pv=null;const sdU=()=>p._sd||(p.pose&&p.pose.s)||'';
  const upd=()=>{const q={species:choiceVal('psp'),breed:$('#pb').value.trim()};$('#ptxt').textContent=PROMPT_BODY(q);$('#ltxt').textContent=PROMPT_POSE(q)};upd();$('#pb').oninput=upd;
  const lDraw=()=>{const g=$('#lpv'),o=p.pose;if(!o||!o.u||!o.r){g.innerHTML='<div class="pgempty">還沒上傳動作圖</div>';$('#lbk').hidden=true;$('#linfo').textContent='上傳 AI 畫好的透明背景動作圖，會自動切成 12 個動作';return}$('#lbk').hidden=false;
    if(pv){g.innerHTML=pv.map((u,i)=>`<span><img src="${u}" alt=""><em>${POSE_NM[i]}</em></span>`).join('')}else{const AW=Math.max(...o.r.map(r=>r[0]+r[2])),AH=Math.max(...o.r.map(r=>r[1]+r[3]));g.innerHTML=o.r.map((r,i)=>{const k=Math.min(64/r[2],56/r[3]);return `<span><i style="width:${(r[2]*k).toFixed(1)}px;height:${(r[3]*k).toFixed(1)}px;background:url('${o.u}') ${(-r[0]*k).toFixed(1)}px ${(-r[1]*k).toFixed(1)}px/${(AW*k).toFixed(1)}px ${(AH*k).toFixed(1)}px no-repeat"></i><em>${POSE_NM[i]}</em></span>`}).join('');const X=posexOf(p);if(X)g.innerHTML+=X.r.map((r,i)=>{const k=Math.min(64/r[2],56/r[3]),AW=Math.max(...X.r.map(r=>r[0]+r[2])),AH=Math.max(...X.r.map(r=>r[1]+r[3]));return `<span><i style="width:${(r[2]*k).toFixed(1)}px;height:${(r[3]*k).toFixed(1)}px;background:url('${X.u}') ${(-r[0]*k).toFixed(1)}px ${(-r[1]*k).toFixed(1)}px/auto ${(AH*k).toFixed(1)}px no-repeat"></i><em>${POSE_NM[i+9]}</em></span>`}).join('')}
    $('#linfo').textContent=(o.r.length>=12||posexOf(p)?'✅ 12 個動作都切好了':'✅ 9 個動作切好了（舊的九宮格；用上面的指令重做 12 個動作圖就會有新動作）')+((o.h||[]).filter(Boolean).length<7&&p.wear&&Object.keys(p.wear).length?'（有幾個動作對不到頭的位置，那幾個動作會先不戴配件）':'')};
  const pmSet=m=>{if(m==='live'&&p.pose){p.pose.on=1;const sd=sdU();if(sd&&p.body!==sd){p.pose.b=p.body||'';p.body=sd}}
    if(m==='one'&&p.pose&&+p.pose.on){p.pose.on=0;if(p.body===sdU())p.body=p.pose.b||''}
    pm=m;$('#pmode').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));$('#pm_one').hidden=m!=='one';$('#pm_live').hidden=m!=='live';
    $('#pmexp').innerHTML=m==='one'?'<b>一般版</b>：一張站著的圖。走路一跳一跳、被摸彈一下、開心彈跳、睡覺躲進小床蓋被被':'<b>活潑版</b>：12 個動作。走路一步一步走、會自己發呆、坐下、躺著放空、翻肚肚、洗臉、翹屁屁想玩，被摸會露出舒服臉、開心和跳上家具會跳起來、睡覺捲成一團、睡醒伸懶腰';
    $('#bpv').innerHTML=`<img src="${petBody(Object.assign({},p,{species:choiceVal('psp')||p.species}))}" alt="">`;{const t=$('#binfo').firstChild;if(t&&t.nodeType===3)t.textContent=p.body?'已上傳全身圖':'還沒上傳，會先用預設圖'}lDraw()};
  pmSet(pm);$('#pmode').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.m!==pm)pmSet(b.dataset.m)};
  $('#lcopy').onclick=async()=>{try{await navigator.clipboard.writeText($('#ltxt').textContent);toast('動作圖指令已複製 📋')}catch(e){const r=document.createRange();r.selectNodeContents($('#ltxt'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('已幫你選取，長按複製')}};
  $('#lbk').onclick=()=>{if(p.pose)bkEdit(p.pose,v=>{p.pose=Object.assign({},p.pose);if(v)p.pose.bk=v;else delete p.pose.bk;toast(v?'被子位置調好了':'改回自動蓋被子');if(!isNew)setTimeout(()=>$('#psave')&&$('#psave').click(),300)})};
  $('#lin').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#linfo').textContent='切圖中…（大約 5 秒）';$('#lpv').classList.add('busy');
    try{await new Promise(r=>setTimeout(r,60));const r=await makePose(f),old=p.pose&&+p.pose.on?p.pose.b:p.body;p.pose={u:r.u,r:r.r,a:r.a,h:r.h,on:1,ax:'u',nw:P0U?(p.pose.nw||''):1,b:old&&old!==sdU()?old:(p.pose&&p.pose.b)||''};p._sd=r.body;p.body=r.body;
      pv=r.prev.map(t=>{const k=Math.min(1,120/Math.max(t.width,t.height)),c=document.createElement('canvas');c.width=Math.round(t.width*k);c.height=Math.round(t.height*k);c.getContext('2d').drawImage(t,0,0,c.width,c.height);return c.toDataURL()});
      $('#lpv').classList.remove('busy');lDraw();$('#bpv').innerHTML=`<img src="${p.body}" alt="">`;if(!isNew)setTimeout(()=>$('#psave')&&$('#psave').click(),400)}
    catch(err){$('#lpv').classList.remove('busy');$('#linfo').textContent='⚠️ '+(err&&err.message||'這張圖讀不了，換一張試試');console.warn(err)}e.target.value=''};
  bindChoice('psp',v=>{upd();if(!p.head)$('#hpv').innerHTML=`<img src="${defHead(v)}" alt="">`;if(!p.body)$('#bpv').innerHTML=`<img src="${defBody(v)}" alt="">`});bindChoice('psx');bindChoice('pfx');bindChoice('ptr');
  $('#pcc').onclick=e=>{const b=e.target.closest('button');if(!b)return;p.card=b.dataset.c;$('#sheet').style.setProperty('--cc',ccShow(p.card));$('#pcc').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
  $('#hin').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{p.head=await makeHead(f);$('#hpv').innerHTML=`<img src="${p.head}" alt="">`;if(!isNew)setTimeout(()=>$('#psave')&&$('#psave').click(),250)}catch(err){toast('這張照片讀不了，換一張試試')}};
  $('#bin').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#binfo').firstChild.textContent='處理中…';
    try{const r=await makeBody(f);p.body=r.url;$('#bpv').innerHTML=`<img src="${p.body}" alt="">`;
      $('#binfo').firstChild.textContent=r.mode==='green'?'✅ 已去掉綠色背景':r.mode==='alpha'?'✅ 透明背景':'⚠️ 這好像是一般照片，走路時會帶著一塊方框。可以照上面 1→2→3 請 AI 畫成 Q 版，或就用這張也可以';
      $('#bguide').classList.toggle('warn',r.mode==='none');if(!isNew&&r.mode!=='none')setTimeout(()=>$('#psave')&&$('#psave').click(),400)}
    catch(err){$('#binfo').firstChild.textContent='這張圖讀不了，換一張試試'}};
  if($('#hdel'))$('#hdel').onclick=()=>{p.head='';$('#hpv').innerHTML=`<img src="${defHead(choiceVal('psp'))}" alt="">`};
  if($('#bdel'))$('#bdel').onclick=()=>{p.body='';$('#bpv').innerHTML=`<img src="${defBody(choiceVal('psp'))}" alt="">`};
  $('#pcopy').onclick=async()=>{try{await navigator.clipboard.writeText($('#ptxt').textContent);toast('指令已複製 📋')}catch(e){const r=document.createRange();r.selectNodeContents($('#ptxt'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('已幫你選取，長按複製')}};
  $('#psave').onclick=async e=>{
    const name=$('#pn').value.trim();if(!name){$('#perr').textContent='請填毛孩的名字';$('#pn').focus();return}
    const btn=e.target;if(btn.disabled)return;btn.disabled=true;btn.textContent='儲存中…';
    try{
      const data={name,species:choiceVal('psp')||'其他',breed:$('#pb').value.trim(),sex:(choiceVal('psx')||'').slice(0,1),birthday:$('#pd').value,color:$('#pc').value.trim(),
        fixed:choiceVal('pfx'),trait:choiceVal('ptr'),about:$('#pa').value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,3).join('\n'),chip:$('#pchip').value.trim(),allergy:$('#pal').value.trim(),card:p.card,head:p.head||'',body:p.body||''};
      if(pm==='live'&&!(p.pose&&p.pose.u)){$('#perr').textContent='活潑版要先上傳動作圖（或改選一般版）';btn.disabled=false;btn.textContent=isNew?'加入這個家':'儲存';return}
      const pz=p.pose&&p.pose.u?{u:p.pose.u,r:p.pose.r,a:p.pose.a,h:p.pose.h,bk:p.pose.bk||'',wa:p.pose.wa||'',s:p.pose.s||'',b:p.pose.b||'',ax:p.pose.ax||'',nw:p.pose.nw||'',on:pm==='live'?1:0}:null;
      // 大頭照和全身圖同時上傳；存好後直接用回傳的資料更新畫面，同步放到背景（比較快）
      const up=ONLINE?['head','body'].filter(k=>data[k].startsWith('data:')):[];if(up.length)btn.textContent='上傳照片中…';
      await Promise.all(up.map(async k=>{data[k]=(await call('upload',Object.assign(cred(),{dataUrl:data[k]}))).url}));
      if(pz){const pu=ONLINE?['u','b'].filter(k=>String(pz[k]).startsWith('data:')):[];if(pu.length)btn.textContent='上傳動作圖中…';await Promise.all(pu.map(async k=>{pz[k]=(await call('upload',Object.assign(cred(),{dataUrl:pz[k]}))).url}));if(pz.on)pz.s=data.body;data.pose=JSON.stringify(pz)}
      if(!isNew)data.id=pid;
      const sv=await call('savePet',Object.assign(cred(),{pet:data}));
      if(ONLINE&&sv&&sv.id){const i=DB.pets.findIndex(x=>x.id===sv.id);if(i>=0)DB.pets[i]=Object.assign({},DB.pets[i],sv);else DB.pets.push(sv);setTimeout(()=>sync(true).catch(()=>{}),1500)}
      {const q=pet(pid);if(!isNew&&!P0U&&pz&&pz.on&&pz.nw&&q&&Object.keys(q.wear||{}).some(k=>q.wear[k])){q.wear={};saveWearSoon(q);setTimeout(()=>toast('變成活潑版了，衣服先脫下來放回衣櫃，可以重新幫牠穿'),900)}}
      closeModal();toast(isNew?`${name} 搬進來了 🎉`:'已儲存');if(home&&home.id===hid)openHome(hid,true);renderMe();
    }catch(err){$('#perr').textContent=err.message;btn.disabled=false;btn.textContent=isNew?'加入這個家':'儲存'}};
  if($('#pdel'))$('#pdel').onclick=async e=>{if(!armBtn(e.target,'體重、醫療、支出紀錄都會刪掉，再按一次'))return;
    try{await call('deletePet',Object.assign(cred(),{petId:pid}))}catch(err){toast(err.message);return}
    if(ONLINE)await sync(true);closeModal();toast('已刪除');openHome(hid,true)};
}

