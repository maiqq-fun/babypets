// 毛很多｜毛很多一番賞
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🎪 毛很多一番賞 =================
// 🎰 一番賞獎品清單（新增背景時改這裡就好，後端會跟著用）：A 賞至少 1 間、B 至少 2、C 至少 3、D 至少 4
// v1.83：島主上傳的背景（DB.rooms）：N／R／SSR 跟一般房間一樣（可抽卡、進一番賞）；LTD 限定款＝H（只進一番賞 A 賞）；CU 訂製款＝C（只給那一家）
const KUJI_TIER={LTD:'A',SSR:'B',R:'C',N:'D'};
// v3.04：島主在後台調整過的內建背景位置（佈告欄／層板框、地板線）
// v6.08：🖼️ 島主下架背景（毛宅裝潢的場景／民宿／展示間＋抽卡）。存在整理商品分類同一個地方（meta cats.m，key＝'bg_'+背景id，值 'off'），不用改後端；已經買過的照樣能用
const bgOff=id=>!!(DB.cats&&DB.cats['bg_'+id]==='off');

// v4.46：🗂️ 島主整理商品分類（後台）。後端 meta 'cats'＝{玩具id: 分類 | 'm:豪宅限定分類' | 'off' 下架}，沒寫的＝原本的分類
const CAT0={};
// v7.37：🔀 島主合併商品（{刪掉的: 留下的}）：刪掉的下架、背包裡的換成留下的；家裡擺的後端 adminMergeItems 換好了
function mergeTo(id){const m=DB.imerge||{};let k=id,g=0;while(m[k]&&g++<20)k=m[k];return k}
function applyMerge(m){if(!m||typeof m!=='object')return;DB.imerge=m;Object.keys(m).forEach(id=>{const it=ITEMS[id];if(it){it.off=1;it.gone=1}});
  const b=DB.game&&DB.game.bag;if(!b||typeof b!=='object')return;let ch=0;Object.keys(m).forEach(id=>{if(!(id in b))return;const n=Math.max(0,+b[id]||0),to=mergeTo(id);delete b[id];if(n)b[to]=(+b[to]||0)+n;ch=1});if(ch)save()}
async function coMerge(keep,drop){const a=ITEMS[keep],d=ITEMS[drop];if(!a||!d)return;
  if(!confirm(`留下「${a.name||keep}」\n徹底刪掉「${d.name||drop}」\n\n買過「${d.name||drop}」的人，家裡擺的跟背包裡的都會自動換成「${a.name||keep}」（不退錢）。\n刪掉後不能復原，確定嗎？`))return;
  try{const r=await adminCall('adminMergeItems',{from:drop,to:keep});applyMerge(r.imerge);CO.sel.clear();delete CO.P[drop];toast(`合併好了：換了 ${r.houses} 個家、${r.players} 個玩家的背包`);coList(false)}catch(e){toast(e.message)}}
