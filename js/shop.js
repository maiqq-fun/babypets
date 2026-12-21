// 毛很多｜毛毛商店、背包、新玩具、島主上傳的商品
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 毛毛商店・背包・零食・禮物 =================
const ITEMS={
  fish:{name:'小魚乾',emo:'🐟',kind:'treat',price:15,fav:['貓']},
  cake_s:{name:'草莓蛋糕切片',emo:'🍰',kind:'treat',price:30,fav:['其他']},   // v4.83
  drysp:{name:'寵物乾洗噴霧',emo:'🧴',kind:'care',price:100,cat:'pet'},   // v4.83：沒有浴缸時幫髒髒的毛孩乾洗（用一罐，賺 🪙200）
  meat:{name:'肉泥',emo:'🥫',kind:'treat',price:20,fav:['貓']},
  chicken:{name:'雞肉條',emo:'🍗',kind:'treat',price:20,fav:['狗']},
  cheese:{name:'起司',emo:'🧀',kind:'treat',price:15,fav:['狗']},
  carrot:{name:'胡蘿蔔',emo:'🥕',kind:'treat',price:10,fav:['兔']},
  seeds:{name:'瓜子',emo:'🌻',kind:'treat',price:10,fav:['倉鼠','鳥']},
  cookie:{name:'寵物餅乾',emo:'🍪',kind:'treat',price:15,fav:['其他']},
  cake:{name:'生日蛋糕',emo:'🎂',kind:'treat',price:50,fav:[],bday:true},
  ball:{name:'玩具球',emo:'⚽',kind:'toy',price:30},
  yarn:{name:'毛線球',emo:'🧶',kind:'toy',price:30},
  wand:{name:'逗貓棒',emo:'🪄',kind:'toy',price:40},
  bone:{name:'骨頭玩具',emo:'🦴',kind:'toy',price:40},
  fishdoll:{name:'小魚玩偶',emo:'🐠',kind:'toy',price:40},
  duck:{name:'小鴨玩偶',emo:'🦆',kind:'toy',price:60},
  box:{name:'紙箱',emo:'📦',kind:'toy',price:50},
  cushion:{name:'軟墊',emo:'🟣',kind:'toy',price:80},
};
const TREAT_MAX=3,TOY_MAX=20;
// v2.87：重新去背的圖（原本被切到），加版本號讓手機重抓
setTimeout(()=>['slide','teepee','rainbowball','unicorn','trash','sweetpotato','pudding','sofa'].forEach(k=>{if(ITEMS[k]&&!ITEMS[k].img)ITEMS[k].img=`assets/item/${k}.webp?v=2`}),0);

