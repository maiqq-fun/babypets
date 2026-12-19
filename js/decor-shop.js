// 毛很多｜毛宅裝潢（毛二街裝潢專櫃）
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🛋️ 毛宅裝潢（毛二街裝潢專櫃）=================
const F2SHOP=[{id:'f2shop_loftblack',n:'黑貓工業閣樓',p:2000},{id:'f2shop_loftgreen',n:'森林綠閣樓',p:2000},{id:'f2shop_daisy',n:'奶油小雛菊',p:1500},{id:'f2shop_creampaw',n:'奶油貓掌房',p:1500},{id:'f2shop_spacewhite',n:'白色太空艙',p:2000},{id:'f2shop_spacemint',n:'薄荷太空站',p:2000},{id:'f2shop_princess2',n:'粉紅愛心城堡',p:2000},{id:'f2shop_crystal2',n:'水晶月光房',p:2000},{id:'f2shop_mine',n:'寶石礦坑',p:2000},{id:'f2shop_fairyforest',n:'蘑菇森林小徑',p:2000},{id:'f2shop_pig',n:'粉紅小豬房',p:1500},{id:'f2shop_xmas',n:'聖誕小屋',p:2000},{id:'f2shop_ghost',n:'萬聖節幽靈屋',p:2000},{id:'f2shop_space',n:'星空太空房',p:2000}];
const shHid=()=>(SHV&&$('#shv'))?SHV.hid:((myHouse()||{}).id);
// v3.13：民宿背景＝內建的 F2SHOP＋島主上傳的「民宿裝潢」（rooms 類別 F2，新的排前面）
const f2All=()=>(DB.rooms||[]).filter(r=>r.r==='F2'&&!r.off).slice().reverse().map(r=>({id:r.id,n:r.name,p:+r.p||0,img:r.img})).concat(F2SHOP.map(r=>Object.assign({},r,{img:`assets/room/room_${r.id}.webp?v=2`}))),f2List=()=>f2All().filter(r=>!bgOff(r.id));
function decoShop(tab){if(!needMe())return;const h=myHouse();if(!h)return toast('要有家才能買裝潢');tab=tab||'scene';const g=DB.game;
  if(isMH(h)||tab==='mh')return mhDeco(tab);   // v8.33：豪宅的家＝門、窗戶直接買；展示櫃、層板、相框都搬去毛毛商店「生活百貨」
  const tabs=`<div class="dctab">${[['scene','場景'],['f2','民宿'],['room','展示間'],['mh','豪宅裝潢']].map(([k,n])=>`<button data-dt="${k}" class="${tab===k?'on':''}">${n}</button>`).join('')}</div>`;
  if(tab==='scene')return sceneShop(tabs);
  if(tab!=='f2'){if(!hasShow(h))return openModal(`<h3>🛋️ 毛宅裝潢</h3>${tabs}<div class="locked">你家還沒有展示間<br>到毛宅裝潢「申請擴建」蓋一間吧</div><div class="row2"><button data-close>關閉</button></div>`),decoTabs();return tab==='wall'?wallShop(''):tab==='cab'?showCabShop(null,''):showRoomShop(tabs)}
  const own=owned(h.id);
  openModal(`<h3>🛋️ 毛宅裝潢</h3>${tabs}<p class="lead" style="font-size:12px">你有 🪙${g.coins||0}・${hasF2(h)?'買了收進房間收藏，到民宿「🎨 背景」就能換':'要先在毛宅裝潢申請擴建民宿才能用'}</p>
    <div class="shgrid">${f2List().map(r=>`<button class="si room${own.has(r.id)?' on':''}" data-f2="${r.id}"><img class="pv" src="${r.img}" alt=""><div class="sn">${esc(r.n)}</div><div class="sf">${own.has(r.id)?'已經有了':'🪙'+r.p}</div></button>`).join('')}</div>
    <div class="row2"><button data-close>關閉</button></div>`);decoTabs();
  $('#sheet').querySelectorAll('[data-f2]').forEach(b=>b.onclick=()=>{const r=f2List().find(x=>x.id===b.dataset.f2);if(!r)return;if(owned(h.id).has(r.id))return toast('你家已經有這間了');if(!hasF2(h))return toast('要先擴建民宿才能買民宿背景');
    if((g.coins||0)<r.p)return toast(`金幣不夠，要 🪙${r.p}`);
    openModal(`<div style="text-align:center"><img src="${r.img}" alt="" style="width:160px;border-radius:12px"><h3>${esc(r.n)}</h3><p class="lead">🪙${r.p}・民宿背景</p></div><div class="row2"><button id="dcno">← 回去</button><button class="primary" id="dcyes">買！（🪙${r.p}）</button></div>`);
    $('#dcno').onclick=()=>decoShop('f2');
    $('#dcyes').onclick=async e=>{const bt=e.currentTarget;bt.disabled=true;if((g.coins||0)<r.p)return toast('金幣不夠');g.coins-=r.p;save();updTix&&updTix();
      try{await call('decoBuy',Object.assign(cred(),{houseId:h.id,kind:'f2room',id:r.id}));const o=new Set(DB.owned[h.id]||[]);o.add(r.id);DB.owned[h.id]=[...o];sfx('coin');
        openModal(`<div style="text-align:center"><img src="${r.img}" alt="" style="width:160px;border-radius:12px"><h3>買到了！</h3><p class="lead">到民宿按「🎨 背景」就能換上「${esc(r.n)}」</p></div><div class="row2"><button data-close>好</button>${hasF2(h)?'<button class="primary" id="dcgo">現在去民宿</button>':''}</div>`);
        if($('#dcgo'))$('#dcgo').onclick=()=>{closeModal();openFloor2(h.id)}}
      catch(x){g.coins+=r.p;save();updTix&&updTix();bt.disabled=false;toast(x.message)}}})}
