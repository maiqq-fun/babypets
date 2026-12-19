// 毛很多｜毛毛公園大地圖・找東西
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🌳 毛毛公園大地圖・找東西（v3.48） =================
// 地圖 2135×2472（6 塊拼起來），3 欄 × 2 排 6 區，照 ord 的順序解鎖。原本的家畫面（#floor，848×1264）當成一個框，放在地圖左上（fx,fy），毛孩、打工、委託失物照舊在裡面。
// 旅客、小動物、大家的毛孩、要找的東西畫在 .pkl（地圖座標）。進度存在 DB.game.pk（不用改後端）。
const PKM={W:2135,H:2472,C:24,img:'assets/park/park_map.webp?v=2',cols:[0,1050,1600,2135],rows:[0,1420,2472],ord:[[0,0],[1,0],[0,1],[1,1],[2,0],[2,1]],fx:345,fy:548,k:.5,TH:[30,20,10,40,60],CAP:12,MAXON:6,SLOT:3*3600e3};
const PKG_HEX=['0000000000000000000000','0000000000000000000000','0000000000000000000000','0000000000000000000000','0000000000000000000000','0000000000000000000000','0000000000000000000000','0000000000000000000000','0000000000000000000000','0000000000000000000000','0000000000000000000000','0003000000000000000000','0006000000000000000000','0006000000000000000000','0002000000000000000000','0003001000000000000000','0083001c00000000000000','03a1001c00000000000000','03e1800c00000000000000','00f3000bd8000000000000','007f000ff8000000002000','003e000df800000000e000','001e000660000bf000c000','000e000cc0007fc003e000','03ce001c80003f0003c000','007e100c00007e00010000','01f9f3e700007c00000000','00f9ffe700003800000000','0049bf3700001c00020000','000c3f0700080000060000','000c1f0480080000020000','00080e04c018000003e780','00080207e03e0000038f00','00006183003c00000303f0','0001e1c3003c0000030180','000b8063003c0000070300','001f0033003c00001c0600','001f001a003e00001c0400','00370018007e0100080000','00630011804407d8000000','00e38039e00007b0000000','0027c0f9dd000330000000','0031ffe3ffc003f0020000','0020ffc1ff0003f0020000','00203f01ff0003f8070000','00403f00fa0003bc03c000','1fe17f81f800079c00f000','0ff9f3c3c0000700007000','077fc09f00000000007800','0379000300000800003a00','00f0000300000c00003e00','0012000000000400203f00','00023f000000c700207400','000e7f800000c78060f800','00067f800001ffc0e0f000','00067f8000001ff3e78000','0002168000000fff3f8000','00007f80000007f81e8000','00003f80000003f00e0000','00003fc0000003f18e0000','0000f9e0000001fde70000','00fffbc000000040ff8000','0033e1f0000000c0028000','0030f7b800000080078000','00111ec0000000000c0000','00071cf000000000380000','0001fbc000000000180000','00007fd80000000f100000','00001df00000003b800000','00001cc00000003f800000','0000388000000020000000','0000078000000000000000','00000c0000000000000000','0000300000000000000000','00003e0000000030010000','00002e0000000073818000','00003c000000003fff8000','0000fc000000001fdf0000','000070000000000b9fc1e0','000078000000000fb800f0','000f700000000007b803e0','000790000000000ff80780','0007f00000000003f80300','0006500000000001a00000','0007c00000000f80200000','0007e00000001f80660000','0027e00000381f002b0000','016730000078bc001d8000','01fdfc000018f80007c000','03881e000009b000030000','03801f000019f000000000','00073f000039bc00000000','00013fe000381800000000','00011ff0001007ff800000','00030ff800001ffe000000','00071ff000000ffe000000','001f3e1000000878000000','0004360c00001030000000','000073be0003700000a000','00001e7c0003e00002e000','00003e780007c0001fc000','00003ee0000f00000fc000','0000ff80000700000f8000'];
let PKGRID=null,PKCELL=null;
function pkGrid(){if(PKGRID)return PKGRID;PKGRID=PKG_HEX.map(r=>{const a=[];for(const ch of r){const v=parseInt(ch,16);for(let b=3;b>=0;b--)a.push((v>>b)&1)}return a});
  const C=PKM.C,G=PKGRID,L=[];G.forEach((r,y)=>r.forEach((v,x)=>{if(!v)return;const edge=!(G[y-1]||[])[x]||!(G[y+1]||[])[x]||!r[x-1]||!r[x+1];L.push({x:x*C+C/2,y:y*C+C/2,e:edge,z:pkZoneOf(x*C+C/2,y*C+C/2)})}));PKCELL=L;return G}
