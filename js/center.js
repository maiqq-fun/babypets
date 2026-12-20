// 毛很多｜島民中心、擴建（民宿＋農田）
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🏛️ 島民中心（v1.65） =================
const CENTER_STAFF_MAX=3,CTR={x:424,y:1010,w:560},CBOARD=[418,355,718,585];
const CENTER_STAFF0=[{id:'c1',name:'Debby',img:'assets/center/debby_stand.webp',img2:'assets/center/debby_sitc.webp',wk:'assets/center/debby',about:''}];   // v6.78：工讀生換成 Debby（原本 Amy）
const CSTAFF_POS=[{x:424,y:880,h:280},{x:160,y:1150,h:270},{x:690,y:1160,h:270}];
const CENTER_SAY=['歡迎來到島民中心！','有什麼需要幫忙的嗎？','想跟島主說的話，都可以寫信喔','今天的公告看了嗎？','擴建民宿和農田，都可以在這裡申請喔','想換房子的外觀？可以申請都更喔','我是 Debby，請多指教 🐾'];
const centerStaff=()=>npcList('center');
const noticeLeft=n=>{if(!n||!+n.until)return '';const m=Math.max(0,Math.floor((+n.until-Date.now())/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d?`${d} 天 ${h} 小時`:h?`${h} 小時`:`${m%60} 分鐘`};
let cEls=[];
function openCenter(){sfx&&sfx('tap');try{if(DB.notice&&DB.notice.at)localStorage.setItem('mhd_pinseen',String(DB.notice.at))}catch(e){}let v=$('#centerv');if(v)v.remove();v=document.createElement('div');v.id='centerv';v.className='centerv';
  const n=DB.notice&&DB.notice.t?DB.notice:null;
  v.innerHTML=`<div class="chead"><button class="pill" id="cback"><img class="mic" src="assets/icon/island.webp?v=622" alt="">小島</button><div class="ctitle">島民中心<small>大家的服務處</small></div><span class="cpad"></span></div>
    <div class="cwrap"><div class="cstage" id="cstage"><img class="cbg" src="assets/room/room_center.webp" alt="">
      <button class="cboard noic" id="cboard" style="left:${CBOARD[0]/RW*100}%;top:${CBOARD[1]/RH*100}%;width:${(CBOARD[2]-CBOARD[0])/RW*100}%;height:${(CBOARD[3]-CBOARD[1])/RH*100}%">
        ${n?`<span class="cnote"><b><img class="mic" style="width:1.4em;height:1.4em" src="assets/icon/notice.webp?v=622" alt="">島主公告</b>${esc(n.t)}</span>`:'<span class="cnote empty">目前沒有公告</span>'}</button></div></div>
`;
  // v8.16：右側 旅客委託、旅客圖鑑（A）、毛孩圖鑑（B）、島民指南、島主信箱（C）、徵才（D）；擴建、監視器搬到毛宅裝潢
  document.body.appendChild(v);renderCenterStaff();
  facUI(v,'center',[['kA','cquest','<img class="mic" src="assets/icon/tasks.webp?v=622" alt="">旅客委託',questBoard],['kA','cbook','<img class="mic" src="assets/npc/r16_f_happy.webp" alt="">旅客圖鑑',guestBook],['kB','cpbook','<img class="mic" src="assets/icon/paws.webp?v=622" alt="">毛孩圖鑑',petBook],['kD','crew','<img class="mic" src="assets/icon/up.webp?v=622" alt="">升級與獎勵',rewSheet],['kC','chelp','<img class="mic" src="assets/icon/book.webp?v=622" alt="">島民指南',()=>introCards()],['kC','cmail',mic('mail',20)+'島主信箱',()=>mailAdminSheet()]]);
  $('#cback').onclick=closeCenter;
  $('#cboard').onclick=()=>{const n=DB.notice&&DB.notice.t?DB.notice:null;openModal(n?`<div class="ncard"><div class="ncrown"><img src="assets/icon/notice.webp?v=622" alt=""></div><h3>島主公告</h3><p>${esc(n.t)}</p><small>${n.at?ago(+n.at):''}${noticeLeft(n)?`・還會貼 ${noticeLeft(n)}`:''}</small></div><div class="row2"><button data-close class="primary">知道了</button></div>`:`<h3>📌 公告欄</h3><p class="lead" style="text-align:center">目前沒有公告，島主貼新公告時會出現在這裡</p><div class="row2"><button data-close class="primary">好</button></div>`)};
  try{call('ping',{playerId:DB.me&&DB.me.id,where:'center'},true).catch(()=>{})}catch(e){}}
// v6.78：工讀生／店員走路時換成走路圖（4 張循環），站住換回站姿（島民中心、毛毛商店、毛宅裝潢共用）
function staffFrameTick(){document.querySelectorAll('.centerv .staff[data-wk]').forEach(el=>{const im=el.querySelector(':scope>img'),sd=el.dataset.stand;if(!im||!sd||el.dataset.wave)return;
  if(el.classList.contains('walking')){el._wf=((el._wf||0)%4)+1;const wk=el.dataset.wk,u=wk.startsWith('strip:')?((stripFr(wk.slice(6))||[])[el._wf-1]||sd):`${wk}_walk${el._wf}.webp`;if(im.getAttribute('src')!==u)im.src=u}
  else if(im.getAttribute('src')!==sd)im.src=sd})}

// v6.78：毛毛商店、毛宅裝潢＝跟島民中心一樣的場景：點櫃檯開商店選單，店員會走動，右滑回小島
const PSC={
  pet:{title:'毛毛商店',sub:'寵物玩具・用品',bg:'assets/shop/shop_pet_bg.webp',counter:'assets/shop/shop_pet_counter.webp',
    staff:{hi:'歡迎光臨毛毛商店！需要服務請點櫃檯喔～',say:['今天有新的玩具喔！','想買什麼就點櫃檯喔～','寵物的東西都在這裡哦！','今天的寵物零食超好吃的！','需要幫忙就跟我說一聲～']},
    pl:'pshop',btns:()=>[['kA','psPet','<img class="mic" src="assets/icon/dog.webp?v=622" alt="">毛孩專區',()=>shopSheet('pet',1)],['kB','psToy','<img class="mic" src="assets/icon/shop.webp?v=622" alt="">生活百貨',()=>shopSheet('toy',1)],xtShopOn()?['kF','psXm','<img class="mic" src="assets/icon/xmas.webp?v=622" alt="">聖誕樹掛飾',()=>shopSheet('xdeco',1)]:null],
    open:()=>shopSheet()},
  deco:{title:'毛宅裝潢',sub:'家的樣子，由你決定',bg:'assets/shop/shop_deco_bg.webp',counter:'assets/shop/shop_deco_counter.webp',
    staff:{hi:'歡迎來到毛宅裝潢！需要服務請點櫃檯喔～',say:['想換個新的樣子嗎？','有想要的家具，可以許願喔！','訂製裝潢也可以找我們哦～','今天的新款地板超漂亮！','需要幫忙就跟我說一聲～']},
    pl:'deco',btns:()=>[['kE','pdCam','<img class="mic" src="assets/pet/pet_cam.webp" alt="">裝監視器',camSheet],['kA','pdExp','<img class="mic" src="assets/icon/expand.webp?v=622" alt="">申請擴建',centerExpand],['kB','pdForm','<img class="mic" src="assets/icon/deco.webp?v=622" alt="">客製化',()=>decoForm()],['kC','pdShop','<img class="mic" src="assets/icon/palette.webp?v=622" alt="">訂購裝潢',()=>decoShop()],['kD','pdSample','🏠 樣品屋',()=>MH.sampleRoom()],['kF','pdWish','🌠 許願',()=>mailAdminSheet('wish')]],
    open:()=>decoShop()}};
function openShopScene(k){const c=PSC[k];if(!c)return;sfx&&sfx('tap');let v=$('#centerv');if(v)v.remove();
  v=document.createElement('div');v.id='centerv';v.className='centerv';
  v.innerHTML=`<div class="chead"><button class="pill" id="cback"><img class="mic" src="assets/icon/island.webp?v=622" alt="">小島</button><div class="ctitle">${c.title}<small>${c.sub}</small></div><span class="cpad"></span></div>
    <div class="cwrap"><div class="cstage" id="cstage"><img class="cbg" src="${c.bg}" alt=""></div></div>`;
  document.body.appendChild(v);const st=$('#cstage');
  const P={x:424,y:800,h:300},el=document.createElement('button');el._home=P;el.className='staff noic';const me=()=>npcList(c.pl)[0],s0=me();el.setAttribute('aria-label','店員 '+s0.name);if(s0.wk)el.dataset.wk=s0.wk;el.dataset.stand=s0.img;
  el.innerHTML=`<img src="${esc(s0.img)}" alt=""><span class="snm cs">${esc(s0.name)}</span>`;
  Object.assign(el.style,hp(P.x,P.y),{height:(P.h/RH*100)+'%',zIndex:Math.round(P.y)});
  el.onclick=e=>{e.stopPropagation();psBub(el,npcLines(me(),c.staff.say))};
  st.appendChild(el);cEls=[el];
  const cn=document.createElement('button');cn.className='counter noic';cn.setAttribute('aria-label','櫃檯');cn.innerHTML=`<img src="${c.counter}" alt="">`;
  Object.assign(cn.style,hp(CTR.x,CTR.y),{width:(CTR.w/RW*100)+'%',zIndex:CTR.y});cn.onclick=e=>{e.stopPropagation();c.open()};st.appendChild(cn);
  facUI(v,c.pl,c.btns());$('#cback').onclick=closeCenter;
  setTimeout(()=>{if(!el.isConnected)return;el.dataset.wave='1';const im=el.querySelector('img');im.src=s0.img2||s0.img;psBub(el,c.staff.hi);setTimeout(()=>{delete el.dataset.wave;if(im.isConnected)im.src=me().img},2600)},400)}
function psBub(el,t){el.querySelectorAll('.say').forEach(x=>x.remove());const b=document.createElement('div');b.className='say';b.textContent=t;el.appendChild(b);setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),400)},4000)}
function ctTog(){const ft=$('#ctools');if(!ft)return;const CT_FOLD=FT.fold;let t=ft.querySelector('.ftog');if(!t){t=document.createElement('button');t.className='act ftog noic';t.onclick=e=>{e.stopPropagation();FT.fold=!FT.fold;ctTog()};ft.prepend(t)}
  ft.classList.toggle('fold',CT_FOLD);t.innerHTML=`<img src="assets/icon/tri_d.webp?v=622" alt="">${CT_FOLD?'<span>展開</span>':''}`;t.setAttribute('aria-label',CT_FOLD?'展開按鈕':'收起按鈕')}