// ---------- v1.48 新玩具 ----------
Object.assign(ITEMS,{
  t_cattent:{name:'貓耳小窩',emo:'⛺',kind:'toy',price:120,sz:1.5},t_fishbed:{name:'小丑魚窩',emo:'🐠',kind:'toy',price:120,sz:1.5},t_cattower:{name:'雲朵貓跳台',emo:'🐈',kind:'toy',price:150,sz:1.8},
  t_catsofa:{name:'貓耳沙發床',emo:'🛋️',kind:'toy',price:130,sz:1.6},t_swing:{name:'吊籃鞦韆',emo:'🪢',kind:'toy',price:140,sz:1.6,an:'sway'},t_fridge:{name:'貓掌冰箱',emo:'🧊',kind:'toy',price:150,sz:1.6},
  t_claw:{name:'夾娃娃機',emo:'🕹️',kind:'toy',price:180,sz:1.7},t_arcade:{name:'貓咪大型電玩',emo:'👾',kind:'toy',price:180,sz:1.7,an:'glowb'},t_cart:{name:'盆栽小推車',emo:'🪴',kind:'toy',price:110,sz:1.5},
  t_suitcase:{name:'旅行箱',emo:'🧳',kind:'toy',price:90,sz:1.3},t_teepee:{name:'星光帳篷',emo:'✨',kind:'toy',price:0,limited:true,sz:1.7,an:'glowb'},
  t_cattv:{name:'貓耳電視',emo:'📺',kind:'toy',price:120,sz:1.3,an:'glowb'},t_record:{name:'唱片機',emo:'💿',kind:'toy',price:110,sz:1.2},t_vinyls:{name:'唱片收納箱',emo:'📀',kind:'toy',price:70,sz:1.2},
  t_dj:{name:'DJ 音響組',emo:'🎧',kind:'toy',price:160,sz:1.4,an:'wob'},t_pc:{name:'貓咪電腦',emo:'💻',kind:'toy',price:150,sz:1.35,an:'glowb'},t_scope:{name:'天文望遠鏡',emo:'🔭',kind:'toy',price:130,sz:1.45},
  t_polaroid:{name:'拍立得',emo:'📸',kind:'toy',price:90,sz:1.1},t_fan:{name:'貓耳電風扇',emo:'🌀',kind:'toy',price:80,sz:1.2,an:'wob'},t_fishdisp:{name:'小魚乾零食機',emo:'🐟',kind:'toy',price:100,sz:1.25},
  t_lamp:{name:'檯燈',emo:'💡',kind:'toy',price:70,sz:1.3,an:'glowb'},t_globe:{name:'星球儀',emo:'🪐',kind:'toy',price:90,sz:1.25,an:'wob'},t_bookcat:{name:'書堆打盹貓',emo:'📚',kind:'toy',price:80,sz:1.2},
  t_skate:{name:'火焰滑板',emo:'🛹',kind:'toy',price:70,sz:1.15},t_backpack:{name:'貓掌背包',emo:'🎒',kind:'toy',price:70,sz:1.15},
  t_snake:{name:'皇冠小蛇',emo:'🐍',kind:'toy',price:60,sz:1.1,an:'tumble'},t_trike:{name:'三角龍玩偶',emo:'🦕',kind:'toy',price:70,sz:1.15},t_axolotl:{name:'六角恐龍玩偶',emo:'🦎',kind:'toy',price:60,sz:1.1,fxk:'heart'},
  t_shark:{name:'鯊魚玩偶',emo:'🦈',kind:'toy',price:60,sz:1.15},t_penguin:{name:'冒險企鵝',emo:'🐧',kind:'toy',price:70,sz:1.1,an:'tumble'},t_duck:{name:'飛行員小鴨',emo:'🦆',kind:'toy',price:70,sz:1.1,an:'tumble'},
  t_astro:{name:'太空貓',emo:'👩‍🚀',kind:'toy',price:0,limited:true,sz:1.2,an:'wob'},t_ufo:{name:'外星人飛碟',emo:'🛸',kind:'toy',price:0,limited:true,sz:1.3,an:'wob'}});
// ================= v1.83 島主上傳的房子款式、商店商品（catalog） =================
// 小島只送版本號（catVer），版本變了才下載一次，存在手機
let CAT={ver:0,items:[]};try{const c=JSON.parse(localStorage.getItem(OKEY+'_cat')||'null');if(c&&Array.isArray(c.items))CAT=c}catch(e){}
const FAV_SP=v=>String(v||'').split(/[、,，\s]+/).filter(Boolean);
// v7.38：限定玩具全部改成商店買（🪙500），島主的限定傢俱、泳池不動（items.js 載入完會再跑一次）
function unLimit(){Object.keys(ITEMS).forEach(id=>{const it=ITEMS[id];if(it&&it.limited&&it.kind==='toy'&&!it.honor&&!/^(lim_|car_|pool_)/.test(id)){it.limited=false;if(!(+it.price))it.price=500}})}
var CATRDY;function applyCatalog(){
  (CAT.items||[]).forEach(x=>{if(CATRDY){uBack(x.id);delete CAT0[x.id]}ITEMS[x.id]=Object.assign(ITEMS[x.id]||{},{name:x.name,emo:'',kind:x.kind==='toy'?'toy':'treat',price:+x.price||0,fav:x.fav?FAV_SP(x.fav):undefined,limited:!!x.limited,img:CUST_IMG[x.name]||x.img,off:!!x.off,custom:1})});if(typeof unLimit==='function')unLimit();if(CATRDY&&DB)applyCats(DB.cats||{})}
