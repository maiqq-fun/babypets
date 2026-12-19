// 毛很多｜島主上傳與後台：背景、房間、商品、盲盒、NPC 店員、背景編輯、島主禮物
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= v1.83 👑 島主上傳：背景、房子、商店商品、折扣碼 =================
let ADM_D=null;
const ROOM_TYPES=[['F2','民宿裝潢（在裝潢目錄的民宿分類賣，不會被抽到）'],['SH','展示間裝潢（在裝潢目錄賣，不會被抽到）'],['N','普通（可抽卡、一番賞）'],['R','稀有（可抽卡、一番賞）'],['SSR','超稀有（可抽卡、一番賞）'],['LTD','限定款（只進一番賞 A 賞）'],['CU','訂製款（不抽，送給某一家）']];
const ROOM_TN={N:'普通',R:'稀有',SSR:'超稀有',LTD:'限定款',CU:'訂製款',SH:'展示間'};
const PRICE_TIERS={treat:[['cheap','🍬 便宜',10,10],['normal','🍪 普通',15,20],['high','🎁 高級',30,50]],toy:[['cheap','🍬 便宜',20,40],['normal','🍪 普通',50,80],['high','🎁 高級',100,140],['lux','💎 豪華',160,200]]};
const FAV_SPECIES=['貓','狗','兔','倉鼠','鳥','靈長類','其他'];
function tierPrice(kind,t){const T=(PRICE_TIERS[kind]||PRICE_TIERS.toy).find(x=>x[0]===t)||PRICE_TIERS[kind][1];const a=T[2],b=T[3];return Math.round((a+Math.random()*(b-a))/5)*5||a}
function fileImg(file){return new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=no;fr.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>ok(im);im.src=fr.result};fr.readAsDataURL(file)})}
// 綠底去背（跟 Claude 幫忙切素材的方法一樣）＋切掉空白
function chromaCut(im,max){const sc=Math.min(1,(max||1400)/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);
  const D=x.getImageData(0,0,c.width,c.height),a=D.data,c0=[a[0],a[1],a[2]],green=c0[1]-Math.max(c0[0],c0[2])>60;
  let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let i=0,p=0;i<a.length;i+=4,p++){const r=a[i],g=a[i+1],b=a[i+2];if(green){const d=g-Math.max(r,b),al=Math.max(0,Math.min(1,1-(d-70)/80));a[i+3]=Math.round(a[i+3]*al);if(al<1&&g>Math.max(r,b))a[i+1]=Math.max(r,b)}
    if(a[i+3]>24){const px=p%c.width,py=(p/c.width)|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}}
  x.putImageData(D,0,0);if(x1<0)return c;const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);return o}
// 放進正方形：房子貼底、商品置中
function fitSq(src,S,bottom){const c=document.createElement('canvas');c.width=c.height=S;const sc=Math.min(S*.94/src.width,S*.94/src.height),w=src.width*sc,h=src.height*sc;c.getContext('2d').drawImage(src,(S-w)/2,bottom?S-h-6:(S-h)/2,w,h);return c}
// 清晨／日落／夜晚用調色做（窗戶燈光保留）

function canvasUrl(c,q){let u=c.toDataURL('image/webp',q||.88);if(!/^data:image\/webp/.test(u))u=c.toDataURL('image/png');return u}
async function upImg(dataUrl){const r=await call('upload',Object.assign(cred(),{dataUrl}),true);return r.url}
function adminUploadSec(d){
  const R=(DB.rooms||[]).slice().reverse(),C=CAT||{styles:[],items:[]};
  const th=(src,lab,sub,attr)=>`<button class="upit" ${attr}><img src="${src}" alt="" loading="lazy"><b>${esc(lab)}</b><small>${sub}</small></button>`;
  return `<div class="sec adm"><h4>🗂️ 商品分類</h4><p class="lead">搬分類、上架下架、改分類名字、合併重複的商品</p>
    <div class="row2"><button id="acat" class="primary">🗂️ 整理商品分類</button></div></div>
  <div class="sec adm"><h4>🖼️ 房間<span>${rmAll().length} 間</span></h4>
    <p class="lead">舊的房間和你上傳的都放在一起：上架下架、調地板水平、上傳新房間</p>
    <div class="row2"><button id="arms" class="primary">🖼️ 房間管理</button><button id="aurm">＋ 上傳新房間</button></div></div>
  <div class="sec adm"><h4>🛒 商店商品<span>${(C.items||[]).length} 個</span></h4>
    <p class="lead">透明背景最好（綠底、洋紅底也會自動去背）；一張圖畫很多個的用「批量上傳」，會自動切開</p>
    <div class="row2"><button id="auib" class="primary">＋ 批量上傳（一張很多個）</button><button id="auit">＋ 上傳一個</button></div>
    <div class="upgrid">${(C.items||[]).map(x=>th(x.img,x.name,`${x.kind==='toy'?'玩具':'零食'}・${x.limited?'限定':'🪙'+x.price}${x.off?'・已下架':''}`,`data-uit="${x.id}"`)).join('')}</div></div>
  <div class="sec adm"><h4>🎁 盲盒系列<span>${(DB.bbx||[]).length} 套自己上傳的</span></h4>
    <p class="lead">一套 4～12 隻公仔，每隻一張圖（透明背景最好，綠底也會自動去背）。稀有度只有後台看得到，玩家抽到才知道</p>
    <div class="row2"><button id="aubb">＋ 新的盲盒系列</button></div>
    <div class="upgrid">${(DB.bbx||[]).map(x=>th(x.box||(x.img||[])[0]||'',x.n,`${x.f.length} 隻${x.off?'・已下架':'・上架中'}`,`data-ubb="${x.id}"`)).join('')||'<p class="lead">還沒有自己上傳的系列</p>'}</div></div>
  <div class="sec adm"><h4>🎨 訂製款折扣碼</h4><p class="lead">島民申請訂製裝潢時打這組碼就免費，不限次數</p>
    <div class="row2"><input id="adcode" maxlength="20" value="${esc(d.decoCode||'我毛很多')}"><button id="adcodeb">儲存</button></div></div>`}
function adminUploadBind(d){
  $('#acat').onclick=()=>catOrg();$('#arms').onclick=()=>roomMgr('scene');$('#aurm').onclick=()=>roomEditor(null);$('#auit').onclick=()=>itemEditor(null);$('#auib').onclick=()=>itemBatch();
  $('#aubb').onclick=()=>bbEditor(null);document.querySelectorAll('[data-ubb]').forEach(b=>b.onclick=()=>bbEditor(+b.dataset.ubb));
  document.querySelectorAll('[data-uit]').forEach(b=>b.onclick=()=>itemEditor((CAT.items||[]).find(x=>x.id===b.dataset.uit)));
  $('#adcodeb').onclick=async()=>{try{const r=await adminCall('adminDecoCode',{code:$('#adcode').value.trim()});toast('折扣碼改成「'+r.code+'」了')}catch(e){toast(e.message)}}}