function closeCenter(){facEnd();FDE=null;const v=$('#centerv');if(v)v.remove();cEls=[];renderIsland()}
function renderCenterStaff(){const st=$('#cstage');if(!st)return;st.querySelectorAll('.staff,.counter').forEach(x=>x.remove());cEls=[];
  centerStaff().forEach((s,i)=>{const P=CSTAFF_POS[i]||CSTAFF_POS[0],el=document.createElement('button');el.className='staff noic';el.setAttribute('aria-label','工讀生 '+s.name);if(s.wk)el.dataset.wk=s.wk;el.dataset.stand=s.img||CENTER_STAFF0[0].img;
    el.innerHTML=`<img src="${esc(s.img||CENTER_STAFF0[0].img)}" alt="" onerror="this.onerror=null;this.src='${CENTER_STAFF0[0].img}'"><span class="snm cs">${esc(s.name)}</span>`;
    Object.assign(el.style,hp(P.x,P.y),{height:(P.h/RH*100)+'%',zIndex:Math.round(P.y)});el.onclick=e=>{e.stopPropagation();centerTap(i)};st.appendChild(el);cEls[i]=el});
  const c=document.createElement('button');c.className='counter noic';c.setAttribute('aria-label','服務櫃檯');c.innerHTML='<img src="assets/center/center_counter.webp" alt="">';
  Object.assign(c.style,hp(CTR.x,CTR.y),{width:(CTR.w/RW*100)+'%',zIndex:CTR.y});c.onclick=e=>{e.stopPropagation();centerTap(0)};st.appendChild(c)}
