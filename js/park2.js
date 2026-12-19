// 毛很多｜新公園（島主試做版，只有島主看得到；第 9 批 12/19）
// 舊公園畫面裡島主才有「新公園」鈕 → 用到才載入這個檔（js/park-map.js pk2Open）。
// 底圖 assets/park2/map.webp（高清 2320×2710，座標照 1160×1355 算），物件座標＝底圖像素：x＝底部中間、y＝底部、w＝寬。
// 佈置存在這支手機（localStorage mhd_pk2）；「複製位置」把目前位置複製起來，貼給 Claude 就能改成預設。
// 素材：tools/park2/prep.py 從 PARK_ASSETS 切；貓位 tools/park2/info.json tower_seats（還沒放貓）。
(function(){
const W=1160,H=1355,A='assets/park2/',KEY='mhd_pk2';
// 素材表：名字、圖、預設寬
const P={
  office:{n:'公園服務處',w:285},tower:{n:'貓跳台',w:280},fountain:{n:'噴水池',w:150},
  bench:{n:'長椅',w:110},lamp:{n:'路燈',w:26},trash:{n:'垃圾桶',w:48},recycle:{n:'回收桶',w:44},
  sign:{n:'公園立牌',w:44},lost:{n:'失物招領箱',w:70},cart:{n:'菜叔的車',w:100},veg:{n:'菜叔',w:46},
  apple:{n:'蘋果樹',w:100},orange:{n:'橘子樹',w:95},tree0:{n:'大樹 1',w:110},tree1:{n:'大樹 2',w:110},
  stump:{n:'樹樁',w:75},mush:{n:'蘑菇',w:45},
  fly_butterfly:{n:'蝴蝶（會飛）',w:40,fly:1},fly_dragonfly:{n:'蜻蜓（會飛）',w:45,fly:1},fly_ladybug:{n:'瓢蟲（會飛）',w:32,fly:1},
  beetle:{n:'鍬形蟲',w:20},ladybug:{n:'瓢蟲',w:16},koi:{n:'錦鯉',w:28,swim:1},koi2:{n:'白錦鯉',w:26,swim:1},
  bottle:{n:'寶特瓶',w:16},can:{n:'鋁罐',w:18},paper:{n:'紙團',w:18},peel:{n:'香蕉皮',w:22},
  patch0:{n:'草堆 1',w:60},patch1:{n:'草堆 2',w:50},patch2:{n:'草堆 3',w:50},three:{n:'三葉草',w:14},four:{n:'四葉草',w:14},
  z6_67:{n:'網球',w:22,it:1},z6_69:{n:'紅色飛盤',w:34,it:1},z6_70:{n:'繩結',w:40,it:1},z6_71:{n:'骨頭',w:38,it:1}
};
// 預設位置（照島主 12/19 示意圖）
// 預設位置：[名字, x, y, 寬, 翻面]（12/19 島主擺好、按「複製位置」給的）
const DEF1=[['office',270,396,314],['sign',447,333,44],['lost',310,401,52],['lamp',689,397,26],['lamp',207,551,26],['lamp',463,540,26],['lamp',697,540,26],['lamp',463,676,26],['lamp',700,676,26],['fountain',578,612,150],['bench',322,557,135],['bench',831,564,109],['cart',544,480,136],['veg',655,470,62],['recycle',928,666,44],['trash',973,668,48],['tower',233,996,410],['apple',810,165,100],['orange',930,218,95],['mush',293,144,23],['mush',266,151,25],['stump',247,1210,75],['z6_67',286,1078,22],['tree1',965,134,110],['tree1',128,458,110,1],['tree0',713,1289,110],['tree0',1038,1060,110],['tree1',974,1183,110],['apple',857,1254,133],['z6_69',148,1102,34],['fly_butterfly',95,640,40,1],['fly_butterfly',1085,560,34],['fly_dragonfly',964,349,37,1],['fly_dragonfly',520,250,35],['fly_ladybug',700,880,32,1],['beetle',164,244,10],['ladybug',795,95,16],['koi',934,384,28],['koi2',1000,396,26],['bottle',640,800,16],['can',880,1010,18],['paper',470,1180,18],['peel',451,855,22],['koi',886,379,24],['koi',1066,415,28],['koi2',978,416,24],['koi2',554,229,20],['fly_butterfly',255,462,30],['fly_butterfly',600,590,30,1],['fly_butterfly',60,470,36],['fly_butterfly',1110,850,40,1],['fly_butterfly',120,1240,40],['fly_butterfly',980,1290,32,1],['fly_butterfly',870,150,30],['patch2',103,180,31],['patch0',104,196,37],['patch1',131,177,28],['three',119,176,14],['four',129,190,14],['patch0',92,155,37],['patch1',116,148,28],['patch1',143,153,28,1],['patch2',154,177,31],['four',120,161,14],['patch0',84,195,37],['patch2',54,208,31],['patch2',67,223,31],['patch0',88,214,37],['patch0',86,235,37],['patch1',111,214,28,1],['patch2',138,209,31],['patch2',165,208,31],['patch0',149,190,37],['patch0',143,123,37],['patch1',168,160,28],['mush',270,122,21],['mush',304,156,14],['patch1',176,183,28],['patch0',199,150,37,1],['patch2',200,178,31],['patch2',229,160,31],['patch0',197,197,37,1],['patch1',225,193,28,1],['patch2',197,220,31],['mush',284,172,19],['mush',297,115,23],['mush',314,129,14],['mush',323,152,21],['mush',323,111,14],['ladybug',802,222,11],['fly_ladybug',856,207,22,1],['mush',340,96,10],['mush',335,122,10]];
// 第 4 版（12/19 島主：右上水果樹那邊地上都是幸運草；照草地算位置，避開樹叢、石頭、步道、水）
const DEF4=[['patch0',747,74,34],['patch0',837,87,38,1],['patch0',946,85,40,1],['patch2',763,103,32],['patch2',788,99,30],['patch1',813,103,25],['patch2',829,100,33,1],['patch2',850,102,33],['patch0',937,99,38,1],['patch1',951,98,26],['patch1',978,100,25,1],['patch2',752,114,29,1],['patch1',773,112,29,1],['patch0',803,113,39],['patch2',824,116,33,1],['patch2',846,117,31,1],['patch1',863,111,30],['patch0',946,115,34,1],['patch0',964,115,36],['patch2',764,125,30],['patch2',790,131,29],['patch1',807,129,26],['patch2',825,131,30],['patch1',847,130,29,1],['patch0',869,127,38],['patch2',896,127,29],['patch0',912,131,40],['patch2',933,126,31,1],['patch1',951,125,28,1],['patch2',741,141,28],['patch2',753,142,34,1],['patch2',775,142,30,1],['patch1',800,142,30],['patch0',817,140,34,1],['patch2',843,145,29],['patch2',866,142,30,1],['patch0',886,140,34],['patch2',909,139,33],['patch0',926,145,40],['patch0',941,141,36],['patch1',971,141,29],['patch0',743,157,40],['patch1',764,154,29],['patch1',791,153,30],['patch0',812,156,38,1],['patch0',828,155,40,1],['patch0',853,157,40],['patch1',868,156,29],['patch0',897,157,39,1],['patch1',917,157,29],['patch2',938,155,29],['patch0',953,156,37],['patch0',973,158,37,1],['patch0',741,173,35],['patch1',760,170,28,1],['patch2',778,167,30,1],['patch1',802,170,30,1],['patch2',820,171,30],['patch0',837,167,34,1],['patch0',861,167,36],['patch2',884,173,34],['patch2',905,168,32],['patch1',925,167,25],['patch0',943,170,36],['patch1',972,167,25],['patch1',986,167,31,1],['patch2',744,183,30],['patch1',765,183,29],['patch0',804,183,34,1],['patch0',833,185,38],['patch2',853,181,34],['patch2',877,184,34],['patch2',896,183,29],['patch2',914,182,33],['patch0',936,183,40,1],['patch2',952,186,30],['patch2',972,181,34,1],['patch1',1001,186,29,1],['patch1',1018,181,26,1],['patch0',1103,182,36,1],['patch1',1121,181,28,1],['patch2',1144,185,29,1],['patch1',753,196,29,1],['patch2',818,195,32],['patch2',838,200,34],['patch1',863,201,30],['patch2',880,197,32],['patch2',899,201,32],['patch2',928,196,34],['patch2',941,201,32],['patch2',972,200,29,1],['patch2',983,196,30],['patch1',1010,201,29,1],['patch0',1116,201,39],['patch2',1138,195,32,1],['patch1',832,215,25],['patch0',856,211,38],['patch2',870,209,29,1],['patch2',898,214,30],['patch1',911,209,25],['patch2',940,209,29],['patch2',955,214,30],['patch0',979,215,38,1],['patch0',994,212,36],['patch2',1099,210,32,1],['patch2',1124,210,34],['patch2',1144,209,30,1],['patch1',841,226,25],['patch1',857,225,31,1],['patch0',881,228,39,1],['patch1',904,223,28],['patch1',929,223,28],['patch0',941,225,34],['patch0',966,228,35],['patch1',989,227,26],['patch2',1010,223,31],['patch0',1049,228,34],['patch1',870,239,29],['patch2',889,238,29,1],['patch1',1057,238,29,1],['four',932,227,14],['four',976,162,14],['four',920,161,14],['four',835,219,14]];
const DEF=[[DEF1,1],[DEF4,4]].flatMap(([L,v])=>L.map(([k,x,y,w,f])=>({k,x,y,w:w||P[k].w,v,...(f?{f:1}:{})})));
const DV=4;  // 預設位置的版本：島主手機存的是舊版時，新加的東西自動補進去
const CSS=`#pk2{position:fixed;inset:0;z-index:9000;background:#9fd27a;-webkit-user-select:none;user-select:none}
#pk2 .pk2v{position:absolute;inset:0;z-index:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#pk2 .pk2i{position:relative;margin:auto}#pk2 .pk2map{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.pk2o{position:absolute;transform:translate(-50%,-100%);border:0;padding:0;background:none;-webkit-tap-highlight-color:transparent}
.pk2o .pk2in{position:relative;width:100%}.pk2o.f .pk2in{transform:scaleX(-1)}
.pk2o img{display:block;width:100%;pointer-events:none;-webkit-user-drag:none}
.pk2o .stf{position:absolute;width:auto;transform:translate(-50%,-100%)}.pk2o .ov{position:absolute;inset:0;height:100%}
.pk2f{width:100%;aspect-ratio:1;background:url(${A}fountain.webp) 0 0/400% 100% no-repeat;animation:pk2f .48s steps(4) infinite}
@keyframes pk2f{to{background-position:133.333% 0}}body.idle .pk2f,body.idle .pk2fly,body.idle .flt,body.idle .swm{animation-play-state:paused}
.pk2fly{width:100%;aspect-ratio:160/167;background:0 0/300% 100% no-repeat;animation:pk2w .3s steps(2,jump-none) infinite alternate}@keyframes pk2w{to{background-position:100% 0}}
.flt{animation:pk2flt 6s ease-in-out infinite}@keyframes pk2flt{0%,100%{transform:translate(0,0)}25%{transform:translate(18px,-10px)}50%{transform:translate(30px,4px)}75%{transform:translate(10px,12px)}}
.swm{animation:pk2sw 9s ease-in-out infinite}@keyframes pk2sw{0%,100%{transform:translate(0,0) rotate(-8deg)}50%{transform:translate(0,-26px) rotate(8deg)}}
#pk2.ed .flt,#pk2.ed .swm{animation:none}
.pk2o.veg img{transition:none}.pk2o.veg .nm{position:absolute;left:50%;top:-14px;transform:translateX(-50%);font-size:11px;font-weight:700;color:#5a3d22;background:#fff9ef;border-radius:8px;padding:0 6px;white-space:nowrap}
#pk2.ed .pk2o{touch-action:none;outline:1px dashed rgba(255,255,255,.7)}#pk2.ed .pk2o.sel{outline:2px solid #ff8fab;outline-offset:2px}
#pk2 .pk2top{position:absolute;left:10px;right:10px;top:calc(env(safe-area-inset-top) + 10px);display:flex;gap:8px;z-index:2}
#pk2 button.pb{border:0;border-radius:14px;background:#fff9ef;color:#5a3d22;font-weight:700;font-size:14px;padding:8px 12px;box-shadow:0 2px 6px rgba(0,0,0,.18)}
#pk2 .pk2tool{position:absolute;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom) + 10px);display:none;flex-wrap:wrap;gap:6px;justify-content:center;z-index:2}
#pk2.ed .pk2tool{display:flex}#pk2 .pk2tool button.pb{font-size:13px;padding:7px 10px}
#pk2 .pk2zm{position:absolute;right:10px;bottom:calc(env(safe-area-inset-bottom) + 70px);display:flex;flex-direction:column;gap:6px;z-index:2}#pk2.ed .pk2zm{bottom:calc(env(safe-area-inset-bottom) + 150px)}#pk2 .pk2zm button.pb{width:40px;height:40px;padding:0;font-size:20px}
#pk2 .pk2pal{position:absolute;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom) + 100px);max-height:45%;overflow:auto;background:#fff9ef;border-radius:16px;padding:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;z-index:3;box-shadow:0 4px 14px rgba(0,0,0,.25)}
#pk2 .pk2pal button{border:0;background:#f3e6d3;border-radius:10px;padding:4px;font-size:11px;color:#5a3d22}#pk2 .pk2pal img{width:100%;aspect-ratio:1;object-fit:contain;display:block}
#pk2 .pk2m{position:absolute;display:flex;gap:4px;transform:translate(-50%,-110%);z-index:99999}#pk2 .pk2m button{border:0;border-radius:12px;background:#fff9ef;font-size:12px;font-weight:700;color:#5a3d22;padding:6px 8px;box-shadow:0 2px 6px rgba(0,0,0,.2)}`;
let V,S,I,L=[],z=0,ed=false,sel=-1,tm=0;
const load=()=>{let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!s)return DEF.map(o=>({...o}));
  let a=Array.isArray(s)?s:s.L,ver=Array.isArray(s)?(a.some(o=>o&&/^fly_|^koi/.test(o.k))?2:1):+s.v||1;a=(a||[]).filter(o=>o&&P[o.k]);
  return a.concat(DEF.filter(o=>o.v>ver).map(o=>({...o})))};
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify({v:DV,L}))}catch(e){}};
const src=k=>P[k].it?'assets/item/'+k+'.webp':A+k+'.webp';
function inner(o){
  if(o.k==='fountain')return '<div class="pk2f"></div>';
  if(P[o.k].fly)return '<div class="flt"><div class="pk2fly" style="background-image:url('+A+o.k+'.webp)"></div></div>';
  if(P[o.k].swim)return '<div class="swm"><img src="'+A+o.k+'.webp" alt=""></div>';
  if(o.k==='cart')return '<img src="assets/shop2/shop_veg.webp" alt="">';
  if(o.k==='office')return '<img src="'+A+'office.webp" alt=""><img class="stf" src="'+A+'staff_stand.webp" alt="" style="left:64.5%;top:76%;height:36%"><img class="ov" src="'+A+'office_f.webp" alt="">';
  if(o.k==='tower')return '<img src="'+A+'tower.webp" alt=""><img class="ov" src="'+A+'tower_f.webp" alt="">';
  if(o.k==='veg')return '<img src="assets/shop2/npc_veg_stand.webp" alt="">';
  return '<img src="'+src(o.k)+'" alt="">'}
