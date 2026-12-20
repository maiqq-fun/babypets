// 毛很多｜毛二街：二手店、收購、出清籃、公仔寄賣
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🛍️ 毛二街（二手店・v1.56） =================
function canEdit(hid){return isFamily(hid)||(hid===PARK_ID&&!!adminPw())}
function hcred(){const h=home&&house(home.id);return isParkH(h)?{playerId:DB.me&&DB.me.id,houseId:PARK_ID,pw:'',adminPw:adminPw()}:cred()}
// 12/20 島主：展示櫃、層板、相框、壁櫃一般家的展示間也能用，不標「豪宅限定」
const mhoTag=id=>(ITEMS[id]||{}).mho&&!SHOWF.test(id)?'<div class="mhonly">豪宅限定</div>':'';
function shopBase(t,id){if(t==='acc')return (ACC[id]||{}).p||0;if(t==='cab')return (SHOW_CABS[id]||{}).p||0;if(t==='w')return (wDef(id)||{}).p||0;const it=ITEMS[id];if(!it)return 0;if(it.mho&&window.MH&&MH.price)return +MH.price(id)||300;return it.price>0?it.price:LIMIT_BASE}   // v4.81：豪宅限定家具照豪宅的價錢算
const shopPrice=(t,id)=>Math.max(1,Math.round(shopBase(t,id)*SHOP_RATE));
const SELL_RATE=.1,sellP=id=>{const it=ITEMS[id]||{};return it.limited||!(+it.price||it.mho)?shopPrice('item',id):Math.max(1,Math.round(shopBase('item',id)*SELL_RATE))};   // v8.74 通膨：賣給店家＝新價錢的一成（限定的照舊半價）
const shopName=(t,id)=>t==='acc'?((ACC[id]||{}).n||id):t==='cab'?((SHOW_CABS[id]||{}).n||id)+'（展示櫃）':t==='w'?((wDef(id)||{}).n||id)+({sh:'（層板）',fr:'（相框）',cb:'（壁櫃）'}[String(id).split(':')[0]]||''):((ITEMS[id]||{}).name||id);
const wDef=k=>{const [a,b]=String(k).split(':'),D=a==='sh'?WSH:a==='fr'?WFR:a==='cb'?WCB:null;return D&&D[b]?Object.assign({k:a,id:b},D[b]):null},wImg=k=>{const d=wDef(k);return d?`assets/show/w${d.k}_${d.id}.webp`:''};
const shopIcon=(t,id)=>t==='cab'?`<span class="ii big"><img src="${showCabImg(id)}" alt=""></span>`:t==='w'?`<span class="ii big"><img src="${wImg(id)}" alt=""></span>`:t==='acc'?`<span class="ii big"><img src="${accImg(id)}" alt=""></span>`:itemIcon(id,'big');
const keepScroll=fn=>{const st=$('#sheet').scrollTop;fn();$('#sheet').scrollTop=st};
// ---------- v2.90：毛二街高價收購公仔（佈告欄改成收購板；後端 v73） ----------
const WANT_N=3;
let WANTP=null;   // v2.92：剛拿到的收購單先記著，同步回來的舊資料（還沒有收購單）不會把它蓋掉
function wantList(s){if(s&&WANTP&&WANTP.day===todayTW()&&!(s.want&&s.want.day===WANTP.day))s.want=WANTP;const w=s&&s.want;return w&&w.day===todayTW()&&Array.isArray(w.list)?w.list.filter(x=>x&&ITEMS[x.id]):[]}
let wantRolling=false;
async function wantRollMaybe(){const s=house(SHOP_ID);if(!s||!DB.me||wantRolling)return;if(s.want&&s.want.day===todayTW())return;if(ONLINE&&!myHouse())return;wantRolling=true;
  const P=[];bbOn().forEach(S=>bbIdx(S).forEach(i=>{const id=bbId(S.id,i);if(ITEMS[id])P.push({id,h:(S.h||[]).includes(i)})}));
  const pick=[];for(let k=0;k<WANT_N&&P.length;k++){const j=Math.floor(Math.random()*P.length);pick.push(P.splice(j,1)[0])}
  const items=pick.map(x=>({id:x.id,p:x.h?4000+Math.floor(Math.random()*21)*100:1200+Math.floor(Math.random()*19)*100}));   // 普通款 1200～3000、隱藏版 4000～6000
  const cons=[];for(let k=0;k<CONS_SHOP_N&&P.length;k++){const j=Math.floor(Math.random()*P.length),x=P.splice(j,1)[0];cons.push({item:x.id,p:x.h?2000+Math.floor(Math.random()*61)*100:200+Math.floor(Math.random()*381)*10})}   // 毛二街自己寄賣：跟收購單不同款，普通款 200～4000、隱藏版 2000～8000
  try{const r=await call('shopWantRoll',{playerId:DB.me.id,items,cons},true);if(r&&r.want){s.want=r.want;WANTP=r.want;if(Array.isArray(r.cons))s.cons=r.cons;shopFresh()}}catch(e){}finally{wantRolling=false}}
const CONS_SHOP_N=3;
function wantBoard(b,h){const L=wantList(h);b.style.gridTemplateRows='repeat(1,minmax(0,1fr))';b.classList.add('one');
  b.innerHTML=`<div class="wanttl noic">高價收購</div>`+(L.length?L.map((x,i)=>`<button class="wantc${x.by?' done':''}" data-wi="${i}"><img src="${itemSrc(x.id)}" alt="" onerror="imgRetry(this)"><b class="noic">${x.by?'已收購':'<img src="assets/icon/coin.webp?v=622" alt="">'+x.p}</b></button>`).join(''):'<div class="wantempty">店長正在寫收購單…</div>');if(!L.length)setTimeout(wantRollMaybe,300);
  b.querySelectorAll('[data-wi]').forEach(el=>el.onclick=e=>{e.stopPropagation();wantSheet()})}