// ================= v8.29 島主後台：🖼️ 房間管理（舊房間＋上傳的放一起：上架下架、地板、上傳） =================
const RM={t:'scene',st:0,on:0};
function rmUp(id){return (DB.rooms||[]).find(r=>r.id===id)||null}
function rmAll(){const L=[],seen=new Set(),add=o=>{if(seen.has(o.t+o.id))return;seen.add(o.t+o.id);L.push(o)};
  ['basic1','basic2','basic3'].forEach(id=>{const r=ROOMS.find(x=>x[0]===id);if(r)add({id,n:r[1],img:roomImg(id),t:'scene',base:1})});
  CARDS.filter(c=>c.id!=='starhouse'&&(!c.off||c.custom)).forEach(c=>add({id:c.id,n:c.name,img:c.img||roomImg(c.id),t:'scene',tag:c.r==='H'?'限定款':ROOM_TN[c.r]||'',up:rmUp(c.id)}));
  (DB.rooms||[]).filter(r=>r.r==='F2').slice().reverse().forEach(r=>add({id:r.id,n:r.name,img:r.img,t:'f2',f2:1,up:r}));
  F2SHOP.forEach(r=>add({id:r.id,n:r.n,img:`assets/room/room_${r.id}.webp?v=2`,t:'f2',f2:1}));
  (DB.rooms||[]).filter(r=>r.r==='SH').slice().reverse().forEach(r=>add({id:r.id,n:r.name,img:r.img,t:'show',up:r}));
  Object.entries(SHOW_ROOMS).forEach(([id,R])=>add({id,n:R.n,img:showRoomImg(id),t:'show'}));
  (DB.rooms||[]).filter(r=>(r.r||'CU')==='CU').slice().reverse().forEach(r=>add({id:r.id,n:r.name,img:r.img,t:'cu',up:r}));
  return L}
const rmOff=o=>!!(bgOff(o.id)||(o.up&&o.up.off));
function rmBack(){if(RM.on)return roomMgr(RM.t,1);adminSheet()}
function roomMgr(t,keep){RM.on=1;if(!keep||t!==RM.t)RM.st=0;RM.t=t;const L=rmAll(),T=L.filter(o=>o.t===t),P=DB.roompos||{};
  const TABS=[['scene','一樓・抽卡'],['f2','民宿'],['show','展示間'],['cu','訂製款']];
  const card=o=>{const off=rmOff(o),fl=o.up||o.t!=='show',tags=[o.base?'基本款':o.tag,o.up?'我上傳的':'',!o.up&&P[o.id]?'調過':''].filter(Boolean).join('・');
    return `<div class="rmc${off?' off':''}"><img src="${esc(o.img)}" alt="" loading="lazy"><b>${esc(o.n||'')}</b><small>${tags||'&nbsp;'}</small>
      ${o.base||o.t==='cu'?'':`<button class="rmon" data-rmt="${esc(o.id)}">${off?'已下架':'上架中'}</button>`}
      ${fl?`<button data-rmf="${esc(o.id)}">${o.up?'✏️ 編輯・地板':'📐 地板'}</button>`:''}</div>`};
  openModal(`<h3>🖼️ 房間管理</h3><div class="dctab">${TABS.map(([k,n])=>`<button data-rmtab="${k}" class="${t===k?'on':''}">${n}</button>`).join('')}</div>
    <p class="lead" style="font-size:12px">點「上架中／已下架」馬上切換（下架＝毛宅裝潢不賣、抽卡抽不到，已經有的人照樣能用）；「地板」拉藍線調地板水平、黃框調佈告欄／層板</p>
    <div class="row2"><button class="primary" id="rmnew">＋ 上傳新房間</button></div>
    ${t==='scene'||t==='f2'?'<div class="row2"><button id="rmwsh">🪵 層板上的東西</button><button id="rmnb">📌 豪宅佈告欄便條</button></div>':''}
    <div class="rmg" id="rmg">${T.map(card).join('')||'<p class="lead">這裡還沒有房間</p>'}</div>
    <div class="row2 sticky"><button id="rmbk">← 後台</button></div>`);
  const sh=$('#sheet');if(keep)sh.scrollTop=RM.st;sh.onscroll=()=>{if($('#rmg'))RM.st=sh.scrollTop};
  sh.querySelectorAll('[data-rmtab]').forEach(b=>b.onclick=()=>roomMgr(b.dataset.rmtab));
  $('#rmbk').onclick=()=>{RM.on=0;adminSheet()};$('#rmnew').onclick=()=>roomEditor(null);
  if($('#rmwsh'))$('#rmwsh').onclick=wshPick;if($('#rmnb'))$('#rmnb').onclick=nbPick;
  sh.querySelectorAll('[data-rmf]').forEach(b=>b.onclick=()=>{const o=T.find(x=>x.id===b.dataset.rmf);if(!o)return;if(o.up)roomEditor(o.up);else roomPosEdit({id:o.id,n:o.n,img:o.img,f2:!!o.f2})});
  sh.querySelectorAll('[data-rmt]').forEach(b=>b.onclick=async()=>{const o=T.find(x=>x.id===b.dataset.rmt);if(!o||b.disabled)return;const want=!rmOff(o);b.disabled=true;b.textContent='存檔中…';
    const upSave=async off=>{const res=await adminCall('adminRoomSave',{room:Object.assign({},o.up,{off})});const R=DB.rooms,i=R.findIndex(x=>x.id===res.id);if(i>=0)R[i]=res;applyRooms()},catSave=async v=>{const r=await adminCall('adminCats',{set:{['bg_'+o.id]:v}});applyCats(r.cats)};
    try{if(want){if(o.up)await upSave(true);else await catSave('off')}else{if(o.up&&o.up.off)await upSave(false);if(bgOff(o.id))await catSave('')}
      toast(want?`「${o.n}」下架了`:`「${o.n}」上架了`)}catch(e){toast(e.message)}roomMgr(t,1)})}