function place(el,o){Object.assign(el.style,{left:o.x/W*100+'%',top:o.y/H*100+'%',width:o.w/W*100+'%',zIndex:Math.round(o.y)})}
function draw(){I.querySelectorAll('.pk2o').forEach(e=>e.remove());clearInterval(tm);
  L.forEach((o,i)=>{const el=document.createElement('button');el.className='pk2o noic '+o.k+(o.f?' f':'')+(ed&&i===sel?' sel':'');el.dataset.i=i;el.setAttribute('aria-label',P[o.k].n);
    el.innerHTML='<div class="pk2in">'+inner(o)+'</div>'+(o.k==='veg'?'<span class="nm">菜叔</span>':'');place(el,o);I.appendChild(el);
    el.onpointerdown=e=>{if(ed)drag(e,el,i)};el.onclick=e=>{e.stopPropagation();if(!ed)tap(o,el)}});
  if(!ed)tm=setInterval(wander,4000)}
// 平常模式：點東西
function tap(o,el){if(typeof sfx==='function')sfx('tap');
  if(o.k==='cart')return vegSheet('crop');
  if(o.k==='veg')return vegMenu(el);
  if(o.k==='office'||o.k==='lost'){const s=I.querySelector('.pk2o.office .stf');if(s){s.src=A+'staff_wave.webp';clearTimeout(s._t);s._t=setTimeout(()=>s.src=A+'staff_stand.webp',2500)}return sayOn(el,'歡迎來到毛毛公園！服務處準備中')}
  if(o.k==='bench')return sayOn(el,'坐一下休息～')}