function pkZoneOf(x,y){const c=x<PKM.cols[1]?0:x<PKM.cols[2]?1:2,r=y<PKM.rows[1]?0:1;return PKM.ord.findIndex(o=>o[0]===c&&o[1]===r)}
const pkZR=i=>{const o=PKM.ord[i];return [PKM.cols[o[0]],PKM.rows[o[1]],PKM.cols[o[0]+1],PKM.rows[o[1]+1]]};
function pkBox(u){let b=[1e9,1e9,0,0];for(let i=0;i<u;i++){const r=pkZR(i);b=[Math.min(b[0],r[0]),Math.min(b[1],r[1]),Math.max(b[2],r[2]),Math.max(b[3],r[3])]}return b}
function pkS(){const g=DB.game;let s=g.pk;if(!s||typeof s!=='object')s=g.pk={n:0,u:1,c:0,day:'',dn:0,sl:0,it:[],L:[],q:0};['it','L'].forEach(k=>{if(!Array.isArray(s[k]))s[k]=[]});s.u=Math.max(1,Math.min(6,+s.u||1));return s}
const pkRnd=(seed)=>{let n=0;return ()=>hash01(seed+':'+(n++))};
const pkCells=(u,edge)=>{pkGrid();return PKCELL.filter(c=>c.z>=0&&c.z<u&&(!edge||c.e))};
// 可以找的東西：委託失物＋小玩具
let PKPOOL=null;
function pkPool(){if(PKPOOL)return PKPOOL;PKPOOL=Object.keys(Q_LOST).map(k=>'q:'+k).concat(Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return it.kind==='toy'&&(['toy','food','hobby','daily','cup'].includes(it.cat)||it.fd0)&&!it.limited&&!it.honor&&!/^(xm_|qfig|qcert|qpc|tw)/.test(id)}).map(id=>'t:'+id));return PKPOOL}
function pkInfo(k){if(/^g:/.test(k)){const g=GUESTS[+k.slice(2)]||{};return {img:g.img,name:g.n||'旅客',g:1}}if(/^q:/.test(k)){const q=k.slice(2);return {img:'assets/quest/q_'+q+'.webp',name:Q_LOST[q]||'失物',sz:1}}
  const id=k.slice(2),it=ITEMS[id]||{};return {img:it.img||'assets/item/'+id+'.webp',name:it.name||'玩具',sz:it.sz||1}}
// 現在公園裡的旅客（每人一個，人數跟著解鎖的區域變多）
function pkGuests(){const P=guestPlan(),u=pkS().u,n=Math.min(7+(u-1)*3,24);return questParkExtra().concat(qGiverFirst(P.park)).filter(g=>!scamHide(g)&&!qHideT(g)).slice(0,n)}
function pkNewList(s){const R=pkRnd('pkL'+(DB.me&&DB.me.id)+':'+s.q);s.q=(+s.q||0)+1;const pool=pkPool(),L=[],m=3+(R()<.5?1:0),used=new Set();
  const busy=qBusy(),gs=pkGuests().filter(g=>!busy.has(g.i));
  if(gs.length&&R()<.35){const g=gs[Math.floor(R()*gs.length)];L.push({k:'g:'+g.i,n:1,g:0})}
  while(L.length<m){const k=pool[Math.floor(R()*pool.length)];if(used.has(k))continue;used.add(k);const r=R();L.push({k,n:r<.3?1:r<.6?2:r<.85?3:4,g:0})}
  s.L=L}