// v8.33：🧺 一般商店和豪宅限定合併成同一套分類。分類清單 UC＝[{k,n 名字,s 大分類 p毛孩專區|h生活百貨|s門窗樓梯,ic 圖示}]；it.cat＝分類、it.mho＝鎖著（豪宅限定）
// 存法（後端不用改）：cats.m[id]＝'分類'（沒鎖）｜'m:分類'（🔒豪宅限定）｜'off'｜'hid'；cats.g＝[[key,名字]]；cats.h＝[[key,'大分類|圖示']]，['舊key','=新key']＝併到別的分類
const U_SEC=[['p','毛孩專區','dog'],['h','生活百貨','shop'],['s','門窗樓梯','door']];
const UX37=[['groom','美容保養','p','pet'],['storage','收納','h','store'],['clean','打掃洗衣','h','storage'],['aroma','香氛','h','deco'],['sweets','甜點水果','h','aroma'],['books','書本','h','sweets'],['sport','運動','h','books'],['instr','樂器','h','sport'],['paint','畫畫手作','h','instr'],['tub','衛浴設備','h','appl'],['towel','浴室小物','h','tub'],['adrink','大人的飲料','h','cup']],CAT_GONE=/^(daily|hobby|bath|food)$/;
const UX=[...UX37,['bowl','寵物碗','p','pbed'],['cab','展示櫃','h','store'],['wfurn','掛牆家具','h','cab'],['wa','掛畫海報','h','wfurn'],['frame','相框','h','wa'],['nb','佈告欄','h','frame'],['clk','時鐘','h','nb'],['cup','杯子','h','daily'],['onsen','溫泉','h',''],['gym','健身房','h',''],['door','門','s',''],['win','窗戶','s',''],['st','樓梯','s','']];
const U_MS={sc:'lamp',pend:'lamp',ac:'appl',wd:'wfurn',wsh:'wfurn',wcb:'wfurn',sh:'store',wfr:'frame',ph:'frame',wdeco:'wa'};
const IC_OLD={groom:'comb',storage:'box',clean:'broom',aroma:'fire',sweets:'cake',books:'book',sport:'medal',instr:'music',paint:'palette',tub:'bath',towel:'toothbrush',deco:'sparkle'};   // v8.38：先借的舊圖示 → 島主新圖示
const U_IC={groom:'groom',storage:'storage',clean:'clean',aroma:'aroma',sweets:'sweets',books:'books',sport:'sport',instr:'instrument',paint:'paint',tub:'tub',towel:'towel',toy:'toy',pet:'leash',pbed:'bed',bowl:'bowl',sofa:'comfort',bed:'inn',cab:'showcase',lamp:'idea',clk:'alarm',deco:'ornament',wfurn:'plank',frame:'box',nb:'pin',plant:'bush',hobby:'palette',daily:'broom',bath:'toothbrush',door:'door',win:'window',st:'up',xmas:'xmas',table:'table',store:'drawer',rug:'rug',furn:'mirror',wa:'art',cup:'mug',adrink:'adrink',kitch:'fridge',tech:'tv',appl:'fan',onsen:'spa',gym:'gym'},U_ICN=[[/便盆|貓砂|尿布/,'litter'],[/跳台/,'cattree'],[/抓板|抓柱/,'scratch'],[/工作台|流理台/,'sink'],[/衛浴|浴室/,'tub']];
let UC=[],UALS={};
const SHOWF=/^(cab|wsh|wfr|wcb)_/,LKFIX=id=>SHOWF.test(id)||/^(st|pf)_/.test(id);   // v8.37：可以放照片的（pf_ 馬克杯、相框）一律豪宅限定
const ucGet=k=>UC.find(x=>x.k===k),ucImg=ic=>/^[a-z0-9_]+$/.test(ic||'')?`<img class="mic" src="assets/icon/${ic}.webp?v=622" alt="">`:'';
const ucSec=(k,n)=>/^(toy|pet|pbed|bowl)$/.test(k)||/寵物|毛孩|貓|狗|便盆|尿布|睡窩|玩具/.test(n||'')?'p':/^(door|win|st)$/.test(k)?'s':'h';
const ucIc=(k,n)=>U_IC[k]||(U_ICN.find(x=>x[0].test(n||''))||[,''])[1];   // 沒設定過圖示就照 key 或名字配；'-'＝島主選「無」
function ucAdd(N,L){L.forEach(([k,n,sc,af])=>{if(N.some(x=>x.k===k)||UALS[k])return;const same=N.find(x=>x.n===n);if(same){UALS[k]=same.k;return}const o={k,n,s:sc,ic:ucIc(k,n)},i=N.findIndex(x=>x.k===af);if(i>=0)N.splice(i+1,0,o);else N.push(o)})}
function ucBuild(D){const G=D&&Array.isArray(D.g)&&D.g.length?D.g:TOY0.filter(x=>!/^(all|new)$/.test(x[0])),H=D&&Array.isArray(D.h)?D.h:[],N=[];UALS={};
  if(H.some(x=>/^[phs]\|/.test(String(x[1])))){const m={};H.forEach(([k,v])=>{v=String(v);if(v[0]==='=')UALS[k]=v.slice(1);else m[k]=v.split('|')});G.forEach(([k,l])=>{const a=m[k]||[];N.push({k,n:ceSplit(l)[1],s:/^[phs]$/.test(a[0])?a[0]:ucSec(k,l),ic:!a[1]||IC_OLD[k]===a[1]||(a[1]==='bath'&&/衛浴/.test(l))?ucIc(k,l):a[1]})});ucAdd(N,UX37)}
  else{G.forEach(([k,l])=>{if(/^(all|new)$/.test(k)||CAT_GONE.test(k))return;let n=ceSplit(l)[1];if(k==='hobby'&&/興趣/.test(n))n='嗜好';if(k==='daily'&&/生活雜貨/.test(n))n='日用品';if(k==='furn'&&n==='其他家具')n='其他家具';N.push({k,n,s:ucSec(k,n),ic:ucIc(k,n)})});
    UX.forEach(([k,n,sc,af])=>{if(N.some(x=>x.k===k))return;const same=N.find(x=>x.n===n);if(same){UALS[k]=same.k;return}const o={k,n,s:sc,ic:ucIc(k,n)},i=N.findIndex(x=>x.k===af);if(i>=0)N.splice(i+1,0,o);else N.push(o)});
    H.forEach(([k,l])=>{if(U_MS[k]||UX.some(x=>x[0]===k)||N.some(x=>x.k===k))return;const n=ceSplit(l)[1],same=N.find(x=>x.n===n);if(same)UALS[k]=same.k;else N.push({k,n,s:ucSec(k,n),ic:ucIc(k,n)})})}
  UC=N;TOY_CATS.length=0;TOY_CATS.push(['all','全部'],['new','新品']);N.forEach(x=>TOY_CATS.push([x.k,x.n]));if(typeof QCAT!=='undefined')QCAT=null}
// 舊的豪宅子分類／沒整理過的東西 → 合併後的分類
function uMap(x,id){if(x==='ph'&&/^pf_/.test(id)&&+id.slice(3)<=18&&(+id.slice(3)-1)%9<3)x='cup';else if(x==='wdeco'&&/^(wdx_|n_memoboard$|z7_4[56]$|z7_52$)/.test(id))x='wfurn';else if(x==='wdeco'&&/^z7_4[01]$/.test(id))x='clk';else x=U_MS[x]||x;
  x=UALS[x]||x;return ucGet(x)?x:ucGet('furn')?'furn':(UC[0]||{k:'toy'}).k}
function uDef(id,o){const n=String((ITEMS[id]||{}).name||'');if(o.w)return uMap('wdeco',id);if(o.m){const sb=o.s||((((window.MH&&MH.SUB)||[]).find(x=>typeof x[2]==='function'&&x[2](id)))||[])[0];return uMap(sb||o.c||'furn',id)}
  let c=o.c||'toy';if(c==='food')c='deco';if(/^(daily|deco|furn)$/.test(c)){if(/馬克杯|隨行杯|吸管杯/.test(n))c='cup';else if(/鐘$/.test(n))c='clk'}return uMap(c,id)}
const uMount=id=>{const m=window.MH&&MH.mountOf?MH.mountOf(id):'';return m==='w'||m==='c'};
const uBase=id=>{const it=ITEMS[id];return CAT0[id]||(CAT0[id]={c:it.cat,s:it.msub,o:it.off,m:it.mho,p:it.price,w:it.wdeco,l:it.limited,h:it.hid})};
const uBack=id=>{const it=ITEMS[id],o=CAT0[id];if(it&&o){it.cat=o.c;it.msub=o.s;it.off=o.o;it.mho=o.m;it.price=o.p;it.wdeco=o.w;it.limited=o.l;it.hid=o.h}};
const uLock0=(id,o)=>!!(o.m||o.w||uMount(id));   // 預設要不要鎖：本來就是豪宅限定的、掛牆／掛天花板的
function applyCats(m){if(!m||typeof m!=='object')return;DB.cats=m;if(!UC.length)return;
  Object.keys(ITEMS).forEach(id=>{const it=ITEMS[id];if(!it||it.gone||it.honor||(it.kind!=='toy'&&it.kind!=='care'))return;const o=uBase(id);let v=String(m[id]||'');uBack(id);let lk=uLock0(id,o),c='';
    if(v==='hid'){it.off=1;it.hid=1}else if(v)it.hid=0;
    if(v==='off'||v==='hid')it.off=1;else if(v){it.off=0;lk=v.startsWith('m:');c=uMap(lk?v.slice(2):v==='food'?'deco':v,id)}
    if(LKFIX(id))lk=true;it.cat=c||uDef(id,o);it.wdeco=0;it.mho=lk?1:0;
    if(!lk&&!(+it.price))it.price=window.MH&&MH.price?MH.price(id):300;
    if(v&&v!=='off'&&v!=='hid'&&o.l&&LIMF.test(id)){it.limited=false;if(!(+it.price))it.price=LIMF_P}})}