function wantSheet(){if(!needMe())return;const s=house(SHOP_ID);if(!s)return;const L=wantList(s),bg=bag();
  openModal(`<h3>高價收購</h3><p class="lead">店長今天想收這幾隻公仔，每一款只收一隻，先賣先贏！<br><small>每天換新的收購單</small></p>
    ${L.length?`<div class="shopgrid">${L.map((x,i)=>{const it=ITEMS[x.id],S=bbSer(it.bb),n=+bg[x.id]||0;return `<div class="si${x.by?' clrsold':''}">${itemIcon(x.id,'big')}<div class="sn">${esc(it.name)}</div><div class="sf">${S?esc(S.n):''}${n?`・你有 ${n} 隻`:''}</div><button data-ws="${i}" ${!x.by&&n>0?'':'disabled'}>${x.by?(x.byId===DB.me.id||x.by===DB.me.nick?'你賣掉了':'已經有人賣了'):n>0?'賣 🪙 '+x.p:'🪙 '+x.p}</button></div>`}).join('')}</div>`:'<div class="locked">今天的收購單還沒貼出來，等一下再來看看</div>'}
    <div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>`);
  $('#sheet').querySelectorAll('[data-ws]').forEach(b=>b.onclick=async()=>{const i=+b.dataset.ws,x=L[i];if(!x||x.by||!(bag()[x.id]>0))return;if(!armBtn(b,`確定賣？🪙${x.p}`))return;
    try{await savePush()}catch(e){}   // 先讓背包同步到小島（小島會檢查背包裡有沒有）
    try{const r=await call('shopWantSell',{playerId:DB.me.id,i,id:x.id});x.by=DB.me.nick;x.byId=DB.me.id;bagAdd(x.id,-1);const rc=b.getBoundingClientRect();sfx('levelup');grant(0,r.p||x.p,{x:rc.left+rc.width/2,y:rc.top});save();toast(`賣給店家，拿到 🪙${r.p||x.p}！`);wantSheet();shopFresh()}
    catch(e){toast(e.message);if(/慢了一步/.test(e.message)){x.by='別人';wantSheet()}}})}
// ---------- 店裡的畫面 ----------
// ---------- 每天補貨（當天第一個進店的人觸發，後端只收一次） ----------
let restocking=false;
async function shopRestockMaybe(){const s=house(SHOP_ID);if(!s||!DB.me||s.rday===todayTW()||restocking)return;if(ONLINE&&!myHouse())return;restocking=true;
  const pick=f=>{const ids=Object.keys(ITEMS).filter(id=>f(ITEMS[id])&&!ITEMS[id].off);return ids[Math.floor(Math.random()*ids.length)]},A=Object.keys(ACC);
  const items=[{t:'item',item:pick(it=>it.kind==='toy'&&!it.limited)},{t:'item',item:pick(it=>!it.limited&&!it.bday)},Math.random()<.5?{t:'acc',item:A[Math.floor(Math.random()*A.length)]}:{t:'item',item:pick(it=>it.kind==='treat'&&!it.bday)}];
  if(Math.random()<.1&&Object.values(ITEMS).some(it=>it.limited&&!it.off))items[1]={t:'item',item:pick(it=>it.limited)};
  try{const r=await call('shopRestock',{playerId:DB.me.id,items},true);if(r&&Array.isArray(r.stock)){s.stock=r.stock;s.rday=todayTW()}}catch(e){}finally{restocking=false}}
// ---------- 買二手・賣東西 ----------
let tradeTab='buy',sellSub='bag';
const S2BUY={};   // 剛買、小島還在確認的貨（2 分鐘內不再顯示在架上）
async function shopBuyBg(x,pr,nm,clr){let err=null;
  for(let i=0;i<4;i++){try{await call('shopBuy',{playerId:DB.me.id,stockId:x.id,name:nm,clr:clr?1:0},true);err=null;break}catch(e){err=e;if(/慢了一步|已經有這件/.test(e.message))break;await new Promise(z=>setTimeout(z,2500+i*2500))}}
  if(!err){if(ONLINE)feedPush(`🛍️ ${DB.me.nick} 在毛二街撿到便宜：${nm}`);return}
  if(/太慢|連不上|JSON|Unexpected|fetch|network/i.test(err.message))return;   // 不知道小島有沒有收到：先不收回（跟撿錢一樣）
  const g=DB.game;g.coins=(g.coins||0)+pr;
  if(x.t==='acc'){const mh=myHouse(),hh=mh&&house(mh.id);if(hh)hh.acc=(hh.acc||[]).filter(a=>a!==x.item);const a=mh&&APEND[mh.id];if(a)a.ids=a.ids.filter(v=>v!==x.item)}else if(x.t==='cab'||x.t==='w'){const mh=myHouse();if(mh)showStore(mh.id,x,-1)}else bagAdd(x.item,-1);
  save();updTix();toast(/買走/.test(err.message)?`慢了一步，${nm} 被別人買走了，🪙${pr} 退給你`:`${err.message}（🪙${pr} 退給你）`);
  if(clr){const s=house(SHOP_ID),it=s&&(s.clr||[]).find(y=>y.id===x.id);if(it&&/買走/.test(err.message))it.sold=1;else if(it)it.sold=0;if($('#clrsh'))clrSheet()}
  if($('#sheet')&&/毛二街/.test(($('#sheet h3')||{}).textContent||''))keepScroll(()=>tradeSheet());if(ONLINE)sync(true)}