const pkLeft=e=>Math.max(0,e.n-e.g);
function pkSpawn(s,slot){const R=pkRnd('pkS'+(DB.me&&DB.me.id)+':'+slot);let n=2+Math.floor(R()*3);n=Math.min(n,PKM.MAXON-s.it.length,PKM.CAP-s.dn-s.it.length);if(n<=0)return;
  const bag=[];s.L.forEach(e=>{if(/^g:/.test(e.k))return;const k=pkLeft(e)-s.it.filter(t=>t.k===e.k).length;for(let i=0;i<k;i++)bag.push(e.k)});
  const cells=pkCells(s.u,1);if(!cells.length)return;
  for(let j=0;j<n&&bag.length;j++){const k=bag.splice(Math.floor(R()*bag.length),1)[0];let best=null,bd=-1;
    for(let t=0;t<14;t++){const c=cells[Math.floor(R()*cells.length)],d=s.it.length?Math.min(...s.it.map(o=>Math.hypot(o.x-c.x,o.y-c.y))):999;if(d>bd){bd=d;best=c}if(d>260)break}
    s.it.push({id:slot+'_'+j,k,x:Math.round(best.x+(R()-.5)*14),y:Math.round(best.y+(R()-.5)*10)})}}
function pkTick(){if(!DB.me||!DB.game)return false;const s=pkS(),d=todayTW();let ch=false;if(s.day!==d){s.day=d;s.dn=0;ch=true}
  if(!s.L.length||s.L.every(e=>!pkLeft(e))){pkNewList(s);ch=true}
  // 要找的旅客不在公園了就換一位
  s.L.forEach(e=>{if(/^g:/.test(e.k)&&pkLeft(e)){const here=pkGuests();if(!here.some(g=>'g:'+g.i===e.k)){const busy=qBusy(),c=here.filter(g=>!busy.has(g.i)&&!s.L.some(x=>x.k==='g:'+g.i));if(c.length){e.k='g:'+c[Math.floor(Math.random()*c.length)].i;ch=true}}}});
  const cur=Math.floor((Date.now()+8*3600e3)/PKM.SLOT);if(!s.sl||s.sl<cur-2)s.sl=cur-2;
  for(let k=s.sl+1;k<=cur;k++){pkSpawn(s,k);s.sl=k;ch=true}
  // v5.12：放了 6 小時（2 格）還沒被找到的東西換個地方，免得卡在找不到的角落
  {const cells=pkCells(s.u,1);if(cells.length)s.it.forEach(t=>{const at=+t.at||parseInt(t.id)||cur;if(cur-at<2)return;const R=pkRnd('pkM'+t.id+':'+cur),c=cells[Math.floor(R()*cells.length)];t.x=Math.round(c.x+(R()-.5)*14);t.y=Math.round(c.y+(R()-.5)*10);t.at=cur;t.id=String(t.id).split('~')[0]+'~'+cur;ch=true})}
  if(ch)save();return ch}
// ---- 畫面 ----
const PKV={z:0,sig:''};
// 第 9 批：新公園試做版（只有島主看得到），用到才載入 js/park2.js
let pk2Ld=0;function pk2Open(){if(window.PK2)return PK2.open();if(pk2Ld)return;pk2Ld=1;const sc=document.createElement('script');sc.src='js/park2.js?v=935';sc.onload=()=>PK2.open();sc.onerror=()=>{pk2Ld=0;sc.remove();toast('新公園載不出來，再試一次')};document.body.appendChild(sc)}
function pkOn(h){const home_=$('#home');pkTick();
  if(!$('#pkv')){home_.classList.add('pkmode');const v=document.createElement('div');v.id='pkv';v.className='pkv';v.innerHTML='<div class="pkw"><div class="pki"><img class="pkmap" src="'+(XMS()?'assets/park/park_map_snow.webp?v=2':PKM.img)+'" alt="" draggable="false"><div class="pkl"></div></div></div>';
    $('#roombg').after(v);const f=$('#floor');v.querySelector('.pki').appendChild(f);
    Object.assign(f.style,{left:(PKM.fx/PKM.W*100)+'%',top:(PKM.fy/PKM.H*100)+'%',width:(RW*PKM.k/PKM.W*100)+'%',height:(RH*PKM.k/PKM.H*100)+'%'});
    const ui=document.createElement('div');ui.id='pkui';ui.className='pkui noic';home_.appendChild(ui);
    const zm=document.createElement('div');zm.id='pkzm';zm.className='pkzm noic';zm.innerHTML='<button data-z="1.25" aria-label="放大">＋</button><button data-z="0.8" aria-label="縮小">－</button>';home_.appendChild(zm);
    zm.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();const r=v.getBoundingClientRect();pkZoom(PKV.z*+b.dataset.z,r.width/2,r.height/2)});
    pkPinch(v);PKV.z=0;PKV.vw=0;PKV.sig='';pkLayout(1);pkPeople();pkDecoys();xmParkDeco();pkVeg();pkSnow();
    if(adminPw()){const b=document.createElement('button');b.id='pk2b';b.className='pk2b noic';b.textContent='新公園（島主）';b.onclick=e=>{e.stopPropagation();pk2Open()};home_.appendChild(b)}}
  else pkLayout();
  pkItems();pkUI()}