function applyCatDefs(D){if(!D||typeof D!=='object')return;DB.catDefs=D;ucBuild(D);if(DB.cats)applyCats(DB.cats)}
// 商店、佈置選單共用：分類按鈕（只列裡面有東西的；很多個就排兩排左右滑）
const uSell=(id,bd)=>{const it=ITEMS[id];return (it.kind==='toy'||it.kind==='care')&&!it.limited&&!it.off&&!it.honor&&(!it.bday||bd)};
const uBd=()=>DB.pets.some(p=>isBirthday(p.birthday));
function uChips(sec){const has=new Set();Object.keys(ITEMS).forEach(id=>{if(uSell(id,1))has.add(ITEMS[id].cat)});return UC.filter(x=>(!sec||x.s===sec)&&(has.has(x.k)||x.k==='st'&&sec==='s'))}
function uKeys(sec,c){if(c==='st')return window.MH?MH.D.STAIRS.slice():[];const bd=uBd(),S=new Set(UC.filter(x=>!sec||x.s===sec).map(x=>x.k));return byNewId(Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return uSell(id,bd)&&S.has(it.cat)&&toyCatOk(it,c)}))}
const uPrice=id=>{const it=ITEMS[id]||{};return +it.price||(window.MH&&MH.price?MH.price(id):0)||0};
// 這個人能不能買：豪宅都能買；一般家鎖著的不行；展示櫃／層板／相框要有展示間（買了直接送進展示間）
function uInfo(id){const it=ITEMS[id]||{},h=myHouse(),mh=isMH(h);if(mh||!it.mho)return {};if(SHOWF.test(id)){if(!hasShow(h))return {lock:'要有展示間'};const s=showNorm(h.show),k=id.slice(4);return {show:1,n:id.startsWith('cab_')?+s.cabs[k]||0:+s.wo[{wsh:'sh',wcb:'cb',wfr:'fr'}[id.slice(0,3)]+':'+k]||0}}return {lock:'豪宅限定'}}
function uBuy(id){const g=DB.game,it=ITEMS[id],p=uPrice(id),f=uInfo(id);if(f.lock){toast(f.lock==='要有展示間'?'這個要有展示間才能用，到毛宅裝潢「申請擴建」蓋一間':'這是豪宅限定，升級成豪宅才能用（毛宅裝潢「申請擴建」）');return false}
  if((g.coins||0)<p){toast(`金幣不夠，要 🪙${p}`);return false}g.coins-=p;
  if(f.show){save();const k=id.slice(4),t=id.slice(0,3);if(!showDo(myHouse().id,t==='cab'?{op:'buyCab',id:k}:{op:'buyW',kind:{wsh:'sh',wcb:'cb',wfr:'fr'}[t],id:k},()=>{g.coins+=p;save();updTix&&updTix()})){g.coins+=p;save();return false}toast(`買了 ${it.name}，送到你家展示間了`)}
  else{bagAdd(id,1);toast(`買了 ${it.name}，放進背包了`)}
  qPurchase(id);sfx('coin');dmTick('buy');updHud&&updHud();return true}
const CE_IC='groom storage clean aroma sweets books sport instrument paint tub towel ornament snack litter cattree scratch table drawer rug mirror art mug sink fridge tv fan spa gym xmas toy leash bed bowl paws cat dog rabbit hamster bird walk claw comfort inn showcase plank box brick curtain window door up down idea idea2 alarm hourglass sparkle flower bush pin note palette music camera pinball book notebook broom comb scissors toothbrush bath shoes bag buy2 gift cake fire drop sun moon cloud heart shooting crown medal scale tag cottage home shop hammer custom circus guest harvest candy'.split(' ');
let CE=null;
const ceSplit=l=>{const m=/^(\S+)\s+(.+)$/.exec(l||'');return m&&!/[一-鿿A-Za-z0-9]/.test(m[1])?[m[1],m[2]]:['',l||'']};
function ceCount(k){return coIds().filter(id=>coCat(id)===k).length}
function catEdit(){CE=UC.map(x=>Object.assign({},x));ceDraw()}
function ceDraw(){const el=$('#cogrid');['#cotabs','#coq','#cobar','#coflt'].forEach(s=>$(s).style.display='none');
  $('#colead').textContent='改名字、換圖示、用「上／下」排順序、選要放在哪個大分類；裡面還有東西的分類要先搬空才能刪。改完按最下面「儲存分類」';
  const row=(x,i)=>{const n=ceCount(x.k),f=/^(door|win|st)$/.test(x.k);return `<div class="cerow"><button class="ceic" data-ceic="${i}">${ucImg(x.ic)||'＋'}</button><input data-cen="${i}" value="${esc(x.n)}" maxlength="10"><i>${x.k==='st'?'':n+' 件'}</i>${f?'':`<select data-ces="${i}">${U_SEC.slice(0,2).map(([s,n])=>`<option value="${s}"${x.s===s?' selected':''}>${n.slice(0,2)}</option>`).join('')}</select>`}<button data-ceu="${i}">上</button><button data-ced="${i}">下</button><button data-cex="${i}" ${n||f?'disabled':''}>刪</button></div>`};
  el.innerHTML=U_SEC.map(([s,n,ic])=>`<div class="cesec"><h4>${ucImg(ic)}${n}</h4>${CE.map((x,i)=>x.s===s?row(x,i):'').join('')}${s==='s'?'':`<button class="cenew" data-cenew="${s}">＋ 新增分類</button>`}</div>`).join('')+`<div class="cepick" id="cepick"></div>
  <div class="row2 cefoot"><button id="cecan">取消</button><button class="primary" id="cesv">儲存分類</button></div>`;
  el.scrollTop=el._st||0;const re=()=>{el._st=el.scrollTop;ceDraw()};
  el.querySelectorAll('[data-cen]').forEach(b=>b.oninput=()=>{CE[+b.dataset.cen].n=b.value});
  el.querySelectorAll('[data-ces]').forEach(b=>b.onchange=()=>{CE[+b.dataset.ces].s=b.value;re()});
  const mv=(i,d)=>{let j=i+d;while(CE[j]&&CE[j].s!==CE[i].s)j+=d;if(!CE[j])return;[CE[i],CE[j]]=[CE[j],CE[i]];re()};
  el.querySelectorAll('[data-ceu]').forEach(b=>b.onclick=()=>mv(+b.dataset.ceu,-1));el.querySelectorAll('[data-ced]').forEach(b=>b.onclick=()=>mv(+b.dataset.ced,1));
  el.querySelectorAll('[data-cex]').forEach(b=>b.onclick=()=>{const i=+b.dataset.cex;if(!confirm(`刪掉分類「${CE[i].n}」？`))return;CE.splice(i,1);re()});
  el.querySelectorAll('[data-cenew]').forEach(b=>b.onclick=()=>{const s=b.dataset.cenew,o={k:'c'+Date.now().toString(36).slice(-6),n:'新分類',s,ic:''};let i=CE.length;while(i>0&&CE[i-1].s!==s)i--;CE.splice(i,0,o);re()});
  el.querySelectorAll('[data-ceic]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ceic,P=$('#cepick');P.innerHTML=`<p>選「${esc(CE[i].n)}」的圖示</p><div><button data-cepi="-">無</button>${CE_IC.map(c=>`<button data-cepi="${c}">${ucImg(c)}</button>`).join('')}</div>`;P.classList.add('on');
    P.querySelectorAll('[data-cepi]').forEach(x=>x.onclick=()=>{CE[i].ic=x.dataset.cepi;re()})});
  $('#cecan').onclick=ceClose;
  $('#cesv').onclick=async e=>{if(CE.some(x=>!x.n.trim()))return toast('分類名字不能空白');const g=CE.map(x=>[x.k,x.n.trim()]),h=CE.map(x=>[x.k,x.s+'|'+(x.ic||'')]).concat(Object.keys(UALS).map(k=>[k,'='+UALS[k]]));e.currentTarget.disabled=true;
    try{const r=await adminCall('adminCats',{set:{},g,h});applyCatDefs(r.defs);toast('分類存好了，大家重新整理就會看到');ceClose()}catch(er){toast(er.message);const b=$('#cesv');if(b)b.disabled=false}}}
