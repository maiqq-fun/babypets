// 毛很多｜餵零食、送禮、地上的玩具、地板範圍、家具網格、掃把、愛心值
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ---------- 餵零食 ----------
function treatPicker(r,p){
  if(!needMe())return;const L=bagList('treat');
  if(treatsToday(p)>=TREAT_MAX)return toast(`你今天已經請 ${p.name} 吃了 ${TREAT_MAX} 個零食，去照顧別的毛孩吧～`);
  openModal(`<h3>🍤 給 ${esc(p.name)} 零食</h3><p class="lead">你今天還能請牠吃 ${TREAT_MAX-treatsToday(p)} 個・${esc(p.species)}最愛：${Object.values(ITEMS).filter(i=>i.fav&&i.fav.includes(p.species)).map(i=>i.emo+i.name).join('、')||'都愛'}</p>
    ${L.length?`<div class="shopgrid">${L.map(([id,n])=>`<button class="si pick" data-t="${id}">${mkBtn(id)}${itemIcon(id,'big')}<div class="sn">${ITEMS[id].name}</div><div class="sf">× ${n}</div></button>`).join('')}</div>`:'<div class="locked">背包裡沒有零食</div>'}
    <div class="row2" style="margin-top:12px"><button data-close>取消</button><button id="goshop">🏪 去商店買</button></div>`);
  $('#goshop').onclick=()=>shopSheet('treat');
  $('#sheet').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.t,it=ITEMS[id],fav=(it.fav||[]).includes(p.species)||(it.bday&&isBirthday(p.birthday));closeModal();
    bagAdd(id,-1);treatMine(p);plAdd(p,fav?3:2);
    r.state='happy';r.until=performance.now()+2200;fx(it.emo,r.x,r.y-150*petScale(r.y));setTimeout(()=>fx(fav?'💖':'❤️',r.x+20,r.y-190*petScale(r.y)),350);if(fav)setTimeout(()=>{startAnim(r,'jump')},800);
    toast(fav?`是 ${p.name} 最愛的${it.name}！💖`:`${p.name} 吃了${it.name} 💕`);sfx('eat');setTimeout(()=>petSay(r,fav?'fav':'treat'),900);reward(fav?'treatFav':'treat');
    const un=qActDo('feed',home?.id,p.id,id);call('treat',{playerId:DB.me.id,petId:p.id,item:id,name:it.emo+it.name},true).catch(e=>{un();toast(e.message)});
    if(ONLINE)feedPush(`${DB.me.nick} 請 ${p.name} 吃了 ${it.emo}${it.name}`);
  });
}
// ---------- 送禮 ----------
let GCAT='all';const GIFTC=[['all','全部'],['fig','公仔'],['toy','生活百貨'],['show','展示間'],['mh','豪宅限定'],['etc','零食・其他']];
const giftCat=id=>{const it=ITEMS[id]||{};return it.kind==='fig'?'fig':/^(cab|wsh|wfr|wcb)_/.test(id)?'show':it.mho?'mh':(it.kind==='toy'||it.kind==='care')?'toy':'etc'};
function giftForm(){
  if(!needMe())return;const h=house(home.id),L=bagList().filter(([id])=>!ITEMS[id].nogift);let pick=null;
  const tabs=GIFTC.filter(([k])=>k==='all'||L.some(([id])=>giftCat(id)===k));if(!tabs.some(t=>t[0]===GCAT))GCAT='all';
  const grid=()=>{const S=L.filter(([id])=>GCAT==='all'||giftCat(id)===GCAT);return S.map(([id,n])=>`<button class="si pick${id===pick?' on':''}" data-g="${id}">${itemIcon(id,'big')}<div class="sn">${esc(ITEMS[id].name)}</div><div class="sf">× ${n}</div></button>`).join('')};
  openModal(`<h3>🎁 送禮物給「${esc(h.name)}」</h3><p class="lead">挑一樣背包裡的東西，家人拆開後會收到</p>
    ${L.length?`${tabs.length>2?`<div class="tcats" id="gcats">${tabs.map(([k,n])=>`<button data-gc="${k}" class="${k===GCAT?'on':''}">${n} ${k==='all'?L.length:L.filter(([id])=>giftCat(id)===k).length}</button>`).join('')}</div>`:''}<div class="shopgrid" id="ggrid">${grid()}</div>`:'<div class="locked">背包是空的，先去商店買點東西吧</div>'}
    ${fld('gm','附一句話（可不填）',`<input id="gm" maxlength="30" placeholder="例如：給毛球的玩具～">`,'會變成便利貼貼在他們家')}
    <div class="err" id="gerr"></div>
    <div class="row2"><button id="goshop">🏪 去商店</button><button class="primary" id="gsend">送出禮物</button></div>`);
  $('#goshop').onclick=()=>shopSheet('toy');
  const gsel=()=>{const b=$('#gsend');if(b)b.textContent=pick?`送出「${ITEMS[pick].name}」`:'送出禮物';const e=$('#gerr');if(e&&pick)e.textContent=''};
  const gbind=()=>$('#sheet').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{pick=pick===b.dataset.g?null:b.dataset.g;$('#sheet').querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('on',x.dataset.g===pick));gsel()});gbind();
  $('#sheet').querySelectorAll('[data-gc]').forEach(b=>b.onclick=()=>{GCAT=b.dataset.gc;$('#sheet').querySelectorAll('[data-gc]').forEach(x=>x.classList.toggle('on',x===b));$('#ggrid').innerHTML=grid();gbind()});
  $('#gsend').onclick=async()=>{if(!pick){$('#gerr').textContent='先選一樣禮物';return}
    if((h.gifts||[]).length>=8){$('#gerr').textContent='他們家還有很多禮物沒拆，晚點再送吧';return}
    const msg=$('#gm').value.trim(),it0=pick;let g;
    if(ONLINE){g={id:'tmp'+uid(),from:DB.me.nick,fromId:DB.me.id,item:it0,kind:(ITEMS[it0]||{}).kind,msg,at:Date.now(),x:Math.round(FLOOR.x0+60+Math.random()*(FLOOR.x1-FLOOR.x0-120)),y:Math.round(FLOOR.y0+40+Math.random()*150)};
      const un=qActDo('gift',h.id,undefined,it0);call('sendGift',{playerId:DB.me.id,houseId:h.id,item:it0,kind:(ITEMS[it0]||{}).kind,msg},true).then(r=>{if(r&&r.id)Object.assign(g,r)}).catch(e=>{un();h.gifts=(h.gifts||[]).filter(x=>x!==g);bagAdd(it0,1);renderFloor();toast('禮物沒送出去：'+e.message)})}
    else{try{g=await call('sendGift',{playerId:DB.me.id,houseId:h.id,item:it0,kind:(ITEMS[it0]||{}).kind,msg})}catch(e){$('#gerr').textContent=e.message;return}}
    bagAdd(pick,-1);(h.gifts=h.gifts||[]).push(g);closeModal();renderFloor();reward('gift');if(!ONLINE)qAction('gift',h.id,undefined,it0)();
    toast(`禮物送出了 🎁 等 ${h.name} 的家人來拆`);if(ONLINE)feedPush(`${DB.me.nick} 送了 ${h.name} 一份禮物 🎁`)};
}
const GONEGIFT={};
async function openGift(gid){
  const h=house(home.id),g=(h.gifts||[]).find(x=>x.id===gid);if(!g||GONEGIFT[gid])return;
  if(!isFamily(h.id))return toast(g.admin?'這是島主送給這個家的禮物，等家人來拆 👑':`這是 ${g.from} 送給這個家的禮物，等家人來拆 🎁`);
  if(g.admin&&(CLAIMED['g:'+gid+':'+DB.me.id]||(g.opened||[]).length)){renderFloor();return toast('這份島主禮物已經被拆走了')}
  if(g.admin){if(g.busy)return;g.busy=1;toast('拆禮物中…');let r;
    try{r=await call('openGift',Object.assign(cred(),{giftId:gid}))}catch(e){g.busy=0;const m=String(e.message||'');
      if(/拆走|拆過/.test(m)){g.opened=['x'];GONEGIFT[gid]=Date.now();renderFloor();sync(true);return toast(m)}return toast('拆禮物沒成功：'+m)}
    GONEGIFT[gid]=Date.now();const G=DB.game,got=[];g.opened=[DB.me.id];markClaimed('g:'+gid+':'+DB.me.id);
    if(+g.coins){G.coins=(G.coins||0)+ +g.coins;got.push(`${g.coins} 金幣`)}if(+g.tickets){G.tickets=(G.tickets||0)+ +g.tickets;got.push(`${g.tickets} 張抽卡券`)}
    if(g.item&&ITEMS[g.item]&&+g.n){bagAdd(g.item,+g.n);got.push(`${ITEMS[g.item].name} ×${g.n}`)}
    if(g.room){const own=new Set(DB.owned[h.id]||[]);if(!own.has(g.room)){own.add(g.room);DB.owned[h.id]=[...own];got.push(`🏠 新房間「${rName(g.room)}」`)}else got.push(`🏠 房間「${rName(g.room)}」已經收進家裡了`)}save();updTix();
    fx('🎉',g.x,g.y-60);renderFloor();sfx('gift');sayAny('gift');if(ONLINE&&g.all)feedPush(`🎁 ${DB.me.nick} 幫 ${h.name} 拆開了島主的禮物！`);
    openModal(`<div style="text-align:center"><div class="giftopen"><span class="ii huge"><img src="assets/ui/gift_admin.webp" alt="" onerror="this.onerror=null;this.src='assets/icon/gift.webp'"></span></div><h3>👑 島主送的禮物！</h3>${g.msg?`<p class="lead">「${esc(g.msg)}」</p>`:''}<p class="lead">${got.join('、')||'一份心意'}</p><p class="lead" style="font-size:12px">${g.room?'房間可以到「⚙️ 家」裡換上。':''}道具已經放進你的背包。這份禮物一個家只有一份，被你搶先拆到了！</p></div><div class="row2"><button data-close>謝謝島主 🎉</button></div>`);return}
  // 一般禮物：先在畫面上拆開，雲端在背景處理
  const it=ITEMS[g.item]||{name:'神秘禮物',emo:'🎁',kind:'treat'},asToy=it.kind==='toy'&&(h.toys||[]).length<TOY_MAX;
  h.gifts=h.gifts.filter(x=>x.id!==gid);let tmp=null;
  if(asToy){tmp={id:'tmp'+uid(),item:g.item,x:g.x,y:g.y};(h.toys=h.toys||[]).push(tmp);toyPend(h.id).add.push(tmp)}else bagAdd(g.item,1);
  fx('🎉',g.x,g.y-60);renderFloor();reward('open');sfx('gift');sayAny('gift');
  openModal(`<div style="text-align:center"><div class="giftopen">${itemIcon(g.item,'huge')}</div><h3>${esc(g.from)} 送你 ${esc(it.name)}！</h3>
    ${g.msg?`<p class="lead">「${esc(g.msg)}」</p>`:''}<p class="lead">${asToy?'已經擺在家裡地上了，點一下可以移動或收起來':it.kind==='toy'?`地上已經有 ${TOY_MAX} 個玩具了，先放進你的背包`:'放進你的背包了'}</p></div>
    <div class="row2"><button data-close>好耶 🎉</button></div>`);
  call('openGift',Object.assign(cred(),{giftId:gid}),true).then(r=>{
    if(tmp){if(r&&r.toy){const old=tmp.id;Object.assign(tmp,{id:r.toy.id});const tp=toyPend(h.id),mv=tp.mv[old];if(mv){tp.mv[r.toy.id]=mv;call('moveToy',Object.assign(cred(),{toyId:r.toy.id,x:mv.x,y:mv.y,flip:!!mv.flip}),true).catch(()=>{})}}
      else{toyPend(h.id).rm[tmp.id]=1;h.toys=(h.toys||[]).filter(x=>x!==tmp);bagAdd(g.item,1);renderFloor()}}
    if(r&&r.note){DB.notes.push(r.note);renderBoard()}})
   .catch(e=>{if(tmp){toyPend(h.id).rm[tmp.id]=1;h.toys=(h.toys||[]).filter(x=>x!==tmp)}else bagAdd(g.item,-1);(h.gifts=h.gifts||[]).push(g);delete GONEGIFT[gid];renderFloor();toast(/已經被拆開/.test(e.message)?'這份禮物已經有家人拆過了':'拆禮物沒成功：'+e.message)});
}
// ---------- 地上的玩具 ----------
let placing=null;
// ---------- 每間房間的地板範圍（v1.40）----------
const RF_Y1=1240,RF_DEF={y0:770,t:[105,745],b:[20,828],x:[]};
const RFLOOR={
  f2shop_princess2:{y0:765,t:[60,800],b:[0,848],x:[[0,700,245,850],[610,700,848,880]]},f2shop_crystal2:{y0:765,t:[60,800],b:[0,848],x:[[0,700,245,860],[610,700,848,880]]},
  f2shop_mine:{y0:815,t:[60,800],b:[0,848],x:[[0,760,230,1010],[655,760,848,960]]},f2shop_fairyforest:{y0:720,t:[100,760],b:[0,848],x:[[0,700,290,880],[0,880,170,1140],[680,700,848,990]]},
  f2shop_loftblack:{y0:760,t:[60,800],b:[0,848],x:[[0,700,250,1000],[730,700,848,840]]},f2shop_loftgreen:{y0:760,t:[60,800],b:[0,848],x:[[0,700,320,1000]]},
  f2shop_daisy:{y0:770,t:[60,800],b:[0,848],x:[[0,700,260,850],[0,850,150,1040],[730,700,848,850]]},f2shop_creampaw:{y0:770,t:[60,800],b:[0,848],x:[[0,700,230,910],[0,800,140,1000],[690,700,848,880]]},
  f2shop_spacewhite:{y0:780,t:[60,800],b:[0,848],x:[[0,700,240,1000],[640,700,848,880]]},f2shop_spacemint:{y0:780,t:[60,800],b:[0,848],x:[[0,700,240,1000],[680,700,848,880]]},
  park:{y0:380,t:[110,740],b:[0,848],x:[[0,985,250,1264],[600,985,848,1264]]},
  starhouse:{y0:820,t:[60,800],b:[0,848]},
  basic1:{},basic2:{},basic3:{},
  shop2:{y0:830,t:[100,840],b:[0,848],x:[[0,800,95,860],[230,800,630,1005]]},
  study:{y0:780,t:[45,803],b:[0,848]},
  garden:{y0:760,t:[70,745],b:[0,848]},
  cafe:{y0:790,t:[45,803],b:[0,848],x:[[615,700,848,838]]},
  beach:{y0:770,t:[45,803],b:[0,848],x:[[665,700,848,872]]},
  sakura:{y0:780,t:[85,745],b:[0,848]},
  forest:{y0:770,t:[45,803],b:[0,848],x:[[640,700,848,812]]},
  cloud:{y0:770,t:[85,765],b:[0,848],x:[[640,740,848,875]]},
  xmas:{y0:800,t:[120,765],b:[0,848],x:[[0,700,265,858],[620,700,848,806]]},
  ocean:{y0:770,t:[80,780],b:[0,848],x:[[0,950,130,1240],[0,1140,190,1240],[690,890,848,1240],[610,1080,848,1240]]},
  star:{y0:770,t:[90,765],b:[0,848],x:[[0,700,130,812]]},
  space:{y0:728,t:[60,770],b:[0,848]},
  dessert:{y0:800,t:[60,790]},library:{y0:800,t:[60,790]},cabin:{y0:800,t:[80,800]},
  arcade:{y0:810,t:[60,790]},washitsu:{y0:790,t:[60,790]},circus:{y0:800,t:[60,790]},party:{y0:820,t:[60,760]},
  pinkroom:{y0:760,t:[105,770],b:[0,848]},sweetdevil:{y0:760,t:[100,760],b:[0,848]},ufobase:{y0:760,t:[90,770],b:[0,848]},street:{y0:770,t:[105,780],b:[0,848]},pearl:{y0:760,t:[100,770],b:[0,848]},
  surf:{y0:750,t:[45,803],b:[0,848]},nightmkt:{y0:750,t:[90,760],b:[0,848]},redcheck:{y0:770,t:[100,770],b:[0,848]},princess:{y0:780,t:[105,775],b:[0,848]},hiphop:{y0:785,t:[110,780],b:[0,848]},hawaiicat:{y0:750,t:[45,803],b:[0,848]},calibeach:{y0:775,t:[70,780],b:[0,848],x:[[0,700,185,805]]},snoopy:{y0:775,t:[90,780],b:[0,848],x:[[0,700,135,785]]},stussy:{y0:805,t:[70,780],b:[0,848]},
  spacecat:{y0:700,t:[45,803],b:[0,848],x:[[0,690,180,790]]},crystalstar:{y0:730,t:[60,775],b:[0,848]},magicattic:{y0:720,t:[50,770],b:[0,848]},clouddream:{y0:650,t:[45,803],b:[0,848]},catbakery:{y0:735,t:[45,803],b:[0,848],x:[[0,700,170,790]]},monsterroom:{y0:710,t:[45,803],b:[0,848]},starcircus:{y0:710,t:[45,803],b:[0,848],x:[[0,700,170,770],[760,700,848,760]]},mushroomstudy:{y0:760,t:[45,803],b:[0,848],x:[[0,700,190,800]]},sunnypet:{y0:730,t:[45,803],b:[0,848],x:[[670,700,848,770]]},cattreehouse:{y0:690,t:[45,803],b:[0,848]}
};
let GRID=null;
function roomGrid(room){const d=Object.assign({},RF_DEF,RFLOOR[room]||{});return {y0:d.y0,y1:RF_Y1,t:d.t,b:d.b,x:d.x||[],room}}
function useRoom(h){GRID=roomGrid(h&&h.room);const G=GRID;
  Object.assign(FLOOR,{x0:Math.max(G.t[0],G.b[0])+45,x1:Math.min(G.t[1],G.b[1])-45,y0:G.y0+35,y1:1200});return G}