applyCatalog();
let catLoading=false;
async function loadCatalog(ver){if(catLoading||!ONLINE)return;catLoading=true;try{const c=await api('getCatalog',{});CAT={ver:+c.ver||+ver||0,items:c.items||[]};try{localStorage.setItem(OKEY+'_cat',JSON.stringify(CAT))}catch(e){}applyCatalog();rerender()}catch(e){}finally{catLoading=false}}
function itemIcon(id,cls){const it=ITEMS[id]||{emo:'❓'};return `<span class="ii ${cls||''}"><img src="${it.img||`assets/item/${id}.webp`}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/icon/toy.webp'"><b>${it.emo||''}</b></span>`}
const bag=()=>DB.game.bag||(DB.game.bag={});
function bagAdd(id,n){const b=bag();b[id]=(b[id]||0)+n;if(b[id]<=0)delete b[id];save()}
// v2.53／2.55：公仔、玩具格子右上角的星星記號（玩家自己用：重複、不能賣……），存在 DB.game.mk
const figMk=id=>!!(DB.game&&DB.game.mk&&DB.game.mk[id]),mkBtn=id=>ITEMS[id]&&['fig','toy'].includes(ITEMS[id].kind)?`<i class="fmk${figMk(id)?' on':''}" data-fmk="${id}" role="button" aria-label="做記號"></i>`:'';
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-fmk]');if(!t)return;e.preventDefault();e.stopPropagation();const g=DB.game;g.mk=g.mk&&typeof g.mk==='object'?g.mk:{};const id=t.dataset.fmk;if(g.mk[id])delete g.mk[id];else g.mk[id]=1;save();document.querySelectorAll(`[data-fmk="${id}"]`).forEach(x=>x.classList.toggle('on',!!g.mk[id]));sfx&&sfx('tap')},true);
const bagList=kind=>Object.entries(bag()).filter(([id,n])=>n>0&&ITEMS[id]&&(!kind||ITEMS[id].kind===kind));
// v7.09：零食每個玩家每隻毛孩每天 3 個（後端 v123 p.treatBy＝{d:日期,m:{玩家id:個數}}）；NPC 毛孩本來就是每個玩家各自一份
function treatsToday(p){const d=todayTW();if(NPET[p.id])return p.treatDay===d?(+p.treatN||0):0;const tb=p.treatBy;return tb&&tb.d===d&&DB.me?(+(tb.m||{})[DB.me.id]||0):0}
function treatMine(p){tdAdd('snack',1);const d=todayTW();p.treatN=(p.treatDay===d?(+p.treatN||0):0)+1;p.treatDay=d;if(NPET[p.id]||!DB.me)return;const tb=p.treatBy&&p.treatBy.d===d?p.treatBy:{d,m:{}};tb.m=tb.m||{};tb.m[DB.me.id]=(+tb.m[DB.me.id]||0)+1;p.treatBy=tb}
// v7.09：💗 跟毛孩的感情（每個玩家 × 每隻毛孩，存 DB.game.pl＝{毛孩id:點數}；今天每隻加了多少 DB.game.plD＝{d,m}）
// 摸摸 +1（30 秒算一次）、零食 +2（最愛 +3）、餵飯 +2、洗澡 +3；每隻每天最多 PL_DAY；升級送金幣 PL_RW
const PL_LV=[5,15,35,60,100],PL_DAY=10,PL_RW=[100,200,300,500,1000],PL_NM=['剛認識','點頭之交','朋友','好朋友','好麻吉','最愛的人'];
const plPts=id=>+((DB.game&&DB.game.pl||{})[id])||0,plLv=id=>PL_LV.filter(t=>plPts(id)>=t).length;
function plHearts(id){return plH(plPts(id))}
function plLine(p){if(!DB.me||!p)return '';const lv=plLv(p.id),n=plPts(p.id);return `<span class="pll">好感度 ${plHearts(p.id)} <small>${PL_NM[lv]}${lv<5?`・${n}/${PL_LV[lv]}`:''}</small></span>`}
// v7.38：💕 感情一覽（抽卡券頁＝我跟每隻毛孩；小島按鈕＝每隻毛孩跟每個人，別人的點數要後端 v127 的 players.pl）
const plLvN=n=>PL_LV.filter(t=>n>=t).length,plH=n=>{const lv=plLvN(n);return '<span class="plhs">'+[0,1,2,3,4].map(i=>`<img class="${i<lv?'on':''}" src="assets/icon/heart.webp?v=622" alt="">`).join('')+'</span>'};
const plPets=()=>(DB.pets||[]).filter(p=>p&&p.id&&p.name&&!p.gone);
const plImg=p=>`<img class="plav" src="${petHead(p)}" alt="" onerror="this.onerror=null;this.src='${defHead(p.species)}'">`;
function plMineHTML(){const L=plPets().map(p=>[p,plPts(p.id)]).sort((a,b)=>b[1]-a[1]||String(a[0].name).localeCompare(b[0].name));if(!L.length)return '';
  return `<div class="sec noic"><h4><img class="plti" src="assets/icon/heart.webp?v=622" alt="">我與毛孩的感情<button class="plall" onclick="sfx&&sfx('tap');plBoard()">看毛孩感情總表 ›</button></h4>${plFold(L.map(([p,n])=>`<div class="plc${n?'':' z'}">${plImg(p)}<b>${esc(p.name)}</b>${plH(n)}<small>${PL_NM[plLvN(n)]}</small></div>`),'隻')}<div class="hint">摸摸、餵飯、給零食、洗澡都會加感情，每隻每天最多 +${PL_DAY}</div></div>${plGuestHTML()}`}