function ceClose(){CE=null;['#cotabs','#coq','#cobar','#coflt'].forEach(s=>$(s).style.display='');if(!coTabsL().some(x=>x[0]===CO.t))CO.t='toy';coList(true)}
const CO={t:'toy',q:'',n:80,f:'',sel:new Set(),P:{}};
const HIDF=/^(lim_|car_|pool_)/,hidOf=(id,h)=>h!=null?!!h:HIDF.test(id);   // v7.05：🔒 隱藏限定＝不賣、不抽（限定傢俱、泳池預設在這裡）
const coState=id=>{const it=ITEMS[id];return hidOf(id,it.hid)?'hid':it.off?'off':(it.mho?'m:':'')+it.cat};
const coCur=id=>coState(id),coNow=id=>id in CO.P?CO.P[id]:coCur(id),coCat=id=>coNow(id).replace(/^m:/,''),coLk=id=>{const v=coNow(id);return v==='off'||v==='hid'?false:v.startsWith('m:')};
const coMiss=id=>!coLk(id)&&uMount(id)&&!/^(off|hid)$/.test(coNow(id));   // 掛牆／天花板的東西沒鎖＝一般家買了沒地方掛
const LIMF=/^(lim_|car_)/,LIMF_P=1000;   // v7.04：限定傢俱（跑車、懶骨頭…）也能在整理分類裡看到、搬去上架（上架時價錢 🪙1000）
function coIds(){return Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return it.kind==='toy'&&!it.gone&&(!it.limited||HIDF.test(id))&&!it.honor})}
function coTabsL(){return UC.filter(x=>x.k!=='st').map(x=>[x.k,x.n]).concat([['hid','隱藏限定'],['off','下架（不賣）']])}
const coName=k=>(coTabsL().find(x=>x[0]===k)||[,k])[1];
function catOrg(){let el=$('#catorg');if(!el){el=document.createElement('div');el.id='catorg';document.body.appendChild(el)}
  CO.sel.clear();CO.P={};CO.q='';CO.n=80;CO.f='';CE=null;
  el.innerHTML=`<div class="cohd"><button id="cox">✕ 關閉</button><b>商品分類</b><button id="coed">✏️ 分類</button><button id="cosv" class="primary">儲存</button></div>
  <input id="coq" placeholder="搜尋名字（全部分類一起找）"><div class="cotabs" id="cotabs"></div><div class="coflt" id="coflt"></div><p class="colead" id="colead"></p>
  <div class="cogrid" id="cogrid"></div><div class="cobar" id="cobar"></div>`;
  el.classList.add('on');
  $('#cox').onclick=()=>{if(Object.keys(CO.P).length&&!confirm('還有 '+Object.keys(CO.P).length+' 件沒儲存，確定要關掉嗎？'))return;el.classList.remove('on')};
  $('#cosv').onclick=coSave;$('#coed').onclick=()=>{if(CE)return;if(Object.keys(CO.P).length)return toast('先儲存（或取消）剛剛搬的東西，再改分類');catEdit()};
  let qt=0;$('#coq').oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{CO.q=e.target.value.trim();CO.n=80;coList(true)},250)};
  $('#cotabs').onclick=e=>{const b=e.target.closest('[data-cot]');if(!b)return;CO.t=b.dataset.cot;CO.q='';$('#coq').value='';CO.n=80;if(CO.f==='x')CO.f='';coList(true)};
  $('#coflt').onclick=e=>{const b=e.target.closest('[data-cof]');if(!b)return;CO.f=b.dataset.cof;CO.n=80;coList(true)};
  $('#cogrid').onclick=e=>{const k=e.target.closest('[data-cok]');if(k){coSetLk([k.dataset.cok],!coLk(k.dataset.cok));coList(false);return}const c=e.target.closest('[data-coi]');if(c){const id=c.dataset.coi;if(CO.sel.has(id))CO.sel.delete(id);else CO.sel.add(id);c.classList.toggle('sel',CO.sel.has(id));coBar();return}
    if(e.target.closest('#comore')){CO.n+=120;coList(false)}};
  $('#cobar').onclick=e=>{if(e.target.closest('#coclr')){CO.sel.clear();coList(false);return}if(e.target.closest('#coall')){coShown().forEach(id=>CO.sel.add(id));coList(false);return}
    const lk=e.target.closest('[data-clk]');if(lk){const on=lk.dataset.clk==='1',n=coSetLk([...CO.sel],on);CO.sel.clear();toast(`${n} 件${on?'鎖成豪宅限定':'解鎖，一般家也能買'}，記得按儲存`);coList(false);return}
    const mg=e.target.closest('[data-cmk]');if(mg)return coMerge(mg.dataset.cmk,mg.dataset.cmd);const b=e.target.closest('[data-cto]');if(b)coMove(b.dataset.cto)};
  coList(true)}