function centerSay(i,text){const el=cEls[i];if(!el||!el.isConnected)return;const s=centerStaff()[i]||{};
  const own=String(s.about||'').split('\n').map(x=>x.trim()).filter(Boolean),L=own.length&&Math.random()<.6?own:CENTER_SAY,t=text||L[Math.floor(Math.random()*L.length)];
  el.querySelectorAll('.say').forEach(x=>x.remove());const b=document.createElement('div');b.className='say';b.textContent=t;el.appendChild(b);setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),400)},4000)}
function centerTap(i){const s=centerStaff()[i]||CENTER_STAFF0[0],el=cEls[i];sfx&&sfx('tap');
  if(el&&s.img2){const im=el.querySelector('img');im.src=s.img2;el.dataset.wave='1';clearTimeout(el._t);el._t=setTimeout(()=>{delete el.dataset.wave;if(im.isConnected)im.src=s.img||CENTER_STAFF0[0].img},2600)}
  centerSay(i,i===0&&!centerTap.n++?`嗨～我是 ${s.name||'Debby'}！🐾`:'')}   // v6.12：點 Amy 只會笑＋打招呼（不跳選單），新手說明移到右邊選單
centerTap.n=0;
// 工讀生在島民中心走來走去（跟毛二街店員一樣）
function staffWalk(){if(!$('#centerv')||FDE||document.hidden)return;cEls.forEach((el,i)=>{if(!el||!el.isConnected||el._busy||Math.random()<(el._home?.15:.45))return;const P=el._home||CSTAFF_POS[i]||CSTAFF_POS[0],cx=el._x==null?P.x:el._x,cy=el._y==null?P.y:el._y;let tx,ty;
  if(el._away&&Math.random()<.6){tx=P.x;ty=P.y;el._away=0}else if(i===0){tx=250+Math.random()*350;ty=P.y;el._away=1}else{tx=140+Math.random()*560;ty=1060+Math.random()*130;el._away=1}
  const d=Math.hypot(tx-cx,ty-cy);if(d<30)return;const dur=d/110;el._busy=1;el._x=tx;el._y=ty;el.classList.toggle('flip',tx<cx);el.classList.add('walking');
  el.style.transition=`left ${dur}s linear,top ${dur}s linear`;el.style.zIndex=Math.round(Math.max(cy,ty));Object.assign(el.style,hp(tx,ty));
  setTimeout(()=>{el._busy=0;el.classList.remove('walking');if(!el._away)el.classList.remove('flip');el.style.zIndex=Math.round(ty)},dur*1000)})}