// ---------- v2.81：出清籃（二手架擠下來的貨，每天換一批 6 樣，二手價的 1/4；後端 v72） ----------
   // v6.49：出清區，櫃檯跟展示櫃同寬（254）
const clrList=s=>(s&&Array.isArray(s.clr)?s.clr:[]).filter(x=>x&&(x.t==='acc'?ACC[x.item]:x.t==='cab'?SHOW_CABS[x.item]:x.t==='w'?wDef(x.item):ITEMS[x.item]));
const clrPrice=x=>Math.max(1,Math.round(shopPrice(x.t,x.item)/4));
function clrSheet(){if(!needMe())return;const s=house(SHOP_ID);if(!s)return toast('毛二街還在裝潢中');const g=DB.game,coins=g.coins||0,mh=myHouse(),own=mh?accOwn(mh.id):new Set(),L=clrList(s);
  const body=L.length?`<div class="shopgrid">${L.map(x=>{const pr=clrPrice(x),has=x.t==='acc'&&own.has(x.item),noShow=(x.t==='cab'||x.t==='w')&&!(mh&&hasShow(mh));
    return `<div class="si${x.sold?' clrsold':''}">${shopIcon(x.t,x.item)}<div class="sn">${esc(shopName(x.t,x.item))}</div><div class="sf"><s>二手 ${shopPrice(x.t,x.item)}</s></div>${x.t==='item'?mhoTag(x.item):''}<button data-cb="${x.id}" ${!x.sold&&coins>=pr&&!has&&!noShow?'':'disabled'}>${x.sold?'賣掉了':has?'已擁有':noShow?'要先有展示間':'🪙 '+pr}</button></div>`}).join('')}</div>`
    :'<div class="locked">今天沒有出清品<br><small>二手架超過 40 樣時，被擠下來的貨才會來這裡</small></div>';
  openModal(`<div id="clrsh"><div style="text-align:center"><img src="assets/home/clr_basket_${L.some(x=>!x.sold)?'full':'empty'}.webp" alt="" style="width:96px"></div><h3 style="text-align:center">出清籃</h3><p class="lead" style="text-align:center">我的金幣：<b class="coinv">🪙 ${coins}</b>・二手價再打五折又五折<br><small>每天換一批，今天沒賣掉的明天就清掉了</small></p>${body}<div class="row2" style="margin-top:12px"><button data-close>關閉</button></div></div>`);
  $('#sheet').querySelectorAll('[data-cb]').forEach(b=>b.onclick=()=>{const x=(s.clr||[]).find(y=>y.id===b.dataset.cb);if(!x||x.sold)return;const pr=clrPrice(x),nm=shopName(x.t,x.item);
    if((g.coins||0)<pr)return toast('金幣不夠喔');if(x.t==='acc'&&!myHouse())return toast('有家之後才能買配件');if((x.t==='cab'||x.t==='w')&&!(myHouse()&&hasShow(myHouse())))return toast('要先有展示間才能買這個喔');
    x.sold=1;g.coins=Math.max(0,(g.coins||0)-pr);sfx('coin');
    if(x.t==='acc'){const hid=myHouse().id,hh=house(hid);hh.acc=[...new Set([...(hh.acc||[]),x.item])];const a=APEND[hid]||(APEND[hid]={ids:[],t:0});a.ids=[...new Set(a.ids.concat([x.item]))];a.t=Date.now()}else if(x.t==='cab'||x.t==='w')showStore(myHouse().id,x,1);else bagAdd(x.item,1);
    save();updTix();toast(`出清撿到寶！${nm} 只要 🪙${pr}`);clrSheet();shopBuyBg(x,pr,nm,1)})}