// v9.37：超過 6 個時先顯示 6 個，第二排半透明＋「看全部」鈕
function plFold(C,u){return `<div class="plgrid${C.length>6?' plfold':''}">${C.join('')}${C.length>6?`<button class="plmore2" onclick="sfx&&sfx('tap');this.parentNode.classList.remove('plfold');this.remove()">看全部 ${C.length} ${u} ⌄</button>`:''}</div>`}
// v9.37：我與旅客的感情（幫過越多次越熟，跟旅客圖鑑同一套）
function plGuestHTML(){if(typeof RG==='undefined'||!RG.length)return '';const gf=DB.game.gf||{},L=RG.map(g=>[g,+gf[g.i]||0]).sort((a,b)=>b[1]-a[1]);
  const H=c=>{const lv=Q_LV.filter(t=>c>=t).length;return '<span class="plhs">'+[0,1,2,3,4].map(i=>`<img class="${i<lv?'on':''}" src="assets/icon/heart.webp?v=622" alt="">`).join('')+'</span>'};
  return `<div class="sec noic"><h4><img class="plti" src="assets/icon/heart.webp?v=622" alt="">我與旅客的感情<button class="plall" onclick="sfx&&sfx('tap');guestBook()">看旅客圖鑑 ›</button></h4>${plFold(L.map(([g,c])=>`<div class="plc${c?'':' z'}"><img class="plav plgv" src="${g.img}" alt=""><b>${esc(g.n)}</b>${H(c)}<small>${c?`幫過 ${c} 次`:'還不熟'}</small></div>`),'位')}<div class="hint">幫旅客完成委託就會變熟</div></div>`}
function plBoard(tab){if(!needMe())return;if(tab==='pf')return pfBoard();const P=(DB.players||[]).filter(x=>x&&x.nick),me=DB.me.id,hn=id=>{const h=house(id);return h?h.name:''};
  const ptsOf=(x,pid)=>x.id===me?plPts(pid):+((x.pl||{})[pid])||0;
  const L=plPets().map(p=>{const R=P.map(x=>[x,ptsOf(x,p.id)]).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1]);return {p,R,t:R.reduce((a,r)=>a+r[1],0)}}).sort((a,b)=>b.t-a.t||String(a.p.name).localeCompare(b.p.name));
  const noData=!P.some(x=>x.id!==me&&x.pl&&Object.keys(x.pl).length),MAX=6;
  openModal(`<div class="noic"><h3 style="text-align:center"><img class="plti" src="assets/icon/heart.webp?v=622" alt="">毛孩感情總表</h3>${PL_TABS('')}<p class="lead" style="text-align:center">每隻毛孩跟島上每個人的感情，感情好的排前面</p>${noData?'<div class="hint" style="text-align:center">其他人的感情還在讀取，等一下再打開看看</div>':''}
    <div class="plbd">${L.map(({p,R})=>`<div class="plrow"><div class="plhd">${plImg(p)}<div><b>${esc(p.name)}</b><small>${esc(hn(p.houseId))}</small></div></div><div class="plpp">${R.length?R.slice(0,MAX).map(([x,n])=>`<div class="plp${x.id===me?' me':''}"><span>${esc(x.nick)}${x.id===me?'（我）':''}</span>${plH(n)}<em>${PL_NM[plLvN(n)]}</em></div>`).join('')+(R.length>MAX?`<div class="plmore">還有 ${R.length-MAX} 個人</div>`:''):'<div class="plnone">還沒有人跟牠培養感情</div>'}</div></div>`).join('')}</div>
    <div class="row2" style="margin-top:12px"><button data-close>關閉</button></div></div>`);plTabBind()}