// 公告到期就自動拿掉（每分鐘檢查）
setInterval(()=>{const n=DB.notice;if(n&&+n.until&&Date.now()>+n.until){DB.notice=null;try{tickerShow();updBell()}catch(e){}}},60000);

// ================= 📐 擴建：民宿＋農田（v1.67） =================
// 在島民中心申請（Lv7 以上、各 🪙1000、島主審核，駁回會寄信退錢）
const EXP_COST=1000,EXP_LV=0,INN_CAP_H=12,FARM_N0=4,FARM_MAX=10,FARM_GROW_H=8,FARM_WMAX=3;
const plotCost=n=>n<6?500:n<8?2000:3000;   // v3.57：第 5、6 格 500，7、8 格 2000，9、10 格 3000
const EXPN={floor2:'民宿',farm:'農田',show:'展示間',inn2:'第二間民宿',show2:'第二間展示間',show3:'第三間展示間'};
const exp2N=h=>(h&&+h.inn2?1:0)+(h&&h.show&&typeof h.show==='object'&&h.show.b?1:0);
const SHOW3_COST=9000;const expCostOf=(k,h)=>k==='show3'?SHOW3_COST:k==='show'?SHOW_COST:(k==='inn2'||k==='show2')?[3000,6000][Math.min(1,exp2N(h||myHouse()))]:EXP_COST;   // v3.10：第二間，第 1 次加蓋 3000、第 2 次 6000
const CROP={tomato:{n:'小番茄',seed:'seed_tomato',item:'c_tomato'},pumpkin:{n:'南瓜',seed:'seed_pumpkin',item:'c_pumpkin'},apple:{n:'金蘋果',seed:'seed_apple',item:'c_apple'},blueberry:{n:'藍莓',seed:'seed_blueberry',item:'c_blueberry'},corn:{n:'玉米',seed:'seed_corn',item:'c_corn'},swpot:{n:'地瓜',seed:'seed_swpot',item:'c_swpot'},watermelon:{n:'西瓜',seed:'seed_watermelon',item:'c_watermelon'},banana:{n:'香蕉',seed:'seed_banana',item:'c_banana'}};
// 第 10 批（12/20）新公園撿到的：四葉幸運草（可以送人、交給找幸運草的旅客）、寶箱鑰匙（一人一把、不能送）、金香菇（發光的稀有菇，菜叔收 🪙2000）
Object.assign(ITEMS,{pk_four:{name:'四葉幸運草',emo:'🎁',kind:'park',price:0,img:'assets/park2/dig/cl_i0.webp'},pk_key:{name:'寶箱鑰匙',emo:'🔑',kind:'park',price:0,img:'assets/park2/dig/cl_i7.webp',nogift:1},
  pk_gold:{name:'金香菇',emo:'🎁',kind:'crop',price:2000,img:'assets/park2/dig/mu_i3.webp'}});