function pkOff(){const v=$('#pkv');if(!v)return;const f=$('#floor');f.removeAttribute('style');$('#emptyhome').before(f);v.remove();['#pkui','#pkzm','#pksnow','#pk2b'].forEach(s=>{const e=$(s);if(e)e.remove()});$('#home').classList.remove('pkmode')}
function pkZmin(){const v=$('#pkv'),b=pkBox(pkS().u);return Math.max(v.clientWidth/(b[2]-b[0]),v.clientHeight/(b[3]-b[1]))}
function pkLayout(first){const v=$('#pkv');if(!v)return;const s=pkS(),b=pkBox(s.u),w=v.querySelector('.pkw'),i=v.querySelector('.pki');
  if(!v.clientWidth||!v.clientHeight)return;PKV.vw=v.clientWidth;PKV.vh=v.clientHeight;if(!PKV.z){PKV.z=Math.max(pkZmin(),v.clientWidth/600)}PKV.z=Math.max(pkZmin(),Math.min(1.3,PKV.z));const z=PKV.z;
  Object.assign(w.style,{width:(b[2]-b[0])*z+'px',height:(b[3]-b[1])*z+'px'});Object.assign(i.style,{left:-b[0]*z+'px',top:-b[1]*z+'px',width:PKM.W*z+'px',height:PKM.H*z+'px'});
  const sig=s.u+'';if(PKV.sig!==sig){PKV.sig=sig;i.querySelectorAll('.pkmist').forEach(e=>e.remove());
    for(let k=s.u;k<6;k++){const r=pkZR(k);if(r[0]<b[0]||r[1]<b[1]||r[2]>b[2]||r[3]>b[3])continue;const m=document.createElement('div');m.className='pkmist';m.dataset.z=k;
      Object.assign(m.style,{left:(r[0]-40)/PKM.W*100+'%',top:(r[1]-40)/PKM.H*100+'%',width:(r[2]-r[0]+80)/PKM.W*100+'%',height:(r[3]-r[1]+80)/PKM.H*100+'%'});i.appendChild(m)}}
  if(first){v.scrollLeft=Math.max(0,(560-b[0])*z-v.clientWidth/2);v.scrollTop=Math.max(0,(900-b[1])*z-v.clientHeight/2)}}
function pkZoom(nz,cx,cy){const v=$('#pkv');if(!v)return;const oz=PKV.z;nz=Math.max(pkZmin(),Math.min(1.3,nz));if(Math.abs(nz-oz)<1e-4)return;
  const mx=(v.scrollLeft+cx)/oz,my=(v.scrollTop+cy)/oz;PKV.z=nz;pkLayout();v.scrollLeft=mx*nz-cx;v.scrollTop=my*nz-cy}
function pkPinch(v){let P=null;const d=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  v.addEventListener('touchstart',e=>{if(e.touches.length===2){const r=v.getBoundingClientRect();P={d:d(e.touches),z:PKV.z,cx:(e.touches[0].clientX+e.touches[1].clientX)/2-r.left,cy:(e.touches[0].clientY+e.touches[1].clientY)/2-r.top}}},{passive:true});
  v.addEventListener('touchmove',e=>{if(P&&e.touches.length===2){e.preventDefault();pkZoom(P.z*d(e.touches)/P.d,P.cx,P.cy)}},{passive:false});
  v.addEventListener('touchend',e=>{if(e.touches.length<2)P=null},{passive:true});
  v.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const r=v.getBoundingClientRect();pkZoom(PKV.z*(e.deltaY<0?1.1:.9),e.clientX-r.left,e.clientY-r.top)},{passive:false})}