function vegMenu(el){V.querySelector('.pk2m')&&V.querySelector('.pk2m').remove();const m=document.createElement('div');m.className='pk2m noic';
  m.innerHTML='<button data-t="seed">買種子</button><button data-t="crop">賣菜</button><button data-t="quest">今日任務</button>';
  const r=el.getBoundingClientRect(),R=V.getBoundingClientRect();Object.assign(m.style,{left:(r.left+r.width/2-R.left)+'px',top:(r.top-R.top)+'px'});
  m.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();m.remove();vegSheet(b.dataset.t)});V.appendChild(m);setTimeout(()=>m.isConnected&&m.remove(),6000)}
// 菜叔在車子附近走走（每 4 秒看一次，3 成機會走）
function wander(){if(ed||document.body.classList.contains('idle'))return;const el=I.querySelector('.pk2o.veg');if(!el||el._busy||Math.random()>.3)return;const o=L[+el.dataset.i];
  const tx=o.x+(Math.random()-.5)*160,ty=o.y+(Math.random()-.5)*50,d=Math.hypot(tx-(el._x||o.x),ty-(el._y||o.y)),dur=Math.max(1,d/30),im=el.querySelector('img');
  el._busy=1;el.classList.toggle('f',tx<(el._x||o.x));el.style.transition='left '+dur+'s linear,top '+dur+'s linear';Object.assign(el.style,{left:tx/W*100+'%',top:ty/H*100+'%',zIndex:Math.round(ty)});
  let f=0;const t=setInterval(()=>{f=f%4+1;im.src='assets/shop2/npc_veg_walk'+f+'.webp'},166);
  setTimeout(()=>{clearInterval(t);im.src='assets/shop2/npc_veg_stand.webp';el._x=tx;el._y=ty;el._busy=0},dur*1000)}