// ---------- 家具網格：橫 7 × 深 5，跟著每間房間的地板伸縮；大家具占 2 格；被擋住的格子不能放 ----------
const GC=7,GR=5,WIDE={sofa:1,piano:1,slide:1,teepee:1,swing:1,blanket:1};
const gG=()=>GRID||roomGrid(home&&house(home.id)&&house(home.id).room);
const gRowY=r=>{const G=gG();return G.y0+(G.y1-G.y0)*r/GR};
const gX=(y,t)=>{const G=gG(),k=clamp((y-G.y0)/(G.y1-G.y0),0,1),L=G.t[0]+(G.b[0]-G.t[0])*k,Rr=G.t[1]+(G.b[1]-G.t[1])*k;return L+(Rr-L)*t};
function gBlocked(){const G=gG(),o=new Set();for(let r=0;r<GR;r++)for(let c=0;c<GC;c++){const y=gRowY(r+.5),x=gX(y,(c+.5)/GC);if(G.x.some(q=>x>=q[0]&&x<=q[2]&&y>=q[1]&&y<=q[3]))o.add(r+','+c)}return o}
function gCell(x,y){const G=gG(),r=clamp(Math.floor((y-G.y0)/(G.y1-G.y0)*GR),0,GR-1),yc=gRowY(r+.5),L=gX(yc,0),Rr=gX(yc,1);return {r,c:clamp(Math.floor((x-L)/(Rr-L)*GC),0,GC-1)}}
const gSpan=item=>WIDE[item]?2:1;
function gCells(t){const n=gSpan(t.item);if(n===1){const a=gCell(t.x,t.y-8);return [[a.r,a.c]]}const yc=gRowY(gCell(t.x,t.y-8).r+.5),w=(gX(yc,1)-gX(yc,0))/GC,a=gCell(t.x-w/2,t.y-8);return [[a.r,a.c],[a.r,Math.min(GC-1,a.c+1)]]}
function gOcc(h,except){const o=new Set();(h.toys||[]).forEach(t=>{if(t===except)return;gCells(t).forEach(([r,c])=>o.add(r+','+c))});return xtOccAdd(houseRaw(h.id)||h,o,1)}
function gSpot(r,c,n){const y=gRowY(r+0.85),L=gX(y,0),w=(gX(y,1)-L)/GC;return {x:Math.round(L+w*(c+n/2)),y:Math.round(y)}}
const gPoly=(r,c,n)=>{const y0=gRowY(r),y1=gRowY(r+1);return [[gX(y0,c/GC),y0],[gX(y0,(c+n)/GC),y0],[gX(y1,(c+n)/GC),y1],[gX(y1,c/GC),y1]].map(q=>q.map(Math.round).join(',')).join(' ')};
function drawGrid(){const f=$('#floor');if(!f||!placing||!home)return;const h=house(home.id),occ=gOcc(h,placing.toy);let p='';
  const blk=gBlocked();for(let r=0;r<GR;r++)for(let c=0;c<GC;c++)p+=`<polygon points="${gPoly(r,c,1)}" class="${blk.has(r+','+c)?'blk':occ.has(r+','+c)?'occ':''}"/>`;
  const g=document.createElement('div');g.className='ggrid';g.innerHTML=`<svg viewBox="0 0 ${RW} ${RH}" preserveAspectRatio="none">${p}<polygon id="gfl" points="" class="bad"/></svg>`;f.appendChild(g);
  if(!$('#gcancel')){const b=document.createElement('button');b.id='gcancel';b.className='gcancel';b.textContent='✕ 取消擺放';b.onclick=e=>{e.stopPropagation();placing=null;b.remove();renderFloor()};document.body.appendChild(b)}
  {const b=$('#gcancel'),bar=document.querySelector('#homewrap .actions.hbar');if(b&&bar){const r=bar.getBoundingClientRect();Object.assign(b.style,{position:'fixed',bottom:'auto',top:(r.top+4)+'px',height:Math.max(44,Math.min(r.height-8,56))+'px',minWidth:'60%',fontSize:'16px',zIndex:9000})}}}   // v2.82：蓋在下面那排按鈕上（擺放時用不到），不擋格子