// ================= v8.29 一張圖很多個 → 自動切開（綠底、洋紅底、白底都可以） =================
async function sheetSplit(file,max){const im=await fileImg(file),sc=Math.min(1,(max||1800)/Math.max(im.width,im.height)),W=Math.round(im.width*sc),H=Math.round(im.height*sc),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,W,H);
  const D=x.getImageData(0,0,W,H),a=D.data,cs=[[0,0],[W-1,0],[0,H-1],[W-1,H-1],[W>>1,0],[0,H>>1]].map(([px,py])=>{const i=(py*W+px)*4;return [a[i],a[i+1],a[i+2],a[i+3]]});
  const bgA=cs.filter(q=>q[3]<20).length>=3,c0=[0,1,2].map(k=>cs.map(q=>q[k]).sort((p,q)=>p-q)[3]),gr=c0[1]-Math.max(c0[0],c0[2])>60,mg=Math.min(c0[0],c0[2])-c0[1]>60;
  for(let i=0;i<a.length;i+=4){if(bgA)continue;const r=a[i],g=a[i+1],b=a[i+2];let al;
    if(gr){const d=g-Math.max(r,b);al=1-(d-40)/70}else if(mg){const d=Math.min(r,b)-g;al=1-(d-40)/70}else{const d=Math.hypot(r-c0[0],g-c0[1],b-c0[2]);al=(d-26)/40}
    al=Math.max(0,Math.min(1,al));a[i+3]=Math.round(a[i+3]*al);
    if(al<1){if(gr&&g>Math.max(r,b))a[i+1]=Math.max(r,b);if(mg&&Math.min(r,b)>g){a[i]=Math.min(r,g+(r-g)*.4);a[i+2]=Math.min(b,g+(b-g)*.4)}}}
  x.putImageData(D,0,0);
  // 找一塊一塊（格子 4px、往外擴 3 格讓靠很近的小碎片併在一起）
  const S=4,GW=Math.ceil(W/S),GH=Math.ceil(H/S),m=new Uint8Array(GW*GH);
  for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){let n=0;for(let yy=gy*S;yy<Math.min(H,gy*S+S);yy++)for(let xx=gx*S;xx<Math.min(W,gx*S+S);xx++)if(a[(yy*W+xx)*4+3]>60)n++;if(n>=3)m[gy*GW+gx]=1}
  const R=3,dm=new Uint8Array(GW*GH);for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){if(!m[gy*GW+gx])continue;for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const X=gx+dx,Y=gy+dy;if(X>=0&&Y>=0&&X<GW&&Y<GH)dm[Y*GW+X]=1}}
  const lab=new Int32Array(GW*GH).fill(-1),comps=[];
  for(let s=0;s<GW*GH;s++){if(!dm[s]||lab[s]>=0)continue;const id=comps.length,q=[s];lab[s]=id;let x0=1e9,y0=1e9,x1=-1,y1=-1,area=0;
    while(q.length){const p=q.pop(),px=p%GW,py=(p/GW)|0;if(m[p]){area++;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=px+dx,Y=py+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;const k=Y*GW+X;if(dm[k]&&lab[k]<0){lab[k]=id;q.push(k)}}}
    comps.push({id,x0,y0,x1,y1,area})}
  let C=comps.filter(o=>o.area>0);const big=Math.max(...C.map(o=>o.area),1);C=C.filter(o=>o.area>=big*.04&&o.area>=20);
  // 照閱讀順序排：先分排（上下有重疊算同一排），每排從左到右
  C.sort((p,q)=>(p.y0+p.y1)-(q.y0+q.y1));const rows=[];C.forEach(o=>{const r=rows.find(R=>o.y0<=R.y1&&o.y1>=R.y0&&Math.min(o.y1,R.y1)-Math.max(o.y0,R.y0)>Math.min(o.y1-o.y0,R.y1-R.y0)*.3);if(r){r.L.push(o);r.y0=Math.min(r.y0,o.y0);r.y1=Math.max(r.y1,o.y1)}else rows.push({y0:o.y0,y1:o.y1,L:[o]})});
  const out=[];rows.forEach(r=>r.L.sort((p,q)=>p.x0-q.x0).forEach(o=>{const X0=Math.max(0,o.x0*S-2),Y0=Math.max(0,o.y0*S-2),X1=Math.min(W,(o.x1+1)*S+2),Y1=Math.min(H,(o.y1+1)*S+2),w=X1-X0,h=Y1-Y0,k=document.createElement('canvas');k.width=w;k.height=h;const kx=k.getContext('2d');kx.drawImage(c,X0,Y0,w,h,0,0,w,h);
    const E=kx.getImageData(0,0,w,h),e=E.data;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const gx=Math.min(GW-1,((X0+xx)/S)|0),gy=Math.min(GH-1,((Y0+yy)/S)|0);if(lab[gy*GW+gx]!==o.id)e[(yy*w+xx)*4+3]=0}kx.putImageData(E,0,0);
    out.push({c:trimCv(k),area:o.area})}));
  return out}
function trimCv(c){const x=c.getContext('2d'),D=x.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;for(let y=0;y<c.height;y++)for(let X=0;X<c.width;X++)if(D[(y*c.width+X)*4+3]>24){if(X<x0)x0=X;if(X>x1)x1=X;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return c;const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);return o}
function cvMax(c,maxH,maxW){const s=Math.min(1,(maxH||520)/c.height,(maxW||1e9)/c.width);if(s>=1)return c;const o=document.createElement('canvas');o.width=Math.round(c.width*s);o.height=Math.round(c.height*s);const x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,o.width,o.height);return o}
async function cpTxt(t){try{await navigator.clipboard.writeText(t);toast('指令已複製 📋')}catch(e){toast('長按文字自己複製')}}
// 一次打很多名字：一行一個，或用空白、逗號、頓號分開
const splitNames=s=>String(s||'').split(/[\n,，、\s]+/).map(x=>x.trim()).filter(Boolean);

// ================= v8.29 🛒 商店商品批量上傳 =================
let IB=null;
function itemBatch(keep){if(!keep)IB={L:[]};const cats=TOY_CATS.filter(([k])=>!/^(all|new)$/.test(k));
  const row=(o,i)=>`<div class="ibrow"><img src="${o.img}" alt=""><div class="ibf"><input data-ibn="${i}" maxlength="12" value="${esc(o.name)}" placeholder="名字">
    <div><select data-ibk="${i}"><option value="toy"${o.kind==='toy'?' selected':''}>玩具</option><option value="treat"${o.kind==='treat'?' selected':''}>零食</option></select>${o.kind==='toy'?`<select data-ibc="${i}">${cats.map(([k,n])=>`<option value="${k}"${o.cat===k?' selected':''}>${n}</option>`).join('')}</select>`:''}<input type="number" data-ibp="${i}" min="1" max="9999" value="${o.price}" aria-label="價格"></div></div><button class="ibx" data-ibx="${i}">✕</button></div>`;
  openModal(`<h3>🛒 批量上傳商品</h3><p class="lead" style="font-size:12.5px">選一張畫了很多個商品的圖（透明背景最好，綠底、洋紅底、白底也可以），會自動切開、取預設名字和分類。改好名字、分類、價格再按「全部上架」</p>
    <label class="mimg" style="display:block;text-align:center"><input type="file" accept="image/*" id="ibfile" hidden><span id="ibl">📷 ${IB.L.length?'再加一張圖':'選一張圖'}</span></label>
    ${IB.L.length?`<div class="field"><label for="ibnames">一次打全部名字（選填）</label><textarea id="ibnames" rows="2" placeholder="一行一個，或用空白、逗號分開，照上到下順序"></textarea><div class="row2"><button id="ibnok">套用名字</button></div></div>
      <div class="row2"><select id="iball">${cats.map(([k,n])=>`<option value="${k}"${k==='toy'?' selected':''}>${n}</option>`).join('')}</select><button id="iballb">全部改成這個分類</button></div>`:''}
    <div id="ibl2">${IB.L.map(row).join('')}</div>
    <div class="err" id="iberr"></div><div class="row2 sticky"><button id="ibbk">← 後台</button><button class="primary" id="ibsave" ${IB.L.length?'':'disabled'}>全部上架${IB.L.length?`（${IB.L.length} 個）`:''}</button></div>`);
  const S=$('#sheet');$('#ibbk').onclick=()=>{if(IB.L.length&&!confirm('還沒上架的會不見，確定回後台？'))return;IB=null;adminSheet()};
  const redo=()=>{const st=S.scrollTop;itemBatch(1);$('#sheet').scrollTop=st};
  S.querySelectorAll('[data-ibn]').forEach(e=>e.oninput=()=>IB.L[+e.dataset.ibn].name=e.value.trim());
  S.querySelectorAll('[data-ibp]').forEach(e=>e.oninput=()=>IB.L[+e.dataset.ibp].price=Math.max(0,Math.round(+e.value||0)));
  S.querySelectorAll('[data-ibc]').forEach(e=>e.onchange=()=>IB.L[+e.dataset.ibc].cat=e.value);
  S.querySelectorAll('[data-ibk]').forEach(e=>e.onchange=()=>{const o=IB.L[+e.dataset.ibk];o.kind=e.value;o.price=tierPrice(o.kind,'normal');redo()});
  S.querySelectorAll('[data-ibx]').forEach(e=>e.onclick=()=>{IB.L.splice(+e.dataset.ibx,1);redo()});
  if($('#ibnok'))$('#ibnok').onclick=()=>{splitNames($('#ibnames').value).forEach((n,i)=>{if(IB.L[i])IB.L[i].name=n.slice(0,12)});redo()};
  if($('#iballb'))$('#iballb').onclick=()=>{const k=$('#iball').value;IB.L.forEach(o=>{o.kind='toy';o.cat=k});redo()};
  $('#ibfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#ibl').textContent='切圖中…';try{const P=await sheetSplit(f);if(!P.length)throw 0;const n0=IB.L.length;
      P.forEach((p,i)=>IB.L.push({img:canvasUrl(fitSq(p.c,256,false)),name:'新商品'+(n0+i+1),kind:'toy',cat:'toy',price:tierPrice('toy','normal')}));toast(`切出 ${P.length} 個`);redo()}catch(x){$('#ibl').textContent='這張圖切不出來，換一張試試'}};
  $('#ibsave').onclick=async ev=>{const b=ev.currentTarget,bad=IB.L.findIndex(o=>!o.name||!(o.price>0));if(bad>=0)return $('#iberr').textContent=`第 ${bad+1} 個要有名字，價格要大於 0`;
    b.disabled=true;const set={};let ok=0;try{for(let i=0;i<IB.L.length;i++){const o=IB.L[i];if(o.done){ok++;continue}b.textContent=`上架中… ${i+1}/${IB.L.length}`;
        const url=o.url||(o.url=await upImg(o.img)),r=await adminCall('adminCatSave',{kind:'item',obj:{id:'',name:o.name,kind:o.kind,price:o.price,fav:'',limited:false,img:url,off:false}});o.done=1;ok++;if(o.kind==='toy'&&r&&r.id)set[r.id]=o.cat}
      if(Object.keys(set).length){b.textContent='設定分類中…';const r=await adminCall('adminCats',{set});applyCats(r.cats)}
      await loadCatalog();toast(`${ok} 個商品上架了 🛒`);IB=null;adminSheet()}catch(x){$('#iberr').textContent=`上架到第 ${ok+1} 個停住了：${x.message}（再按一次會從這裡接著上架）`;b.disabled=false;b.textContent='繼續上架'}}}