const coPut=(id,v)=>{if(v===coCur(id))delete CO.P[id];else CO.P[id]=v};
function coSetLk(ids,on){let n=0,fx=0;ids.forEach(id=>{const c=coCat(id);if(c==='off'||c==='hid')return;if(!on&&LKFIX(id)){fx++;return}coPut(id,(on?'m:':'')+c);n++});if(fx)setTimeout(()=>toast('展示櫃、層板、展示間相框要有展示間或豪宅才能用；可以放照片的一律豪宅限定，不能解鎖'),n?1800:0);return n}
function coShown(){const q=CO.q,f=CO.f;return coIds().filter(id=>f==='x'?coMiss(id):(q?((ITEMS[id].name||'').includes(q)||id.includes(q)):coCat(id)===CO.t)&&(!f||coLk(id)===(f==='1')))}
function coList(top){const ids=coIds(),cnt={};let miss=0;ids.forEach(id=>{const c=coCat(id);cnt[c]=(cnt[c]||0)+1;if(coMiss(id))miss++});const q=CO.q,L=coShown(),ts=$('#cotabs').scrollLeft;
  $('#cotabs').innerHTML=U_SEC.map(([s,n])=>`<em>${n}</em>`+UC.filter(x=>x.s===s&&x.k!=='st').map(x=>`<button data-cot="${x.k}" class="${!q&&CO.f!=='x'&&x.k===CO.t?'on':''}">${esc(x.n)} <i>${cnt[x.k]||0}</i></button>`).join('')).join('')+'<em>不賣</em>'+[['hid','隱藏限定'],['off','下架']].map(([k,n])=>`<button data-cot="${k}" class="${!q&&k===CO.t?'on':''}">${n} <i>${cnt[k]||0}</i></button>`).join('');$('#cotabs').scrollLeft=ts;{const o=$('#cotabs .on');if(top&&o){const r=o.getBoundingClientRect();if(r.left<0||r.right>innerWidth)$('#cotabs').scrollLeft+=r.left-innerWidth/2+r.width/2}}
  $('#coflt').innerHTML=[['','全部'],['1','🔒 豪宅限定'],['0','大家都能買'],['x',`掛牆沒鎖 ${miss}`]].map(([k,n])=>`<button data-cof="${k}" class="${CO.f===k?'on':''}${k==='x'&&miss?' bad':''}">${n}</button>`).join('');
  $('#colead').textContent=CO.f==='x'?(miss?`這 ${miss} 件要掛牆或掛天花板，卻沒有鎖，一般家買了會站在地上`:'沒有漏鎖的東西'):`${q?`搜尋「${q}」`:coName(CO.t)}：${L.length} 件。點右上角的鎖＝上鎖／解鎖；點圖片可以選很多個一起處理，最後按「儲存」`;
  $('#cogrid').innerHTML=L.slice(0,CO.n).map(id=>{const it=ITEMS[id],lk=coLk(id),no=/^(off|hid)$/.test(coNow(id));return `<div class="coc${CO.sel.has(id)?' sel':''}${id in CO.P?' chg':''}" data-coi="${id}"><img src="${it.img||`assets/item/${id}.webp`}" alt="" loading="lazy" decoding="async">${no?'':`<button class="colk${lk?' on':coMiss(id)?' bad':''}" data-cok="${id}" aria-label="${lk?'解鎖':'上鎖'}"><img src="assets/icon/${lk?'lock':'unlock'}.webp?v=622" alt=""></button>`}<span>${esc(it.name||id)}</span>${q||CO.f==='x'||id in CO.P?`<em>${esc(coName(coCat(id)))}${lk?'・豪宅':''}</em>`:''}</div>`}).join('')+(L.length>CO.n?`<button id="comore">再顯示更多（還有 ${L.length-CO.n} 件）</button>`:'');
  if(top)$('#cogrid').scrollTop=0;
  const n=Object.keys(CO.P).length;$('#cosv').textContent=n?`儲存（${n}）`:'儲存';$('#cosv').disabled=!n;coBar()}
function coBar(){const b=$('#cobar'),n=CO.sel.size;b.classList.toggle('on',true);
  if(!n){b.innerHTML=`<div class="cobt">還沒選東西 <button id="coall">全選這頁</button></div>`;return}
  const ids=[...CO.sel];
  b.innerHTML=`<div class="cobt">已選 ${n} 件 <button id="coclr">取消選取</button></div><div class="cotg colks"><button data-clk="1">🔒 鎖成豪宅限定</button><button data-clk="0">${ucImg('unlock')}解鎖，大家都能買</button></div><p class="colead">或是搬到別的分類（鎖不會變）：</p><div class="cotg">${coTabsL().map(([k,nm])=>`<button data-cto="${k}">${esc(nm)}</button>`).join('')}</div>${n===2?`<p class="colead">兩個長得很像？合併＝刪掉其中一個，只留一個（買過的人自動換）</p><div class="cotg">${[[ids[0],ids[1]],[ids[1],ids[0]]].map(([k,d])=>`<button data-cmk="${k}" data-cmd="${d}">留「${esc(ITEMS[k].name||k)}」刪「${esc(ITEMS[d].name||d)}」</button>`).join('')}</div>`:''}`}