function gFlash(r,c,n){const p=$('#gfl');if(!p)return;p.setAttribute('points',gPoly(r,c,n));p.classList.remove('on');void p.getBoundingClientRect();p.classList.add('on')}
function startPlacing(P){placing=P;renderFloor();toast(gSpan(P.toy?P.toy.item:P.item)===2?'點格子放下（這個比較大，會占 2 格）':'點格子放下（紅色有東西、灰色不能放）')}
function toyMenu(t){if((ITEMS[t.item]||{}).xtm&&!toyMenu._x)return xtMemoView(t.item,canEdit(home.id)?()=>{toyMenu._x=1;try{toyMenu(t)}finally{toyMenu._x=0}}:null);
  const h=house(home.id);if(!canEdit(h.id)){hToyCall(t);return}
  openModal(`<h3>${itemIcon(t.item)} ${esc((ITEMS[t.item]||{}).name||'玩具')}</h3>
    <div class="row2"><button id="tmv">↔️ 移動位置</button><button id="tfl">🔁 翻面</button></div>
    <div class="row2"><button id="tbk">${isSpecialH(h)?'🗑 收起來':'🎒 收回背包'}</button><button data-close>取消</button></div>`);
  $('#tmv').onclick=()=>{closeModal();startPlacing({toy:t})};
  $('#tfl').onclick=async()=>{t.flip=!t.flip;closeModal();renderFloor();toyPend(h.id).mv[t.id]={x:t.x,y:t.y,flip:t.flip};if(String(t.id).startsWith('tmp'))return;toyCall('moveToy',Object.assign(hcred(),{toyId:t.id,x:t.x,y:t.y,flip:t.flip}),h.id).catch(e=>toyMoveFail(h.id,t.id,renderFloor,e))};
  $('#tbk').onclick=()=>{const fr=isSpecialH(h)?0:1;h.toys=h.toys.filter(x=>x.id!==t.id);if(fr)bagAdd(t.item,1);closeModal();renderFloor();toast(fr?'收回背包了':'收起來了');toyPend(h.id).rm[t.id]=1;
    toyCall('removeToy',Object.assign(hcred(),{toyId:t.id}),h.id).catch(e=>toyRmFail(h.id,h.id,t,()=>{if(fr)bagAdd(t.item,-1)},renderFloor,e))};
}
function toyPlacer(){
  const h=house(home.id),L=bagList('toy');
  if((h.toys||[]).length>=TOY_MAX)return toast(`地上最多放 ${TOY_MAX} 個玩具，先收一些起來吧`);
  if(isSpecialH(h)){const S=Object.entries(ITEMS).filter(([id,it])=>it.kind==='toy'&&!it.limited&&!it.off&&!it.bday);
    openModal(`<h3>🧸 佈置毛二街</h3><p class="lead">店裡的佈置免費，毛毛商店的玩具都可以用；收起來就會消失，不會進背包</p><div class="shopgrid">${S.map(([id,it])=>`<button class="si pick" data-p="${id}">${mkBtn(id)}${itemIcon(id,'big')}<div class="sn">${it.name}</div><div class="sf">免費</div></button>`).join('')}</div>
      <div class="row2" style="margin-top:12px"><button data-close>取消</button></div>`);
    $('#sheet').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{closeModal();startPlacing({item:b.dataset.p,free:1})});return}
  openModal(`<h3>🧸 擺玩具到家裡</h3>${L.length?`<div class="shopgrid">${L.map(([id,n])=>`<button class="si pick" data-p="${id}">${mkBtn(id)}${itemIcon(id,'big')}<div class="sn">${ITEMS[id].name}</div><div class="sf">× ${n}</div></button>`).join('')}</div>`:'<div class="locked">背包裡沒有玩具</div>'}
    <div class="row2" style="margin-top:12px"><button data-close>取消</button><button id="goshop">🏪 去商店</button></div>`);
  $('#goshop').onclick=()=>shopSheet('toy');
  $('#sheet').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{closeModal();startPlacing({item:b.dataset.p})});
}
$('#home').addEventListener('click',async e=>{
  if(!placing||!home)return;if(e.target.closest('.pet,.poop,.toy,.gift,.tent,.petmenu,.famtools,.petheads,.visits,.board,button'))return;
  const rect=$('#home').getBoundingClientRect(),G=gG();let x=clamp((e.clientX-rect.left)/rect.width*RW,0,RW),y=clamp((e.clientY-rect.top)/rect.height*RH,G.y0+2,G.y1-2);
  const h=house(home.id),P=placing,n=gSpan(P.toy?P.toy.item:P.item);let {r,c}=gCell(x,y);if(n===2&&c>GC-2)c=GC-2;
  const blk=gBlocked();if([0,1].slice(0,n).some(i=>blk.has(r+','+(c+i)))){toast('這裡被房間的家具擋住了，換一格吧');gFlash(r,c,n);return}
  const occ=gOcc(h,P.toy);if([0,1].slice(0,n).some(i=>occ.has(r+','+(c+i)))){toast('這格已經有家具了，換一格放吧');gFlash(r,c,n);return}
  ({x,y}=gSpot(r,c,n));placing=null;$('#home').classList.remove('placing');if($('#gcancel'))$('#gcancel').remove();
  if(P.toy){P.toy.x=Math.round(x);P.toy.y=Math.round(y);renderFloor();toyPend(h.id).mv[P.toy.id]={x:P.toy.x,y:P.toy.y,flip:!!P.toy.flip};if(String(P.toy.id).startsWith('tmp'))return;{const id=P.toy.id;toyCall('moveToy',Object.assign(hcred(),{toyId:id,x:P.toy.x,y:P.toy.y,flip:!!P.toy.flip}),h.id).catch(err=>toyMoveFail(h.id,id,renderFloor,err))}return}
  const tmp={id:'tmp'+uid(),item:P.item,x:Math.round(x),y:Math.round(y)};if(!P.free)bagAdd(P.item,-1);(h.toys=h.toys||[]).push(tmp);renderFloor();toast('擺好了 🧸');
  const tp=toyPend(h.id);tp.add.push(tmp);
  call('placeToy',Object.assign(hcred(),{item:P.item,x:tmp.x,y:tmp.y}),true).then(t=>{const mv=tp.mv[tmp.id],old=tmp.id;Object.assign(tmp,{id:t.id});delete tp.mv[old];if(mv){Object.assign(tmp,mv);tp.mv[t.id]=mv;call('moveToy',Object.assign(hcred(),{toyId:t.id,x:mv.x,y:mv.y,flip:!!mv.flip}),true).catch(()=>{})}}).catch(err=>toyFail(h.id,h.id,tmp,()=>{if(!P.free)bagAdd(P.item,1)},renderFloor,err));
});
// ---------- 掃把 ----------
$('#sweep').onclick=async()=>{
  if(!needMe())return;const h=house(home.id),ps=(h.poops||[]).slice();if(!ps.length)return toast('地上很乾淨，沒有便便 ✨');
  if(window.MH&&MH.cur&&document.getElementById('mhv'))MH.sweepAnim();else{const br=document.createElement('div');br.className='broom';br.textContent='🧹';$('#floor').appendChild(br);setTimeout(()=>br.remove(),1300)}sfx('sweep');
  ps.forEach(p=>GONEPOOP[p.id]=Date.now());setTimeout(()=>{h.poops=(h.poops||[]).filter(x=>!GONEPOOP[x.id]);renderFloor();ps.forEach(p=>fx('✨',p.x,p.y-40))},700);
  const nm=(petsOf(h.id)[0]||{}).name||h.name,n=ps.length;
  setTimeout(()=>{ps.forEach(()=>earn('poop'));toast(`掃乾淨了！清了 ${n} 坨便便 🧹`);if(ONLINE)feedPush(`${DB.me.nick} 幫 ${nm} 清了大便 🧹`)},750);
  (async()=>{for(const p of ps){try{await call('cleanPoop',{playerId:DB.me.id,houseId:h.id,poopId:p.id},true)}catch(e){}}})();
};

