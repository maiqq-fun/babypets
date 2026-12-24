// 毛很多｜省電節拍、常數、本機資料、連線、試做模式、載入、共用小工具
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// v8.50 省電節拍（島主 12/17 手機很燙，治本）：手機只要畫面上有東西在動就每秒重畫整個畫面 60 次。
// 一直重複的小動畫（呼吸、Zz、雪、燈串…）、走路的移動、家裡和豪宅的程式動畫，全部對齊同一個節拍＝每秒 20 格，
// 同一格一起變，手機每秒最多重畫 20 次。fgSnap 每 0.3 秒把新出現的動畫改成一格一格（steps）並對齊節拍。
let FG=50;const FGT={};let RWN=0;
// v9.29 閒置省電（島主 12/19：先處理發燙）：1 分鐘沒碰畫面 → 程式動畫每秒 20 格改 10 格、小島裝飾（雪、鳥、風箏、波光、螃蟹）先停（body.idle）；一碰就恢復
let IDLE=false,IDLET=Date.now();
function idleWake(){IDLET=Date.now();if(IDLE){IDLE=false;FG=50;document.body.classList.remove('idle')}}
['pointerdown','keydown','wheel','touchstart'].forEach(k=>addEventListener(k,idleWake,{passive:true,capture:true}));
// 閒置時，還沒到下一格就先睡到那時候再排畫面（不要每秒醒來 60 次什麼都不做）；get／set＝存 raf 編號的變數，被換掉（離開、重開）就不接下去
let IDLN=0;function idleRaf(cb,get,set){const t=-(++IDLN);setTimeout(()=>{if(get()===t)set(requestAnimationFrame(cb))},Math.max(0,FG-12));return t}
setInterval(()=>{if(!IDLE&&Date.now()-IDLET>60000){IDLE=true;FG=100;document.body.classList.add('idle')}},5000);
function fgDue(now,k){const g=Math.floor(now/FG);if(FGT[k+'g']===g)return false;FGT[k+'g']=g;FGT[k]=now;return true}
function fgSnap(){if(document.hidden||!document.getAnimations)return;for(const a of document.getAnimations()){if(a._fg)continue;try{const e=a.effect,t=e&&e.getTiming&&e.getTiming();if(!t){a._fg=1;continue}const d=+t.duration||0,tr=typeof CSSTransition!=='undefined'&&a instanceof CSSTransition;
  if(!((t.iterations===Infinity&&d>=200)||(tr&&d>=700))||(t.easing&&t.easing!=='linear')){a._fg=1;continue}if(a.startTime==null){if(!a._fr){a._fr=1;a.ready.then(fgSnap,()=>{})}continue}a._fg=1;
  e.updateTiming({easing:'steps('+Math.max(2,Math.round(d/FG))+')'});const dl=+t.delay||0;a.startTime=Math.round((a.startTime+dl)/FG)*FG-dl}catch(er){a._fg=1}}}
setInterval(fgSnap,300);['animationstart','transitionrun'].forEach(k=>document.addEventListener(k,()=>{if(!fgSnap.q){fgSnap.q=1;requestAnimationFrame(()=>{fgSnap.q=0;fgSnap()})}},true));

// ================= 常數 =================
// 小島的地（v1.61 用排版工具自己排的）。0～13 是原本的地，6＝毛二街，14、15 是新增的
const SLOTS=[[400,279],[590,280],[237,634],[402,548],[795,334],[568,513],[517,781],[706,640],[696,885],[542,1062],[236,401],[377,941],[900,774],[853,557],[203,876],[778,1132]];
// v3.07：身分證外框用島主做的圖（idf_ 外框九宮格拉伸、ids_ 右下角郵戳）
const idKey=c=>{c=String(c||'#ff9a6b').toLowerCase().replace('#','');return ['ff9a6b','64b5f6','5fbf95','9b8cff','b98d62','f48fb1'].includes(c)?c:'ff9a6b'};
const NC_SHOW={'#ffe98a':'#f5e6c4','#ffc7d4':'#f1d3c9','#bfe3ff':'#d8e2e6','#c9f0c0':'#dde6cc','#ffd6a8':'#efd8bb'},ncShow=c=>NC_SHOW[String(c||'').toLowerCase()]||c;
const NOTE_COLORS=['#ffe98a','#ffc7d4','#bfe3ff','#c9f0c0','#ffd6a8'];
const MED_TYPES=['看診','疫苗','驅蟲','健檢','手術','用藥','其他'];
const EXP_CATS=['飼料','零食','用品','醫療','美容','保險','其他'];
const HOUR=3600e3;
const HUNGRY_H=12;   // 12 小時沒吃才算餓
// 🛍️ 毛二街（二手店）：當成一個特別的「家」，id 固定 shop2，佔第 7 塊地（slot 6）
const SHOP_ID='shop2',SHOP_SLOT=6,SHOP2_POS={x:SLOTS[6][0],y:SLOTS[6][1]},SHOP_RATE=.5,LIMIT_BASE=150;
const isShopH=h=>!!(h&&(h.kind==='shop'||h.id===SHOP_ID));
function shopSeed(){return {id:SHOP_ID,kind:'shop',slot:SHOP_SLOT,style:0,name:'毛二街',motto:'二手好物・撿便宜',room:'shop2',owned:[],poops:[],poopAt:Date.now(),toys:[],gifts:[],stock:[],rday:'',createdAt:Date.now()}}