function decoTabs(){$('#sheet').querySelectorAll('[data-dt]').forEach(b=>b.onclick=()=>decoShop(b.dataset.dt));$('#sheet').querySelectorAll('details.dcfold').forEach(d=>d.ontoggle=()=>{DCF[d.dataset.f]=d.open})}
// v6.09：毛宅裝潢的收合區（開關記在 DCF）
const DCF={};const dcFold=(k,t,html)=>`<details class="dcfold" data-f="${k}"${DCF[k]?' open':''}><summary>${t}</summary>${html}</details>`;
// v8.33：豪宅的家在「訂購裝潢」：門、窗戶買了放背包；牆壁地板天花板樓梯回豪宅換（看得到搭起來的樣子）
let MDT='door';
// v8.39：訂購裝潢多 壁紙、護牆板、地板、天花板、樓梯（在外面買、回家才換得上；MH.styleBuy 記進 mh.own）；一般家多「豪宅裝潢」分頁，看得到但上鎖（跟毛毛商店一樣）
const MDT_L=[['door','門'],['win','窗戶'],['w','壁紙'],['wb','護牆板'],['f','地板'],['c','天花板'],['st','樓梯']];
function mdStyleCard(k,mh,hid,coins){const p=MH.stylePrice(MDT,k),own=mh&&MH.styleOwned(hid,MDT,k),lk=!mh;
  return `<div class="si${lk?' lkd':''}"><div class="mdth" style="${MH.styleThumb(MDT,k)}"></div>${lk?'<div class="sf"><i class="lkt">豪宅限定</i></div>':''}<button data-sb="${k}" class="${lk?'lk':''}" ${!own&&(lk||coins>=p)?'':'disabled'}>${own?'已經有了':(lk?'<img class="lki" src="assets/icon/lock.webp?v=622" alt="">':'🪙 ')+p}</button></div>`}
function mhDeco(tab){if(MDT_L.some(x=>x[0]===tab))MDT=tab;const g=DB.game,h=myHouse(),mh=isMH(h),sty=!/^(door|win)$/.test(MDT),c=g.coins||0;
  const top=mh?'':`<div class="dctab">${[['scene','場景'],['f2','民宿'],['room','展示間'],['mh','豪宅裝潢']].map(([k,n])=>`<button data-dt="${k}" class="${k==='mh'?'on':''}">${n}</button>`).join('')}</div>`;
  const sub=`<div class="dctab mdsub">${MDT_L.map(([k,n])=>`<button data-md="${k}" class="${MDT===k?'on':''}">${n}</button>`).join('')}</div>`;
  const lead=!mh?'豪宅限定，升級成豪宅才能買':sty?'買了回家按「裝潢」就換得上<br>也可以先回家試用，滿意再買':'買了放進背包，回家擺出來';
  openModal(`<h3>${mh?'訂購裝潢':'🛋️ 毛宅裝潢'}</h3>${top}${sub}<p class="lead mdlead">你有 🪙${c}<br>${lead}</p>
    <div class="shopgrid${sty?' mdsty':''}" id="mdg">${sty?MH.styleList(MDT).map(k=>mdStyleCard(k,mh,h.id,c)).join(''):uKeys('s',MDT).map(k=>shopCard(k,ITEMS[k],c)).join('')}</div>
    <div class="row2"><button data-close>關閉</button>${mh?'<button class="primary" id="mdgo">回家試用、換裝潢</button>':''}</div>`);decoTabs();
  const re=()=>{const st=$('#sheet').scrollTop;mhDeco(MDT);$('#sheet').scrollTop=st};
  $('#sheet').querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>{mhDeco(b.dataset.md);$('#sheet').scrollTop=0});
  $('#mdg').onclick=async e=>{const b=e.target.closest('[data-buy],[data-sb]');if(!b||b.disabled)return;
    if(b.dataset.buy){if(uBuy(b.dataset.buy))re();return}
    if(!mh)return toast('這是豪宅限定，升級成豪宅才能用（毛宅裝潢「申請擴建」）');b.disabled=true;
    if(await MH.styleBuy(h.id,MDT,b.dataset.sb)){sfx('coin');updHud&&updHud();toast('買好了，回家按「裝潢」就能換上');if($('#mdg'))re()}else if(b.isConnected)b.disabled=false};
  const go=$('#mdgo');if(go)go.onclick=()=>{closeModal();openHome(h.id)}}