// ================= 🏷️ v3.57：毛二街公仔寄賣（shop.cons，後端 v83） =================
// 賣家自己定價 🪙200～3000，賣掉才進帳（寄信附金幣）；v3.92 起不限數量；放滿三週毛二街會問要賣斷給店家 🪙100 還是退回背包；毛二街自己每天也寄賣 3 隻（pid:'shop'）
const CONS_PER=1e9,CONS_OLD=21*86400000,CONS_SHOP_P=100,CONS_MIN=200,CONS_MAX=3000;
let CONSV={tab:'all',sort:'new'},CONS_ASKED=false;
const consL=()=>{const s=house(SHOP_ID);return s&&Array.isArray(s.cons)?s.cons.filter(x=>x&&x.id&&ITEMS[x.item]):[]};
const consNm=id=>(ITEMS[id]&&ITEMS[id].name)||'公仔';
const consOld=x=>Date.now()-(+x.at||0)>=CONS_OLD;
function consSet(L){const s=house(SHOP_ID);if(s)s.cons=L}
function consSheet(tab,sort){if(!needMe())return;const s=house(SHOP_ID);if(!s)return toast('毛二街還在裝潢中');if(tab)CONSV.tab=tab;if(sort)CONSV.sort=sort;
  const me=DB.me.id,g=DB.game,coins=g.coins||0,L=consL(),mine=L.filter(x=>x.pid===me);
  const shopL=L.filter(x=>x.pid==='shop');if(!['all','mine','shop'].includes(CONSV.tab))CONSV.tab='all';
  let V=CONSV.tab==='all'?L:CONSV.tab==='mine'?mine:shopL;
  V=V.slice().sort(CONSV.sort==='lo'?(a,b)=>a.p-b.p||b.at-a.at:CONSV.sort==='hi'?(a,b)=>b.p-a.p||b.at-a.at:(a,b)=>(+b.at||0)-(+a.at||0));
  const tabs=`<div class="tcats">${[['all',`全部 ${L.length}`],['mine',`我的 ${mine.length}`],['shop',`毛二街 ${shopL.length}`]].map(([k,n])=>`<button data-ct="${esc(k)}" class="${k===CONSV.tab?'on':''}">${esc(n)}</button>`).join('')}</div>`;
  const sorts=`<div class="csort">${[['new','最新'],['lo','價錢低→高'],['hi','價錢高→低']].map(([k,n])=>`<button data-cs="${k}" class="${k===CONSV.sort?'on':''}">${n}</button>`).join('')}</div>`;
  const mh=myHouse(),FS=bbFamSet(),haveN=id=>(bag()[id]||0)+(mh?xcShowN(mh,id):0);
  const card=x=>{const own=x.pid===me,old=own&&consOld(x),hn=own?0:haveN(x.item);
    return `<div class="si${old?' cold':''}">${itemIcon(x.item)}<div class="sn">${esc(consNm(x.item))}</div><div class="sf">${own?(old?'放三週了':'我寄賣的'):x.pid==='shop'?'毛二街寄賣':'玩家寄賣'}</div>${own?'':`<div class="chave ${hn?'y':FS.has(x.item)?'f':'n'}">${hn?`你有 ${hn} 隻`:FS.has(x.item)?'家人有':'你還沒有'}</div>`}${own?`<div class="cbt"><button data-cp="${x.id}">🪙 ${x.p}・改價</button><button data-cb2="${x.id}">收回</button><button data-cshop="${x.id}">賣給店家 🪙${CONS_SHOP_P}</button></div>`:`<button data-cbuy="${x.id}" ${coins>=x.p?'':'disabled'}>🪙 ${x.p}</button>`}</div>`};
  openModal(`<div id="conssh"><h3 class="mh3"><img class="mic" src="assets/icon/tag.webp?v=622" alt="" style="width:34px;height:34px">公仔寄賣</h3>
    <p class="lead" style="text-align:center">大家把多的公仔放在這裡賣，價錢賣家自己定<br><small>我的金幣：<b class="coinv">🪙 ${coins}</b>・賣掉的錢會寄信給賣家</small></p>
    <div class="row2" style="margin-bottom:8px"><button class="primary" id="consadd">＋ 我要寄賣${mine.length?`（已寄賣 ${mine.length} 隻）`:''}</button></div>
    ${tabs}${sorts}
    ${V.length?`<div class="shopgrid consg">${V.map(card).join('')}</div>`:`<div class="locked">${CONSV.tab==='mine'?'你還沒有寄賣的公仔':CONSV.tab==='shop'?'毛二街今天沒有寄賣公仔':'現在沒有人寄賣公仔'}</div>`}
    <div class="row2" style="margin-top:12px"><button data-close>關閉</button></div></div>`);
  const S=$('#sheet');
  S.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>consSheet(b.dataset.ct));
  S.querySelectorAll('[data-cs]').forEach(b=>b.onclick=()=>consSheet(null,b.dataset.cs));
  $('#consadd').onclick=consPick;
  S.querySelectorAll('[data-cbuy]').forEach(b=>b.onclick=()=>consBuy(b.dataset.cbuy));
  S.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>consPrice(b.dataset.cp));
  S.querySelectorAll('[data-cb2]').forEach(b=>b.onclick=()=>consEdit(b.dataset.cb2,'back'));
  S.querySelectorAll('[data-cshop]').forEach(b=>b.onclick=()=>consShopNow(b.dataset.cshop))}
// v3.66：可以一次選好幾隻（點一下 +1、到背包數量再點歸零），下一步變成清單逐一打價錢，上面有「統一價格」
const consPriceSel=(id,cur)=>`<input type="number" inputmode="numeric" min="${CONS_MIN}" max="${CONS_MAX}" id="${id}" class="cpin" value="${cur||''}" placeholder="${CONS_MIN}～${CONS_MAX}">`,consPOk=v=>{const p=Math.floor(+v);return p>=CONS_MIN&&p<=CONS_MAX&&String(v).trim()!==''?p:0};
let CPK={};
function consPick(keep){const b=bag(),F=Object.keys(b).filter(id=>(b[id]||0)>0&&ITEMS[id]&&ITEMS[id].kind==='fig'&&/^bb\d+_\d{2}$/.test(id)).sort();
  if(!F.length)return toast('背包裡沒有可以寄賣的盲盒公仔');
  if(!keep)CPK={};const left=CONS_PER-consL().filter(x=>x.pid===DB.me.id).length,tot=()=>Object.values(CPK).reduce((a,n)=>a+n,0);
  if(left<=0)return toast(`每個人最多寄賣 ${CONS_PER} 隻，先收回或等賣掉`);
  openModal(`<h3 class="mh3">要寄賣哪些？</h3><p class="lead" style="text-align:center">點一下選一隻，同一款可以點好幾下<br><small>只能寄賣背包裡的盲盒公仔</small></p>
    <div class="shopgrid consg">${F.map(id=>`<button class="si cpk${CPK[id]?' on':''}" data-cpk="${id}">${itemIcon(id)}<div class="sn">${esc(consNm(id))}</div><div class="sf">背包 ${b[id]}</div><b class="cpn">${CPK[id]?'×'+CPK[id]:''}</b></button>`).join('')}</div>
    <div class="row2" style="margin-top:12px"><button id="consbk">返回</button><button class="primary" id="consnx">下一步（<span id="cpt">${tot()}</span> 隻）</button></div>`);
  $('#consbk').onclick=()=>consSheet();
  $('#sheet').querySelectorAll('[data-cpk]').forEach(x=>x.onclick=()=>{const id=x.dataset.cpk,n=CPK[id]||0;
    if(n>=b[id])delete CPK[id];else if(tot()>=left){toast(`最多只能再寄賣 ${left} 隻`);return}else CPK[id]=n+1;
    x.classList.toggle('on',!!CPK[id]);x.querySelector('.cpn').textContent=CPK[id]?'×'+CPK[id]:'';$('#cpt').textContent=tot();sfx('tap')});
  $('#consnx').onclick=()=>{if(!tot())return toast('先點要寄賣的公仔');consPriceList()}}