const pkPct=(x,y)=>({left:x/PKM.W*100+'%',top:y/PKM.H*100+'%'});
function pkWalker(img,x,y,h,cls,onTap){const el=document.createElement('button');el.className='staff walker noic '+cls;el.innerHTML='<img src="'+img+'" alt="" draggable="false">';
  Object.assign(el.style,pkPct(x,y),{height:h/PKM.H*100+'%',zIndex:Math.round(y)});el._x=x;el._y=y;el.onclick=e=>{e.stopPropagation();onTap&&onTap(el)};$('#pkv .pkl').appendChild(el);return el}
const PK_ANI={dovew:40,doveg:40,squir:46,duck:40,goose:64,spar:28,bun:44,hog:40};
// 旅客、小動物、大家的毛孩（照區域撒在走得到的地方）
function pkPeople(){const L=$('#pkv .pkl');if(!L)return;L.querySelectorAll('.pkg').forEach(e=>e.remove());const s=pkS(),cells=pkCells(s.u),R=pkRnd('pkP'+Math.floor(Date.now()/HOUR));if(!cells.length)return;
  const spot=()=>{const c=cells[Math.floor(R()*cells.length)];return {x:c.x+(R()-.5)*20,y:c.y+(R()-.5)*16}};
  pkGuests().forEach(g=>{const p=spot(),el=pkWalker(g.img,p.x,p.y,120*(g.sc||1),'pkg pkgu',e=>{if(pkFindG(g,e))return;guestTalk(g,'park',e)});el._gi=g.i;qMark(el,g.i);el._rest=Date.now()+Math.random()*3000});
  const sp=Object.keys(PK_ANI),na=Math.min(20,6+(s.u-1)*3);
  for(let i=0;i<na;){const k=sp[Math.floor(R()*sp.length)],p=spot(),grp=/dove|spar/.test(k)?2+Math.floor(R()*2):1;
    for(let j=0;j<grp&&i<na;j++,i++){const q={x:p.x+(j?(R()-.5)*90:0),y:p.y+(j?(R()-.5)*40:0)},el=pkWalker('assets/park/an_'+k+'_'+(R()<.5?'idle':'eat')+'.webp',q.x,q.y,PK_ANI[k]*(.9+R()*.2),'pkg pkan',e=>{sfx('tap');e.classList.add('hop');setTimeout(()=>e.classList.remove('hop'),500)});el._an=k;el._rest=Date.now()+Math.random()*5000;if(R()<.5)el.classList.add('flip')}}
  const mine=new Set(home?home.pets.map(r=>r.id):[]),hr=Math.floor(Date.now()/HOUR),ps=(DB.pets||[]).filter(p=>!mine.has(p.id)&&!jobNow(p.id)&&!outAt(p.id)).sort((a,b)=>hash01(hr+'pp'+a.id)-hash01(hr+'pp'+b.id)).slice(0,Math.min(8,2+s.u));
  ps.forEach(p=>{const q=spot(),hh=house(p.houseId),el=pkWalker(petBody(p),q.x,q.y,90,'pkg pkpet',e=>{sfx('pat');sayOn(e,(hh?hh.name+'的 ':'')+p.name+'：出來散步～')});el._rest=Date.now()+Math.random()*4000});
  PKV.gsig=guestPlan().sig}