// 🖼️ v6.00 毛宅裝潢「場景」：舊的房間背景直接買（取代一番賞）。普通 🪙800／稀有 1500／超稀有 3000／限定款 3000
const SCENE_P={N:800,R:1500,SSR:3000,H:3000},SCENE_ORD={H:0,SSR:1,R:2,N:3};
const sceneList=()=>CARDS.filter(c=>!c.off&&!bgOff(c.id)&&c.id!=='starhouse'&&SCENE_P[c.r]).sort((a,b)=>SCENE_ORD[a.r]-SCENE_ORD[b.r]);
function sceneShop(tabs){const h=myHouse(),g=DB.game,own=owned(h.id);
  openModal(`<h3>🛋️ 毛宅裝潢</h3>${tabs}<p class="lead" style="font-size:12px">你有 🪙${g.coins||0}・買了收進房間收藏，在家裡換背景就能用</p>
    <div class="shgrid">${sceneList().map(c=>`<button class="si room${own.has(c.id)?' on':''}" data-sc="${c.id}"><img class="pv" src="${c.img}" alt="" loading="lazy"><i class="scr" style="background:${RAR[c.r].color}">${RAR[c.r].name}</i><div class="sn">${esc(c.name)}</div><div class="sf">${own.has(c.id)?'已經有了':'🪙'+SCENE_P[c.r]}</div></button>`).join('')}</div>
    <div class="row2"><button data-close>關閉</button></div>`);decoTabs();
  $('#sheet').querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{const c=CARDS.find(x=>x.id===b.dataset.sc),p=c&&SCENE_P[c.r];if(!c)return;if(owned(h.id).has(c.id))return toast('你家已經有這個場景了');
    openModal(`<div style="text-align:center"><img src="${c.img}" alt="" style="width:170px;border-radius:12px"><h3>${esc(c.name)}</h3><p class="lead">${RAR[c.r].name}場景・🪙${p}<br>你有 🪙${g.coins||0}</p></div><div class="row2"><button id="scno">← 回去</button><button class="primary" id="scyes">買！（🪙${p}）</button></div>`);
    $('#scno').onclick=()=>decoShop('scene');
    $('#scyes').onclick=async e=>{const bt=e.currentTarget;if((g.coins||0)<p)return toast(`金幣不夠，要 🪙${p}`);bt.disabled=true;g.coins-=p;save();updTix&&updTix();
      try{await call('decoBuy',Object.assign(cred(),{houseId:h.id,kind:'scene',id:c.id,pay:p}));const o=new Set(DB.owned[h.id]||[]);o.add(c.id);DB.owned[h.id]=[...o];sfx('coin');
        if(ONLINE&&c.r!=='N')feedPush(`🛋️ ${DB.me.nick} 在毛宅裝潢買了${RAR[c.r].name}場景「${c.name}」`);
        openModal(`<div style="text-align:center"><img src="${c.img}" alt="" style="width:170px;border-radius:12px"><h3>買到了！</h3><p class="lead">「${esc(c.name)}」收進房間收藏了，在家裡換背景就能用</p></div><div class="row2"><button id="scbk">繼續逛</button><button class="primary" data-close>好</button></div>`);$('#scbk').onclick=()=>decoShop('scene')}
      catch(x){g.coins+=p;save();updTix&&updTix();bt.disabled=false;toast(x.message)}}})}