// ================= v8.29 🎁 盲盒一次傳整張（十隻公仔＋盒子） =================
const PROMPT_BB=`請畫一張盲盒系列素材圖：同一個系列的 10 隻公仔＋1 個盲盒外盒，全部排在同一張圖上（上面 2 排各 5 隻公仔，最下面中間放盒子），每個之間留明顯的空白、不要重疊、不要黏在一起。

公仔：［系列主題，例如：海灘度假小貓］，3D 軟膠公仔質感、Q 版、頭大身體小、正面站姿、全身入鏡，10 隻造型都不一樣，大小差不多。

盒子：跟公仔同一個畫風和配色；形狀［直立長方體／正方體／圓筒，選一個］；3/4 角度（看得到正面和右側面）；正面印第［1］號公仔當封面（放大站在正中間），上面寫系列名「［系列名字］」，側面印其他公仔的小剪影和問號。

背景：請直接在真正透明背景上生成創作，輸出 PNG（RGBA／Alpha）。背景必須完全透明，不得使用白底、色底、黑底、棋盤格或綠幕，不得先畫底色再去背。不得有背景色暈染陰影或髒邊。不要地板、不要文字說明。`;
async function bbSheetIn(E,file,redraw){const P=await sheetSplit(file);if(P.length<2)throw new Error('切不出來');let bi=P.reduce((m,p,i)=>p.area>P[m].area?i:m,0);
  const pick=()=>new Promise(ok=>{openModal(`<h3>哪一個是盒子？</h3><p class="lead">切出 ${P.length} 塊，點一下盒子（已經先幫你選最大的那個）</p><div class="sppick">${P.map((p,i)=>`<button data-spi="${i}" class="${i===bi?'on':''}"><img src="${p.c.toDataURL()}" alt=""></button>`).join('')}</div>
    <div class="row2"><button id="spno">這張圖沒有盒子</button><button class="primary" id="spok">下一步</button></div>`,true);
    $('#sheet').querySelectorAll('[data-spi]').forEach(b=>b.onclick=()=>{bi=+b.dataset.spi;$('#sheet').querySelectorAll('[data-spi]').forEach(x=>x.classList.toggle('on',x===b))});
    $('#spok').onclick=()=>ok(1);$('#spno').onclick=()=>ok(0)});
  if(!await pick())return redraw();
  const F=P.filter((p,i)=>i!==bi);if(F.length>12)toast(`公仔超過 12 隻，只放前 12 隻`);
  E.box=canvasUrl(cvMax(P[bi].c,520),.9);const fs=F.slice(0,12);
  while(E.f.length<fs.length)E.f.push({n:'',img:'',r:'N'});if(E.f.length>Math.max(4,fs.length))E.f.length=Math.max(4,fs.length);
  const n=fs.length;fs.forEach((p,i)=>{E.f[i].img=canvasUrl(cvMax(p.c,520),.9);E.f[i].r=i===n-1?'H':i>=n-3?'S':i>=n-5?'R':'N'});
  toast(`盒子和 ${fs.length} 隻公仔切好了，記得取名字、調稀有度`);redraw()}

// ================= v8.29 👔 NPC 店員一張 6 格圖（走路 4、站、坐） =================
const PROMPT_NPC6=`可愛的 3D 黏土風 Q 版店員角色素材表，［在這裡寫長相特徵、髮型、穿著，例如：綁馬尾的女生、穿薄荷綠圍裙、戴圓眼鏡］。
同一個角色畫 6 個姿勢，排成 2 排、每排 3 個，每個之間留明顯的空白、不要重疊：
上排：1 走路（右腳往前）、2 走路（雙腳併攏）、3 走路（左腳往前）
下排：4 走路（雙腳併攏、手擺到另一邊）、5 正面站著、6 坐在椅子上開心揮手打招呼（不要畫椅子）
規則：6 個都是同一個人、同樣大小比例、全身從頭到腳都入鏡；走路的 4 張都朝右邊走；頭大身體小；手上不要拿東西。
背景：請直接在真正透明背景上生成創作，輸出 PNG（RGBA／Alpha）。背景必須完全透明，不得使用白底、色底、黑底、棋盤格或綠幕，不得先畫底色再去背。不得有背景色暈染陰影或髒邊。不要地板、不要文字。`;
async function npc6Cut(file){const P=await sheetSplit(file);if(P.length<6)throw new Error(`只切出 ${P.length} 塊，要 6 個姿勢`);const L=P.slice(0,6).map(p=>p.c),st=L[4],k=Math.min(1,360/st.height),cw=Math.ceil(Math.max(...L.map(c=>c.width))*k)+4,ch=Math.ceil(Math.max(...L.map(c=>c.height))*k)+4;
  const cell=c=>{const o=document.createElement('canvas');o.width=cw;o.height=ch;const x=o.getContext('2d');x.imageSmoothingQuality='high';const w=c.width*k,h=c.height*k;x.drawImage(c,(cw-w)/2,ch-h-2,w,h);return o};
  const C=L.map(cell),strip=document.createElement('canvas');strip.width=cw*6;strip.height=ch;C.forEach((c,i)=>strip.getContext('2d').drawImage(c,i*cw,0));
  return {stand:canvasUrl(C[4],.9),strip:canvasUrl(strip,.9),pv:C.map(c=>c.toDataURL())}}
