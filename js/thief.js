// 毛很多｜玩具小偷、寵物監視器、扒手和詐騙集團
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🦹 玩具小偷・📹 寵物監視器・👛 扒手和詐騙集團（v2.22） =================
const THIEF_IMG='assets/thief/thief_w1.webp',THIEF_CAUGHT='assets/thief/thief_caught2.webp',THIEF_WALK=[1,2,3,4].map(i=>`assets/thief/thief_w${i}.webp`),CAM_IMG='assets/pet/pet_cam.webp';
const camUntil=(h,fl)=>+((h&&h.cam&&typeof h.cam==='object'?h.cam:{})['f'+(fl===2?2:1)])||0;
const CAM_BUY=3000,camOld=h=>camUntil(h,1)>Date.now()||camUntil(h,2)>Date.now();   // v4.73：島民中心安裝，一次裝好整個家（之前租的沒到期也算）
const camOn=(h,fl)=>!!(h&&h.cam&&+h.cam.p)||camOld(h);
const thiefNow=()=>{const t=DB.thief;return t&&+t.until>Date.now()?t:null};
// 天花板上的監視器（有租那一層才會出現）
function camHang(st,h,fl){if(!camOn(h,fl))return;const el=document.createElement('div');el.className='camhang f2x';el.innerHTML=`<img src="${CAM_IMG}" alt="寵物監視器"><i></i>`;
  Object.assign(el.style,{left:'64%',top:'0%',width:(105/RW*100)+'%'});st.appendChild(el)}
// 小偷：站在那一層的地板上，點牠就報警
function thiefDraw(st,h,fl,FL){const t=thiefNow();if(!t||t.houseId!==h.id||(+t.fl||1)!==fl)return;
  const x=FL.x0+(+t.x||.5)*(FL.x1-FL.x0),y=FL.y0+(+t.y||.5)*(FL.y1-FL.y0);
  const el=walker(st,THIEF_IMG,x,y,fl===2?240:230,'🦹 小偷！',()=>thiefCatch(t,el));el.classList.add('thiefnpc','f2x');thiefWalk(el,FL,y);
  if(!thiefDraw.said||thiefDraw.said!==t.id){thiefDraw.said=t.id;setTimeout(()=>{if(el.isConnected)sayOn(el,['嘿嘿……沒人發現吧','這個玩具好像很值錢','噓——','偷偷拿一個就好……'][Math.floor(Math.random()*4)])},800)}}
// v6.18：小偷在那一層左右走來走去（4 張走路圖輪播，往左走就翻面，偶爾停下來東張西望）
THIEF_WALK.forEach(u=>{const i=new Image();i.src=u});
function thiefWalk(el,FL,y){const im=el.querySelector('img');if(!im)return;let f=0,dir=Math.random()<.5?1:-1,x=el._x,stop=0;const L=FL.x0+40,R=FL.x1-40,sp=(FL.x1-FL.x0)/90;
  const tk=setInterval(()=>{if(!el.isConnected)return clearInterval(tk);
    if(stop>0){stop--;im.src=THIEF_WALK[1];if(stop===6)im.style.transform=dir<0?'':'scaleX(-1)';if(stop===2)im.style.transform=dir<0?'scaleX(-1)':'';return}
    f=(f+1)%4;im.src=THIEF_WALK[f];x+=dir*sp;if(x<L||x>R){dir=-dir;x=Math.max(L,Math.min(R,x))}
    if(Math.random()<.02)stop=10;Object.assign(el.style,hp(x,y));el._x=x;im.style.transform=dir<0?'scaleX(-1)':''},170)}