function consPriceList(){const R=[];Object.keys(CPK).forEach(id=>{for(let k=0;k<CPK[id];k++)R.push(id)});
  openModal(`<h3 class="mh3">幫每隻定價</h3><p class="lead" style="text-align:center">🪙${CONS_MIN}～${CONS_MAX}，自己打數字・賣掉了錢才會寄給你<br><small>不想等的話，也可以直接賣給毛二街，每隻 🪙${CONS_SHOP_P}</small></p>
    <div class="cpall"><span>統一價格</span><input type="number" inputmode="numeric" id="cpall" placeholder="${CONS_MIN}～${CONS_MAX}"><button id="cpallb">全部套用</button></div>
    <div class="cplist">${R.map((id,k)=>`<div class="cprow">${itemIcon(id)}<div class="cpnm">${esc(consNm(id))}</div><span class="cpc">🪙</span><input type="number" inputmode="numeric" class="cpin" data-k="${k}" placeholder="價錢"></div>`).join('')}</div>
    <div class="row2" style="margin-top:12px"><button id="consbk2">← 重選</button><button class="primary" id="consok">放上去賣（${R.length} 隻）</button></div>
    <div class="row2" style="margin-top:8px"><button id="consdir">直接賣給毛二街（${R.length} 隻・共 🪙${R.length*CONS_SHOP_P}）</button></div>`);
  $('#consdir').onclick=e=>{const b=e.currentTarget;if(!b.dataset.ok){b.dataset.ok=1;b.textContent=`確定賣掉 ${R.length} 隻？再按一次`;return}const B=bag();if(Object.keys(CPK).some(id=>(B[id]||0)<CPK[id]))return toast('背包裡的公仔數量不夠');
    Object.keys(CPK).forEach(id=>bagAdd(id,-CPK[id]));DB.game.coins=(DB.game.coins||0)+R.length*CONS_SHOP_P;CPK={};savePush();updTix&&updTix();sfx('coin');toast(`賣給毛二街，拿到 🪙${R.length*CONS_SHOP_P}`);consSheet()};
  $('#consbk2').onclick=()=>consPick(1);
  const ins=[...$('#sheet').querySelectorAll('.cplist .cpin')];
  $('#cpallb').onclick=()=>{const p=consPOk($('#cpall').value);if(!p)return toast(`統一價格要打 ${CONS_MIN}～${CONS_MAX}`);ins.forEach(i=>{i.value=p;i.classList.remove('bad')});sfx('tap')};
  ins.forEach(i=>i.oninput=()=>i.classList.remove('bad'));
  $('#consok').onclick=async e=>{let bad=0;const items=R.map((id,k)=>{const p=consPOk(ins[k].value);if(!p){bad++;ins[k].classList.add('bad')}return {item:id,p}});
    if(bad)return toast(`還有 ${bad} 隻的價錢沒打好（${CONS_MIN}～${CONS_MAX}）`);
    const bt=e.currentTarget;bt.disabled=true;bt.textContent='上架中…';
    try{busy(true);try{await savePush()}finally{busy(false)}const L=await call('consListN',Object.assign(cred(),{items}));L.forEach(x=>bagAdd(x.item,-1));consSet(consL().concat(L));CPK={};sfx('coin');toast(`放上架了，共 ${L.length} 隻`);CONSV.tab='mine';consSheet()}
    catch(er){toast(er.message);bt.disabled=false;bt.textContent=`放上去賣（${R.length} 隻）`}}}
async function consBuy(id){const x=consL().find(y=>y.id===id),g=DB.game;if(!x)return consSheet();if((g.coins||0)<x.p)return toast('金幣不夠喔');
  const nm=consNm(x.item);
  openModal(`<div style="text-align:center">${itemIcon(x.item)}<h3>${esc(nm)}</h3><p class="lead">${x.pid==='shop'?'毛二街寄賣':'玩家寄賣'}的・🪙${x.p}<br>我的金幣：🪙${g.coins||0}</p></div><div class="row2"><button id="cbn">再想想</button><button class="primary" id="cby">買下來</button></div>`);
  $('#cbn').onclick=()=>consSheet();
  $('#cby').onclick=async e=>{e.target.disabled=true;
    try{await call('consBuy',Object.assign(cred(),{id,p:x.p,name:nm}));g.coins=Math.max(0,(g.coins||0)-x.p);bagAdd(x.item,1);consSet(consL().filter(y=>y.id!==id));save();updTix&&updTix();sfx('coin');toast(`買到「${nm}」了，放進背包囉`);consSheet()}
    catch(er){toast(er.message);sync(true).then(()=>consSheet()).catch(()=>{})}}}
function consPrice(id){const x=consL().find(y=>y.id===id);if(!x)return consSheet();
  openModal(`<div style="text-align:center">${itemIcon(x.item)}<h3>${esc(consNm(x.item))}</h3><p class="lead">改成多少？（改價後重新算三週）</p><div class="cpall" style="justify-content:center"><span>🪙</span>${consPriceSel('cpp2',x.p)}</div></div><div class="row2" style="margin-top:12px"><button id="cpb">返回</button><button class="primary" id="cpo">改好了</button></div>`);
  $('#cpb').onclick=()=>consSheet();$('#cpo').onclick=()=>{const p=consPOk($('#cpp2').value);if(!p)return toast(`價錢要打 ${CONS_MIN}～${CONS_MAX}`);consEdit(id,'price',p)}}