// 自己上傳的 6 格圖：存成 img2＝長條圖網址＋'#s6'，顯示時切回 6 張
const STRIP6={};
function stripFr(u){const s=STRIP6[u];if(s)return s.f||null;STRIP6[u]={};const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{try{const w=i.width/6,f=[];for(let k=0;k<6;k++){const c=document.createElement('canvas');c.width=Math.round(w);c.height=i.height;c.getContext('2d').drawImage(i,k*w,0,w,i.height,0,0,c.width,c.height);f.push(c.toDataURL())}STRIP6[u].f=f}catch(e){}};i.src=u.replace(/#s6$/,'');return null}
function npcCus(o){if(/#s6$/.test(o.img2||'')){const f=stripFr(o.img2);return {img:o.img,img2:f?f[5]:o.img,raw2:o.img2,wk:'strip:'+o.img2}}return {img:o.img,img2:o.img2||o.img,wk:''}}

// ---------- 🎁 島主上傳盲盒系列 ----------
const BBR_OPT=[['N','普通'],['R','稀有'],['S','超稀有'],['H','🌟 隱藏']];
async function bbFig(file,maxH){const im=await fileImg(file),c=chromaCut(im,1400),sc=Math.min(1,(maxH||520)/c.height),o=document.createElement('canvas');o.width=Math.round(c.width*sc);o.height=Math.round(c.height*sc);o.getContext('2d').drawImage(c,0,0,o.width,o.height);return canvasUrl(o,.9)}
async function bbEditor(sid){let E;
  if(sid){try{const r=await adminCall('adminBbGet',{id:sid});E=r.series}catch(e){return toast(e.message)}}
  E=E||{n:'',en:'',c:'#7f9671',off:1,box:'',f:[]};if(!E.f.length)for(let i=0;i<10;i++)E.f.push({n:'',img:'',r:i===9?'H':i>=7?'S':i>=5?'R':'N'});
  const draw=()=>{openModal(`<h3>🎁 ${sid?'編輯':'新的'}盲盒系列</h3>
    ${fld('bbn','系列名字','<input id="bbn" maxlength="16" placeholder="例如：海灘小貓俱樂部">')}
    ${fld('bben','英文副標（選填）','<input id="bben" maxlength="24" placeholder="BEACH CLUB">')}
    <div class="row2"><label class="chk" style="flex:1">卡片顏色 <input id="bbc" type="color" style="width:46px;height:30px;vertical-align:middle"></label><label class="chk" style="flex:1"><input type="checkbox" id="bboff"> 先不上架</label></div>
    <div class="field"><label>單盒圖（透明背景，綠底也會自動去背）</label><div class="row2"><img id="bbboxp" src="${E.box||''}" alt="" style="height:70px;${E.box?'':'display:none'}"><input type="file" id="bbbox" accept="image/*"></div></div>
    <div class="field"><label>📄 一次上傳整張（十隻公仔和盒子畫在同一張圖）</label><input type="file" id="bbsheet" accept="image/*"><div class="hint">會自動切開，再讓你點哪個是盒子</div>
      <details style="margin-top:6px"><summary>看畫圖指令（盒子外型、畫風、角度、封面）</summary><div class="cpbox">${esc(PROMPT_BB)}</div><div class="row2"><button id="bbcp">📋 複製指令</button></div></details></div>
    <div class="field"><label for="bbnames">一次打全部名字</label><textarea id="bbnames" rows="2" placeholder="一行一個，或用空白、逗號分開，照下面 1、2、3… 的順序"></textarea><div class="row2"><button id="bbnok">套用名字</button></div></div>
    <div class="field"><label>公仔（${E.f.length} 隻）・也可以一張一張選，會照順序放進去</label><input type="file" id="bbmany" accept="image/*" multiple></div>
    <div id="bbfs">${E.f.map((f,i)=>`<div style="display:flex;align-items:center;gap:6px;margin:6px 0"><b style="width:18px;flex:none">${i+1}</b>
      <label style="width:54px;height:54px;border-radius:10px;background:#f3eadb;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none">${f.img?`<img src="${f.img}" style="max-width:100%;max-height:100%">`:'＋'}<input type="file" accept="image/*" data-fi="${i}" style="display:none"></label>
      <input data-fn="${i}" maxlength="16" placeholder="名字" value="${esc(f.n)}" style="flex:1;min-width:0;padding:8px;border-radius:10px">
      <select data-fr="${i}" style="flex:none;width:96px;padding:6px;border-radius:10px">${BBR_OPT.map(([k,t])=>`<option value="${k}" ${f.r===k?'selected':''}>${t}</option>`).join('')}</select>
      <button data-fx="${i}" style="flex:none;width:34px;padding:6px 0;border-radius:10px">✕</button></div>`).join('')}</div>
    <div class="row2"><button id="bbadd" ${E.f.length>=12?'disabled':''}>＋ 加一隻</button></div>
    <p class="lead" style="font-size:12px">機率：普通每隻 14%、稀有 10%、超稀有 9%，隱藏版 1 隻時 1%、2 隻以上合計 1%（會自動換算成 100%）。${BB_PITY} 盒保底</p>
    <div class="err" id="bberr"></div><div class="row2"><button data-close>取消</button><button class="primary" id="bbsave">儲存</button></div>`);
    $('#bbn').value=E.n||'';$('#bben').value=E.en||'';$('#bbc').value=E.c||'#7f9671';$('#bboff').checked=!!E.off;
    const keep=()=>{E.n=$('#bbn').value.trim();E.en=$('#bben').value.trim();E.c=$('#bbc').value;E.off=$('#bboff').checked?1:0;
      document.querySelectorAll('[data-fn]').forEach(x=>E.f[+x.dataset.fn].n=x.value.trim());document.querySelectorAll('[data-fr]').forEach(x=>E.f[+x.dataset.fr].r=x.value)};
    $('#bbbox').onchange=async e=>{const f=e.target.files[0];if(!f)return;keep();E.box=await bbFig(f,520);draw()};
    $('#bbcp').onclick=()=>cpTxt(PROMPT_BB);
    $('#bbsheet').onchange=async e=>{const f=e.target.files[0];if(!f)return;keep();toast('切圖中…');try{await bbSheetIn(E,f,draw)}catch(x){toast('這張圖切不出來，換一張試試');draw()}};
    $('#bbnok').onclick=()=>{keep();splitNames($('#bbnames').value).forEach((n,i)=>{if(E.f[i])E.f[i].n=n.slice(0,16)});draw()};
    $('#bbmany').onchange=async e=>{keep();const fs=[...e.target.files];let k=0;for(const f of fs){while(k<E.f.length&&E.f[k].img)k++;if(k>=12)break;if(k>=E.f.length)E.f.push({n:'',img:'',r:'N'});E.f[k].img=await bbFig(f,520);k++}draw()};
    document.querySelectorAll('[data-fi]').forEach(x=>x.onchange=async e=>{const f=e.target.files[0];if(!f)return;keep();E.f[+x.dataset.fi].img=await bbFig(f,520);draw()});
    document.querySelectorAll('[data-fx]').forEach(x=>x.onclick=()=>{keep();if(E.f.length<=4)return toast('一套至少 4 隻');E.f.splice(+x.dataset.fx,1);draw()});
    $('#bbadd').onclick=()=>{keep();if(E.f.length<12)E.f.push({n:'',img:'',r:'N'});draw()};
    $('#bbsave').onclick=async e=>{keep();const err=t=>$('#bberr').textContent=t;
      if(!E.n)return err('幫系列取個名字');if(E.f.some(f=>!f.img))return err('每一隻都要有圖');if(E.f.some(f=>!f.n))return err('每一隻都要有名字');
      if(!E.f.some(f=>f.r==='H'))return err('至少要有 1 隻隱藏版');if(!E.f.some(f=>f.r!=='H'))return err('不能全部都是隱藏版');
      const bt=e.currentTarget;bt.disabled=true;
      try{if(ONLINE){const up=async u=>String(u||'').startsWith('data:')?(await call('upload',Object.assign(cred(),{dataUrl:u}),true)).url:u;
          if(E.box){bt.textContent='上傳盒子…';E.box=await up(E.box)}for(let i=0;i<E.f.length;i++){bt.textContent=`上傳公仔 ${i+1}/${E.f.length}…`;E.f[i].img=await up(E.f[i].img)}}
        bt.textContent='儲存中…';const r=await adminCall('adminBbSave',{series:Object.assign({},E,{id:sid||0})});DB.bbx=r.list;bbRegister();toast(E.off?'存好了（還沒上架）':'上架了 🎁');adminSheet()}
      catch(x){bt.disabled=false;bt.textContent='儲存';err(x.message)}}};
  draw()}
// ---------- 背景編輯：裁圖、拉軟木板框、拉地板範圍 ----------
function roomEditor(o){const E=o?JSON.parse(JSON.stringify(o)):{name:'',r:'N',board:[470,240,780,440],floor:{y0:760,t:[120,730]}};let img=o?o.img:'',file=null;
  E.board=Array.isArray(E.board)?E.board:[470,240,780,440];E.floor=E.floor&&E.floor.t?E.floor:{y0:760,t:[120,730]};
  const hs=(ADM_D&&ADM_D.houses||[]).map(h=>{const f=hasF2(house(h.id)||h);return `<option value="${h.id}" data-f2="${f?1:''}" ${E.houseId===h.id?'selected':''}>${esc(h.name)}${f?'':'（沒有民宿）'}</option>`}).join('');
  openModal(`<h3>🖼️ ${o?'編輯房間':'上傳新房間'}</h3>
    ${o?'':`<label class="mimg" style="display:block;text-align:center"><input type="file" accept="image/*" id="refile" hidden><span id="rel">📷 選一張背景圖（848×1264）</span></label>`}
    <div class="redit" id="redit"><img id="reimg" src="${img||''}" alt="" style="${img?'':'opacity:.2'}"><div class="rebd" id="rebd"><i class="rh"></i><span>軟木板</span></div><div class="refl" id="refl"><i class="fl"></i><i class="fr"></i><span>地板從這裡開始（拉線上下、拉兩端圓點左右）</span></div></div>
    <p class="lead" style="font-size:12px" id="rehint">拉黃色框對準軟木板（右下角圓點調大小）；藍線是毛孩可以走的地板最上緣</p>
    ${fld('rename','名字',`<input id="rename" maxlength="12" value="${esc(E.name)}" placeholder="例如：星空露營房">`)}
    ${fld('retype','類別',`<select id="retype">${ROOM_TYPES.map(([k,n])=>`<option value="${k}" ${E.r===k?'selected':''}>${n}</option>`).join('')}</select>`)}
    <div id="resh" style="display:${E.r==='SH'||E.r==='F2'?'':'none'}">${fld('reprice','價錢（🪙）',`<input id="reprice" type="number" min="0" max="99999" value="${+E.p||1500}">`,'藍線拉到牆和地板交界的地方，展示櫃會站在這條線上')}</div>
    <div id="ref2w" style="display:${E.r==='SH'||E.r==='F2'?'none':''}"><label class="chk"><input type="checkbox" id="ref2" ${E.f2?'checked':''}> 民宿專用（只能放民宿；訂製款只能送給有民宿的家）</label></div><div id="recu" style="display:${E.r==='CU'?'':'none'}">${fld('rehouse','送給哪一家（可以之後再送）',`<select id="rehouse"><option value="">（先不送）</option>${hs}</select>`)}</div>
    ${o?`<label class="chk"><input type="checkbox" id="reoff" ${E.off?'checked':''}> 下架（抽卡、一番賞不會再出現；已經有的人保留）</label>`:''}
    <div class="err" id="reerr"></div><div class="row2 sticky"><button id="reback">← 返回</button><button class="primary" id="resave">${o?'儲存':'上傳'}</button></div>`);
  $('#reback').onclick=rmBack;$('#retype').onchange=e=>{const v=e.target.value;$('#recu').style.display=v==='CU'?'':'none';$('#resh').style.display=v==='SH'||v==='F2'?'':'none';$('#ref2w').style.display=v==='SH'||v==='F2'?'none':''};
  const f2Opts=()=>{const on=$('#ref2').checked;[...$('#rehouse').options].forEach(o=>{if(o.value)o.disabled=on&&!o.dataset.f2});if(on&&$('#rehouse').selectedOptions[0]&&$('#rehouse').selectedOptions[0].disabled)$('#rehouse').value=''};const f2Lab=()=>{const v=$('#retype').value,on=v==='F2'||(v!=='SH'&&$('#ref2').checked);$('#rebd span').textContent=on?'層板位置':'軟木板';$('#rehint').textContent=on?'民宿背景：黃色框拉到空牆上，就是放層板的地方（框高一點會排 2 排）；藍線是毛孩可以走的地板最上緣':'拉黃色框對準軟木板（右下角圓點調大小）；藍線是毛孩可以走的地板最上緣'};   // v2.96
  $('#ref2').onchange=()=>{f2Opts();f2Lab()};f2Opts();f2Lab();$('#retype').addEventListener('change',f2Lab);
  const box=$('#redit'),bd=$('#rebd'),fl=$('#refl'),W=848,H=1264;
  const draw=()=>{const b=E.board;Object.assign(bd.style,{left:b[0]/W*100+'%',top:b[1]/H*100+'%',width:(b[2]-b[0])/W*100+'%',height:(b[3]-b[1])/H*100+'%'});
    Object.assign(fl.style,{top:E.floor.y0/H*100+'%',left:E.floor.t[0]/W*100+'%',width:(E.floor.t[1]-E.floor.t[0])/W*100+'%'})};draw();
  const drag=(el,fn)=>{el.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();const r=box.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY,st=JSON.parse(JSON.stringify(E));
    const mv=e=>{fn((e.clientX-sx)/r.width*W,(e.clientY-sy)/r.height*H,st);draw()},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)}};
  const cl=(v,a,b)=>Math.round(Math.max(a,Math.min(b,v)));
  drag(bd,(dx,dy,st)=>{const w=st.board[2]-st.board[0],h=st.board[3]-st.board[1],x=cl(st.board[0]+dx,0,W-w),y=cl(st.board[1]+dy,0,H-h);E.board=[x,y,x+w,y+h]});
  drag(bd.querySelector('.rh'),(dx,dy,st)=>{E.board=[st.board[0],st.board[1],cl(st.board[2]+dx,st.board[0]+60,W),cl(st.board[3]+dy,st.board[1]+60,H)]});
  drag(fl,(dx,dy,st)=>{E.floor.y0=cl(st.floor.y0+dy,300,1150)});
  drag(fl.querySelector('.fl'),(dx,dy,st)=>{E.floor.t=[cl(st.floor.t[0]+dx,0,st.floor.t[1]-120),st.floor.t[1]]});
  drag(fl.querySelector('.fr'),(dx,dy,st)=>{E.floor.t=[st.floor.t[0],cl(st.floor.t[1]+dx,st.floor.t[0]+120,W)]});
  if($('#refile'))$('#refile').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#rel').textContent='處理中…';try{img=await roomCrop(f);file=1;$('#reimg').src=img;$('#reimg').style.opacity=1;$('#rel').textContent='📷 換一張'}catch(x){$('#rel').textContent='這張圖讀不了，換一張'}};
  $('#resave').onclick=async ev=>{const b=ev.currentTarget,name=$('#rename').value.trim(),r=$('#retype').value;if(!name)return $('#reerr').textContent='幫背景取個名字';if(!img)return $('#reerr').textContent='先選一張背景圖';
    b.disabled=true;try{let url=o?o.img:'';if(file){b.textContent='上傳圖片中…';url=await upImg(img)}b.textContent='儲存中…';
      const res=await adminCall('adminRoomSave',{room:{id:o?o.id:'',name,r,img:url,board:E.board,floor:E.floor,off:$('#reoff')?$('#reoff').checked:false,f2:r==='F2'||(r!=='SH'&&$('#ref2').checked),p:r==='SH'||r==='F2'?Math.max(0,Math.round(+$('#reprice').value||0)):'',houseId:r==='CU'?($('#rehouse').value||E.houseId||''):''}});
      const L=DB.rooms=DB.rooms||[],i=L.findIndex(x=>x.id===res.id);if(i>=0)L[i]=res;else L.push(res);applyRooms();
      const to=r==='CU'&&$('#rehouse').value;if(to&&to!==(o&&o.houseId)){b.textContent='送給那一家…';try{await adminCall('adminGiftHouse',{houseId:to,room:res.id,roomName:name})}catch(x){toast(x.message)}}
      toast(o?'房間改好了':'新房間上架了 🖼️'+(to?'，也送給那一家了':''));rmBack()}catch(x){$('#reerr').textContent=x.message;b.disabled=false;b.textContent=o?'儲存':'上傳'}}}
// ---------- 房子款式 ----------

// ---------- 商店商品 ----------
function itemEditor(o){let img=null;const I=o?Object.assign({},o):{kind:'treat',price:0,fav:'',limited:''};let tier=o?'custom':'normal';
  const tiersHTML=k=>(PRICE_TIERS[k]||[]).map(([id,n,a,b])=>`<button type="button" data-t="${id}" class="${tier===id?'on':''}">${n}<small>🪙${a===b?a:a+'～'+b}</small></button>`).join('')+`<button type="button" data-t="custom" class="${tier==='custom'?'on':''}">✏️ 自己打<small>&nbsp;</small></button>`;
  openModal(`<h3>🛒 ${o?'編輯商品':'上傳新商品'}</h3>
    ${o?'':`<label class="mimg" style="display:block;text-align:center"><input type="file" accept="image/*" id="itfile" hidden><span id="itl">📷 選一張商品圖（透明背景、256×256）</span></label>`}
    <div class="stprev" id="itprev">${o&&o.img?`<img src="${o.img}" alt="">`:''}</div>
    ${fld('itname','名字',`<input id="itname" maxlength="12" value="${esc(I.name||'')}" placeholder="例如：草莓布丁">`)}
    <div class="field"><div class="flabel">種類</div><div class="seg" id="itkind"><button type="button" data-k="treat" class="${I.kind!=='toy'?'on':''}">🍤 零食</button><button type="button" data-k="toy" class="${I.kind==='toy'?'on':''}">🧸 玩具</button></div></div>
    <div id="itpricebox"><div class="field"><div class="flabel">價位</div><div class="tiers" id="ittier">${tiersHTML(I.kind)}</div></div>
      <div id="itcustom" style="display:${tier==='custom'?'':'none'}">${fld('itprice','價格',`<input id="itprice" type="number" min="0" max="9999" value="${+I.price||''}">`)}</div></div>
    <div id="itfavbox" style="display:${I.kind==='toy'?'none':''}"><div class="field"><div class="flabel">誰最愛（可以不選）</div><div class="tiers" id="itfav">${FAV_SPECIES.map(sp=>`<button type="button" data-f="${sp}" class="${FAV_SP(I.fav).includes(sp)?'on':''}">${sp}</button>`).join('')}</div></div></div>
    <label class="chk" id="itlimbox" style="display:${I.kind==='toy'?'':'none'}"><input type="checkbox" id="itlim" ${I.limited?'checked':''}> 限定玩具（商店不賣，只從卡包、一番賞出現）</label>
    ${o?`<label class="chk"><input type="checkbox" id="itoff" ${o.off?'checked':''}> 下架（商店不賣了；已經買的人保留）</label>`:''}
    <div class="err" id="iterr"></div><div class="row2 sticky"><button id="itback">← 後台</button><button class="primary" id="itsave">${o?'儲存':'上架'}</button></div>`);
  $('#itback').onclick=adminSheet;
  const bindT=()=>{$('#ittier').onclick=e=>{const b=e.target.closest('button');if(!b)return;tier=b.dataset.t;$('#ittier').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('#itcustom').style.display=tier==='custom'?'':'none'}};bindT();
  $('#itkind').onclick=e=>{const b=e.target.closest('button');if(!b)return;I.kind=b.dataset.k;$('#itkind').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));if(tier!=='custom')tier='normal';$('#ittier').innerHTML=tiersHTML(I.kind);bindT();
    $('#itfavbox').style.display=I.kind==='toy'?'none':'';$('#itlimbox').style.display=I.kind==='toy'?'':'none'};
  $('#itfav').onclick=e=>{const b=e.target.closest('button');if(b)b.classList.toggle('on')};
  if($('#itfile'))$('#itfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#itl').textContent='去背中…';try{img=canvasUrl(fitSq(chromaCut(await fileImg(f),800),256,false));$('#itprev').innerHTML=`<img src="${img}" alt="">`;$('#itl').textContent='📷 換一張'}catch(x){$('#itl').textContent='這張圖讀不了，換一張'}};
  $('#itsave').onclick=async ev=>{const b=ev.currentTarget,name=$('#itname').value.trim();if(!name)return $('#iterr').textContent='幫商品取個名字';if(!o&&!img)return $('#iterr').textContent='先選一張商品圖';
    const lim=I.kind==='toy'&&$('#itlim').checked,price=lim?0:tier==='custom'?Math.max(0,Math.round(+$('#itprice').value||0)):tierPrice(I.kind,tier);if(!lim&&!price)return $('#iterr').textContent='價格要大於 0';
    const fav=[...$('#itfav').querySelectorAll('.on')].map(x=>x.dataset.f).join('、');
    b.disabled=true;try{let url=null;if(img){b.textContent='上傳圖片中…';url=await upImg(img)}b.textContent='儲存中…';
      await adminCall('adminCatSave',{kind:'item',obj:{id:o?o.id:'',name,kind:I.kind,price,fav:I.kind==='toy'?'':fav,limited:lim,img:url,off:$('#itoff')?$('#itoff').checked:false}});
      await loadCatalog();toast(o?'商品改好了':`新商品上架了 🛒${lim?'（限定）':'，價格 🪙'+price}`);adminSheet()}catch(x){$('#iterr').textContent=x.message;b.disabled=false;b.textContent=o?'儲存':'上架'}}}