// ================= 愛心值・金幣（統一獎勵） =================
const REW={visit:{x:3,c:4,cap:5,after:{x:0,c:0},n:'串門子'},pat:{x:2,c:2,cap:20,after:{x:0,c:0},n:'摸摸頭'},
  feed:{x:5,c:6,cap:10,after:{x:0,c:0},n:'餵飯'},poop:{x:5,c:4,cap:10,after:{x:0,c:0},n:'鏟屎'},treat:{x:15,c:10,n:'餵零食'},treatFav:{x:25,c:20,n:'餵到最愛的零食'},npc:{x:5,c:0,capH:6,n:'跟旅客聊天'},
  gift:{x:20,c:0,n:'送禮物'},open:{x:5,c:10,n:'拆禮物'},note:{x:10,c:10,cap:3,after:{x:0,c:0},n:'在別人家留言'},rec:{x:5,c:6,cap:10,n:'記錄體重／紀錄項目'},
  walk:{x:10,c:10,cap:3,after:{x:0,c:0},n:'遛遛（帶毛孩去別人家）'},wake:{x:2,c:2,cap:10,after:{x:0,c:0},n:'叫醒／蓋被子'},guest:{x:2,c:2,cap:20,n:'你的毛孩在別人家被照顧'}};
// v1.45：越高級越難升（Lv.1→2 要 100，之後每級多 20）
const xpNeed=lv=>100+20*(Math.max(1,+lv||1)-1);
function reward(k,mult){
  const e=REW[k];if(!e)return false;const g=DB.game,d=todayTW();
  dmTick(k);
  // v1.83：次數上限改成每 8 小時重算（跟金幣上限一樣）；capH＝每小時上限
  const w=coinWin();if(!g.rd||g.rd.d!==w)g.rd={d:w};const n=g.rd[k]||0;let bx=e.x,bc=e.c;if(e.cap&&n>=e.cap){if(!e.after)return false;bx=e.after.x;bc=e.after.c}
  if(e.capH){const hk=w+':'+taipeiHour();if(!g.rh||g.rh.h!==hk)g.rh={h:hk};if((g.rh[k]||0)>=e.capH)return false;g.rh[k]=(g.rh[k]||0)+1}g.rd[k]=n+1;
  const dm=DB.dbl===todayTW()?2:1,x=bx*(mult||1)*dm,c=capCoins(bc*(mult||1)*dm);if(!x&&!c)return true;g.xp=(g.xp||0)+x;g.coins=(g.coins||0)+c;g.lv=g.lv||1;let up=0;
  while(g.xp>=xpNeed(g.lv)){g.xp-=xpNeed(g.lv);g.lv++;g.tickets++;g.coins=(g.coins||0)+LV_BONUS;up++}
  save();updTix();rewardPop(x,c);
  if(up)setTimeout(()=>{toast(`🎉 升到 Lv.${g.lv}！送你 ${up} 張抽卡券 🎟️＋🪙${up*LV_BONUS}`);sfx('levelup')},900);
  return true;
}
// 每天互動＋任務賺的金幣上限（簽到、撿錢、島主禮物不算）
const COIN_CAP=300,LV_BONUS=200;   // v2.13：互動金幣 ×2、每 8 小時上限 150 → 300
// v1.83：金幣上限每 8 小時重算一次（台北時間 0～8、8～16、16～24 點三段），畫面上不顯示
const coinWin=()=>todayTW()+'#'+Math.floor(taipeiHour()/8);
function capCoins(c){if(!(c>0))return c||0;const g=DB.game,d=todayTW();if(!g.cc||g.cc.d!==coinWin())g.cc={d:coinWin(),n:0};const ok=Math.max(0,Math.min(c,COIN_CAP-g.cc.n));g.cc.n+=ok;
  if(ok<c&&!g.cc.w){g.cc.w=1;setTimeout(()=>toast(`今天互動賺的金幣到上限 ${COIN_CAP} 了，明天再來～（愛心值照樣加）`),1300)}return ok}
function earn(k){if(k==='poop')tdAdd('poop',1);return reward(k)}
function rewardPop(x,c){if(!x&&!c)return;if(c)sfx('coin');if(flyReward(x,c))return;const el=document.createElement('div');el.className='coinpop';el.textContent=`${x?`+${x} 💗`:''}${c?` +${c} 🪙`:''}`;document.body.appendChild(el);setTimeout(()=>el.remove(),1500)}
function dailyLogin(){if(!DB.me||(ONLINE&&!myHouse()))return;const g=DB.game,d=todayTW();g.loginDay=d;save();
  if(((g.ci||{}).last)!==d){let tries=0;const t=setInterval(()=>{if(++tries>60)return clearInterval(t);if($('#modal').classList.contains('hidden')&&!document.querySelector('.gacha')){clearInterval(t);checkinSheet()}},2500)}}
function visitReward(hid){if(!DB.me||isFamily(hid))return;const g=DB.game,d=todayTW();if(!g.vd||g.vd.d!==d)g.vd={d,l:[]};if(g.vd.l.includes(hid))return;g.vd.l.push(hid);reward('visit')}