// v7.68：💞 毛孩好朋友（記在毛孩身上 pet.pf，後端 v129，全島看到一樣）：感情總表的第二頁＝毛孩關係圖
const PF_FR=10,PL_TABS=t=>`<div class="pltab"><button class="${t?'':'on'}" data-pt=""><img class="pti" src="assets/icon/heart.webp" alt="">島民&amp;毛孩</button><button class="${t?'on':''}" data-pt="pf"><img class="pti" src="assets/icon/paws.webp" alt="">毛孩&amp;毛孩</button></div>`;
function plTabBind(){$('#sheet').querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{sfx&&sfx('tap');plBoard(b.dataset.pt)})}
function pfPairs(){const L=[],seen=new Set();(DB.pets||[]).forEach(a=>{const pf=a.pf||{};Object.keys(pf).forEach(bid=>{const b=pet(bid),n=+pf[bid]||0;if(!b||n<=0)return;const k=[a.id,bid].sort().join('|');if(seen.has(k))return;seen.add(k);L.push({a,b,n,t:+((a.pfT||{})[bid])||0})})});return L.sort((x,y)=>y.n-x.n||y.t-x.t)}
function pfAgo(t){if(!t)return '';const d=Math.floor((Date.now()-t)/864e5);return d<=0?'今天一起玩':d===1?'昨天一起玩':d+' 天前一起玩'}
// 主人上線：好朋友住別人家的毛孩會說「我想去找 XX 玩！」（一天最多一次），可以直接帶去遛遛
function pfAsk(){if(!DB.me||!DB.game||home||!$('#modal').classList.contains('hidden'))return;const d=todayTW();if(DB.game.pfAsk===d)return;const mh=myHouse();if(!mh)return;
  let best=null;petsOf(mh.id).forEach(p=>{if(outAt(p.id)||(typeof jobNow==='function'&&jobNow(p.id)))return;const pf=p.pf||{};Object.keys(pf).forEach(fid=>{const f=pet(fid),n=+pf[fid]||0;if(!f||n<PF_FR||f.houseId===mh.id||!house(f.houseId))return;const sc=n+(Date.now()-(+((p.pfT||{})[fid])||0))/864e5;if(!best||sc>best.sc)best={p,f,n,sc}})});
  if(!best)return;DB.game.pfAsk=d;save();const {p,f,n}=best,fh=house(f.houseId);
  openModal(`<div class="plup"><img class="plb" src="${petBody(p)}" alt="" onerror="this.onerror=null;this.src='${defBody(p.species)}'"><h3>${esc(p.name)}：我想去找 ${esc(f.name)} 玩！</h3><div class="plbig"><img src="assets/mh/emo_hearts.webp" alt="" style="width:64px"></div><p>${esc(f.name)} 住在「${esc(fh.name)}」<br>牠們是好朋友（一起玩了 ${n} 次）</p></div><div class="row2"><button data-close>下次再說</button><button class="primary" id="pfGo">🐾 帶牠去遛遛</button></div>`);
  $('#pfGo').onclick=()=>{closeModal();openHome(fh.id);setTimeout(()=>{if(!home||home.id!==fh.id)return;walkForm();const b=$('#sheet').querySelector(`[data-w="${p.id}"]`);if(b)b.click()},900)}}
function plAdd(p,n){if(!DB.me||!DB.game||!p||!p.id)return;const g=DB.game,d=todayTW();g.pl=g.pl||{};if(!g.plD||g.plD.d!==d)g.plD={d,m:{}};const used=+g.plD.m[p.id]||0,add=Math.min(n,PL_DAY-used);if(add<=0)return;
  const lv0=plLv(p.id);g.plD.m[p.id]=used+add;g.pl[p.id]=plPts(p.id)+add;save();const lv=plLv(p.id);if(lv>lv0)setTimeout(()=>plUp(p,lv),1200)}
function plUp(p,lv){const c=PL_RW[lv-1]||0;grant(0,c);save();try{updHud&&updHud()}catch(e){}sfx('plup');
  let note=$('#bondNote');
  if(!note){note=document.createElement('div');note.id='bondNote';note.setAttribute('role','status');document.body.appendChild(note)}
  note.innerHTML=`<img src="assets/mh/emo_hearts.webp" alt=""><span>${esc(p.name)} · ${esc(PL_NM[lv])}</span><img src="assets/icon/coin.webp" alt="金幣">+${c}`;
  clearTimeout(note.timer);note.timer=setTimeout(()=>note.remove(),2600)}