function adminPlayerSheet(p){
  openModal(`<h3>👑 ${esc(p.nick)}</h3><p class="lead">${p.house?esc(p.house):'沒有家'}・Lv.${p.lv}<br>${p.pushSt?PUSHLBL[p.pushSt]||'':'❔ 通知：還沒回報（還沒用新版打開過）'}${p.pushAt?`<small>（${ago(+p.pushAt)}回報）</small>`:''}</p>
    <div class="sec adm"><h4>🪙 金幣</h4><p class="lead">現在 ${p.coins}。改了之後，他下次打開 App 就會變成新的數字</p><div class="row2"><input id="apc" type="number" min="0" value="${+p.coins||0}"><button id="apcb">設定</button></div></div>
    <div class="sec adm"><h4>🔑 轉移碼</h4><p class="lead">現在是 <b class="code">${esc(p.code||'—')}</b>，改掉後舊的立刻失效</p><input id="apk" maxlength="12" placeholder="新的轉移碼（6～12 個英文和數字）" autocapitalize="characters"><div class="row2"><button id="apkb">改成這個</button><button id="apkr">🎲 重新產生</button></div></div>
    <div class="sec adm"><h4>🔢 換機碼</h4><p class="lead">現在是 <b class="code">${esc(p.pin||'—')}</b>（加入現有家庭、點自己名字時要打）</p><div class="row2"><button id="appr">🎲 重新產生</button></div></div>
    <div class="sec adm"><h4>🔗 合併帳號</h4><p class="lead">同一個人有兩個帳號時，把另一個併進「${esc(p.nick)}」。金幣、抽卡券、等級、背包取多的，另一個帳號會刪掉</p>
      <div class="row2"><select id="apmg"><option value="">選要併進來的帳號</option>${((ADM_D&&ADM_D.players)||[]).filter(x=>x.id!==p.id).map(x=>`<option value="${x.id}">${esc(x.nick)}（${x.house?esc(x.house):'沒有家'}・Lv${x.lv}）</option>`).join('')}</select><button id="apmgb" class="danger">合併</button></div></div>
    <div class="row2"><button id="apback">← 島主後台</button></div>`);
  $('#apback').onclick=adminSheet;
  $('#appr').onclick=async e=>{if(!armBtn(e.target,'確定重新產生？'))return;try{const r=await adminCall('adminSetPin',{playerId:p.id});p.pin=r.pin;toast('新的換機碼：'+r.pin);adminPlayerSheet(p)}catch(x){toast(x.message)}};
  $('#apmgb').onclick=async e=>{const id=$('#apmg').value;if(!id)return toast('先選要併進來的帳號');if(!armBtn(e.target,'確定合併？另一個會刪掉'))return;try{await adminCall('adminMergePlayers',{keepId:p.id,dropId:id});toast('合併好了 🔗');adminSheet()}catch(x){toast(x.message)}};
  $('#apcb').onclick=async()=>{const v=Math.max(0,Math.round(+$('#apc').value||0));try{await adminCall('adminSetCoins',{id:p.id,coins:v});p.coins=v;toast(`${p.nick} 的金幣設定成 ${v} 了`);adminSheet()}catch(e){toast(e.message)}};
  const setc=async code=>{try{const r=await adminCall('adminSetCode',{id:p.id,code});try{await navigator.clipboard.writeText(r.code)}catch(e){}toast('新的轉移碼 '+r.code+' 已複製');adminSheet()}catch(e){toast(e.message)}};
  $('#apkb').onclick=()=>{const v=$('#apk').value.trim().toUpperCase().replace(/^MH-?/,'');if(!v)return toast('先輸入新的轉移碼');setc(v)};
  $('#apkr').onclick=e=>{if(!armBtn(e.target,'確定重新產生？'))return;setc('')};
}
// ---------- 👑 島主禮物：🔔 通知＋跳出提醒（v1.52） ----------
function myGiftsUnopened(){const h=myHouse();if(!h||!DB.me)return [];return (h.gifts||[]).filter(g=>!GONEGIFT[g.id]&&(g.admin?!(g.opened||[]).length&&!CLAIMED['g:'+g.id+':'+DB.me.id]:true))}
let agPoll=null;
function checkAdminGifts(){const L=myGiftsUnopened().filter(g=>g.admin);if(!L.length)return;let seen=[];try{seen=JSON.parse(localStorage.getItem('mhd_agseen')||'[]')}catch(e){}
  const nw=L.filter(g=>!seen.includes(g.id));if(!nw.length||agPoll)return;let tries=0;
  agPoll=setInterval(()=>{if(++tries>50){clearInterval(agPoll);agPoll=null;return}if(!$('#modal').classList.contains('hidden')||document.querySelector('.gacha')||(home&&home.id===myHouse().id&&!$('#home').classList.contains('hidden')))return;
    clearInterval(agPoll);agPoll=null;try{localStorage.setItem('mhd_agseen',JSON.stringify(seen.concat(nw.map(g=>g.id)).slice(-50)))}catch(e){}
    const g=nw[nw.length-1];sfx&&sfx('gift');
    openModal(`<div style="text-align:center"><div class="giftopen"><span class="ii huge"><img src="assets/ui/gift_admin.webp" alt="" onerror="this.onerror=null;this.src='assets/icon/gift.webp'"></span></div><h3>👑 島主送禮物來了！</h3>${g.msg?`<p class="lead">「${esc(g.msg)}」</p>`:''}<p class="lead">${nw.length>1?`你家收到 ${nw.length} 份島主禮物，`:''}禮物盒放在你家地上，回家點一下就能拆</p></div><div class="row2"><button data-close>等一下</button><button class="primary" id="aggo">🏠 回家拆禮物</button></div>`);
    $('#aggo').onclick=()=>{closeModal();openHome(myHouse().id)}},1000)}