async function thiefCatch(t,el){if(!needMe())return;if(thiefCatch.busy)return;thiefCatch.busy=1;
  let r;try{r=await call('thiefReport',{playerId:DB.me.id,thiefId:t.id})}catch(e){thiefCatch.busy=0;DB.thief=null;if(el)el.remove();return toast(e.message)}
  thiefCatch.busy=0;DB.thief=null;const h=house(r.houseId);if(h){const k=r.fl===2?'toys2':'toys';h[k]=(h[k]||[]).concat((r.toys||[]).filter(x=>!(h[k]||[]).some(y=>y.id===x.id)))}
  let extra='';if(r.own&&Math.random()<.5){const T=Object.entries(ITEMS).filter(([k,x])=>x.kind==='treat'&&!x.bday&&!x.limited&&!x.off&&x.price>0);if(T.length){const [id,x]=T[Math.floor(Math.random()*T.length)];bagAdd(id,2);extra=`、${x.name} ×2`}}
  DB.game.coins=(DB.game.coins||0)+(+r.coins||0);save();updTix&&updTix();sfx('ssr');   // 金幣先加好（不用等按按鈕）
  const ov=document.createElement('div');ov.className='copov';ov.innerHTML=`<div class="siren">🚨</div><img src="${THIEF_CAUGHT}" alt=""><h3>抓到小偷了！</h3>
    <p>${r.own?`被偷的 ${r.n} 個玩具都拿回來了 🧸<br>還在小偷的包袱裡找到 🪙${r.coins}${extra}！`:`${esc(h?h.name:'')}被偷的 ${r.n} 個玩具都還回去了<br>獲得良民獎金 🪙${r.coins} 👏`}</p><button>太好了！</button>`;
  document.body.appendChild(ov);ov.onclick=()=>{ov.remove();sfx('coin');if($('#f2v'))renderF2();else if(home&&!$('#home').classList.contains('hidden'))renderFloor()};
  if(ONLINE)sync(true)}
// 📹 v4.73 安裝監視器（毛宅裝潢）：一次 🪙3000 整個家都有；小偷一來當場被抓、不會被偷，還有檢舉獎金（後端 camBuy）
function camSheet(){const h=myHouse();if(!h)return toast('要先有自己的家才能裝監視器');const g=DB.game,on=!!(h.cam&&+h.cam.p),old=!on&&camOld(h);
  openModal(`<div style="text-align:center"><img src="${CAM_IMG}" alt="" style="width:80px"><h3>📹 毛很多寵物監視器</h3></div>
    <p class="lead">裝在「${esc(h.name)}」，<b>整個家都顧得到</b>（一樓、民宿；豪宅會掛在一樓客廳，佈置模式可以自己移動、放大縮小）。<br>📹 小偷一闖進來就被拍到，<b>警察當場抓走，什麼都不會被偷</b>，全家還會收到檢舉獎金 🪙300（寄到信箱）。<br>💰 地上掉錢也會推播通知你（每天最多 5 則，半夜不吵你）。<br><small>小偷不會常常來同一家（同一家至少隔 10 天）；對扒手、詐騙集團沒有用</small></p>
    ${on?'<p class="lead" style="text-align:center"><b>✅ 已經裝好了，一直有效</b></p>':`<div class="row2" style="margin-top:8px"><button class="primary" id="camgo" ${old||(g.coins||0)>=CAM_BUY?'':'disabled'}>${old?'免費升級成永久（之前有租）':`安裝 🪙${CAM_BUY}`}</button></div>`}
    <div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>`);
  const b=$('#camgo');if(b)b.onclick=async()=>{const pay=old?0:CAM_BUY;if((g.coins||0)<pay)return toast(`金幣不夠，要 🪙${CAM_BUY}`);g.coins-=pay;save();updTix&&updTix();b.disabled=true;
    try{const r=await call('camBuy',Object.assign(cred(),{houseId:h.id}));h.cam=r.cam;sfx('coin');toast('📹 監視器裝好了！小偷來了會當場被抓');camSheet()}
    catch(e){g.coins+=pay;save();updTix&&updTix();b.disabled=false;toast(e.message)}}}