// ================= 本機資料（試做版存在這支手機的瀏覽器） =================
const KEY='maohenduo_proto_v4';
// ★ 接上 Google 試算表：把 Apps Script 部署網址（/exec 結尾）貼在這裡；留空＝試做模式（只存在這支手機）
const API_URL='https://script.google.com/macros/s/AKfycbxPZVAM4VzgWgCmjhHfgi-o7JcJTyhkMUCIIxhF3OgDBQOTy-8C-XyUAZS0HEcy0Koq/exec';
const ONLINE=!!API_URL;
const OKEY='maohenduo_online_v1';
let DB;
function uid(){return Math.random().toString(36).slice(2,9)}
function sha256(str){
  const s=unescape(encodeURIComponent(str)),K=[],H=[];let p=2,n=0;
  const isP=x=>{for(let f=2;f*f<=x;f++)if(x%f===0)return false;return true},fr=x=>((x-Math.floor(x))*4294967296)|0;
  while(n<64){if(isP(p)){if(n<8)H[n]=fr(Math.pow(p,1/2));K[n]=fr(Math.pow(p,1/3));n++}p++}
  const w=[],bl=s.length*8,words=[];for(let i=0;i<s.length;i++)words[i>>2]|=s.charCodeAt(i)<<((3-i%4)*8);
  words[bl>>5]|=0x80<<(24-bl%32);words[((bl+64>>9)<<4)+15]=bl;
  const rr=(v,a)=>(v>>>a)|(v<<(32-a));let h=H.slice();
  for(let j=0;j<words.length;j+=16){const o=h.slice();
    for(let i=0;i<64;i++){if(i<16)w[i]=words[j+i]|0;else{const a=w[i-15],b=w[i-2];w[i]=(w[i-16]+(rr(a,7)^rr(a,18)^(a>>>3))+w[i-7]+(rr(b,17)^rr(b,19)^(b>>>10)))|0}
      const t1=(h[7]+(rr(h[4],6)^rr(h[4],11)^rr(h[4],25))+((h[4]&h[5])^(~h[4]&h[6]))+K[i]+w[i])|0,t2=((rr(h[0],2)^rr(h[0],13)^rr(h[0],22))+((h[0]&h[1])^(h[0]&h[2])^(h[1]&h[2])))|0;
      h=[(t1+t2)|0].concat(h);h[4]=(h[4]+t1)|0;h.length=8}
    for(let i=0;i<8;i++)h[i]=(h[i]+o[i])|0}
  return h.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
function hashPw(pw){return sha256('mhd:'+pw)}
let TDW='',TDWt=0,TDWF=null;function todayTW(){const n=Date.now();if(TDW&&n-TDWt<15000&&!window.XT_NOW&&!window.XMS_FORCE)return TDW;TDWt=n;try{TDWF=TDWF||new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei'});TDW=TDWF.format(new Date())}catch(e){TDW=new Date().toISOString().slice(0,10)}return TDW}   // v3.94：15 秒內直接用上次算的（原本公園每一格都重算，很耗電）
function seed(){
  const now=Date.now();const H=(slot,style,name,motto,pets)=>({id:uid(),slot,style,name,motto,pw:hashPw('1234'),room:'basic1',owned:[],createdAt:now-86400e3*5,poops:[{id:uid(),x:220,y:1080},{id:uid(),x:640,y:990}],poopAt:now,_pets:pets});
  const houses=[
    H(1,2,'阿橘小屋','每天都在掉橘毛',[{name:'阿橘',species:'貓',breed:'橘貓',sex:'♂',birthday:'2020-04-01',color:'橘白',about:'飯量是別人的兩倍',trait:'貪吃'}]),
    H(2,3,'豆花蘑菇屋','',[{name:'豆花',species:'貓',breed:'玳瑁',sex:'♀',birthday:'2021-'+todayTW().slice(5),color:'黑橘玳瑁',about:'膽小但很愛吃，聽到罐頭聲會衝出來',card:'#f48fb1',trait:'黏人'}]),
    H(3,4,'毛球莊','兩隻狗一隻貓',[{name:'毛球',species:'狗',breed:'博美',sex:'♂',birthday:'2019-12-24',color:'奶油',about:'看到鏡子會吵架',trait:'活潑'},{name:'黑糖',species:'貓',breed:'米克斯',sex:'♀',birthday:'2022-06-10',color:'黑',about:'夜行性',trait:'高冷'}]),
    H(4,5,'小白窩','',[{name:'小白',species:'狗',breed:'柴犬',sex:'♀',birthday:'2021-09-09',color:'白柴',about:'不給摸屁股',trait:'高冷'}]),
    H(5,6,'胖虎麵包坊','',[{name:'胖虎',species:'狗',breed:'法鬥',sex:'♂',birthday:'2022-01-15',color:'虎斑',about:'打呼很大聲',trait:'愛睡'}]),
    H(7,9,'南瓜家','',[{name:'南瓜',species:'兔',breed:'垂耳兔',sex:'♀',birthday:'2023-10-31',color:'橘',about:'會自己開籠子',trait:'活潑'}]),
    H(8,10,'海風小屋','',[{name:'浪浪',species:'狗',breed:'米克斯',sex:'♂',birthday:'2024-03-03',color:'黑白',about:'剛被收編，還在適應',trait:'黏人'}]),
    H(9,12,'可可莊園','',[{name:'可可',species:'倉鼠',breed:'黃金鼠',sex:'♀',birthday:'2025-05-05',color:'奶茶',about:'臉頰永遠塞滿',trait:'貪吃'}]),
  ];
  const pets=[],weights=[];let no=1;
  houses.forEach(h=>{h._pets.forEach(p=>{const id=uid();pets.push({id,houseId:h.id,no:no++,breed:'',fixed:'',chip:'',allergy:'',card:CARD_COLORS[(no)%6][1],createdAt:now-86400e3*4,...p});
    const base={狗:6,貓:4.2,兔:1.8,倉鼠:0.12}[p.species]||3;
    [['2026-05-01',0.92],['2026-07-01',0.96],['2026-09-01',0.99],['2026-11-01',1]].forEach(([d,k])=>weights.push({id:uid(),petId:id,date:d,kg:+(base*k).toFixed(2),createdAt:now}))});delete h._pets});houses.push(shopSeed());
  return {v:2,me:null,houses,pets,weights,medical:[],expenses:[],notes:[
    {id:uid(),houseId:houses[1].id,by:'阿橘',text:'豆花今天好可愛！下次帶罐罐來',color:'#ffe98a',createdAt:now-HOUR*3},
    {id:uid(),houseId:houses[1].id,by:'小白',text:'週末一起去狗公園嗎？',color:'#bfe3ff',createdAt:now-HOUR*2}],
    feed:[{t:'阿橘 幫 豆花 清了大便 🧹',at:now-HOUR*0.2},{t:'小白 在 豆花蘑菇屋 貼了便利貼 📝',at:now-HOUR*2},{t:'胖虎 量了體重 ⚖️',at:now-HOUR*5},{t:'海風小屋 搬來了新成員「浪浪」🐾',at:now-86400e3}],
    players:houses.flatMap((h,i)=>[['阿橘','豆花','毛球','小白','胖虎','南瓜','浪浪','可可'][i]].concat(i%3===0?['小米']:[]).map((n,j)=>({id:'demo'+i+'_'+j,nick:n,houseId:h.id}))),tlogs:[],
    game:{coins:30,tickets:1,prog:{poop:8,note:3,feed:4,weight:2},noteDay:['',0],feedAt:{},weightDay:''},owned:{},nextNo:no};
}
// v1.82：舊資料、從小島拿回來的遊戲資料可能少欄位（例如 noteDay、feedAt），補齊才不會在別人家貼便利貼、餵飯時出錯
function fixGame(g){g=g&&typeof g==='object'?g:{};const e=emptyGame();Object.keys(e).forEach(k=>{if(g[k]==null)g[k]=e[k]});if(typeof g.prog!=='object')g.prog={};Object.keys(e.prog).forEach(k=>{if(g.prog[k]==null)g.prog[k]=0});if(!Array.isArray(g.noteDay))g.noteDay=['',0];if(typeof g.feedAt!=='object')g.feedAt={};if(typeof g.bag!=='object')g.bag={};if(!g.cvV){Object.keys(g.bag||{}).forEach(k=>{const m=/^((bn_04|bd_19|pbd_01|lt_01|bf_01|fc_06|rug_05))[mblck]$/.exec(k);if(m){g.bag[m[1]]=(+g.bag[m[1]]||0)+Math.max(0,+g.bag[k]||0);delete g.bag[k]}});g.cvV=1}   if(!g.mouseV){['z3_55','z6_63'].forEach(k=>{const n=Math.max(0,+g.bag[k]||0);if(n)g.bag.n_mouse=(+g.bag.n_mouse||0)+n;delete g.bag[k]});g.mouseV=1}if(!g.bunkV){let n=0;['bf_04','bp_04'].forEach(k=>{n+=Math.max(0,+g.bag[k]||0);delete g.bag[k]});g.bunkV=1;if(n>0){g.coins=(+g.coins||0)+300*n;g.bunkMsg=n;setTimeout(bunkPop,4000)}}return g}
function bunkPop(){const g=typeof DB!=='undefined'&&DB&&DB.game;if(!g||!g.bunkMsg)return;if(typeof topPop!=='function'||!document.body)return setTimeout(bunkPop,2000);const n=g.bunkMsg;delete g.bunkMsg;save();updHud&&updHud();topPop(`雙層床有瑕疵先撤下來了，背包裡的 ${n} 張已經收走，退你 🪙${n*300}`)}
function emptyGame(){return {coins:0,tickets:1,prog:{poop:0,note:0,feed:0,weight:0,treat:0,gift:0},bag:{},noteDay:['',0],feedAt:{},weightDay:''}}
function load(){
  if(ONLINE){let o={};try{o=JSON.parse(localStorage.getItem(OKEY)||'{}')}catch(e){}
    // v1.81：先用上次存下來的小島畫面（最多 3 天內），連上小島後再換成最新的 → 打開時不會看起來像被登出
    let c={};try{c=JSON.parse(localStorage.getItem(OKEY+'_c')||'{}');if(!(Date.now()-(+c.at||0)<3*864e5))c={}}catch(e){c={}}
    const hs=Array.isArray(c.houses)?c.houses:[],ow={};hs.forEach(h=>{if(!Array.isArray(h.poops))h.poops=[];ow[h.id]=Array.isArray(h.owned)?h.owned:[]});
    return {me:o.me||null,game:fixGame(o.game||emptyGame()),houses:hs,pets:c.pets||[],weights:[],medical:[],expenses:[],notes:c.notes||[],feed:c.feed||[],owned:ow,famOk:false,players:c.players||[],tlogs:[],notice:c.notice||null,center:c.center||null,rooms:c.rooms||[],facLay:c.facLay||null,shopLay:c.shopLay||null,isle5:c.isle5||null,fromCache:!!hs.length}}
  let db=null;try{const s=localStorage.getItem(KEY);if(s)db=JSON.parse(s)}catch(e){}if(!db)db=seed();
  if(!db.houses.some(h=>h.id==='park'))db.houses.push({id:'park',kind:'park',slot:-1,style:0,name:'毛毛公園',motto:'',room:'park',owned:[],poops:[],toys:[],gifts:[]});
  if(!db.houses.some(isShopH)){const sh=shopSeed();if(db.houses.some(h=>h.slot===SHOP_SLOT))sh.slot=-1;db.houses.push(sh)}return db}
let pushT;
let lastPush='';
function save(){
  if(DB.game&&typeof DB.game.coins==='number'&&DB.game.coins!==Math.round(DB.game.coins))DB.game.coins=Math.round(DB.game.coins)||0;
  try{if(ONLINE)localStorage.setItem(OKEY,JSON.stringify({me:DB.me,game:DB.game}));else localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){toast('手機空間不夠，這次的變更可能沒存到')}
  // v1.82：遊戲資料真的有變才送到小島（原本每次 save 都送，連每 45 秒同步一次也送 → 小島很忙）
  if(ONLINE&&DB.me){clearTimeout(pushT);pushT=setTimeout(()=>{const j=JSON.stringify([DB.me.nick,DB.game]);if(j===lastPush)return;api('savePlayer',{player:{id:DB.me.id,nick:DB.me.nick,game:DB.game}}).then(()=>{lastPush=j}).catch(()=>{})},1500)}
}
// v3.93：馬上把背包送到小島、等小島收到才繼續（寄賣、高價收購前用；原本等 1.6 秒，小島忙的時候背包還沒到 → 「背包裡的公仔數量不夠」）
async function savePush(){save();if(!ONLINE||!DB.me)return;clearTimeout(pushT);const j=JSON.stringify([DB.me.nick,DB.game]);if(j===lastPush)return;await apiRetry('savePlayer',{player:{id:DB.me.id,nick:DB.me.nick,game:DB.game}});lastPush=j}
// ---------- 連線 ----------
async function api(action,payload){
  // 最多等 30 秒（上傳照片 60 秒），不會一直卡在「處理中」
  const ac=typeof AbortController!=='undefined'?new AbortController():null,tm=ac&&setTimeout(()=>ac.abort(),action==='upload'?60000:30000);let res;
  try{res=await fetch(API_URL,{method:'POST',body:JSON.stringify(Object.assign({action},payload||{})),signal:ac?ac.signal:undefined})}
  catch(e){if(e&&e.name==='AbortError')throw new Error('小島回應太慢了，等一下再試一次');throw e}finally{clearTimeout(tm)}
  const j=await res.json();if(!j.ok)throw new Error(j.error||'連線失敗');return j.data;
}
let lastTap=null;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#sheet button');if(b)lastTap=b},true);
function lockSheet(on){const sh=$('#sheet');if(!sh)return;if(lastTap&&sh.contains(lastTap)&&!lastTap.classList.contains('primary'))lastTap.classList.toggle('sending',on);if(!on)lastTap=null;sh.querySelectorAll('button').forEach(b=>{if(on){b.dataset.wd=b.disabled?'1':'';b.disabled=true}else if(b.dataset.wd!==undefined){b.disabled=b.dataset.wd==='1';delete b.dataset.wd}});
  const pr=sh.querySelector('.row2 .primary');if(pr){if(on){if(!pr.dataset.txt){pr.dataset.txt=pr.textContent;pr.textContent='送出中…'}}else if(pr.dataset.txt){pr.textContent=pr.dataset.txt;delete pr.dataset.txt}}}
let busyN=0,busyT=null;function busy(on){busyN+=on?1:-1;clearTimeout(busyT);if(busyN>0)busyT=setTimeout(()=>{if(busyN>0)$('#busy').classList.remove('hidden')},350);else $('#busy').classList.add('hidden')}
const cred=()=>({playerId:DB.me&&DB.me.id,houseId:DB.me&&DB.me.houseId,pw:DB.me&&DB.me.pw});
// 後端忙線（鎖定逾時＝請求根本沒被執行）時，自動等一下再試，最多 2 次
async function apiRetry(action,payload){for(let i=0;;i++){try{return await api(action,payload)}catch(e){if(i<2&&/鎖定逾時/.test(e.message)){await new Promise(r=>setTimeout(r,2500));continue}throw e}}}
async function call(action,payload,quiet){
  if(action==='danceScore'||action==='arcadeScore')try{acHook(action==='arcadeScore'?'mole':payload.mode,+payload.score)}catch(e){}   // v8.15 今日挑戰
  {const n=npcCall(action,payload);if(n!==undefined)return n}
  if(!ONLINE){const r=LOCAL[action](payload||{});save();return r}
  if(!quiet){busy(true);lockSheet(true)}
  {const a=altOn();if(a&&action!=='getState'&&(!payload||payload.slot===undefined))payload=Object.assign({},payload,{slot:a.k})}
  try{return await apiRetry(action,payload)}catch(e){if(/Failed to fetch|NetworkError|Load failed/.test(e.message))throw new Error('連不上小島，請檢查網路再試一次');if(/鎖定逾時/.test(e.message))throw new Error('小島現在有點忙，等一下再試一次');throw e}
  finally{if(!quiet){busy(false);lockSheet(false)}}
}
// 剛做完的動作先記在手機上，避免同步回來的舊資料把它蓋掉
const PEND={wake:{},walk:{},home:{},bath:{}},PICKED=new Set(),FED={};
const GONEPOOP={},GONE={},ADDS={notes:[],tlogs:[],weights:[],medical:[],expenses:[]};
function keepLists(){const nw=Date.now();for(const id in GONE)if(nw-GONE[id]>5*60e3)delete GONE[id];
  for(const k in ADDS){ADDS[k]=ADDS[k].filter(o=>nw-o._t<5*60e3);if(!Array.isArray(DB[k]))DB[k]=[];DB[k]=DB[k].filter(x=>!GONE[x.id]);ADDS[k].forEach(o=>{if(!GONE[o.id]&&!DB[k].some(x=>x.id===o.id))DB[k].push(o)})}}
function optAdd(k,o){o._t=Date.now();(DB[k]=DB[k]||[]).push(o);ADDS[k].push(o);return o}
function optDone(k,o,r){if(r&&r.id){Object.assign(o,r)}}
function optFail(k,o){DB[k]=(DB[k]||[]).filter(x=>x!==o);ADDS[k]=ADDS[k].filter(x=>x!==o)}
// v1.83：農田剛種、剛澆、剛收的格子先記著，小島還沒確認前同步回來也不會被蓋掉（植物不會突然不見）
// v2.80：網路太慢（請求可能其實成功了）時不要把畫面退回去，改成重新跟小島要一次真正的狀態
const FARM_NET=e=>/太慢|連不上|Failed to fetch|Load failed|NetworkError|連線失敗/.test(String(e&&e.message||''));
async function farmTruth(hid,i){const o=FARMP[hid];if(o)delete o[i];for(let k=0;k<30&&syncing;k++)await new Promise(r=>setTimeout(r,500));try{await sync(true)}catch(x){}try{renderFarm()}catch(x){}const h=house(hid);return h&&h.farm&&Array.isArray(h.farm.p)?h.farm.p[i]||null:null}
// v3.09：同一格田的動作排隊一個一個送（種完馬上澆水時，澆水不會比種子先到小島）；舊的回應不蓋掉後來的動作
const FQ={},FSEQ={};function farmQ(k,fn){const p=(FQ[k]||Promise.resolve()).catch(()=>{}).then(fn);FQ[k]=p;return p}
const farmSeq=k=>FSEQ[k]=(FSEQ[k]||0)+1;
const FARMP={};function farmPend(hid,i,cell){(FARMP[hid]=FARMP[hid]||{})[i]={c:cell?JSON.parse(JSON.stringify(cell)):null,t:Date.now()}}
function farmDone(hid,i,cell){const o=FARMP[hid]&&FARMP[hid][i];if(!o)return;o.done=Date.now();if(cell!==undefined)o.c=cell?JSON.parse(JSON.stringify(cell)):null}   // 不馬上放掉，等同步回來的資料一樣才放
const cellSig=c=>c?c.c+'|'+(+c.at)+'|'+((c.w||[]).length):'';
function keepFarm(){const nw=Date.now();for(const hid in FARMP){const h=house(hid);if(!h||!h.farm)continue;for(const i in FARMP[hid]){const o=FARMP[hid][i];h.farm.p=h.farm.p||[];
  if(o.done&&(cellSig(h.farm.p[i])===cellSig(o.c)||nw-o.done>120000)){delete FARMP[hid][i];continue}if(!o.done&&nw-o.t>120000){delete FARMP[hid][i];continue}h.farm.p[i]=o.c}}}
function keepPending(){if(window.MH)MH.keep();keepXt();keepToys();keepShow();keepFarm();keepLists();keepReplies();keepWear();const nw=Date.now();for(const id in GONEPOOP)if(nw-GONEPOOP[id]>5*60e3)delete GONEPOOP[id];DB.houses.forEach(h=>{if(Array.isArray(h.poops))h.poops=h.poops.filter(x=>!GONEPOOP[x.id])});for(const id in GONEGIFT)if(nw-GONEGIFT[id]>5*60e3)delete GONEGIFT[id];DB.houses.forEach(h=>{if(Array.isArray(h.gifts)){h.gifts=h.gifts.filter(x=>!(GONEGIFT[x.id]&&!x.admin));h.gifts.forEach(x=>{if(x.admin&&GONEGIFT[x.id]&&DB.me)x.opened=[...new Set([...(Array.isArray(x.opened)?x.opened:[]),DB.me.id])]})}});const now=Date.now(),T=120000;
  DB.pets.forEach(p=>{const bp=PEND.bath[p.id];if(bp&&now-bp.t<T&&!(+p.bathAt>=bp.v))p.bathAt=bp.v;const w=PEND.wake[p.id];if(w&&now-w.t<T&&!(+p.wakeUntil>=w.v))p.wakeUntil=w.v;const f=FED[p.id];if(f&&now-f.t<T&&!(+p.lastFed>=f.v)){p.lastFed=f.v;p.meals=f.m;p.mealDay=f.d}});
  for(const pid in PEND.walk){const w=PEND.walk[pid];if(now-w.t>T)continue;allWH().forEach(h=>{if(h.id!==w.hid)h.guests=(h.guests||[]).filter(g=>g.petId!==pid)});const h=house(w.hid);if(h&&!(h.guests||[]).some(g=>g.petId===pid))(h.guests=h.guests||[]).push(w.g)}
  for(const pid in PEND.home){const w=PEND.home[pid];if(now-w.t>T)continue;allWH().forEach(h=>h.guests=(h.guests||[]).filter(g=>g.petId!==pid))}}
// v3.12：擺玩具失敗時，把「剛擺的」從 pending 拿掉（不然同步時又冒出來、背包也退回＝多一個）；網路太慢的話先問小島到底有沒有擺上去
// v3.14：玩具的動作（移動、翻面、收回）在小島很忙／太慢時自動再送（這些動作送兩次也不會錯）；送的時候記住是哪一間（民宿2），中途換畫面也不會送錯
const toyK=key=>String(key).endsWith(':2')?'toys2':String(key).endsWith(':3')?'toys3':'toys';
const TOY_RETRY=e=>/忙|太慢|連不上|Failed to fetch|Load failed|NetworkError|鎖定/.test(String(e&&e.message||''));
async function toySync(){for(let i=0;i<30&&syncing;i++)await new Promise(r=>setTimeout(r,500));try{await sync(true)}catch(x){}}
async function toyCall(action,payload,key){const a=altOn();payload=Object.assign({},payload,{slot:a?a.k:''});let err;
  for(let i=0;i<4;i++){try{toyPend(key);return await call(action,payload,true)}catch(e){err=e;if(!TOY_RETRY(e))break;await new Promise(r=>setTimeout(r,2000*(i+1)))}}throw err}
async function toyMoveFail(key,id,render,e){const tp=TOYP[key];if(tp)delete tp.mv[id];await toySync();try{render()}catch(x){}toast('移動沒成功：'+e.message)}
async function toyRmFail(hid,key,t,undoBag,render,e){const tp=TOYP[key];if(tp)delete tp.rm[t.id];const k=toyK(key);if(TOY_RETRY(e))await toySync();
  const H=houseRaw(hid);if(!H)return;const has=()=>(H[k]||[]).some(x=>x.id===t.id);if(TOY_RETRY(e)&&!has())return;
  if(!has())(H[k]=H[k]||[]).push(t);undoBag();try{render()}catch(x){}toast(e.message)}
// 民宿剛擺的玩具：小島回來真正的編號後，擺好之前做的移動／翻面也補送（以前會被小島忽略，之後跳回原位）
function f2Placed(tmp,t,key){const old=tmp.id,tp=toyPend(key),mv=tp.mv[old];tmp.id=t.id;delete tp.mv[old];if(mv){tp.mv[t.id]=mv;Object.assign(tmp,mv);toyCall('moveToy',Object.assign(cred(),{toyId:t.id,x:mv.x,y:mv.y,flip:!!mv.flip,floor:2}),key).catch(()=>{})}}
async function toyFail(hid,key,tmp,refund,render,err){const tp=TOYP[key];if(tp)tp.add=tp.add.filter(a=>a!==tmp);
  const k=toyK(key),drop=()=>{const H=houseRaw(hid);if(H)H[k]=(H[k]||[]).filter(x=>x!==tmp)};
  if(FARM_NET(err)){for(let i=0;i<30&&syncing;i++)await new Promise(r=>setTimeout(r,500));try{await sync(true)}catch(x){}
    const H=houseRaw(hid),f=H&&(H[k]||[]).find(t=>t!==tmp&&t.item===tmp.item&&Math.abs(t.x-tmp.x)<3&&Math.abs(t.y-tmp.y)<3);
    if(f){drop();try{render()}catch(x){}return toast('擺好了 🧸')}}
  drop();refund();try{render()}catch(x){}toast(err.message)}
const TOYP={};function toyPend(hid){const o=TOYP[hid]||(TOYP[hid]={add:[],rm:{},mv:{},t:0});o.t=Date.now();return o}
// v2.84：民宿的玩具也一樣（key 是「家id:2」→ toys2），剛搬、剛擺、剛收的同步回來不會被舊資料蓋掉
function keepToys(){for(const key in TOYP){const o=TOYP[key],[hid,fl]=key.split(':'),k=fl==='2'?'toys2':fl==='3'?'toys3':'toys',h=houseRaw(hid);if(!h||Date.now()-o.t>120000)continue;let T=(h[k]||[]).filter(x=>!o.rm[x.id]);
  o.add.forEach(a=>{if(!o.rm[a.id]&&!T.some(x=>x.id===a.id))T.push(a)});T.forEach(x=>{const m=o.mv[x.id];if(m)Object.assign(x,m)});h[k]=T}}
const MAILDONE=new Set();
function claimMail(ml){const g=DB.game,ids=[];ml.forEach(m=>{ids.push(m.id);if(MAILDONE.has(m.id))return;MAILDONE.add(m.id);const msg=[];
    if(m.setCoins!=null){g.coins=Math.max(0,+m.setCoins||0);setTimeout(()=>{updHud();openModal(`<div style="text-align:center"><div class="giftopen">👑</div><h3>島主調整了你的金幣</h3><p class="lead">現在有 🪙 ${g.coins}</p></div><div class="row2"><button data-close>知道了</button></div>`)},900);return}
    if(+m.coins){g.coins=(g.coins||0)+ +m.coins;msg.push(`${m.coins} 金幣`)}if(+m.tickets){g.tickets=(g.tickets||0)+ +m.tickets;msg.push(`${m.tickets} 張抽卡券`)}
    if(m.item&&ITEMS[m.item]&&+m.n){bagAdd(m.item,+m.n);msg.push(`${ITEMS[m.item].name} ×${m.n}`)}
    if(msg.length)setTimeout(()=>openModal(`<div style="text-align:center"><div class="giftopen">👑</div><h3>島主送你禮物！</h3>${m.msg?`<p class="lead">「${esc(m.msg)}」</p>`:''}<p class="lead">${msg.join('、')}</p></div><div class="row2"><button data-close>謝謝島主 🎉</button></div>`),900)});
  save();updTix();api('claimMail',{playerId:DB.me.id,ids}).catch(()=>{})}
let syncing=false,lastSig='';
let T_OFF=0;const sNow=()=>Date.now()+T_OFF;   // v2.39：小島的時間（手機時間不準時，農田用這個算）
// v2.32：線上時每 12 秒只問便利貼有沒有新的（不用等 45 秒的整島同步），有人留言、回覆就馬上跳通知
let nwSince=0,nwBusy=false,nwOff=false;
async function noteWatch(){if(!ONLINE||nwOff||nwBusy||document.visibilityState!=='visible'||!DB.me||!DB.synced)return;nwBusy=true;
  try{const r=await api('noteWatch',Object.assign(cred(),{since:nwSince||Date.now()-60e3}));nwSince=(+r.now||Date.now())-15e3;
    const L=Array.isArray(r.notes)?r.notes:[];if(L.length){DB.notes=DB.notes||[];L.forEach(n=>{if(GONE[n.id])return;const i=DB.notes.findIndex(x=>x.id===n.id);if(i>=0)DB.notes[i]=Object.assign(DB.notes[i],n);else DB.notes.push(n)});
      notePop();updBell();if(home&&!$('#home').classList.contains('hidden')&&L.some(n=>n.houseId===home.id)&&typeof renderBoard==='function')renderBoard()}}
  catch(e){if(/不認識的動作/.test(e.message))nwOff=true}finally{nwBusy=false}}
setInterval(noteWatch,12000);
async function sync(quiet){
  if(!ONLINE||syncing)return;syncing=true;
  try{const t0=Date.now(),d=await api('getState',Object.assign(cred(),{where:curWhere(),i5at:(DB.isle5&&DB.isle5.at)||0}));if(d.isle5&&d.isle5.v)DB.isle5=d.isle5;else if(!d.isle5)DB.isle5=null;if(+d.now){const o=+d.now-(t0+Date.now())/2;T_OFF=Math.abs(o)<5000?0:o}
    Object.assign(DB,{houses:d.houses,pets:d.pets,weights:d.weights,medical:d.medical,expenses:d.expenses,notes:d.notes,feed:d.feed,famOk:d.famOk,players:d.players||[],tlogs:d.tlogs||[]});
    DB.houses.forEach(h=>{if(!Array.isArray(h.poops))h.poops=[]});
    facSet(d.facg);keepPending();xtMemoDefs();if(!SHOPLAY_AT||SHOPLAY_AT<t0)DB.shopLay=d.shopLay||null;if(!FACLAY_AT||FACLAY_AT<t0)DB.facLay=d.facLay||DB.facLay||null;DB.facStaff=d.facStaff;setTimeout(()=>{xtSync();xtRemind();pet2Fix().then(cat837Fix)},600);DB.letters=(d.letters||[]).filter(l=>!LGONE[l.id]).map(l=>Object.assign(l,LSTATE[l.id]||{},CLAIMED['l:'+l.id]?{claimed:true}:{}));DB.drops=(d.drops||[]).filter(x=>!PICKED.has(x.id));DB.notice=d.notice&&d.notice.t&&!(+d.notice.until&&Date.now()>+d.notice.until)?d.notice:null;DB.center=d.center||DB.center||null;DB.applies=d.applies||[];DB.rooms=d.rooms||DB.rooms||[];if(d.roompos)applyRoomPos(d.roompos);if(d.npc&&typeof d.npc==='object')DB.npc=d.npc;DB.npcMy=Array.isArray(d.npcMy)?d.npcMy:[];if(d.catDefs)applyCatDefs(d.catDefs);if(d.cats)applyCats(d.cats);applyMerge(d.imerge);if(Array.isArray(d.bbx)){DB.bbx=d.bbx;bbRegister()}applyRooms();DB.amail=+d.amail||0;setTimeout(updAdminBadge,0);DB.kuji=d.kuji||DB.kuji||null;DB.online=d.online||[];setTimeout(checkAdminGifts,600);DB.rank=d.rank||DB.rank||null;osLogin();pushCheckLater();setTimeout(noticePop,1200);DB.dbl=d.dbl||'';DB.adminId=d.adminId||'';DB.star=d.star||null;DB.xmas=d.xmas||null;DB.trades=Array.isArray(d.trades)?d.trades:(DB.trades||[]);if(typeof xcSync==='function')setTimeout(xcSync,0);if(typeof bgmSync==='function')setTimeout(bgmSync,0);DB.jobs=d.jobs||null;DB.thief=d.thief||null;setTimeout(jobPayCheck,1500);if(d.player){DB.starDone=+d.player.starDone||0;DB.xmasDone=+d.player.xmasDone||0}   // v2.29：後端找不到玩家（無痕、資料被換掉）時不要整個卡住
    if(!d.player&&DB.me&&DB.me.houseId&&!d.houses.some(h=>h.id===DB.me.houseId))DB.me.houseId=null;   // 家不在島上了 → 可以重新蓋／加入
    setTimeout(announceLetters,0);setTimeout(updGuestBar,0);setTimeout(notePop,500);setTimeout(()=>{try{pfAsk()}catch(e){}},2500);
    if(d.player&&DB.me){DB.me.code=d.player.code||DB.me.code;if(d.player.pin)DB.me.pin=d.player.pin;const ml=Array.isArray(d.player.mail)?d.player.mail:[];if(ml.length)claimMail(ml)}
    DB.owned={};d.houses.forEach(h=>DB.owned[h.id]=Array.isArray(h.owned)?h.owned:[]);
    if(d.player&&d.player.bb&&typeof d.player.bb==='object'&&!bbBusy)DB.bb=d.player.bb;
    if(d.player&&DB.me){DB.me.houseId=d.player.houseId||null;if(!DB.gameSynced&&d.player.game&&d.player.game.prog&&!localStorage.getItem(OKEY+'_g')){DB.game=fixGame(d.player.game);sndOn=avPref('snd');musOn=avPref('mus');updSndBtns();updMusBtns&&updMusBtns()}}
    if(d.player&&d.player.inbox&&+d.player.inbox.n>0){const ib=d.player.inbox;let k=0;for(let i=0;i<+ib.n;i++)if(reward('guest'))k++;if(k)toast(`你的毛孩在朋友家被照顧了 ${k} 次 💕`);api('claimInbox',{playerId:DB.me.id}).catch(()=>{})}
    if(d.catVer!=null&&+d.catVer!==+CAT.ver)loadCatalog(d.catVer);
    DB.gameSynced=true;DB.synced=true;DB.fromCache=false;syncFail=0;setTimeout(dailyLogin,800);try{localStorage.setItem(OKEY+'_g','1')}catch(e){}
    const sig=JSON.stringify([(DB.isle5||{}).at,d.houses,d.pets,DB.drops,DB.facLay,DB.shopLay,d.online,d.notes,(d.feed||[])[0],DB.letters.length,DB.notice,DB.applies,d.kuji,d.star,d.jobs,Math.floor(Date.now()/600000)]);
    save();if(sig!==lastSig){lastSig=sig;try{localStorage.setItem(OKEY+'_c',JSON.stringify({at:Date.now(),houses:d.houses,pets:d.pets,players:d.players||[],notes:d.notes,feed:d.feed,notice:DB.notice,center:DB.center,rooms:DB.rooms,facLay:DB.facLay,shopLay:DB.shopLay,isle5:DB.isle5}))}catch(e){try{localStorage.removeItem(OKEY+'_c')}catch(x){}}rerender()}   // v9.48：資料沒變（每 10 分鐘還是會存一次）就不重存、不重畫（存一次要把全島資料轉成文字，手機會頓一下）else{tickerShow();updBell()}if($('#farmv')&&typeof renderFarm==='function')renderFarm();
  }catch(e){if(!quiet&&DB.synced)toast('連不上小島：'+e.message);
    if(!DB.synced&&++syncFail<=8){conBar(true);setTimeout(()=>sync(true),3000+syncFail*1500)}else if(!DB.synced){conBar(false);toast('連不上小島，網路好了會自動再試 🙏')}}
  finally{syncing=false;if(DB.synced)conBar(false)}
}
let syncFail=0;
// 還沒連上小島時，左上顯示「連線中…」，不要顯示「參觀中／還沒有家」
function conBar(on){let b=$('#conbar');if(!b){b=document.createElement('div');b.id='conbar';b.className='noic';b.textContent='🔄 正在連上小島…';$('#icol').appendChild(b)}b.style.display=on?'':'none';updGuestBar()}
// v9.60（舞池閃退）：玩遊戲時（舞池尋寶、玩個毛各遊戲）背後不重畫小島和家，等遊戲關掉再補畫，省 iPhone 記憶體
const gameBusy=()=>!!document.querySelector('.arcov,.tmov,#dancev');let RR_WAIT=0;
function rerender(){
  if(gameBusy()){RR_WAIT=1;tickerShow();updBell();return}RR_WAIT=0;
  if(home&&home.fac){facSync();tickerShow();updBell();return}
  if(home&&house(home.id)){setHname(house(home.id));$('#roombg').src=roomImg(house(home.id).room);const ids=petsOf(home.id).map(p=>p.id).join();if(ids!==home.pets.map(r=>r.id).join())openHome(home.id,true);else renderHome()}
  else if(home){$('#back').click()}
  else renderIsland();
  tickerShow();updBell();
}
// ---------- 試做模式：在手機裡模擬後端 ----------
const LOCAL={
  savePlayer({player}){DB.players=DB.players||[];const o=DB.players.find(x=>x.id===player.id);if(o)o.nick=player.nick;else DB.players.push({id:player.id,nick:player.nick,houseId:DB.me&&DB.me.houseId||''});return true},
  buildHouse({house:b,pw}){
    if(DB.houses.some(h=>h.slot===b.slot))throw new Error('這塊地剛剛被別人蓋走了，換一塊吧');
    if(DB.houses.some(h=>h.name===b.name))throw new Error('島上已經有同名的家了');
    const h={id:uid(),slot:b.slot,style:b.style,name:b.name,motto:b.motto,room:b.room,pw,owned:[],poops:[],poopAt:Date.now(),createdAt:Date.now()};
    DB.houses.push(h);const me=(DB.players||[]).find(x=>x.id===DB.me.id);if(me)me.houseId=h.id;feedPush(`${DB.me.nick} 在島上蓋了「${h.name}」🏡`);return {houseId:h.id}},
  joinHouse({houseId,pw}){const h=house(houseId);if(!h||h.pw!==pw)throw new Error('密碼不對喔，再問一下家人');
    if(membersOf(houseId).filter(m=>m.id!==DB.me.id).length>=MAX_MEMBERS)throw new Error('這個家已經滿 5 個家人了');
    const me=(DB.players||[]).find(x=>x.id===DB.me.id);if(me)me.houseId=houseId;feedPush(`${DB.me.nick} 搬進了 ${h.name} 🏠`);return {houseId}},
  leaveHouse(){const me=(DB.players||[]).find(x=>x.id===DB.me.id);if(me)me.houseId='';return true},
  updateHouse({houseId,pw,patch}){const h=house(houseId);if(h.pw!==pw)throw new Error('只有家人可以改');
    if(patch.name!==undefined){if(DB.houses.some(x=>x.name===patch.name&&x.id!==h.id))throw new Error('島上已經有同名的家了');h.name=patch.name}
    if(patch.motto!==undefined)h.motto=patch.motto;if(patch.room)h.room=patch.room;if(patch.newPw)h.pw=patch.newPw;return true},
  savePet({houseId,pet:p}){let pet;
    p=Object.assign({},p);['trackers','photos'].forEach(k=>{if(typeof p[k]==='string'){try{p[k]=JSON.parse(p[k])}catch(e){}}});
    if(p.id){pet=DB.pets.find(x=>x.id===p.id);Object.assign(pet,p)}
    else{pet=Object.assign({},p,{id:uid(),houseId,no:DB.nextNo++,createdAt:Date.now()});DB.pets.push(pet);feedPush(`${house(houseId).name} 搬來了新成員「${pet.name}」🐾`)}
    return pet},
  deletePet({petId}){DB.pets=DB.pets.filter(x=>x.id!==petId);['weights','medical','expenses'].forEach(k=>DB[k]=DB[k].filter(x=>x.petId!==petId));return true},
  addRecord({kind,rec}){const r=Object.assign({},rec,{id:uid(),createdAt:Date.now()});DB[kind].push(r);if(kind==='weights')feedPush(`${pet(rec.petId).name} 量了體重 ⚖️`);return r},
  deleteRecord({kind,id}){DB[kind]=DB[kind].filter(x=>x.id!==id);return true},
  addNote({note}){const n={id:uid(),houseId:note.houseId,by:DB.me.nick,byId:DB.me.id,text:note.text,color:note.color,createdAt:Date.now(),secret:note.secret?1:''};DB.notes.push(n);feedPush(`${DB.me.nick} 在 ${house(note.houseId).name} 貼了便利貼 📝`);return n},
  deleteNote({id}){DB.notes=DB.notes.filter(x=>x.id!==id);return true},
  replyNote({id,text}){const n=DB.notes.find(x=>x.id===id);if(!n)throw new Error('這張便利貼已經被撕掉了');n.replies=(n.replies||[]).concat({id:uid(),by:DB.me.nick,byId:DB.me.id,text,at:Date.now()});return {replies:n.replies}},
  deleteReply({id,replyId}){const n=DB.notes.find(x=>x.id===id);if(n)n.replies=(n.replies||[]).filter(r=>r.id!==replyId);return {replies:n?n.replies:[]}},
  cleanPoop({houseId}){const h=house(houseId),nm=(petsOf(houseId)[0]||{}).name||h.name;feedPush(`${DB.me.nick} 幫 ${nm} 清了大便 🧹`);return {gone:false}},
  drawCard({houseId,cardId,feedText}){const o=new Set(DB.owned[houseId]||[]);o.add(cardId);DB.owned[houseId]=[...o];if(feedText)feedPush(feedText);return {owned:DB.owned[houseId]}},
  upload({dataUrl}){return {url:dataUrl}},
  feedPets({petIds}){feedPush(`${DB.me.nick} 餵了 ${petIds.map(id=>pet(id).name).join('、')} 🍖`);return true},
  pat(){return true},
  treat({petId,item}){const p=pet(petId);if(treatsToday(p)>TREAT_MAX)throw new Error('今天吃太多零食了');feedPush(`${DB.me.nick} 請 ${p.name} 吃了 ${ITEMS[item].emo}${ITEMS[item].name}`);return true},
  sendGift({houseId,item,msg}){const g={id:uid(),from:DB.me.nick,fromId:DB.me.id,item,msg,at:Date.now(),x:Math.round(FLOOR.x0+60+Math.random()*(FLOOR.x1-FLOOR.x0-120)),y:Math.round(FLOOR.y0+40+Math.random()*150)};feedPush(`${DB.me.nick} 送了 ${house(houseId).name} 一份禮物 🎁`);return g},
  openGift({houseId,giftId}){const h=house(houseId),g=(h.gifts||[]).find(x=>x.id===giftId);if(!g)throw new Error('禮物不見了');if(g.admin)return {admin:g};const out={};
    if(ITEMS[g.item]&&ITEMS[g.item].kind==='toy'&&(h.toys||[]).length<TOY_MAX)out.toy={id:uid(),item:g.item,x:g.x,y:g.y};
    if(g.msg){out.note={id:uid(),houseId,by:g.from,byId:g.fromId,text:'🎁 '+g.msg,color:'#ffd6a8',createdAt:Date.now()}}return out},
  placeToy({item,x,y}){return {id:uid(),item,x,y}},
  moveToy(){return true},removeToy(){return true},
  wakePet(){return true},bathPet({petId}){const p=pet(petId),now=Date.now(),old=+p.bathAt||0;p.bathAt=now;return {bathAt:now,coin:now-old>12*HOUR?300:0}},feedOnly({t}){feedPush(t);return true},claimInbox(){return true},
  petPlay(){return {pf:{}}},
  walkPet({houseId,petId}){const p=pet(petId),h=house(houseId);const g={petId,ownerId:DB.me.id,ownerNick:DB.me.nick,until:Date.now()+WALK_MIN*60000};feedPush(`${DB.me.nick} 帶 ${p.name} 去 ${h.name} 玩 🐾`);return g},
  walkHome(){return true},
  pickCoin({dropId}){const d=(DB.drops||[]).find(x=>x.id===dropId);if(!d)throw new Error('慢了一步，錢被別人撿走了 😆');DB.drops=DB.drops.filter(x=>x.id!==dropId);const r=Math.random(),a=r<.6?5+~~(Math.random()*6):r<.85?12+~~(Math.random()*9):r<.95?25+~~(Math.random()*16):r<.99?50+~~(Math.random()*31):100+~~(Math.random()*51);const amt=a*(DB.dbl===todayTW()?2:1);feedPush(`${DB.me.nick} 在 ${house(d.houseId).name} 撿到 ${amt} 金幣 💰`);return {amt}},
  recoverPlayer(){throw new Error('試做版不能用轉移碼')},claimMail(){return true},
  adminLogin(){return {players:(DB.players||[]).map(p=>({id:p.id,nick:p.nick,code:'MH-DEMO00',house:(house(p.houseId)||{}).name||'',houseId:p.houseId||'',lv:1,coins:0,tickets:0})),houses:DB.houses.filter(h=>!isSpecialH(h)).map(h=>({id:h.id,name:h.name})),drops:(DB.drops||[]).length,notice:DB.notice,dbl:DB.dbl}},
  adminNotice({text,days}){const at=Date.now();DB.notice=text?{t:text,at,until:+days?at+days*864e5:0}:null;return true},
  applyExpand({houseId,kind,note}){const h=house(houseId);if((DB.applies||[]).some(a=>a.houseId===houseId&&a.st==='wait'&&a.kind===kind))throw new Error('你家已經有一張申請在等島主看了');
    const a={id:uid(),kind,houseId,house:h.name,playerId:DB.me.id,nick:DB.me.nick,note:note||'',cost:expCostOf(kind),at:Date.now(),st:'ok',reply:''};expBuilt(h,kind);return a},
  innCollect({houseId}){const h=house(houseId),c=rentNow(h);if(c>0)h.inn={at:Date.now()};return {coins:c,comfort:comfortOf(h)}},
  farmPlant({houseId,i,c}){const f=farmOf(house(houseId));if(i>=f.n)throw new Error('這格還沒開放');if(f.p[i])throw new Error('這格已經種東西了');return f.p[i]={c,at:Date.now(),w:[]}},
  farmWater({houseId,i}){const c=farmOf(house(houseId)).p[i];if(!c)throw new Error('這格還沒種東西');c.w=(c.w||[]).concat({t:Date.now()});return c},
  farmFert({houseId,i}){const f=farmOf(house(houseId)),c=f.p[i];if(!c)throw new Error('這格還沒種東西');if((c.f||[]).length>=FERT_MAX)throw new Error('已經施肥 2 次了');c.f=(c.f||[]).concat({t:Date.now()});return c},
  farmHarvest({houseId,i}){const f=farmOf(house(houseId)),c=f.p[i];if(!c||Date.now()<ripeAt(c))throw new Error('還沒成熟喔');f.p[i]=null;return {c:c.c,bag:c.c==='apple'&&Math.random()<.2?50+Math.floor(Math.random()*16)*10:0}},
  farmBuyPlot({houseId}){const f=farmOf(house(houseId));if(f.n>=6)throw new Error('最多 6 格');f.n++;return {n:f.n}},
  adminCenter({staff}){DB.center=Object.assign({},DB.center||{},{staff});return {staff}},adminDouble({on}){DB.dbl=on?todayTW():'';return true},
  adminRain({houseId,n}){for(let i=0;i<(+n||1);i++){const h=houseId?house(houseId):DB.houses[~~(Math.random()*DB.houses.length)];(DB.drops=DB.drops||[]).push({id:uid(),houseId:h.id,x:Math.round(FLOOR.x0+40+Math.random()*(FLOOR.x1-FLOOR.x0-80)),y:Math.round(FLOOR.y0+20+Math.random()*(FLOOR.y1-FLOOR.y0-40))})}return true},
  readLetter(){return true},hideLetter(){return true},claimLetter({letterId}){const l=(DB.letters||[]).find(x=>x.id===letterId)||{};return {coins:l.coins,tickets:l.tickets,item:l.item,n:l.n}},adminLetter(o){(DB.letters=DB.letters||[]).unshift({id:uid(),title:o.title,body:o.body,at:Date.now(),coins:+o.coins||0,tickets:+o.tickets||0,item:o.item||'',n:+o.n||0,read:false,claimed:false,all:o.to==='*'});return true},adminGiftHouse({houseId,coins,tickets,item,n,msg,room}){const h=house(houseId);(h.gifts=h.gifts||[]).push({id:uid(),admin:true,from:'島主',coins,tickets,item,n,msg,room,opened:[],at:Date.now(),x:Math.round(FLOOR.x0+60+Math.random()*(FLOOR.x1-FLOOR.x0-120)),y:Math.round(FLOOR.y0+40+Math.random()*150)});return true},adminResetPw(){return true},adminRemoveHouse({houseId}){return LOCAL.deleteHouse({houseId})},
  addTLog({log}){const l=Object.assign({},log,{id:uid(),createdAt:Date.now(),by:DB.me.nick});(DB.tlogs=DB.tlogs||[]).push(l);return l},
  deleteTLog({id}){DB.tlogs=(DB.tlogs||[]).filter(x=>x.id!==id);return true},
  visit(){return true},ping(){return true},
  setCode({code}){DB.me.code='MH-'+code;return {code:'MH-'+code}},adminSetCode({code}){return {code:'MH-'+(code||'NEW123')}},adminSetCoins({coins}){return {coins}},
  addAcc({houseId,acc}){const h=house(houseId);h.acc=[...new Set([...(h.acc||[]),...acc])];return {acc:h.acc}},
  saveWear({petId,wear,wadj}){const p=pet(petId);p.wear=wear;p.wadj=wadj;return {wear,wadj}},
  kujiDraw({houseId}){const RM=KUJI_POOL,PL={A:1,B:2,C:3,D:4};
    const nb=no=>{const it=[];for(const g in PL)RM[g].slice().sort(()=>Math.random()-.5).slice(0,PL[g]).forEach(room=>it.push({g,room,t:false}));return {no,items:it,log:[]}};
    let k=DB.kuji&&DB.kuji.items?DB.kuji:nb(1);const pool=k.items.filter(x=>!x.t),t=pool[Math.floor(Math.random()*pool.length)];t.t=true;
    const last=k.items.every(x=>x.t),o=new Set(DB.owned[houseId]||[]),dup=o.has(t.room);if(!dup){o.add(t.room);DB.owned[houseId]=[...o]}
    k.log=(k.log||[]).concat([{nick:DB.me.nick,g:t.g,room:t.room,at:Date.now(),last}]);const no=k.no;if(last)k=nb(no+1);DB.kuji=k;return {g:t.g,room:t.room,dup,last,no,kuji:k}},
  kujiGiftRoom({toHouseId,room}){const o=new Set(DB.owned[toHouseId]||[]);o.add(room);DB.owned[toHouseId]=[...o];return true},
  showEdit({houseId}){const h=house(houseId);return {show:h&&h.show}},
  bbDraw({sid}){const S=bbSer(sid),b=bbData(),n=(+b.p[sid]||0)+1;let i;if(n>=BB_PITY||Math.random()<.01)i=S.h[Math.floor(Math.random()*S.h.length)];else{const L=bbIdx(S).filter(k=>!S.h.includes(k));i=L[Math.floor(Math.random()*L.length)]}
    const H=S.h.includes(i),d=bbDex(sid),complete=bbIdx(S).every(k=>k===i||+d[k]>0)&&!(+d[i]>0);return {i,r:H?'H':'N',pity:H?0:n,complete,bonus:1000}},
  decoBuy({houseId,id}){return {owned:[...owned(houseId),id]}},
  arcadeScore({score}){const a=arcG();a.best=Math.max(+a.best||0,+score);return {best:a.best,rank:1,newBest:a.best===+score}},
  arcadeTop(){const a=arcG();return {top:a.best?[{nick:DB.me.nick,v:a.best}]:[]}},
  adminXmas({on}){const t=Date.now();DB.xmas=on?{start:t,end:t+14*864e5,total:0}:Object.assign({},DB.xmas||{},{end:t});if(on)feedPush('🦌 小麋鹿豆豆的禮物掉進大家家裡了！');return DB.xmas},
  xmasGive(){DB.xmas.total=(+DB.xmas.total||0)+1;return {total:DB.xmas.total}},xmasNote(){return true},
  xmasClaim({d}){if(!(d.r>=4&&d.g>=4&&d.y>=2))throw new Error('禮物還沒送完喔');return {coins:5000}},
  adminBbGet({id}){const S=(DB.bbxFull||[]).find(x=>x.id===+id);if(!S)throw new Error('找不到這個系列');return {series:JSON.parse(JSON.stringify(S))}},
  adminBbSave({series}){const F=DB.bbxFull=DB.bbxFull||[];let S=series.id?F.find(x=>x.id===+series.id):null;if(!S){S={id:101+F.length};F.push(S)}Object.assign(S,series,{id:S.id});
    DB.bbx=F.map(x=>({id:x.id,n:x.n,en:x.en,c:x.c,off:x.off,box:x.box,f:x.f.map(y=>y.n),img:x.f.map(y=>y.img),h:x.f.map((y,i)=>y.r==='H'?i:-1).filter(i=>i>=0),t:x.f.map((y,i)=>y.r==='N'?i:-1).filter(i=>i>=0).slice(0,3)}));return {list:DB.bbx}},
  shopBuy({stockId,name}){const s=house(SHOP_ID),it=(s.stock||[]).find(x=>x.id===stockId);if(!it)throw new Error('慢了一步，這個被別人買走了 😆');s.stock=s.stock.filter(x=>x!==it);feedPush(`🛍️ ${DB.me.nick} 在毛二街撿到便宜：${name||it.item}`);return {item:it.item,t:it.t}},
  shopSell({item,t,name}){const s=house(SHOP_ID);(s.stock=s.stock||[]).push({id:uid(),item,t,at:Date.now(),src:'p',by:DB.me.nick});while(s.stock.length>40){const i=s.stock.findIndex(x=>x.src!=='p');s.stock.splice(i>=0?i:0,1)}feedPush(`💰 ${DB.me.nick} 把 ${name||item} 賣給毛二街`);return {ok:true}},
  shopRestock({items}){const s=house(SHOP_ID),d=todayTW();if(s.rday===d)return {stock:s.stock};(items||[]).slice(0,3).forEach(x=>(s.stock=s.stock||[]).push({id:uid(),item:x.item,t:x.t,at:Date.now(),src:'s'}));s.rday=d;return {stock:s.stock}},
  adminStar({on}){const t=Date.now();DB.star=on?{start:t,end:t+14*864e5}:Object.assign({},DB.star||{},{end:t});if(on)feedPush('⭐ 探險家毛球來到島上了！他好像在找什麼……');return DB.star},
  starNote({n}){if(+n===5)feedPush(`⭐ ${DB.me.nick} 已經幫毛球找到一半的星寶了！`);return true},
  starClaim({n}){const E=starEv();if(!E||!E.on)throw new Error('活動已經結束了');if(DB.starDone)throw new Error('你已經領過了');if(+n<STAR_GOAL)throw new Error('星寶還沒找齊喔');return {coins:STAR_COINS,room:STAR_ROOM}},
  deleteHouse({houseId}){const ids=petsOf(houseId).map(p=>p.id);DB.pets=DB.pets.filter(p=>p.houseId!==houseId);['weights','medical','expenses'].forEach(k=>DB[k]=DB[k].filter(x=>!ids.includes(x.petId)));
    DB.notes=DB.notes.filter(n=>n.houseId!==houseId);const h=house(houseId);DB.houses=DB.houses.filter(x=>x.id!==houseId);feedPush(`${DB.me.nick} 拆掉了「${h.name}」`);return true},
};
// ---------- 載入 ----------
DB=load();

// ================= 共用小工具 =================
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2000)}
let modalLocked=false,CLMORPH=0;
// v8.31：衣櫃點一下只換有變的部分（原本整張重畫，手機上卡卡的）
function morphKids(a,b){const A=a.childNodes,B=[...b.childNodes];if(A.length!==B.length){a.replaceChildren(...B);return}
  for(let i=0;i<B.length;i++){const x=A[i],y=B[i];if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||x.nodeName==='CANVAS'||x.nodeName==='INPUT'||x.nodeName==='TEXTAREA'||x.nodeName==='SELECT'){a.replaceChild(y,x);continue}
    if(x.nodeType===3){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;continue}if(x.nodeType!==1)continue;if(x.outerHTML===y.outerHTML)continue;
    for(const at of [...x.attributes])if(!y.hasAttribute(at.name))x.removeAttribute(at.name);for(const at of y.attributes)if(x.getAttribute(at.name)!==at.value)x.setAttribute(at.name,at.value);morphKids(x,y)}}