function coMove(k){CO.sel.forEach(id=>{if(k==='off'||k==='hid')return coPut(id,k);const c=coCat(id),lk=c==='off'||c==='hid'?uLock0(id,uBase(id))||LKFIX(id):coLk(id);coPut(id,(lk?'m:':'')+k)});const n=CO.sel.size;CO.sel.clear();toast(`${n} 件搬到「${coName(k)}」，記得按儲存`);coList(false)}
async function coSave(){const ids=Object.keys(CO.P),b=$('#cosv');b.disabled=true;b.textContent='儲存中…';
  try{let r;while(ids.length){const set={},A=ids.splice(0,1500);A.forEach(id=>{const v=CO.P[id],o=uBase(id),d=(uLock0(id,o)||LKFIX(id)?'m:':'')+uDef(id,o);set[id]=v===d&&!o.o&&!hidOf(id,o.h)?'':v});r=await adminCall('adminCats',{set});A.forEach(id=>delete CO.P[id])}applyCats(r.cats);toast('存好了，大家重新整理就會看到');coList(false)}catch(e){toast(e.message);coList(false)}}
const RP0={};function applyRoomPos(P){if(!P||typeof P!=='object')return;wshApply(P);Object.keys(P).forEach(id=>{if(/^(wsh|nbx|arcm)_/.test(id))return;const o=P[id]||{};if(!RP0[id])RP0[id]={b:BOARDS[id]?BOARDS[id].slice():null,f:RFLOOR[id]?JSON.parse(JSON.stringify(RFLOOR[id])):null};
  if(o.board)BOARDS[id]=o.board;if(o.floor&&o.floor.t)RFLOOR[id]=Object.assign({},RFLOOR[id]||{},{y0:o.floor.y0,t:o.floor.t,b:(RFLOOR[id]&&RFLOOR[id].b)||[0,848]})});DB.roompos=P}
function builtinRooms(){const S=new Set(['basic1','basic2','basic3','shop2'].concat(typeof CARDS!=='undefined'?CARDS.map(c=>c.id):[]).concat(typeof F2SHOP!=='undefined'?F2SHOP.map(x=>x.id):[]));
  return [...S].filter(id=>!(typeof customRoom==='function'&&customRoom(id))).map(id=>({id,n:(typeof F2SHOP!=='undefined'&&(F2SHOP.find(x=>x.id===id)||{}).n)||(ROOMS.find(r=>r[0]===id)||[])[1]||(id==='shop2'?'毛二街':cardById(id).name),img:roomImg(id),f2:/^f2shop_/.test(id)}))}
function roomPosPick(){if(RM.on!==undefined)return roomMgr(RM.t||'scene',1);const L=builtinRooms(),P=DB.roompos||{};
  openModal(`<h3>📐 調整內建背景</h3><div class="row2"><button class="primary" id="rpwsh">🪵 調整層板上的東西</button><button class="primary" id="rpnb">📌 豪宅佈告欄便條</button></div><p class="lead" style="font-size:12px">點一張背景，拉黃色框（${'佈告欄／民宿是層板'}）和藍線（地板最上緣，玩具能放的範圍）</p>
    <div class="upgrid">${L.map(r=>`<button class="upit" data-rp="${r.id}"><img src="${r.img}" alt="" loading="lazy"><b>${esc(r.n)}</b><small>${r.f2?'民宿':'一樓'}${P[r.id]?'・調過':''}</small></button>`).join('')}</div><div class="row2"><button id="rpback">← 後台</button></div>`);
  $('#rpback').onclick=adminSheet;$('#rpwsh').onclick=wshPick;$('#rpnb').onclick=nbPick;$('#sheet').querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>roomPosEdit(L.find(r=>r.id===b.dataset.rp)))}
// v6.33：島主調整豪宅每款佈告欄的便條框（存 roompos 的 nbx_<款式>：board＝[左,上,右,下]×1000，比例照佈告欄圖；不用改後端）
function nbPick(){const P=DB.roompos||{},L=Object.keys(ITEMS).filter(k=>/^nb_/.test(k)).sort((a,b)=>+a.slice(3)-+b.slice(3));
  openModal(`<h3>📌 豪宅佈告欄便條</h3><p class="lead" style="font-size:12px">點一款佈告欄，拉黃色框＝便條貼的範圍</p>
    <div class="upgrid">${L.map(k=>`<button class="upit" data-nbk="${k}"><img src="${ITEMS[k].img}" alt="" loading="lazy" style="object-fit:contain"><b>${+k.slice(3)} 號</b><small>${P['nbx_'+k]?'調過':''}</small></button>`).join('')}</div><div class="row2"><button id="nbback">← 背景列表</button></div>`);
  $('#nbback').onclick=roomPosPick;$('#sheet').querySelectorAll('[data-nbk]').forEach(b=>b.onclick=()=>nbEdit(b.dataset.nbk))}