// 佈置模式：拖拉
function drag(e,el,i){e.preventDefault();e.stopPropagation();sel=i;I.querySelectorAll('.pk2o.sel').forEach(x=>x.classList.remove('sel'));el.classList.add('sel');
  const o=L[i],sx=e.clientX,sy=e.clientY,ox=o.x,oy=o.y;el.setPointerCapture&&el.setPointerCapture(e.pointerId);
  el.onpointermove=ev=>{o.x=Math.round(Math.max(0,Math.min(W,ox+(ev.clientX-sx)/z)));o.y=Math.round(Math.max(0,Math.min(H,oy+(ev.clientY-sy)/z)));place(el,o)};
  el.onpointerup=el.onpointercancel=()=>{el.onpointermove=el.onpointerup=el.onpointercancel=null;keep()}}
function act(a){const o=L[sel];
  if(a==='add')return pal();if(a==='reset'){if(!confirm('全部恢復成預設位置？'))return;L=DEF.map(o=>({...o}));sel=-1;keep();return draw()}
  if(a==='copy'){const t=JSON.stringify(L.map(o=>[o.k,o.x,o.y,o.w].concat(o.f?[1]:[])));(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('位置複製好了，貼給 Claude'),()=>prompt('複製這段給 Claude',t));return}
  if(!o)return toast('先點一個東西');
  if(a==='big')o.w=Math.round(o.w*1.1);if(a==='small')o.w=Math.max(8,Math.round(o.w/1.1));if(a==='flip')o.f=o.f?0:1;
  if(a==='del'){L.splice(sel,1);sel=-1}
  if(a==='dup'){L.push({...o,x:o.x+30,y:o.y+10});sel=L.length-1}
  keep();draw()}