let stopShopPaging=null;
function openModal(html,locked,theme){if(stopShopPaging)stopShopPaging();if(typeof CDRAFT!=='undefined'&&CDRAFT&&!closetOpening)draftCancel();const sh=$('#sheet');sh.classList.toggle('themed',!!theme);if(theme)sh.style.setProperty('--cc',ccShow(theme));else sh.style.removeProperty('--cc');const HX={};sh.querySelectorAll('.tcats,.sibs,.itrack').forEach(e=>{if(e.scrollLeft>0&&e.className&&typeof e.className==='string'&&!HX[e.className])HX[e.className]=e.scrollLeft});const H2=(locked?'':'<button class="xclose" data-close aria-label="關閉">✕</button>')+html;if(CLMORPH&&sh.querySelector('.clstick')&&!$('#modal').classList.contains('hidden')){const t=document.createElement('div');t.innerHTML=H2;iconize(t);morphKids(sh,t);modalLocked=!!locked;return}sh.innerHTML=H2;for(const c in HX){try{const e=sh.getElementsByClassName(c.split(' ')[0])[0];if(e)e.scrollLeft=HX[c]}catch(_){}}$('#modal').classList.remove('hidden');modalLocked=!!locked;$('#sheet').scrollTop=0}
let MBACK=null;   // v9.70：從個人頁點開的視窗（菜叔任務、玩個毛挑戰），按關閉／✕／點外面回到個人頁
function closeModal(){MBACK=null;if(stopShopPaging)stopShopPaging();if(typeof CDRAFT!=='undefined'&&CDRAFT)draftCancel();$('#modal').classList.add('hidden');$('#sheet').innerHTML='';$('#sheet').classList.remove('themed');modalLocked=false}
$('#modal').addEventListener('click',e=>{if((e.target.id==='modal'&&!modalLocked)||e.target.closest('[data-close]')){if(typeof draftDirty==='function'&&draftDirty())return draftAsk();if(MBACK){const f=MBACK;MBACK=null;return f()}closeModal()}});
const houseRaw=id=>DB.houses.find(h=>h.id===id)||(isNpcId(id)?npcHouse(+id.slice(3)):undefined);   // v6.35：NPC 豪宅不在 DB.houses 裡（不會被小偷、旅客、排行算進去）
// v3.10：第二間民宿／展示間。ALTV＝現在開著的是哪個家的第二間；house() 在那個畫面裡回傳「換過欄位」的家（Proxy），原本的程式都不用改；送出的請求帶 slot，後端也照樣換
let ALTV=null;const SHOW_RK=['room','pos','it','wsh','wcb','wfr','wfp','wfa','neon','wm'],ALT_MAP={f3:{room2:'room3',toys2:'toys3',inn:'innb',floor2:'inn2'},sh2:{},sh3:{}},ALTC=new WeakMap();
function showConv(k,s){if(!k||!s||typeof s!=='object')return s;const c=Object.assign({},s);if(k==='f3'){c.f2=s.f2b;c.f2b=s.f2;if(c.f2===undefined)delete c.f2;if(c.f2b===undefined)delete c.f2b;return c}
  const F=k==='sh3'?'c':'b';if(!s[F]||typeof s[F]!=='object')return s;const b=Object.assign({},s[F]);SHOW_RK.forEach(x=>{c[x]=s[F][x];b[x]=s[x]});c[F]=b;return c}