// 👛 扒手和詐騙集團：點旅客時隨機遇到（每人每天最多 1 次），被拿走 🪙100～300，旅客馬上跑走
//    10 分鐘內在別人家（一樓或民宿）找到牠、點牠就能抓回來：拿回被拿走的錢＋檢舉獎金 🪙100～300
const SCAM_P=.1,SCAM_MIN=10*60000;
const SCAM_TXT={pick:['哎呀！剛剛那位「{n}」是扒手！','咦？口袋怎麼變輕了……「{n}」是扒手！'],scam:['糟糕！「{n}」是詐騙集團！','「{n}」說你中大獎要先付手續費……結果是詐騙集團！']};
function scamSt(){const g=DB.game,d=todayTW();if(!g.sc||typeof g.sc!=='object'||g.sc.d!==d)g.sc={d,hit:0,cur:(g.sc&&g.sc.cur&&+g.sc.cur.until>Date.now())?g.sc.cur:null};if(g.sc.cur&&+g.sc.cur.until<=Date.now())g.sc.cur=null;return g.sc}
const scamCur=()=>DB.me?scamSt().cur:null;
const scamHide=g=>{const c=scamCur();return !!(c&&c.gi===g.i)};
function scamTry(g,where,el){if(!ONLINE||!DB.me)return false;const st=scamSt(),gm=DB.game,coins=gm.coins||0;if(st.hit||coins<=0||Math.random()>=SCAM_P)return false;
  const homes=DB.houses.filter(h=>!isSpecialH(h)&&!isOutH(h)&&h.id!==(home&&home.id));if(!homes.length)return false;
  const kind=Math.random()<.5?'pick':'scam',amt=Math.min(coins,100+Math.floor(Math.random()*21)*10),dst=homes[Math.floor(Math.random()*homes.length)],fl=hasF2(dst)&&Math.random()<.5?2:1;
  st.hit=1;st.cur={gi:g.i,n:g.n,img:g.img,kind,amt,hid:dst.id,fl,until:Date.now()+SCAM_MIN,x:.2+Math.random()*.6,y:.2+Math.random()*.6};
  gm.coins=coins-amt;save();updTix&&updTix();sfx('tap');
  if(el){el.classList.add('flee');Object.assign(el.style,hp(Math.random()<.5?-120:RW+120,(el._y||1000)-40));setTimeout(()=>el.remove(),950)}
  const L=SCAM_TXT[kind],head=L[Math.floor(Math.random()*L.length)].replace('{n}',g.n);
  setTimeout(()=>openModal(`<div style="text-align:center"><div style="font-size:52px">${kind==='pick'?'👛':'🎭'}</div><h3>${esc(head)}</h3>
    <p class="lead">${kind==='pick'?'你的錢包被摸走了':'你被騙走了'} <b>🪙${amt}</b>……<br>牠一溜煙跑掉了！<br><b>10 分鐘內</b>在島上別人家找到牠，還有機會抓回來 🚨</p></div><div class="row2"><button data-close class="primary">可惡！去找牠</button></div>`),300);
  if(ONLINE)feedPush(kind==='pick'?`👛 ${DB.me.nick} 在路上被扒手摸走了 🪙${amt}……`:`🎭 ${DB.me.nick} 被詐騙集團騙走了 🪙${amt}……`);
  return true}
function scamDraw(st,h,fl,FL){const c=scamCur();if(!c||c.hid!==h.id||(c.fl||1)!==fl)return;
  const x=FL.x0+c.x*(FL.x1-FL.x0),y=FL.y0+c.y*(FL.y1-FL.y0);
  const el=walker(st,c.img,x,y,fl===2?250:220,'',()=>scamCatch(el));el.classList.add('f2x');setTimeout(()=>{if(el.isConnected)sayOn(el,['（東張西望）','應該沒人追來吧……','嘿嘿，今天賺到了','我只是路過的旅客喔～'][Math.floor(Math.random()*4)])},700)}
function scamCatch(el){const st=scamSt(),c=st.cur;if(!c||+c.until<=Date.now())return toast('牠已經跑遠了……');
  st.cur=null;const bonus=100+Math.floor(Math.random()*21)*10;DB.game.coins=(DB.game.coins||0)+c.amt+bonus;save();updTix&&updTix();sfx('ssr');if(el)el.remove();
  const ov=document.createElement('div');ov.className='copov';ov.innerHTML=`<div class="siren">🚨</div><img src="${esc(c.img)}" alt="" style="width:min(50vw,200px)"><h3>抓到你了！</h3>
    <p>「${esc(c.n)}」${c.kind==='pick'?'這個扒手':'這個詐騙集團'}已經報警處理～<br>拿回 🪙${c.amt}，還獲得檢舉獎金 🪙${bonus}！</p><button>正義勝利 ✌️</button>`;
  document.body.appendChild(ov);ov.onclick=()=>{ov.remove();sfx('coin')};   // 點畫面任何地方都能關
  if(ONLINE)feedPush(`🚨 ${DB.me.nick} 抓到了${c.kind==='pick'?'扒手':'詐騙集團'}「${c.n}」，拿回被${c.kind==='pick'?'偷':'騙'}的錢！`)}
// 💼 小島上：玩個毛、島民中心有毛孩在上班冒 🐾、有徵才單冒 📋（跟毛二街、公園一樣）
// v2.37：上班中的毛孩頭上有字（每隻每天固定一句）
const JOB_TAGS=['打工中 💼','上班ing','薪水小偷','賺罐罐錢'];
function jobTag(pid){if(typeof jobNow!=='function'||!jobNow(pid))return '';return `<span class="jobtag">${JOB_TAGS[Math.floor(hash01(pid+todayTW())*JOB_TAGS.length)]}</span>`}