function pal(){const old=V.querySelector('.pk2pal');if(old)return old.remove();const p=document.createElement('div');p.className='pk2pal noic';
  p.innerHTML=Object.keys(P).map(k=>'<button data-k="'+k+'">'+(k==='fountain'?'<div class="pk2f" style="animation:none"></div>':'<img src="'+(k==='veg'?'assets/shop2/npc_veg_stand.webp':k==='cart'?'assets/shop2/shop_veg.webp':P[k].fly?A+k+'.webp" style="object-fit:cover;object-position:0 0':src(k))+'" alt="">')+P[k].n+'</button>').join('');
  p.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k,cx=(S.scrollLeft+S.clientWidth/2)/z,cy=(S.scrollTop+S.clientHeight/2)/z;L.push({k,x:Math.round(cx),y:Math.round(cy+40),w:P[k].w});sel=L.length-1;keep();p.remove();draw()});V.appendChild(p)}
// 縮放：最小＝剛好填滿畫面（不露出圖外面）；一進來＝跟舊公園一樣（地圖寬約 3.56 個螢幕），停在噴水池；最大 2
function zmin(){return Math.max(S.clientWidth/W,S.clientHeight/H)}
function zoom(nz,cx,cy){nz=Math.max(zmin(),Math.min(2,nz));const mx=(S.scrollLeft+cx)/z,my=(S.scrollTop+cy)/z;z=nz;size();S.scrollLeft=mx*z-cx;S.scrollTop=my*z-cy}
function size(){Object.assign(I.style,{width:W*z+'px',height:H*z+'px'})}
function pinch(){let p=null;const d=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  S.addEventListener('touchstart',e=>{if(e.touches.length===2){const r=S.getBoundingClientRect();p={d:d(e.touches),z,cx:(e.touches[0].clientX+e.touches[1].clientX)/2-r.left,cy:(e.touches[0].clientY+e.touches[1].clientY)/2-r.top}}},{passive:true});
  S.addEventListener('touchmove',e=>{if(p&&e.touches.length===2){e.preventDefault();zoom(p.z*d(e.touches)/p.d,p.cx,p.cy)}},{passive:false});
  S.addEventListener('touchend',e=>{if(e.touches.length<2)p=null},{passive:true})}