// v8.31：公園也有菜叔和他的蔬果車：點車＝賣菜；點菜叔＝頭上跳 買種子／賣菜／今日任務；菜叔在車子附近走來走去
const PK_VEG={cart:[178,662,196],home:[290,650],r:230};
function pkVeg(){const L=$('#pkv .pkl');if(!L||L.querySelector('.pkcart'))return;const [cx,cy,cw]=PK_VEG.cart;
  const c=document.createElement('button');c.className='pkcart noic';c.innerHTML='<img src="assets/shop2/shop_veg.webp" alt="" draggable="false">';Object.assign(c.style,pkPct(cx,cy),{width:cw/PKM.W*100+'%',zIndex:Math.round(cy)});c.onclick=e=>{e.stopPropagation();sfx('tap');vegSheet('crop')};L.appendChild(c);
  const v=pkWalker('assets/shop2/npc_veg_stand.webp',PK_VEG.home[0],PK_VEG.home[1],150,'pkveg',el=>pkVegMenu(el));v.insertAdjacentHTML('beforeend','<span class="pkvn">菜叔</span>');v._rest=Date.now()+2500;for(let i=1;i<5;i++)new Image().src='assets/shop2/npc_veg_walk'+i+'.webp';
  clearInterval(PKV.vt);let f=0;PKV.vt=setInterval(()=>{if(!v.isConnected)return clearInterval(PKV.vt);const im=v.querySelector('img');if(v.classList.contains('walking')){f=f%4+1;im.src='assets/shop2/npc_veg_walk'+f+'.webp'}else if(f){f=0;im.src='assets/shop2/npc_veg_stand.webp'}},166)}
function pkVegWalk(el,cells,now){if(el._busy||now<(el._rest||0)||$('#pkvm'))return;const [hx,hy]=PK_VEG.home,C=cells.filter(q=>Math.hypot(q.x-hx,q.y-hy)<PK_VEG.r&&Math.hypot(q.x-PK_VEG.cart[0],q.y-PK_VEG.cart[1])>70);if(!C.length){el._rest=now+3000;return}
  const c=C[Math.floor(Math.random()*C.length)],tx=c.x,ty=c.y,d=Math.hypot(tx-el._x,ty-el._y);if(d<30){el._rest=now+2000;return}const dur=d/45;el._busy=1;el.classList.toggle('flip',tx<el._x);el.classList.add('walking');el.style.zIndex=Math.round(Math.max(el._y,ty));el.style.transition='left '+dur+'s linear,top '+dur+'s linear';Object.assign(el.style,pkPct(tx,ty));el._x=tx;el._y=ty;
  setTimeout(()=>{el._busy=0;el.classList.remove('walking');el.style.zIndex=Math.round(ty);el._rest=Date.now()+3000+Math.random()*6000;if(Math.random()<.3&&!$('#pkvm'))sayOn(el,VEG_SAY[Math.floor(Math.random()*VEG_SAY.length)])},dur*1000)}
function pkVegMenu(el){sfx('tap');const v=$('#pkv');if(!v)return;$('#pkvm')&&$('#pkvm').remove();el._rest=Date.now()+9000;const r=el.getBoundingClientRect(),R=v.getBoundingClientRect(),m=document.createElement('div');m.id='pkvm';m.className='pkvm noic';
  m.innerHTML='<button data-t="seed"><img src="assets/item/seed_tomato.webp" alt="">買種子</button><button data-t="crop"><img src="assets/icon/vegsell.webp" alt="">賣菜</button><button data-t="quest"><img src="assets/icon/tasks.webp?v=622" alt="">今日任務</button>';
  Object.assign(m.style,{left:(r.left+r.width/2-R.left+v.scrollLeft)+'px',top:(r.top-R.top+v.scrollTop)+'px'});m.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();m.remove();vegSheet(b.dataset.t)});v.appendChild(m);
  const off=e=>{if(m.contains(e.target))return;m.remove();document.removeEventListener('pointerdown',off,true)};setTimeout(()=>document.addEventListener('pointerdown',off,true),0);setTimeout(()=>{if(m.isConnected)m.remove()},7000)}
// 混淆用的小東西（不能點），每天換
function pkDecoys(){const L=$('#pkv .pkl');if(!L)return;L.querySelectorAll('.pkdec').forEach(e=>e.remove());const s=pkS(),cells=pkCells(s.u,1),R=pkRnd('pkD'+todayTW()+s.u),pool=pkPool(),want=new Set(s.L.map(e=>e.k));PKV.dsig=[...want].join(',');if(!cells.length)return;
  const n=6+s.u*3;for(let i=0;i<n;i++){const k=pool[Math.floor(R()*pool.length)];if(want.has(k))continue;const c=cells[Math.floor(R()*cells.length)],f=pkInfo(k),el=document.createElement('div');el.className='pkit pkdec';el.innerHTML='<img src="'+f.img+'" alt="" draggable="false">';
    Object.assign(el.style,pkPct(c.x,c.y),{height:46*Math.min(1.2,f.sz||1)/PKM.H*100+'%',zIndex:Math.round(c.y)-2});L.appendChild(el)}}