Object.assign(ITEMS,{
  seed_tomato:{name:'小番茄種子',emo:'🌱',kind:'seed',price:30,crop:'tomato'},     // v2.22：利潤 +50（長得快）
  seed_pumpkin:{name:'南瓜種子',emo:'🌱',kind:'seed',price:50,crop:'pumpkin'},    // +70
  seed_apple:{name:'金蘋果種子',emo:'🌱',kind:'seed',price:90,crop:'apple'},      // +60，有機會多一個錢袋
  c_tomato:{name:'小番茄',emo:'🍅',kind:'crop',price:80,img:'assets/farm/crop_tomato_3.webp'},
  c_pumpkin:{name:'南瓜',emo:'🎃',kind:'crop',price:120},
  c_apple:{name:'金蘋果',emo:'🍎',kind:'crop',price:150,img:'assets/farm/crop_apple_3.webp'},
  seed_blueberry:{name:'藍莓種子',emo:'🌱',kind:'seed',price:60,crop:'blueberry',img:'assets/farm/seed_blueberry.webp',nw:1,nd:'20261213'},   // v6.84：6 小時，澆 2 次
  seed_corn:{name:'玉米種子',emo:'🌱',kind:'seed',price:70,crop:'corn',img:'assets/farm/seed_corn.webp',nw:1,nd:'20261213'},             // 6 小時，澆 2 次
  seed_swpot:{name:'地瓜種子',emo:'🌱',kind:'seed',price:40,crop:'swpot',img:'assets/farm/seed_swpot.webp',nw:1,nd:'20261213'},          // 5 小時，澆 2 次（最快）
  seed_watermelon:{name:'西瓜種子',emo:'🌱',kind:'seed',price:110,crop:'watermelon',img:'assets/farm/seed_watermelon.webp',nw:1,nd:'20261213'}, // 8 小時，澆 3 次
  seed_banana:{name:'香蕉種子',emo:'🌱',kind:'seed',price:150,crop:'banana',img:'assets/farm/seed_banana.webp',nw:1,nd:'20261213'},           // 10 小時，澆 3 次（最久）
  c_blueberry:{name:'藍莓',emo:'🫐',kind:'crop',price:130,nw:1,nd:'20261213'},
  c_corn:{name:'玉米',emo:'🌽',kind:'crop',price:130,nw:1,nd:'20261213'},
  c_swpot:{name:'地瓜',emo:'🍠',kind:'crop',price:100,nw:1,nd:'20261213'},
  c_watermelon:{name:'西瓜',emo:'🍉',kind:'crop',price:200,nw:1,nd:'20261213'},
  c_banana:{name:'香蕉',emo:'🍌',kind:'crop',price:260,nw:1,nd:'20261213'},
  lim_scooter:{name:'肉球電動滑板車',emo:'🛴',kind:'toy',price:0,limited:true,off:true,sz:1.2},
  lim_ebike:{name:'電動腳踏車',emo:'🚲',kind:'toy',price:0,limited:true,off:true,sz:1.5},
  lim_shoes:{name:'球鞋收納櫃',emo:'👟',kind:'toy',price:0,limited:true,off:true,sz:2.4},
  lim_wine:{name:'復古酒櫃',emo:'🍷',kind:'toy',price:0,limited:true,off:true,sz:2.6},
  car_w:{name:'白色跑車',emo:'🚗',kind:'toy',price:0,limited:true,off:true,sz:1.1},
  car_r:{name:'紅色跑車',emo:'🚗',kind:'toy',price:0,limited:true,off:true,sz:1.1},
  car_wp:{name:'白色賽車',emo:'🚗',kind:'toy',price:0,limited:true,off:true,sz:1.1},
  car_y:{name:'黃色超跑',emo:'🚗',kind:'toy',price:0,limited:true,off:true,sz:1.1},
  lim_bean_r:{name:'紅色懶骨頭沙發',emo:'🛋️',kind:'toy',price:0,limited:true,off:true,sz:1.3},
  lim_bean_b:{name:'黑色懶骨頭沙發',emo:'🛋️',kind:'toy',price:0,limited:true,off:true,sz:1.3}});
REW.water={x:2,c:1,cap:10,after:{x:0,c:0},n:'幫忙澆水'};
const hasF2=h=>!!(h&&(window.MH&&MH.on(h)?MH.innCount(h)>0:+h.floor2)),hasFarm=h=>!!(h&&h.farm&&typeof h.farm==='object');
// 毛孩上民宿：每 30 分鐘決定一次（大家看到的一樣）；肚子餓、睡覺、出門玩的留在一樓
function up2(p){const h=house(p.houseId);if(!hasF2(h)||isHungry(p)||outAt(p.id))return false;try{if(sleepState(p))return false}catch(e){}return hash01(p.id+'up'+Math.floor(Date.now()/1800000))<0.4}