// ---------- 商店 ----------
// v8.33：大分類 p 毛孩專區（零食、服飾＋寵物類）｜h 生活百貨｜x 聖誕樹掛飾（有樹才有）｜bag 背包；SC＝每個大分類目前看哪一小類
let shopTab='p';const SC={p:'treat',h:'new'};
// v3.43：玩具一千多樣，一次全畫手機會卡 → 先畫 SHOP_PG 樣，往下滑再一批批加；圖片 lazy；買東西用事件委派
const SHOP_PG=45;let SHOPL=[];
function shopCard(id,it,coins){const p=uPrice(id),f=it.mho?uInfo(id):{},n=f.show?f.n:bag()[id];return `<div class="si${f.lock?' lkd':''}">${itemIcon(id,'big')}<div class="sn">${SHOWF.test(id)?String(it.name).replace(/^(展示櫃|層板|相框|壁櫃)・/,''):it.name}</div>
      ${it.mho?`<div class="sf"><i class="lkt">${SHOWF.test(id)?'展示間用':'豪宅限定'}</i></div>`:it.fav&&it.fav.length?`<div class="sf">${it.fav.join('、')}最愛</div>`:it.bday?'<div class="sf">今天有毛孩生日限定</div>':'<div class="sf">&nbsp;</div>'}
      <button data-buy="${id}" class="${f.lock?'lk':''}" ${f.lock||coins>=p?'':'disabled'}>${f.lock?'<img class="lki" src="assets/icon/lock.webp?v=622" alt="">':'🪙 '}${p}</button><small>${n?`${f.show?'展示間':'背包裡'}有 ${n}`:''}</small></div>`}
function shopMore(S){const m=S.querySelector('.shmore'),G=S.querySelector('#shopg');if(!m||!G)return;const n=+m.dataset.n,c=(DB.game&&DB.game.coins)||0;
  G.insertAdjacentHTML('beforeend',SHOPL.slice(n,n+SHOP_PG).map(([id,it])=>shopCard(id,it,c)).join(''));m.dataset.n=n+SHOP_PG;if(n+SHOP_PG>=SHOPL.length)m.remove()}
let SHOP_ONE=false,SHCB='';
// 一般家：鎖著的（豪宅限定）排最後；豪宅的家混在一起看
function shopList(sec,c){if(c==='treat'||sec==='x'){const bd=uBd(),kd=sec==='x'?'xdeco':'treat';return Object.entries(ITEMS).filter(([id,it])=>it.kind===kd&&!it.limited&&!it.off&&(!it.bday||bd))}
  const L=uKeys(sec,c).map(id=>[id,ITEMS[id]]);if(isMH(myHouse()))return L;const sh=hasShow(myHouse()),lk=([id,it])=>it.mho&&!(sh&&SHOWF.test(id));return L.filter(x=>!lk(x)).concat(L.filter(lk))}
// v9.74：背包分類（島主 12/21）：大分類可收起，每一類都有圖示；家具類下面再分細項小按鈕（跟商店同一套分類）
const BAG_G=[['snack','零食','snack'],['pet','毛孩用品','dog'],['shop','生活百貨','shop'],['door','門窗樓梯','door'],['xmas','聖誕節','xmas'],['farm','農田','harvest'],['park','毛毛公園','clover'],['souv','旅客紀念品','souvenir'],['fig','盲盒公仔','figure']];
const BAG_FARM=[['seed','種子','farm'],['crop','蔬果','harvest']];let BAGSUB={};
function bagGrp(id){const it=ITEMS[id]||{},k=it.kind;if(k==='treat')return 'snack';if(k==='fig')return 'fig';if(k==='park')return 'park';if(k==='seed'||k==='crop')return 'farm';if(k==='xdeco'||it.cat==='xmas')return 'xmas';if(it.honor)return 'souv';
  const u=ucGet(it.cat);return k==='care'||(u&&u.s==='p')?'pet':u&&u.s==='s'?'door':'shop'}