const altOn=()=>ALTV&&document.getElementById(ALTV.k==='f3'?'f2v':'shv')?ALTV:null;
function altView(h,k){let m=ALTC.get(h);if(!m)ALTC.set(h,m={});if(m[k])return m[k];const M=ALT_MAP[k];
  return m[k]=new Proxy(h,{get(t,p){if(p==='_alt')return k;if(p==='show')return showConv(k,t.show);const q=M[p];return q?t[q]:t[p]},set(t,p,v){if(p==='show'){t.show=showConv(k,v);return true}const q=M[p];t[q||p]=v;return true}})}
// v8.16：公共空間的遛遛（不是「家」，後端 v131 存 meta facg）
const FACN={shop:'毛二街',arcade:'玩個毛',center:'島民中心',pshop:'毛毛商店',deco:'毛宅裝潢'},FACH={};['arcade','center','pshop','deco'].forEach(k=>FACH['fac_'+k]={id:'fac_'+k,name:FACN[k],fac:k,guests:[]});
function facSet(G){if(!G||typeof G!=='object')return;Object.keys(FACH).forEach(id=>{FACH[id].guests=Array.isArray(G[id])?G[id]:[]});setTimeout(()=>{try{facPetsNow()}catch(e){}},0)}
const allWH=()=>DB.houses.concat(Object.values(FACH));
const house=id=>{if(FACH[id])return FACH[id];const h=houseRaw(id),a=h&&ALTV&&ALTV.hid===id&&altOn();return a?altView(h,a.k):h};
const innName=(h,b)=>(window.MH&&MH.spName&&MH.on(h)&&MH.spName(h,'inn',b?1:0))||(h&&h.rn&&h.rn[b?'f3':'f2'])||(b?'民宿2':'民宿'),showName=(h,b)=>(h&&h.rn&&h.rn[b===2?'sh3':b?'sh2':'sh'])||(b===2?'展示間3':b?'展示間2':'展示間');
const flName=(h,fl)=>{if(window.MH&&MH.spName&&MH.on(h)){const n=MH.spName(h,fl===2?'inn':'live',0);if(n)return n}return fl===2?innName(h,0):'一樓'};
const pet=id=>DB.pets.find(p=>p.id===id)||NPET[id];
const petsOf=hid=>isNpcId(hid)?((npcHouse(+String(hid).slice(3))||{}).pets||[]):DB.pets.filter(p=>p.houseId===hid).sort((a,b)=>a.no-b.no);
const myHouse=()=>DB.me&&DB.me.houseId?house(DB.me.houseId):null;
const isFamily=hid=>!!(DB.me&&DB.me.houseId===hid&&DB.me.pw&&(!ONLINE||DB.famOk));
function ageText(b){if(!b)return '—';const [y,m,d]=b.split('-').map(Number);const n=new Date();let mo=(n.getFullYear()-y)*12+(n.getMonth()+1-m);if(n.getDate()<d)mo--;
  if(mo<0)return '—';const yy=Math.floor(mo/12),mm=mo%12;return yy?(yy+' 歲'+(mm?' '+mm+' 個月':'')):(mm?mm+' 個月':'未滿 1 個月')}