function nbEdit(k){if(!window.MH||!MH.nbBox)return toast('豪宅程式還沒載入');const B=MH.nbBox(k).slice(),has=!!(DB.roompos||{})['nbx_'+k];let N=6;
  const C=['#ffe98a','#ffc7d4','#bfe3ff','#c9f0c0','#ffd6a8','#ffe98a'],T=['今天好冷喔要多穿','毛毛好可愛','下次一起去公園玩吧','謝謝你的禮物','哈囉','晚安～'],W=['阿麥','小花','Momo','豆豆','阿光','星星'];
  openModal(`<h3>📌 佈告欄 ${+k.slice(3)} 號</h3><p class="lead" style="font-size:12px">拉黃色框到佈告欄上可以貼便條的地方（右下角圓點調大小）</p>
    <div class="nbprev" id="nbe" style="position:relative;width:min(320px,100%);margin:10px auto;background:#e9dcc6;border-radius:10px;touch-action:none;user-select:none"><img src="${ITEMS[k].img}" alt="" style="display:block;width:100%;height:auto;pointer-events:none"><div class="rebd" id="nbb" style="position:absolute;overflow:visible"><div id="nbin" style="position:absolute;left:-3px;top:-3px;transform-origin:0 0"></div><i class="rh"></i></div></div>
    <div class="row2"><button data-nbn="1">1 張</button><button data-nbn="3">3 張</button><button data-nbn="6">6 張</button></div><div class="err" id="nberr"></div>
    <div class="row2"><button id="nbcan">← 佈告欄列表</button><button class="primary" id="nbok">儲存</button></div>${has?'<div class="row2"><button id="nbreset">恢復原本的位置</button></div>':''}`);
  const box=$('#nbe'),bd=$('#nbb'),inn=$('#nbin');
  const draw=()=>{Object.assign(bd.style,{left:B[0]*100+'%',top:B[1]*100+'%',width:(B[2]-B[0])*100+'%',height:(B[3]-B[1])*100+'%'});const r=box.getBoundingClientRect(),bw=(B[2]-B[0])*r.width,NF=bw/360,bh=(B[3]-B[1])*r.height/NF;
    Object.assign(inn.style,{width:'360px',height:bh+'px',transform:`scale(${NF})`});inn.innerHTML=MH.nbNotes(T.slice(0,N).map((t,i)=>({text:t,by:W[i],color:C[i]})));MH.nbLay(inn,360,bh);inn.querySelectorAll('.note').forEach(el=>{const cw=parseFloat(el.style.width),ch=parseFloat(el.style.height);el.style.setProperty('font-size',(cw*.19).toFixed(1)+'px','important');el.style.setProperty('padding',`${(ch*.13).toFixed(1)}px ${(cw*.1).toFixed(1)}px ${(ch*.1).toFixed(1)}px`,'important')})};   // v6.79：預覽的字放大、上方留白縮小（字比較看得到）
  const im=box.querySelector('img');if(im.complete)draw();else im.onload=draw;
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  const drag=(t,fn)=>{t.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();const r=box.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY,st=B.slice();
    const mv=e=>{fn((e.clientX-sx)/r.width,(e.clientY-sy)/r.height,st);draw()},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)}};
  drag(bd,(dx,dy,st)=>{const w=st[2]-st[0],h=st[3]-st[1],x=cl(st[0]+dx,0,1-w),y=cl(st[1]+dy,0,1-h);B.splice(0,4,x,y,x+w,y+h)});
  drag(bd.querySelector('.rh'),(dx,dy,st)=>{B[2]=cl(st[2]+dx,st[0]+.1,1);B[3]=cl(st[3]+dy,st[1]+.1,1)});
  $('#sheet').querySelectorAll('[data-nbn]').forEach(b=>b.onclick=()=>{N=+b.dataset.nbn;draw()});$('#nbcan').onclick=nbPick;
  const save=async reset=>{try{const res=await adminCall('adminRoomPos',{room:'nbx_'+k,board:B.map(v=>Math.round(v*1000)),reset:reset?1:0});applyRoomPos(res.pos);MH.board&&MH.board();toast(reset?'恢復原本的位置了':'存好了，大家重新整理就會看到');nbPick()}catch(e){$('#nberr').textContent=e.message}};
  $('#nbok').onclick=()=>save(0);if($('#nbreset'))$('#nbreset').onclick=()=>save(1)}
// v3.78：島主調整每款層板上東西的位置（存在 roompos 的 wsh_<款式>：board＝[高度×10, 大小×1000, (左右+0.5)×1000, 間距×1000]，不用改後端）
let WADJ={},WSH0=null;
function wshApply(P){const A={};Object.keys(P||{}).forEach(id=>{const m=/^wsh_(.+)$/.exec(id),b=m&&P[id]&&P[id].board;if(b&&b.length===4)A[m[1]]={y:b[0]/10,s:b[1]/1000,x:b[2]/1000-.5,g:b[3]/1000}});WADJ=A;
  try{if(typeof WSH==='undefined')return;if(!WSH0){WSH0={};for(const k in WSH)WSH0[k]=WSH[k].y}for(const k in WSH)WSH[k].y=A[k]?A[k].y:WSH0[k]}catch(e){}}
function wshJ(k){const a=WADJ[k];return a?{s:a.s,x:a.x,g:a.g}:{s:1,x:0,g:.76}}
function wshPick(){const P=DB.roompos||{};
  openModal(`<h3>🪵 調整層板上的東西</h3><p class="lead" style="font-size:12px">點一款層板，調整東西放的高度、大小、間距、左右。民宿和展示間都會一起改。</p>
    <div class="upgrid">${WSHK().map(k=>`<button class="upit" data-wk="${k}"><img src="assets/show/wsh_${k}.webp" alt="" loading="lazy" style="object-fit:contain"><b>${esc(WSH[k].n)}</b><small>${P['wsh_'+k]?'調過':''}</small></button>`).join('')}</div><div class="row2"><button id="wkback">← 背景列表</button></div>`);
  $('#wkback').onclick=roomPosPick;$('#sheet').querySelectorAll('[data-wk]').forEach(b=>b.onclick=()=>wshEdit(b.dataset.wk))}