function bagSub(id,g){const it=ITEMS[id]||{};if(g==='farm')return it.kind==='crop'?'crop':'seed';if(g==='pet'||g==='shop'||g==='door')return it.kind==='care'?'groom':(ucGet(it.cat)?it.cat:'');return ''}
function bagBody(L){let FD={};try{FD=JSON.parse(localStorage.getItem('mhd_bagfold')||'{}')}catch(e){}const cn=A=>A.reduce((a,[,n])=>a+n,0),G={};L.forEach(e=>(G[bagGrp(e[0])]=G[bagGrp(e[0])]||[]).push(e));
  const grid=A=>`<div class="shopgrid">${A.map(([id,n])=>`<div class="si">${mkBtn(id)}${itemIcon(id,'big')}<div class="sn">${ITEMS[id].name}</div><div class="sf">× ${n}</div></div>`).join('')}</div>`;
  return BAG_G.map(([k,t,ic])=>{let A=G[k];if(!A)return '';const subs=(k==='farm'?BAG_FARM:k==='pet'||k==='shop'||k==='door'?UC.map(x=>[x.k,x.n,x.ic]):[]).filter(([s])=>A.some(([id])=>bagSub(id,k)===s));
    if(subs.length<2)BAGSUB[k]='';const cur=BAGSUB[k]||'',B=cur?A.filter(([id])=>bagSub(id,k)===cur):A;
    if(subs.length>1)A=A.slice().sort((x,y)=>subs.findIndex(s=>s[0]===bagSub(x[0],k))-subs.findIndex(s=>s[0]===bagSub(y[0],k)));
    const chips=subs.length>1?`<div class="tcats bgsub${subs.length>6?' tc2':''}"><button class="${cur?'':'on'}" data-bsub="${k}|">全部</button>${subs.map(([s,n,i])=>`<button class="${cur===s?'on':''}" data-bsub="${k}|${s}">${ucImg(i)}${esc(n)}</button>`).join('')}</div>`:'';
    const show=cur?B:A;
    return `<button class="dcsec shfold bgsec${FD[k]?' off':''}" data-bfold="${k}"><span>${ucImg(ic)}${t}<em>${A.length} 款・${cn(A)} 個</em></span><i><img src="assets/icon/tri_d.webp?v=622" alt="">${FD[k]?'展開':'收起'}</i></button><div class="shfb${FD[k]?' off':''}" data-bfb="${k}">${chips}${grid(show)}</div>`}).join('')+
    `<div class="hint">零食：在別人家點毛孩 →「🍤 零食」。玩具：自己家點「佈置」擺出來，或在朋友家點「🎁 送禮」</div>`}