function open(){close();if(!document.getElementById('pk2css')){const st=document.createElement('style');st.id='pk2css';st.textContent=CSS;document.head.appendChild(st)}
  L=load();ed=false;sel=-1;V=document.createElement('div');V.id='pk2';V.className='noic';
  V.innerHTML='<div class="pk2v"><div class="pk2i"><img class="pk2map" src="'+A+'map.webp" alt="" draggable="false"></div></div>'+
   '<div class="pk2top"><button class="pb" data-a="close">回舊公園</button><button class="pb" data-a="ed">佈置</button></div>'+
   '<div class="pk2zm"><button class="pb" data-z="1.25" aria-label="放大">＋</button><button class="pb" data-z="0.8" aria-label="縮小">－</button></div>'+
   '<div class="pk2tool">'+[['add','＋素材'],['big','放大'],['small','縮小'],['flip','翻面'],['dup','複製一個'],['del','刪除'],['reset','全部恢復'],['copy','複製位置']].map(([a,t])=>'<button class="pb" data-a="'+a+'">'+t+'</button>').join('')+'</div>';
  document.body.appendChild(V);S=V.querySelector('.pk2v');I=V.querySelector('.pk2i');
  V.querySelector('[data-a="close"]').onclick=close;
  V.querySelector('[data-a="ed"]').onclick=e=>{ed=!ed;sel=-1;V.classList.toggle('ed',ed);e.target.textContent=ed?'佈置好了':'佈置';const p=V.querySelector('.pk2pal');p&&p.remove();draw()};
  V.querySelectorAll('.pk2tool button').forEach(b=>b.onclick=e=>{e.stopPropagation();act(b.dataset.a)});
  V.querySelectorAll('.pk2zm button').forEach(b=>b.onclick=()=>zoom(z*+b.dataset.z,S.clientWidth/2,S.clientHeight/2));
  S.onclick=()=>{if(ed){sel=-1;I.querySelectorAll('.pk2o.sel').forEach(x=>x.classList.remove('sel'))}};
  z=Math.max(zmin(),Math.min(2,3.56*S.clientWidth/W));size();S.scrollLeft=578*z-S.clientWidth/2;S.scrollTop=560*z-S.clientHeight/2;pinch();draw()}
function close(){clearInterval(tm);const v=document.getElementById('pk2');if(v)v.remove();V=null}
window.PK2={open,close};
})();
