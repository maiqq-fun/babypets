// 毛很多｜小島畫面、小島聖誕佈置
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 小島 =================
let mode='auto';
function taipeiHour(){try{return +new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Taipei',hour:'numeric',hour12:false}).format(new Date())%24}catch(e){return new Date().getHours()}}
function autoPeriod(){const h=taipeiHour();return h>=5&&h<7?'dawn':h>=7&&h<17?'day':h>=17&&h<19?'sunset':'night'}
const period=()=>mode==='auto'?autoPeriod():mode;
const S3=200,S3N=17,is3=s=>+s>=S3&&+s<S3+S3N,HOME_N=100,isHome=s=>+s>=S3&&+s<S3+HOME_N;   // 地號：NPC 的家 200～216；玩家的家 200～299（後端 v138）
const isMH=h=>!!(h&&h.mh&&typeof h.mh==='object');
// v6.29：房子靠很近 → 照房子圖的透明度判斷點到哪一棟（isle5.js 用）
const A3={};function a3Load(src){if(A3[src])return;A3[src]={};const im=new Image();im.onload=()=>{let c;try{const k=Math.min(1,160/Math.max(im.naturalWidth,im.naturalHeight));c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,c.width,c.height);A3[src]={w:c.width,h:c.height,d:x.getImageData(0,0,c.width,c.height).data}}catch(e){A3[src]={}}if(c){c.width=c.height=0}};im.src=src}
// 🎨 毛宅裝潢（取代遊樂小舖）
function decoStore(){openShopScene('deco')}
// v9.12 島主：只有新小島（舊小島、外島都拿掉了）
function i5Sync(){if(document.getElementById('dancev'))return;if(window.I5&&I5.on())I5.redraw();else i5Open()}
let i5Ld=0;function i5Open(){if(window.I5)return I5.open();if(i5Ld)return;i5Ld=1;const sc=document.createElement('script');sc.src='isle5.js?v=956';sc.onload=()=>{if(!document.getElementById('dancev'))I5.open()};sc.onerror=()=>{i5Ld=0;sc.remove();toast('小島載不出來，再試一次')};document.body.appendChild(sc)}
// ================= 🎄 v3.68 聖誕佈置（台灣時間 12 月整個月）=================
const XMS=()=>{if(window.XMS_FORCE!=null)return !!window.XMS_FORCE;const d=new Date(Date.now()+8*3600e3);return d.getUTCMonth()===11};
const XT_STAGE=[0,20,60,100],xtStage=()=>{const E=typeof xmEv==='function'&&xmEv(),n=E?E.total:0;let k=0;XT_STAGE.forEach((t,i)=>{if(n>=t)k=i});return k};
const XPARK={tree:[845,1255,210],deco:[['snowman',360,1210,64],['lamp',650,760,40],['gifts',300,700,58],['snowball',980,1300,50],['candy',140,1170,44],['sleigh',1400,1340,96],['lantern',1180,900,36]]};
function xmParkDeco(){const L=$('#pkv .pkl');if(!L)return;L.querySelectorAll('.xdeco').forEach(e=>e.remove());if(!XMS())return;
  XPARK.deco.forEach(([k,x,y,w])=>{const el=document.createElement('div');el.className='xdeco';el.innerHTML=`<img src="assets/xmas/xmd_${k}.webp" alt="" draggable="false">`;Object.assign(el.style,pkPct(x,y),{width:w/PKM.W*100+'%',zIndex:y});L.appendChild(el)});
  const [x,y,w]=XPARK.tree,st=xtStage(),t=document.createElement('button');t.className='xdeco xtree noic'+(st===3?' lit':'');t.setAttribute('aria-label','大聖誕樹');t.innerHTML=`<img src="assets/xmas/xm_bigtree${st}.webp" alt="" draggable="false">`;
  Object.assign(t.style,pkPct(x,y),{width:w/PKM.W*100+'%',zIndex:y});t.onclick=e=>{e.stopPropagation();xtSheet()};L.appendChild(t)}
function pkSnow(){if(!XMS()||$('#pksnow'))return;const d=document.createElement('div');d.id='pksnow';d.className='pksnow';d.innerHTML=skyLayers('sn',[[200,520,12,5,9],[150,400,10,4,7]]);$('#home').appendChild(d)}
function xtSheet(){const E=typeof xmEv==='function'&&xmEv(),n=E?E.total:0,st=xtStage(),nx=XT_STAGE[st+1];
  openModal(`<div style="text-align:center"><img src="assets/xmas/xm_bigtree${st}.webp" alt="" style="width:150px"><h3>公園的大聖誕樹</h3><p class="lead">${E?`全島已經送出 <b>${n}</b> 份聖誕禮物`:'聖誕送禮活動還沒開始'}<br>${nx!=null?`送到 ${nx} 份，樹會${st===2?'亮起來':'多掛一些裝飾'}`:'樹已經全部亮起來了！謝謝大家'}</p></div><div class="row2"><button class="primary" data-close>好</button></div>`)}
function renderIsland(){if(typeof isHomeUpd==='function')setTimeout(isHomeUpd,0);
  document.querySelectorAll('#bar button').forEach(b=>b.classList.toggle('on',b.dataset.p===mode));
  renderMe();updTix();if(typeof updBell==='function')updBell();updOnline();i5Sync();if(typeof homePrefetchSoon==='function')homePrefetchSoon();
}
function renderMe(){
  const h=myHouse();const p=h&&petsOf(h.id)[0];
  $('#me').innerHTML=`<img class="meic" src="assets/icon/smile.webp?v=622" alt="" onerror="this.replaceWith('🙂')">`;
}
$('#bar').onclick=e=>{const b=e.target.closest('button');if(!b||!b.dataset.p)return;mode=b.dataset.p;renderIsland()};
$('#camh').onclick=takePhoto;
$('#cami').onclick=e=>{e.stopPropagation();takePhoto()};
function placeCam(){const h=$('#hudI'),c=$('#cami');if(!h||!c||!h.offsetHeight||!c.offsetParent)return;const hr=h.getBoundingClientRect(),pr=c.offsetParent.getBoundingClientRect();c.style.top=Math.round(hr.bottom-pr.top+12)+'px';c.style.right=Math.max(6,Math.round(pr.right-hr.right))+'px'}
window.addEventListener('resize',placeCam);setTimeout(placeCam,300);setTimeout(placeCam,1500);