function isBirthday(b){return b&&b.slice(5)===todayTW().slice(5)}
function ago(ts){const s=(Date.now()-ts)/1000;if(s<60)return '剛剛';if(s<3600)return Math.floor(s/60)+' 分鐘前';if(s<86400)return Math.floor(s/3600)+' 小時前';return Math.floor(s/86400)+' 天前'}
function feedPush(t){DB.feed.unshift({t,at:Date.now()});DB.feed=DB.feed.slice(0,60);save();fi=0;tickerShow()}
function armBtn(btn,label){if(btn.classList.contains('armed'))return true;btn.classList.add('armed');const o=btn.textContent;btn.textContent=label||'再按一次確認';
  setTimeout(()=>{if(btn.isConnected){btn.classList.remove('armed');btn.textContent=o}},3500);return false}
const fld=(id,label,inner,hint)=>`<div class="field"><label for="${id}">${label}</label>${inner}${hint?`<div class="hint">${hint}</div>`:''}</div>`;
function choiceGroup(id,opts,cur){return `<div class="choices" id="${id}" role="radiogroup">${opts.map(o=>`<button type="button" role="radio" data-v="${esc(o)}" class="${o===cur?'on':''}" aria-checked="${o===cur}">${esc(o)}</button>`).join('')}</div>`}
function bindChoice(id,cb){const g=$('#'+id);g.onclick=e=>{const b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)});cb&&cb(b.dataset.v)}}
const choiceVal=id=>{const b=$('#'+id+' button.on');return b?b.dataset.v:''};