function wshEdit(k){const S=WSH[k],j=wshJ(k),V={y:S.y,s:j.s,x:j.x,g:j.g},has=!!(DB.roompos||{})['wsh_'+k];
  const toys=['ball','yarn','globe','fishbowl','balloons'].filter(id=>ITEMS[id]);while(toys.length<5)toys.push(toys[0]||'ball');
  const sl=(id,lab,min,max,step)=>`<label class="wsl" style="display:flex;align-items:center;gap:8px;margin:6px 0;font-size:13px"><span style="width:44px">${lab}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" style="flex:1"><b id="${id}v" style="width:40px;text-align:right"></b></label>`;
  openModal(`<h3>🪵 ${esc(S.n)}</h3><div id="wkpv" style="position:relative;width:100%;margin:40px 0 8px;background:#eee4d6;border-radius:12px;overflow:visible"><img src="assets/show/wsh_${k}.webp" alt="" style="display:block;width:100%"></div>
    ${sl('wky','高度',0,100,.5)}${sl('wks','大小',.5,1.8,.05)}${sl('wkg','間距',.4,.95,.01)}${sl('wkx','左右',-.2,.2,.005)}
    <p class="lead" style="font-size:11px">高度：東西站的那條線（往右＝往下）</p><div class="err" id="wkerr"></div>
    <div class="row2"><button id="wkcan">← 層板列表</button><button class="primary" id="wkok">儲存</button></div>${has?'<div class="row2"><button id="wkreset">恢復原本的位置</button></div>':''}`);
  const pv=$('#wkpv'),R={y:'wky',s:'wks',g:'wkg',x:'wkx'};
  const draw=()=>{pv.querySelectorAll('.wkt').forEach(e=>e.remove());const W=100,cw=W*.76/5*V.s,sp=W*V.g/5,st=W*((1-V.g)/2+V.x),line=0;
    toys.forEach((id,c)=>{const e=document.createElement('span');e.className='wkt shwit';e.innerHTML=`<img src="${itemSrc(id)}" alt="">`;Object.assign(e.style,{left:(st+sp*c+sp/2-cw/2)+'%',width:cw+'%',height:'0',paddingTop:(cw*1.2)+'%',top:'auto',bottom:(100-V.y)+'%',position:'absolute'});
      const im=e.querySelector('img');Object.assign(im.style,{position:'absolute',left:'4%',bottom:'0',width:'92%',height:'100%',objectFit:'contain',objectPosition:'50% 100%',maxWidth:'none'});pv.appendChild(e)})};
  for(const f in R){const el=$('#'+R[f]);el.value=V[f];const show=()=>$('#'+R[f]+'v').textContent=f==='y'?(+V.y).toFixed(1):f==='x'?(V.x>=0?'+':'')+Math.round(V.x*100):Math.round(V[f]*100)+'%';show();el.oninput=()=>{V[f]=+el.value;show();draw()}}
  draw();$('#wkcan').onclick=wshPick;
  const save=async reset=>{try{const res=await adminCall('adminRoomPos',{room:'wsh_'+k,board:[Math.round(V.y*10),Math.round(V.s*1000),Math.round((V.x+.5)*1000),Math.round(V.g*1000)],reset:reset?1:0});
      applyRoomPos(res.pos);toast(reset?'恢復原本的位置了':'存好了，大家重新整理就會看到');if(home)openHome(home.id,true);wshPick()}catch(e){$('#wkerr').textContent=e.message}};
  $('#wkok').onclick=()=>save(0);if($('#wkreset'))$('#wkreset').onclick=()=>save(1)}
function roomPosEdit(r){const G=roomGrid(r.id),B=BOARDS[r.id],has=!!B||!r.f2||true,W2=typeof WALL2!=='undefined'&&WALL2[r.id]&&WALL2[r.id].length?[Math.min(...WALL2[r.id].map(a=>a[0])),Math.min(...WALL2[r.id].map(a=>a[1])),Math.max(...WALL2[r.id].map(a=>a[2])),Math.max(...WALL2[r.id].map(a=>a[3]))]:null,POS={board:(B||W2||[470,240,780,440]).slice(),floor:{y0:G.y0,t:G.t.slice()}};
  openModal(`<h3>📐 ${esc(r.n)}</h3><div id="rpe"></div><div class="err" id="rperr"></div>
    <div class="row2"><button id="rpcan">← 背景列表</button><button class="primary" id="rpok">儲存</button></div>${(DB.roompos||{})[r.id]?'<div class="row2"><button id="rpreset">恢復原本的位置</button></div>':''}`);
  posEditor($('#rpe'),r.img,POS,r.f2?'w':'b');$('#rpcan').onclick=roomPosPick;
  const save=async(reset)=>{try{const res=await adminCall('adminRoomPos',{room:r.id,board:POS.board,floor:POS.floor,reset:reset?1:0});
      if(reset&&RP0[r.id]){if(RP0[r.id].b)BOARDS[r.id]=RP0[r.id].b;else delete BOARDS[r.id];if(RP0[r.id].f)RFLOOR[r.id]=RP0[r.id].f;else delete RFLOOR[r.id]}
      applyRoomPos(res.pos);toast(reset?'恢復原本的位置了':'存好了，大家重新整理就會看到');if(home)openHome(home.id,true);roomPosPick()}catch(e){$('#rperr').textContent=e.message}};
  $('#rpok').onclick=()=>save(0);if($('#rpreset'))$('#rpreset').onclick=()=>save(1)}
function applyRooms(){(DB.rooms||[]).forEach(r=>{const t=r.r||'CU';if(Array.isArray(r.board))BOARDS[r.id]=r.board;if(r.floor&&r.floor.t)RFLOOR[r.id]=Object.assign({b:[0,848]},r.floor);
  Object.keys(KUJI_POOL).forEach(k=>{const i=KUJI_POOL[k].indexOf(r.id);if(i>=0)KUJI_POOL[k].splice(i,1)});
  if(t==='CU'||t==='SH'||t==='F2')return;let c=CARDS.find(x=>x.id===r.id);if(!c){c={id:r.id};CARDS.push(c)}Object.assign(c,{name:r.name,r:t==='LTD'?'H':t,img:r.img,off:!!r.off,custom:1,f2:!!r.f2});
  if(!r.off&&KUJI_TIER[t])KUJI_POOL[KUJI_TIER[t]].push(r.id)})}
const KUJI_POOL={
  A:['party','princess','redcheck','hawaiicat','sweetdevil','snoopy','stussy'],
  B:['ocean','star','space','ufobase','pearl','spacecat','crystalstar'],
  C:['sakura','forest','cloud','xmas','arcade','washitsu','circus','pinkroom','street','nightmkt','hiphop','calibeach','magicattic','clouddream','catbakery','monsterroom','starcircus'],
  D:['study','garden','cafe','beach','dessert','library','cabin','surf','mushroomstudy','sunnypet','cattreehouse']};
   // v2.90：一番賞一抽 🪙800，重複的賣 🪙400
   // v2.71：🪙1200 的箱子，重複的賣 🪙400
   // v2.71：一番賞不下架了，抽完開新箱，新箱一抽 🪙1200（價錢跟著箱子，小島說了算）

const cardById=id=>CARDS.find(c=>c.id===id)||(customRoom(id)?{id,name:customRoom(id).name,img:customRoom(id).img,r:'C'}:{id,name:id,img:roomImg(id),r:'N'});
const rName=id=>(typeof F2SHOP!=='undefined'&&F2SHOP.find(x=>x.id===id)||{}).n||cardById(id).name.replace('（限定）','');