async function consEdit(id,op,p){const x=consL().find(y=>y.id===id);if(!x)return consSheet();
  try{const r=await call('consEdit',Object.assign(cred(),{id,op,p}));
    if(op==='back'||op==='shop'){consSet(consL().filter(y=>y.id!==id));if(op==='back'){bagAdd(x.item,1);toast(`「${consNm(x.item)}」收回背包了`)}else{DB.game.coins=(DB.game.coins||0)+(+r.p||CONS_SHOP_P);save();updTix&&updTix();sfx('coin');toast(`賣給毛二街，拿到 🪙${r.p||CONS_SHOP_P}`)}}
    else{x.at=Date.now();if(op==='price'){x.p=+r.p;toast(`改成 🪙${x.p} 了`)}else toast('好，再放兩週看看')}
    consSheet()}catch(er){toast(er.message);sync(true).then(()=>consSheet()).catch(()=>{})}}
// v4.47：自己寄賣的隨時可以賣給店家（放滿三週的走後端 shop；還沒滿的先收回再在前端給錢，後端不用改）
async function consShopNow(id){const x=consL().find(y=>y.id===id);if(!x)return consSheet();if(consOld(x))return consEdit(id,'shop');
  if(!confirm(`「${consNm(x.item)}」用 🪙${CONS_SHOP_P} 賣給毛二街？`))return;
  try{await call('consEdit',Object.assign(cred(),{id,op:'back'}));consSet(consL().filter(y=>y.id!==id));DB.game.coins=(DB.game.coins||0)+CONS_SHOP_P;savePush();updTix&&updTix();sfx('coin');toast(`賣給毛二街，拿到 🪙${CONS_SHOP_P}`);consSheet()}catch(er){toast(er.message);sync(true).then(()=>consSheet()).catch(()=>{})}}
// 進毛二街時：放滿三週的寄賣，店家問一下（一次開遊戲問一次）
function consAsk(){if(CONS_ASKED||!DB.me)return;const old=consL().filter(x=>x.pid===DB.me.id&&consOld(x));if(!old.length)return;CONS_ASKED=true;const x=old[0];
  openModal(`<div style="text-align:center">${itemIcon(x.item)}<h3>「${esc(consNm(x.item))}」放三週了</h3><p class="lead">店長：這隻寄賣 🪙${x.p} 放三個禮拜還沒人買耶～<br>要用 🪙${CONS_SHOP_P} 賣斷給我們，還是退回你的背包？${old.length>1?`<br><small>還有 ${old.length-1} 隻也放滿三週了，下次進來再問你</small>`:''}</p></div>
    <div class="row2"><button id="cnback">退回背包</button><button class="primary" id="cnshop">🪙${CONS_SHOP_P} 賣斷給店家</button></div>`);
  $('#cnback').onclick=()=>consEdit(x.id,'back');$('#cnshop').onclick=()=>consEdit(x.id,'shop')}