function pkItems(){const L=$('#pkv .pkl');if(!L)return;const s=pkS(),have=new Set(s.it.map(t=>t.id));L.querySelectorAll('.pkit:not(.pkdec)').forEach(e=>{if(!have.has(e.dataset.id))e.remove()});
  s.it.forEach(t=>{if(L.querySelector('.pkit[data-id="'+t.id+'"]'))return;const f=pkInfo(t.k),el=document.createElement('button');el.className='pkit noic';el.dataset.id=t.id;el.setAttribute('aria-label',f.name);el.innerHTML='<img src="'+f.img+'" alt="" draggable="false">';
    Object.assign(el.style,pkPct(t.x,t.y),{height:48*Math.min(1.2,f.sz||1)/PKM.H*100+'%',zIndex:Math.round(t.y)-1});el.onclick=e=>{e.stopPropagation();pkFound(t,el)};L.appendChild(el)});
  if(PKV.dsig!==s.L.map(e=>e.k).join(','))pkDecoys()}
function pkFound(t,el){const s=pkS(),e=s.L.find(x=>x.k===t.k);s.it=s.it.filter(x=>x.id!==t.id);if(e&&pkLeft(e))e.g++;sfx('coin');el.onclick=null;el.classList.add('got');setTimeout(()=>el.remove(),650);pkPlus(t.x,t.y-50);pkCount(s)}
function pkFindG(g,el){const s=pkS(),e=s.L.find(x=>x.k==='g:'+g.i&&pkLeft(x));if(!e)return false;e.g++;sfx('coin');sayOn(el,'被你找到了！');pkPlus(el._x,el._y-130);pkCount(s);return true}
function pkPlus(x,y){const L=$('#pkv .pkl');if(!L)return;const p=document.createElement('div');p.className='pkplus';p.textContent='+1';Object.assign(p.style,pkPct(x,y),{zIndex:5000});L.appendChild(p);setTimeout(()=>p.remove(),900)}
function pkCount(s){s.n=(+s.n||0)+1;s.dn=(+s.dn||0)+1;let un=-1;if(s.u<6){s.c=(+s.c||0)+1;if(s.c>=PKM.TH[s.u-1]){un=s.u;s.u++;s.c=0}}
  if(s.L.every(e=>!pkLeft(e)))pkNewList(s);save();pkUI();if(un>=0)pkUnlock(un)}
function pkUnlock(k){setTimeout(()=>{XTSY=0;xtSync()},2500);const v=$('#pkv');if(!v)return;sfx('levelup');const m=v.querySelector('.pkmist[data-z="'+k+'"]');if(m){m.classList.add('off');setTimeout(()=>{PKV.sig='';pkLayout()},1300)}else{PKV.sig='';pkLayout()}
  const r=pkZR(k),sp=document.createElement('div');sp.className='pkspark';Object.assign(sp.style,pkPct((r[0]+r[2])/2,(r[1]+r[3])/2),{zIndex:6000});v.querySelector('.pkl').appendChild(sp);setTimeout(()=>sp.remove(),2200);
  setTimeout(()=>{pkPeople();pkDecoys();toast('公園好像變大了，可以往旁邊逛逛')},1400)}
// 角落的小提示（不顯眼，點開才看清單）
let PKOPEN=false;
function pkUI(){const ui=$('#pkui');if(!ui)return;const s=pkS(),L=s.L.filter(e=>pkLeft(e));
  const row=e=>{const i=pkInfo(e.k);return '<div class="pkr'+(pkLeft(e)?'':' ok')+'"><img src="'+i.img+'" alt=""><span>'+esc(i.name)+'</span><b>'+(i.g?(e.g?'找到了':'找人'):e.g+'/'+e.n)+'</b></div>'};
  const head='<span>公園探索（'+(s.u<6?s.c+'/'+PKM.TH[s.u-1]:s.n)+'）</span>',none=!s.it.length&&!L.some(e=>/^g:/.test(e.k));
  ui.innerHTML='<button class="pkh">'+head+'</button>'+(PKOPEN?'<div class="pkp">'+s.L.map(row).join('')+(none?'<div class="pkn">'+(s.dn>=PKM.CAP?'今天的東西都找到了':'晚點再來看看')+'</div>':'')+'</div>':'');
  ui.classList.toggle('open',PKOPEN);ui.querySelector('.pkh').onclick=e=>{e.stopPropagation();PKOPEN=!PKOPEN;pkUI()}}