function shopSheet(tab,one){
  if(!DB.me)return onboarding();if(tab==='seed')return vegSheet('seed');
  if(tab==='treat'||tab==='pet'){shopTab='p';if(tab==='treat'||!SC.p)SC.p='treat'}else if(tab==='toy')shopTab='h';else if(tab==='xdeco')shopTab='x';else if(tab)shopTab=tab;SHOP_ONE=!!one;SHCB='';
  const g=DB.game,coins=g.coins||0;
  if(!/^(p|h|x|bag)$/.test(shopTab)||shopTab==='x'&&!xtShopOn())shopTab='h';
  const ic=n=>`<img class="tabic" src="assets/icon/${n}.webp?v=622" alt="">`,tabs=[['p',ic('dog'),'毛孩專區'],['h',ic('shop'),'生活百貨']].concat(xtShopOn()?[['x','<img class="tabic" src="assets/icon/xmas.webp?v=622" alt="">','聖誕樹掛飾']]:[],[['bag',ic('bag'),'背包']]);
  let body='';
  if(shopTab!=='bag'){const sec=shopTab;if(sec!=='x'&&SC[sec]!=='treat'&&!/^(all|new)$/.test(SC[sec])&&!uChips(sec).some(x=>x.k===SC[sec]))SC[sec]=sec==='p'?'treat':'new';const c=SC[sec]||'all';
    const list=shopList(sec,c);SHOPL=list;
    SHCB=sec==='x'?'':toyCatBar(c,'data-tc',sec,sec==='p'?[['treat','零食','snack'],['acc','服飾','closet']]:[]);body=`<div class="shopgrid" id="shopg">${list.slice(0,SHOP_PG).map(([id,it])=>shopCard(id,it,coins)).join('')}</div>${list.length?'':'<div class="locked">這一類目前沒有東西</div>'}${list.length>SHOP_PG?`<div class="shmore" data-n="${SHOP_PG}">往下滑看更多（共 ${list.length} 樣）</div>`:''}
      <div class="hint">${sec==='x'?'聖誕樹的掛飾、燈串彩帶、樹頂，買了到一樓點聖誕樹「佈置聖誕樹」掛上去。收樹的時候掛飾會換成一個隨機盲盒公仔':c==='treat'?`零食可以去任何人家餵毛孩，每隻毛孩一天最多吃 ${TREAT_MAX} 個；也可以包成禮物送人`:isMH(myHouse())?'買了放進背包，到豪宅按「佈置」→「加東西」→「背包」拿出來擺':'買了放進背包，在家按「佈置」擺出來，也可以送給朋友。有鎖頭的要升級成豪宅才能用'}</div>`}
  if(shopTab==='bag'){const L=bagList(),SB=starEv()&&starG().n&&!starDone()?`<div class="sbbag"><img src="assets/story/sb_happy.webp" alt=""><div><b>⭐ 星寶 × ${starG().n}</b><small>毛球的好朋友，不能送也不能賣・集滿 ${STAR_GOAL} 次去找毛球</small></div></div>`:'';body=SB+(L.length?bagBody(L):(SB?'':'<div class="locked">背包是空的，買點東西吧</div>'))}
  // v8.16：毛毛商店右邊的分類按鈕＝只開那一類（上面一張大圖，跟菜叔一樣的格式），家裡的「商店」照舊有分頁
  const hero=shopTab==='x'?'assets/icon/xmas.webp?v=622':`assets/icon/${{p:'dog',h:'shop',bag:'bag'}[shopTab]}.webp?v=622`,T1={p:'毛孩專區',h:'生活百貨',x:'聖誕樹掛飾',bag:'背包'};
  openModal(`${SHOP_ONE?`<div style="text-align:center"><img src="${hero}" alt="" style="width:72px;max-height:80px;object-fit:contain"><h3>${T1[shopTab]}</h3><p class="lead">我的金幣：<b class="coinv">🪙 ${coins}</b></p></div>${SHCB?`<div class="shtop">${SHCB}</div>`:''}`:`<h3>🏪 毛毛商店</h3><p class="lead">我的金幣：<b class="coinv">🪙 ${coins}</b></p>
    <div class="shtop"><div class="tabs3 tabs6">${tabs.map(([k,ic,n])=>`<button data-tab="${k}" class="${k===shopTab?'on':''}${k==='bag'?' bagtab':''}"><span class="tbi">${ic}</span><span class="tbn">${n}</span></button>`).join('')}</div>${SHCB}</div>`}${body}
    <div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>`);
  const S=$('#sheet');
  S.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>shopSheet(b.dataset.tab));S.querySelectorAll('[data-tc]').forEach(b=>b.onclick=()=>{if(b.dataset.tc==='acc')return shopCloset(SHOP_ONE);SC[shopTab]=b.dataset.tc;shopSheet(shopTab,SHOP_ONE);S.scrollTop=0});
  S.querySelectorAll('[data-bsub]').forEach(b=>b.onclick=()=>{const [g,s]=b.dataset.bsub.split('|'),y=S.scrollTop;BAGSUB[g]=s;sfx('tap');shopSheet('bag',SHOP_ONE);$('#sheet').scrollTop=y});
  {const o=S.querySelector('.shtop .tcats .on');if(o){const t=o.parentNode,r=o.getBoundingClientRect(),q=t.getBoundingClientRect();if(r.left<q.left||r.right>q.right)t.scrollLeft+=r.left-q.left-q.width/2+r.width/2}}
  const more=S.querySelector('.shmore');
  if(more){
    const load=()=>{
      if(!more.isConnected)return;
      shopMore(S);
      if(!more.isConnected)stop();
    };
    const check=()=>{if(more.getBoundingClientRect().top<window.innerHeight+600)load()};
    const timer=setTimeout(check,50);
    const stop=()=>{
      clearTimeout(timer);
      S.removeEventListener('scroll',check);
      more.onclick=null;
      stopShopPaging=null;
    };
    stopShopPaging=stop;
    S.addEventListener('scroll',check,{passive:true});
    more.onclick=load;
  }
  const G=S.querySelector('#shopg');if(G)G.onclick=e=>{const b=e.target.closest('[data-buy]');if(!b||b.disabled)return;const id=b.dataset.buy;if(!uBuy(id))return;const f=uInfo(id),sm=b.parentElement.querySelector('small');if(sm)sm.textContent=f.show?`展示間有 ${f.n}`:`背包裡有 ${bag()[id]||0}`;S.querySelectorAll('[data-buy]').forEach(x=>{x.disabled=!x.classList.contains('lk')&&(g.coins||0)<uPrice(x.dataset.buy)});const cv=S.querySelector('.coinv');if(cv){const t=[...cv.childNodes].reverse().find(n=>n.nodeType===3);if(t)t.textContent=' '+(g.coins||0)}};
  S.querySelectorAll('[data-bfold]').forEach(b=>b.onclick=()=>{let FD={};try{FD=JSON.parse(localStorage.getItem('mhd_bagfold')||'{}')}catch(e){}const k=b.dataset.bfold;FD[k]=!FD[k];try{localStorage.setItem('mhd_bagfold',JSON.stringify(FD))}catch(e){}
    b.classList.toggle('off',FD[k]);b.querySelector('i').lastChild.textContent=FD[k]?'展開':'收起';S.querySelector(`[data-bfb="${k}"]`).classList.toggle('off',FD[k])});
}