function tradeSheet(tab,sub){if(sub==='crop'&&tab!=='buy')return vegSheet('crop');if(!needMe())return;if(tab)tradeTab=tab;if(sub)sellSub=sub;const s=house(SHOP_ID);if(!s)return toast('毛二街還在裝潢中');
  const g=DB.game,coins=g.coins||0,mh=myHouse(),own=mh?accOwn(mh.id):new Set();let body='';
  if(tradeTab==='buy'){const L=(Array.isArray(s.stock)?s.stock:[]).filter(x=>x&&!(S2BUY[x.id]&&Date.now()-S2BUY[x.id]<12e4)&&(x.t==='acc'?ACC[x.item]:x.t==='cab'?SHOW_CABS[x.item]:x.t==='w'?wDef(x.item):ITEMS[x.item])).slice().sort((a,b)=>(+b.at||0)-(+a.at||0));
    body=L.length?`<div class="shopgrid">${L.map(x=>{const pr=shopPrice(x.t,x.item),has=x.t==='acc'&&own.has(x.item),lim=x.t==='item'&&ITEMS[x.item].limited,mho=x.t==='item'&&ITEMS[x.item].mho,noShow=(x.t==='cab'||x.t==='w')&&!(mh&&hasShow(mh));
      return `<div class="si">${shopIcon(x.t,x.item)}<div class="sn">${esc(shopName(x.t,x.item))}</div><div class="sf"><s>原價 ${shopBase(x.t,x.item)}</s>${lim?' ✨限定':x.t==='acc'?' 👗':''}</div>${mho?mhoTag(x.item):''}<button data-sb="${x.id}" ${coins>=pr&&!has&&!noShow?'':'disabled'}>${has?'已擁有':noShow?'要先有展示間':'🪙 '+pr}</button><small>${x.src==='p'?(x.byId===DB.me.id||(!x.byId&&x.by&&x.by===DB.me.nick)?'我賣的':'島民賣的'):'店家補貨'}</small></div>`}).join('')}</div>`:'<div class="locked">架上空空的，晚點再來撿便宜</div>';
    body+=`<div class="hint">二手價都是原價的一半・限定玩具以 🪙${LIMIT_BASE} 當原價・每天店家會補 3 樣新貨・標「豪宅限定」的家具只有豪宅能擺</div>`}
  else if(sellSub==='crop'){body=cropSellBody()}
  else if(sellSub==='cab'){const sv=mh&&hasShow(mh)?showNorm(clone(mh.show)):null,L=sv?Object.keys(sv.cabs).filter(id=>SHOW_CABS[id]&&(+sv.cabs[id]||0)>0):[];   // v2.22：沒擺出去的展示櫃可以賣
    const WL=sv?Object.keys(sv.wo).filter(k=>wDef(k)&&(+sv.wo[k]||0)>0):[];
    body=L.length||WL.length?`<div class="shopgrid">${L.map(id=>{const fr=showFree(sv,id,-1);return `<div class="si"><span class="ii big"><img src="${showCabImg(id)}" alt=""></span><div class="sn">${esc(SHOW_CABS[id].n)}</div><div class="sf">倉庫 ${fr} 個${fr<(+sv.cabs[id]||0)?`・擺出去 ${(+sv.cabs[id]||0)-fr} 個`:''}</div><button data-sc="${id}" ${fr>0?'':'disabled'}>賣 🪙 ${Math.round(SHOW_CABS[id].p*SELL_RATE)}</button></div>`}).join('')}${WL.map(k=>{const d=wDef(k),fr=wFree(sv,d.k,d.id,-1);return `<div class="si">${shopIcon('w',k)}<div class="sn">${esc(shopName('w',k))}</div><div class="sf">倉庫 ${fr} 個${fr<(+sv.wo[k]||0)?`・掛出去 ${(+sv.wo[k]||0)-fr} 個`:''}</div><button data-sw="${k}" ${fr>0?'':'disabled'}>賣 🪙 ${Math.round(d.p*SELL_RATE)}</button></div>`}).join('')}</div>`:'<div class="locked">展示間裡沒有可以賣的東西</div>';
    body+='<div class="hint">擺出去、掛出去的要先收起來才能賣・賣掉的會放上二手架，別人可以半價買</div>'}
  else if(sellSub==='bag'){const L=bagList().filter(([id])=>!['seed','crop','fig'].includes(ITEMS[id].kind)&&!ITEMS[id].honor);
    body=L.length?`<div class="shopgrid">${L.map(([id,n])=>`<div class="si">${mkBtn(id)}${itemIcon(id,'big')}<div class="sn">${esc(ITEMS[id].name)}</div><div class="sf">× ${n}${ITEMS[id].limited?' ✨限定':''}</div>${mhoTag(id)}<button data-ss="${id}">賣 🪙 ${sellP(id)}</button></div>`).join('')}</div>`:'<div class="locked">背包是空的</div>';
    body+='<div class="hint">按一次會問你確定，再按一次才會賣・擺在家裡的玩具要先「收回背包」才能賣</div>'}
  else{const L=[...own].filter(id=>ACC[id]);
    body=!mh?'<div class="locked">有家之後才能賣配件</div>':L.length?`<div class="shopgrid">${L.map(id=>{const on=petsOf(mh.id).filter(p=>Object.values(p.wear||{}).includes(id)).map(p=>p.name);
      return `<div class="si">${shopIcon('acc',id)}<div class="sn">${esc(ACC[id].n)}</div><div class="sf">${on.length?esc(on.join('、'))+' 戴著':'&nbsp;'}</div><button data-sa="${id}">賣 🪙 ${shopPrice('acc',id)}</button></div>`}).join('')}</div>`:'<div class="locked">衣櫃裡沒有配件</div>';
    body+='<div class="hint">配件是全家共用的，賣掉後全家的衣櫃都會少這件，毛孩身上戴著的也會脫下來</div>'}
  openModal(`<h3>🛍️ 毛二街</h3><p class="lead">我的金幣：<b class="coinv">🪙 ${coins}</b>・二手價是原價的一半・賣給店家是一成</p>
    <div class="tabs3"><button data-tt="buy" class="${tradeTab==='buy'?'on':''}">🛍️ 買東西</button><button data-tt="sell" class="${tradeTab==='sell'?'on':''}">💰 賣東西</button></div>
    ${tradeTab==='sell'?`<div class="rtabs"><button data-st="bag" class="${sellSub==='bag'?'on':''}">🎒 背包</button><button data-st="acc" class="${sellSub==='acc'?'on':''}">👗 衣櫃配件</button>${mh&&hasShow(mh)?`<button data-st="cab" class="${sellSub==='cab'?'on':''}">🗄️ 展示間</button>`:''}</div>`:''}
    ${body}<div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>`);
  const S=$('#sheet');
  S.querySelectorAll('[data-tt]').forEach(b=>b.onclick=()=>tradeSheet(b.dataset.tt));
  S.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>tradeSheet('sell',b.dataset.st));if(sellSub==='crop')cropBind(S);
  const pushStock=it=>{if(it&&it.id&&!(s.stock||[]).some(y=>y.id===it.id))(s.stock=s.stock||[]).push(it)};
  S.querySelectorAll('[data-sb]').forEach(b=>b.onclick=()=>{const x=(s.stock||[]).find(y=>y.id===b.dataset.sb);if(!x||S2BUY[x.id])return;const pr=shopPrice(x.t,x.item),nm=shopName(x.t,x.item);
    if((g.coins||0)<pr)return toast('金幣不夠喔');if(x.t==='acc'&&!myHouse())return toast('有家之後才能買配件');if((x.t==='cab'||x.t==='w')&&!(myHouse()&&hasShow(myHouse())))return toast('要先有展示間才能買這個喔');
    // v1.86：先在畫面上買好（不跳「處理中」），小島在背後確認；被別人先買走才退錢
    S2BUY[x.id]=Date.now();s.stock=(s.stock||[]).filter(y=>y.id!==x.id);g.coins=Math.max(0,(g.coins||0)-pr);sfx('coin');
    if(x.t==='acc'){const hid=myHouse().id,hh=house(hid);hh.acc=[...new Set([...(hh.acc||[]),x.item])];const a=APEND[hid]||(APEND[hid]={ids:[],t:0});a.ids=[...new Set(a.ids.concat([x.item]))];a.t=Date.now()}else if(x.t==='cab'||x.t==='w')showStore(myHouse().id,x,1);else bagAdd(x.item,1);
    save();updTix();dmTick('buy');toast(`撿到便宜！${nm} ${x.t==='acc'?'放進衣櫃了 👗':x.t==='cab'||x.t==='w'?'放進展示間的倉庫了 🗄️':'放進背包了 🎒'}`);keepScroll(()=>tradeSheet());shopBuyBg(x,pr,nm)});
  // v2.85：賣背包裡的東西也先在畫面上賣好（不用等小島），小島在背後確認；真的失敗才把東西和金幣退回
  S.querySelectorAll('[data-ss]').forEach(b=>b.onclick=()=>{const id=b.dataset.ss,pr=sellP(id),nm=ITEMS[id].name;if(!(bag()[id]>0))return;if(!armBtn(b,`確定賣？🪙${pr}`))return;
    const tmp={id:'tmp'+uid(),item:id,t:'item',at:Date.now(),src:'p',by:DB.me.nick};bagAdd(id,-1);pushStock(tmp);const rc=b.getBoundingClientRect();sfx('coin');grant(0,pr,{x:rc.left+rc.width/2,y:rc.top});save();updTix&&updTix();toast(`賣掉 ${nm}，拿到 🪙${pr}`);keepScroll(()=>tradeSheet());
    call('shopSell',{playerId:DB.me.id,item:id,t:'item',name:nm},true).then(r=>{if(r&&r.it)Object.assign(tmp,r.it);if(ONLINE)feedPush(`💰 ${DB.me.nick} 把 ${nm} 賣給毛二街`)}).catch(e=>{if(/太慢|連不上|Failed|Load failed|NetworkError/.test(e.message))return;
      s.stock=(s.stock||[]).filter(y=>y!==tmp);bagAdd(id,1);g.coins=Math.max(0,(g.coins||0)-pr);save();updTix&&updTix();toast(`沒賣成功，${nm} 和金幣退回去了：${e.message}`);if($('#sheet')&&/毛二街/.test(($('#sheet h3')||{}).textContent||''))keepScroll(()=>tradeSheet())})});
  S.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{const id=b.dataset.sc,mh2=myHouse(),pr=Math.round(SHOW_CABS[id].p*SELL_RATE),nm=SHOW_CABS[id].n;if(!mh2||!isFamily(mh2.id))return toast('正在跟小島同步，等一下再試');if(!armBtn(b,`確定賣？🪙${pr}`))return;
    if(!showDo(mh2.id,{op:'sellCab',id},()=>{g.coins=Math.max(0,(g.coins||0)-pr);save();updTix()}))return;
    const rc=b.getBoundingClientRect();sfx('coin');grant(0,pr,{x:rc.left+rc.width/2,y:rc.top});if(ONLINE)feedPush(`💰 ${DB.me.nick} 把展示櫃「${nm}」賣給毛二街`);toast(`賣掉 ${nm}，拿到 🪙${pr}`);keepScroll(()=>tradeSheet('sell','cab'))});
  S.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const k=b.dataset.sw,d=wDef(k),mh2=myHouse();if(!d)return;const pr=Math.round(d.p*SELL_RATE),nm=shopName('w',k);if(!mh2||!isFamily(mh2.id))return toast('正在跟小島同步，等一下再試');if(!armBtn(b,`確定賣？🪙${pr}`))return;
    if(!showDo(mh2.id,{op:'sellW',kind:d.k,id:d.id},()=>{g.coins=Math.max(0,(g.coins||0)-pr);save();updTix()}))return;
    const rc=b.getBoundingClientRect();sfx('coin');grant(0,pr,{x:rc.left+rc.width/2,y:rc.top});if(ONLINE)feedPush(`💰 ${DB.me.nick} 把${nm}賣給毛二街`);toast(`賣掉 ${nm}，拿到 🪙${pr}`);keepScroll(()=>tradeSheet('sell','cab'))});
  S.querySelectorAll('[data-sa]').forEach(b=>b.onclick=async()=>{const id=b.dataset.sa,mh2=myHouse(),pr=shopPrice('acc',id),nm=ACC[id].n;if(!mh2||!isFamily(mh2.id))return toast('正在跟小島同步，等一下再試');if(!armBtn(b,`確定賣？🪙${pr}`))return;
    let r;try{r=await call('shopSell',Object.assign(cred(),{item:id,t:'acc',name:nm}))}catch(e){return toast(e.message)}
    const hh=house(mh2.id);hh.acc=(hh.acc||[]).filter(x=>x!==id);if(APEND[mh2.id])APEND[mh2.id].ids=APEND[mh2.id].ids.filter(x=>x!==id);
    petsOf(mh2.id).forEach(p=>{if(!p.wear)return;let ch=false;for(const k in p.wear)if(p.wear[k]===id){delete p.wear[k];ch=true}if(ch){if(WPEND[p.id])WPEND[p.id].wear=Object.assign({},p.wear);rewearHome(p.id)}});
    pushStock(r&&r.it);const rc=b.getBoundingClientRect();sfx('coin');grant(0,pr,{x:rc.left+rc.width/2,y:rc.top});if(ONLINE)feedPush(`💰 ${DB.me.nick} 把 ${nm} 賣給毛二街`);toast(`賣掉 ${nm}，拿到 🪙${pr}`);keepScroll(()=>tradeSheet())});
}