// 走路：慢慢走、走完停一陣子（跟原本公園一樣快）；小動物走一小段，停下來吃東西或東張西望
function pkWander(){const v=$('#pkv');if(!v)return;const s=pkS(),cells=pkCells(s.u);if(!cells.length)return;const now=Date.now();{const vg=v.querySelector('.pkveg');if(vg)pkVegWalk(vg,cells,now)}
  v.querySelectorAll('.pkg').forEach(el=>{if(el._busy||now<(el._rest||0))return;const an=el._an,rad=an?110:260;let c=null;
    for(let t=0;t<24;t++){const q=cells[Math.floor(Math.random()*cells.length)];if(Math.hypot(q.x-el._x,q.y-el._y)<rad){c=q;break}}
    if(!c){el._rest=now+1500;return}const tx=c.x+(Math.random()-.5)*20,ty=c.y+(Math.random()-.5)*16;
    const d=Math.hypot(tx-el._x,ty-el._y);if(d<25){el._rest=now+1500;return}const dur=d/(an?(an==='spar'||/dove/.test(an)?40:30):55);el._busy=1;
    const im=el.querySelector('img');if(an){im.src='assets/park/an_'+an+'_walk.webp';el.classList.toggle('flip',tx>el._x)}else el.classList.toggle('flip',tx<el._x);
    el.classList.add('walking');el.style.zIndex=Math.round(Math.max(el._y,ty));el.style.transition='left '+dur+'s linear,top '+dur+'s linear';Object.assign(el.style,pkPct(tx,ty));el._x=tx;el._y=ty;
    setTimeout(()=>{el._busy=0;el.classList.remove('walking');el.style.zIndex=Math.round(ty);if(an){im.src='assets/park/an_'+an+'_'+(Math.random()<.55?'eat':'idle')+'.webp';el._rest=Date.now()+3000+Math.random()*7000}else el._rest=Date.now()+2000+Math.random()*4000},dur*1000)})}
// v4.96：新島民走路時換 4 張走路圖（每秒 6 張；公園、一樓、民宿都一樣），停下來換回站姿
const RWPRE=new Set();
function resWalkTick(){document.querySelectorAll('.walker').forEach(el=>{const g=el._gi!=null?GUESTS[el._gi]:null;if(!g||!g.r)return;const im=el.querySelector(':scope>img');if(!im)return;
  if(!RWPRE.has(g.r)){RWPRE.add(g.r);for(let i=1;i<5;i++)new Image().src=npcSrc(g.r,'walk'+i)}
  if(el.classList.contains('walking')){if(el._h0==null){el._h0=el.style.height;el.style.height=`calc(${el._h0} * ${g.hw||1})`;el.classList.add('rwk')}el._wf=((el._wf||0)%4)+1;const u=npcSrc(g.r,'walk'+el._wf);if(im.getAttribute('src')!==u)im.src=u}
  else if(el._h0!=null){el.style.height=el._h0;el._h0=null;el.classList.remove('rwk');im.src=g.img}})}
setInterval(()=>{if(!document.hidden&&performance.now()-(FGT.h||0)>400)resWalkTick()},150);   // 家裡、公園由 tick 一起換（對齊節拍），其他地方才用這個
setInterval(()=>{const v=$('#pkv');if(!v||!home||$('#home').classList.contains('hidden')||document.hidden)return;if(v.clientWidth!==PKV.vw||v.clientHeight!==PKV.vh)pkLayout(!PKV.vw);pkWander();
  if(PKV.gsig!==guestPlan().sig)pkPeople();if(pkTick()){pkItems();pkUI()}},900);


