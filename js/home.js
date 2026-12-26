// 毛很多｜一般的家：毛孩狀態、洗澡、肚子餓、開門、留言板、地板、動作
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 家裡 =================
const RW=848,RH=1264,FLOOR={x0:110,x1:750,y0:840,y1:1170};
const BOARDS={shop2:[432,232,804,436],starhouse:[452,240,836,482],basic1:[432,352,698,536],basic2:[422,335,710,547],basic3:[433,346,700,534],study:[456,286,689,486],garden:[428,255,680,479],cafe:[444,297,681,499],beach:[417,275,698,492],sakura:[435,270,701,507],forest:[432,266,690,492],cloud:[429,265,686,495],xmas:[433,269,689,505],ocean:[428,275,683,496],star:[425,248,690,507],space:[431,280,693,467],dessert:[432,270,762,456],arcade:[432,277,742,462],library:[440,284,742,452],washitsu:[448,280,735,462],circus:[434,302,733,463],cabin:[432,288,738,462],party:[445,281,738,462],pinkroom:[422,236,737,422],sweetdevil:[430,245,705,476],ufobase:[420,262,738,455],street:[426,261,733,455],pearl:[402,248,733,470],surf:[412,250,708,460],nightmkt:[412,280,720,462],redcheck:[422,240,745,435],princess:[426,263,755,457],hiphop:[412,268,764,479],hawaiicat:[430,265,712,460],calibeach:[467,181,798,420],snoopy:[481,173,793,412],stussy:[474,195,815,439],spacecat:[448,245,760,446],crystalstar:[480,242,742,402],magicattic:[527,226,812,409],clouddream:[528,207,826,405],catbakery:[481,251,813,450],monsterroom:[472,236,774,444],starcircus:[443,253,757,436],mushroomstudy:[416,267,748,465],sunnypet:[440,295,708,450],cattreehouse:[445,262,740,448]};
const BOWL={x:424,y:1150};
let HPW=RW;const flEl=()=>home&&home.fac?home.fl:$('#floor'),hToys=()=>home&&home.fac?home.tl:(house(home.id).toys||[]);   // v8.17：公共區域也用同一套毛孩活動（HPW＝目前畫面寬的座標，寬版店比較寬）
const hp=(x,y)=>({left:(x/HPW*100)+'%',top:(y/RH*100)+'%'});
let home=null,raf=0,last=0;
function spawnPoops(h){
  const n=petsOf(h.id).length;if(!n){h.poopAt=Date.now();return}
  const every=3*HOUR,k=Math.floor((Date.now()-(h.poopAt||Date.now()))/every)*n;
  for(let i=0;i<k&&h.poops.length<5;i++)h.poops.push({id:uid(),x:FLOOR.x0+60+Math.random()*(FLOOR.x1-FLOOR.x0-120),y:FLOOR.y0+60+Math.random()*(FLOOR.y1-FLOOR.y0-60)});
  if(k)h.poopAt=Date.now();save();
}
// ---------- 毛孩狀態 ----------
const TRAITS=['貪吃','愛睡','活潑','高冷','黏人','調皮'];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function hash01(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return ((h>>>0)%100000)/100000}
const TWO=8*HOUR;const twMin=t=>{const d=new Date(t+TWO);return d.getUTCHours()*60+d.getUTCMinutes()};
const twDay=t=>new Date(t+TWO).toISOString().slice(0,10);
function dayStart(t){const d=new Date(t+TWO);return t-(d.getUTCHours()*60+d.getUTCMinutes())*60000-d.getUTCSeconds()*1000-d.getUTCMilliseconds()}
function fullness(p,now){if(!p.lastFed)return 55;return clamp(Math.round(100-((now||Date.now())-p.lastFed)/HOUR*100/12),0,100)}
function mood(p,h){if(freshOf(p))return 100;const dd=dirtOf(p),now=Date.now(),pats=(Array.isArray(p.pats)?p.pats:[]).filter(t=>now-t<3*HOUR).length;
  const vis=h.visits&&h.visits.day===todayTW()?(h.visits.list||[]).length:0;
  return clamp(35+15*Math.min(3,pats)+10*Math.min(2,vis)+8*Math.min(3,p.treatDay===todayTW()?(+p.treatN||0):0)+(fullness(p)>=50?10:-10)-10*Math.min(3,(h.poops||[]).length)-(dd?Math.min(30,5+5*Math.floor((now-dd.t)/(4*HOUR))):0),0,100)}
// 睡覺：所有人看到的一樣（用毛孩 id ＋ 日期 ＋ 時段決定）
function sleepState(p,now){
  now=now||Date.now();if(p.wakeUntil&&now<+p.wakeUntil)return null;if(guestHere(p.id,now))return null;const m=twMin(now),ds=dayStart(now),day=twDay(now),id=p.id,lazy=p.trait==='愛睡',lively=p.trait==='活潑';
  const wake=ds+7*60*60000+Math.round(hash01(id+day+'w')*40)*60000;
  if(now<wake)return {label:'晚安',icon:'🌙',until:wake};
  if(m<9*60&&hash01(id+day+'bed')<(lazy?0.75:0.35)){const u=wake+(30+Math.round(hash01(id+day+'bd')*80))*60000;if(now<u)return {label:'賴床中',icon:'🛏️',until:u}}
  for(let b=10;b<24;b+=2){const p0=lazy?0.5:lively?0.15:0.28;if(hash01(id+day+'n'+b)>=p0)continue;
    const st=ds+b*HOUR+Math.round(hash01(id+day+'s'+b)*75)*60000,du=(20+Math.round(hash01(id+day+'d'+b)*20))*60000;
    if(now>=st&&now<st+du)return {label:(b>=12&&b<16)?'午覺':'美容覺',icon:(b>=12&&b<16)?'😴':'✨',until:st+du}}
  return null;
}
// ---------- 🛁 毛孩髒髒・洗澡（v4.28）：每隻大約 2～3 天隨機弄髒一次（照 id＋時段算，大家看到的一樣），洗澡記 bathAt ----------
let BATH_T0=Date.parse('2026-12-08T18:00:00+08:00');const DIRT_P=60*HOUR,BATH_FRESH=6*HOUR,BA='assets/bath/';
const DIRT_K=[{ev:'poop',d:['p1','p2','p3'],t:['踩到大便了！','在便便上滾了一圈！','一腳踩進便便裡！']},{ev:'mud',d:['m1','m2','m3'],t:['掉進泥巴裡了！','挖土挖得全身髒兮兮！','跳進泥巴坑玩水！']},{ev:'can',d:['c1','c2','c3'],t:['吃罐頭打翻了！','把肉汁弄得滿身都是！','偷吃罐頭弄得一身黏答答！']}];
function dirtEv(id,k){return k*DIRT_P-hash01(id+'dof')*DIRT_P+(.15+.7*hash01(id+'dk'+k))*DIRT_P}
function dirtOf(p,now){if(!p||!p.id)return null;now=now||Date.now();let k=Math.floor((now+hash01(p.id+'dof')*DIRT_P)/DIRT_P),t=dirtEv(p.id,k);if(t>now){k--;t=dirtEv(p.id,k)}
  if(t<BATH_T0||(+p.bathAt||0)>=t||(+p.createdAt||0)>t)return null;const K=DIRT_K[Math.floor(hash01(p.id+'dt'+k)*3)];return {t,k,K,txt:K.t[Math.floor(hash01(p.id+'dx'+k)*K.t.length)]}}
const freshOf=p=>!!(p&&p.bathAt&&Date.now()-p.bathAt<BATH_FRESH);
const isTub=k=>{const n=(ITEMS[k]||{}).name||'';return /浴缸|淋浴|澡盆|泡澡|溫泉池|桶浴/.test(n)&&!/鴨|玩具|小船/.test(n)};
// 身上的髒污＋蒼蠅＋臭臭線、洗完的閃亮亮（c＝毛孩身體的框）
function dirtLook(c,p){if(!c)return;const d=p&&dirtOf(p),f=p&&!d&&freshOf(p),key=d?'d'+d.k:f?'f':'';if(c._dk===key)return;c._dk=key;c.querySelectorAll(':scope>.dty,:scope>.cln').forEach(e=>e.remove());if(!key)return;const s=document.createElement('span');
  if(d){s.className='dty noic';const i=Math.floor(hash01(p.id+'da'+d.k)*3),a=d.K.d[i],b=d.K.d[(i+1)%3];s.innerHTML=`<img class="d1" src="${BA}drt_${a}.webp" alt=""><img class="d2" src="${BA}drt_${b}.webp" alt=""><img class="stk" src="${BA}stk_${1+Math.floor(hash01(p.id+'ds'+d.k)*4)}.webp" alt=""><img class="fo" src="${BA}fly_1.webp" alt=""><img class="fo f2" src="${BA}fly_3.webp" alt="">`}
  else{s.className='cln noic';s.innerHTML=`<img class="s1" src="${BA}spk_y.webp" alt=""><img class="s2" src="${BA}spk_b.webp" alt=""><img class="s3" src="${BA}spk_p.webp" alt="">`}
  c.appendChild(s)}
// 浴缸上的泡泡
function bathFoam(el,on){if(!el)return;if(on){if(typeof sfxAt==='function')sfxAt('bath',el);el.querySelectorAll('.bfoam').forEach(e=>e.remove());const s=document.createElement('span');s.className='bfoam noic';s.innerHTML=`<img class="fm" src="${BA}bub_1.webp" alt=""><img class="fm2" src="${BA}bub_2.webp" alt=""><img class="br" src="${BA}bub_row.webp" alt=""><img class="spl" src="${BA}splash.webp" alt="">`;el.appendChild(s)}else el.querySelectorAll('.bfoam').forEach(e=>{e.classList.add('out');setTimeout(()=>e.remove(),500)})}

async function bathCall(p,dry){if(!DB.me)return;tdAdd('bath',1);const live=()=>(DB.pets||[]).find(x=>x.id===p.id)||p;p=live();const now=Date.now(),b0=p.bathAt;plAdd(p,3);p.bathAt=now;PEND.bath[p.id]={v:now,t:now};
  const give=c=>{DB.game.coins=(DB.game.coins||0)+c;save();typeof updTix==='function'&&updTix()};
  // v4.88：乾洗不用等小島：馬上香香、馬上拿 🪙200，小島在背景慢慢存（沒存到再重試一次；還是不行才收回）
  if(dry){give(200);rewardPop(0,200);toast(`${p.name} 乾洗得香香的！拿到 🪙200`)}
  let x=null,err=null;for(let i=0;i<(dry?2:1);i++){try{x=await call('bathPet',{playerId:DB.me.id,petId:p.id,dry:dry?1:0},true);err=null;break}catch(e){err=e;if(dry&&i===0)await new Promise(r=>setTimeout(r,4000))}}
  if(err){p=live();delete PEND.bath[p.id];p.bathAt=b0;
    if(dry){give(-200);bagAdd(DRY_ID,1);save()}   // v4.86：沒洗成功 → 錢收回、噴霧退回背包
    return openModal(`<h3 style="text-align:center">${dry?'乾洗':'洗澡'}沒有存到小島</h3><p class="lead" style="text-align:center">${dry?'剛剛的 🪙200 先收回，乾洗噴霧退回背包了，等一下再洗一次就好。<br>':''}小島回答：<b>${esc(err.message)}</b><br><small>（可以截圖給島主看）</small></p><div class="row2"><button class="primary" data-close>知道了</button></div>`)}
  p=live();if(x&&x.bathAt){p.bathAt=Math.max(+x.bathAt,now);PEND.bath[p.id].v=+x.bathAt;PEND.bath[p.id].t=Date.now()}
  if(dry)return;
  if(x&&x.coin>0){give(x.coin);rewardPop(0,x.coin);toast(`${p.name} 洗得香香的！拿到 🪙${x.coin}`)}else toast(`${p.name} 洗得香香的！`)}
// v4.83：🧴 乾洗：這裡沒有浴缸 → 用一罐乾洗噴霧（背包沒有就當場買，可以選數量），乾洗完賺錢（後端 bathPet dry＝🪙200）
const DRY_ID='drysp';
function dryWash(p,go){const g=DB.game,n=bag()[DRY_ID]||0,pr=ITEMS[DRY_ID].price,ic=`<img src="assets/item/${DRY_ID}.webp" alt="" style="width:auto;height:72px;display:block;margin:0 auto 6px">`;
  const use=()=>{if(!(bag()[DRY_ID]>0))return;bagAdd(DRY_ID,-1);closeModal();go()};
  if(n>0){openModal(`${ic}<h3 style="text-align:center">幫 ${esc(p.name)} 乾洗？</h3><p class="lead" style="text-align:center">這裡沒有浴缸，可以用乾洗噴霧噴一噴、擦乾淨<br>用 1 罐（背包還有 ${n} 罐）・乾洗完賺 🪙200</p><div class="row2"><button data-close>先不要</button><button class="primary" id="dwgo">乾洗</button></div>`);$('#dwgo').onclick=use;return}
  let q=1;const draw=()=>{$('#dwq').textContent=q;$('#dwt').textContent=q*pr;$('#dwbuy').disabled=(g.coins||0)<q*pr};
  openModal(`${ic}<h3 style="text-align:center">背包沒有乾洗噴霧</h3><p class="lead" style="text-align:center">這裡沒有浴缸，可以買乾洗噴霧幫 ${esc(p.name)} 乾洗<br>一罐 🪙${pr}・用一次・乾洗完賺 🪙200<br>我的金幣：🪙${g.coins||0}</p>
    <div class="row2" style="align-items:center;justify-content:center"><button id="dwm" style="max-width:56px">－</button><b id="dwq" style="min-width:40px;text-align:center;font-size:20px">1</b><button id="dwp" style="max-width:56px">＋</button></div>
    <p class="lead" style="text-align:center;margin:4px 0">共 🪙<span id="dwt">${pr}</span></p>
    <div class="row2"><button data-close>先不要</button><button class="primary" id="dwbuy">買了馬上乾洗</button></div><div class="hint" style="text-align:center">也可以在毛毛商店「毛孩專區」買，或在家裡擺浴缸</div>`);
  $('#dwm').onclick=()=>{q=Math.max(1,q-1);draw()};$('#dwp').onclick=()=>{q=Math.min(20,q+1);draw()};draw();
  $('#dwbuy').onclick=()=>{const t=q*pr;if((g.coins||0)<t)return toast('金幣不夠喔');g.coins-=t;sfx('coin');bagAdd(DRY_ID,q);typeof updHud==='function'&&updHud();typeof updTix==='function'&&updTix();toast(`買了 ${q} 罐乾洗噴霧`);use()}}
// 一般家：走到浴缸 → 躲進泡泡 → 香香出來
function bathGo(r,p){if(!needMe()||r.bathing)return;const h=house(home.id),T=(h.toys||[]).filter(t=>isTub(t.item));if(!T.length)return dryWash(p,()=>{bathCall(p,1);fx('✨',r.x,r.y-170*petScale(r.y));petSay(r,null,'香香的～');startAnim(r,'pop');petLook(r)});
  const t=T.sort((a,b)=>Math.hypot(a.x-r.x,a.y-r.y)-Math.hypot(b.x-r.x,b.y-r.y))[0];r.bathing=1;r.anim=null;r.goal='bath';r.bt=t;r.tx=t.x;r.ty=Math.min(FLOOR.y1,t.y+6);r.fast=true;r.legs=1;r.state='walk';petSay(r,null,'要洗澡了嗎…')}
function bathIn(r){const p=pet(r.id),t=r.bt,te=document.querySelector(`#floor .toy[data-tid="${t.id}"]`);r.state='bath';r.el.style.visibility='hidden';bathFoam(te,1);bathCall(p);
  setTimeout(()=>{bathFoam(te,0);if(!r.el)return;r.el.style.visibility='';r.bathing=0;r.state='idle';r.until=performance.now()+1500;r.y=Math.min(FLOOR.y1,t.y+30);startAnim(r,'pop');fx('✨',r.x,r.y-170*petScale(r.y));petSay(r,null,'香香的～');petLook(r)},3800)}
// 自己家的毛孩弄髒了：上面跳一張小卡（每次只跳一次）
let DPQ=[],DPON=0;
function dirtCheck(){if(!DB.me||!DB.me.houseId||!DB.pets)return;let A={};try{A=JSON.parse(localStorage.getItem('mhd_dirt')||'{}')}catch(e){}let ch=0;
  DB.pets.filter(p=>p.houseId===DB.me.houseId).forEach(p=>{const d=dirtOf(p);if(d&&A[p.id]!==d.k){A[p.id]=d.k;ch=1;DPQ.push({p,d})}});if(ch)try{localStorage.setItem('mhd_dirt',JSON.stringify(A))}catch(e){}dirtPop()}
function atHome(hid){return !!(home&&home.id===hid&&!$('#home').classList.contains('hidden')&&!document.querySelector('.centerv.scene'))}
function goHomeNow(hid){closeModal();facEnd();document.querySelectorAll('.centerv').forEach(x=>x.remove());ALTV=null;if(typeof xtTipOff==='function')xtTipOff();if($('#dancev'))danceClose();if(!house(hid))return;if(atHome(hid))return;openHome(hid)}
function dirtPop(){if(DPON||!DPQ.length||$('#dancev')||document.querySelector('.arcov,.tmov'))return;const q=DPQ.shift(),hid=q.hid||(q.p&&q.p.houseId);if(q.poop&&atHome(hid))return dirtPop();DPON=1;const el=document.createElement('div');el.id='dirtpop';el.className='noic';
  const img=q.img||`${BA}ev_${q.d.K.ev}.webp`,t=q.t||`${esc(q.p.name)} ${q.d.txt}`,sub=q.sub||'身上臭臭的，快帶去浴缸洗香香';
  el.innerHTML=`<img src="${img}" alt=""><div><b>${t}</b><small>${sub}</small></div>`;
  const off=()=>{if(!el.isConnected)return;el.classList.add('out');setTimeout(()=>{el.remove();DPON=0;dirtPop()},300)};
  el.onclick=()=>{off();if(hid&&!atHome(hid))goHomeNow(hid)};document.body.appendChild(el);sfx('tap');setTimeout(off,hid&&!atHome(hid)?8000:5500)}
function poopCheck(){if(!DB.me||!DB.me.houseId)return;const h=house(DB.me.houseId);if(!h)return;const L=(h.poops||[]).map(x=>String(x.id));let A=null;try{A=JSON.parse(localStorage.getItem('mhd_poopseen')||'null')}catch(e){}
  const seen=new Set(A||[]),nw=L.filter(id=>!seen.has(id));try{localStorage.setItem('mhd_poopseen',JSON.stringify(L))}catch(e){}
  if(!nw.length||atHome(h.id)||DPQ.some(q=>q.poop))return;DPQ.push({poop:1,hid:h.id,img:'assets/home/poop.webp',t:`家裡有 ${L.length} 坨便便`,sub:'快回家清一清，不然會臭臭的'});dirtPop()}
// v8.00：島主的 5 隻毛孩的 3 個新姿勢（站著舒服臉、翻肚肚、洗臉理毛）直接放在遊戲裡，畫的時候接在原本 9 格後面，不用上傳、不用存檔（v7.98／v7.99 存檔那套一直沒成功）。
// 認法：胖奇看名字；其他 4 隻要住在「有艾里也有布里」的那個家（布丁、香香別人家也可能取）。之後自己上傳 12 格的就照自己的。圖和位置由 tools/posex/cut.py 產生
const POSEX={'艾里':['ali',[[0,27,358,360],[366,135,459,252],[833,0,350,387]]],'布里':['buri',[[0,70,416,360],[424,174,479,256],[911,0,359,430]]],'胖奇':['pk',[[0,17,345,360],[353,129,377,248],[738,0,280,377]]],'布丁':['pd',[[0,0,310,360],[318,116,380,244],[706,0,284,360]]],'香香':['xx',[[0,1,332,360],[340,100,409,261],[757,0,302,361]]]};
function posexOf(q){const o=q&&q.pose,nm=String(q&&q.name||'');if(!o||!o.r||o.r.length!==9)return null;const n=Object.keys(POSEX).find(k=>nm.includes(k));if(!n)return null;
  if(n!=='胖奇'){const has=w=>DB.pets.some(x=>x.houseId===q.houseId&&String(x.name||'').includes(w));if(!has('艾里')||!has('布里'))return null}return {k:POSEX[n][0],r:POSEX[n][1],u:'assets/posex/'+POSEX[n][0]+'.webp?v=4'}}
setInterval(()=>{if(!document.hidden){dirtCheck();poopCheck()}},20000);setTimeout(()=>{dirtCheck();poopCheck()},6000);
let ALIN=0;async function aliFix(){if(ALIN>2||!ONLINE||!DB.me||Date.now()>Date.UTC(2026,11,19,16))return;const q=DB.pets.find(x=>String(x.name||'').includes('艾里')&&isFamily(x.houseId)&&DB.pets.some(y=>y.houseId===x.houseId&&String(y.name||'').includes('布里')));const o=q&&q.pose||{};if(!q||o.ax)return;ALIN++;
  try{const bl=await (await fetch('assets/posex/ali12.webp?v=830')).blob(),r=await makePose(bl),up=async u=>String(u).startsWith('data:')?(await call('upload',Object.assign(cred(),{dataUrl:u}),true)).url:u,u=await up(r.u),s=await up(r.body),old=+o.on?o.b:q.body;
    const pz={u,r:r.r,a:r.a,h:r.h,bk:o.bk||'',wa:'',s,b:old&&old!==o.s?old:(o.b||''),on:1,ax:'ali'};await call('savePet',Object.assign(cred(),{pet:{id:q.id,name:q.name,body:s,pose:JSON.stringify(pz)}}),true);
    q.pose=pz;q.body=s;if(home&&home.id===q.houseId)openHome(q.houseId,true);toast('艾里的動作圖換回舊版了');setTimeout(()=>sync(true).catch(()=>{}),1500)}catch(e){console.warn(e);if(ALIN>2)toast('艾里的動作圖沒換成功：'+(e&&e.message||''))}}
setTimeout(aliFix,9000);setInterval(()=>{if(!document.hidden)aliFix()},60000);
const isNight=()=>{const m=twMin(Date.now());return m>=23*60||m<6*60};
const guestHere=(pid,now)=>DB.houses.some(h=>(h.guests||[]).some(g=>g.petId===pid&&+g.until>(now||Date.now())))||(DB.me&&DB.game&&DB.game.nps?npcGuests().some(g=>g.petId===pid&&+g.until>(now||Date.now())):false)||!!jobNow(pid,now);
function canEat(p){return fullness(p)>=80?'full':''}
// ---------- 肚子餓（v1.36；餓魔 v8.51 刪掉） ----------
function hungerH(p,now){return p.lastFed?((now||Date.now())-p.lastFed)/HOUR:5.4}
function isHungry(p){return hungerH(p)>=HUNGRY_H}
function hungerScale(p){const h=hungerH(p);return h<=HUNGRY_H?1:1-0.3*Math.min(1,(h-HUNGRY_H)/4)}
const CLAIMED=(()=>{let o={};try{o=JSON.parse(localStorage.getItem('mhd_claimed')||'{}')}catch(e){}return o})();
function markClaimed(k){CLAIMED[k]=Date.now();try{const ks=Object.keys(CLAIMED);if(ks.length>300)ks.sort((a,b)=>CLAIMED[a]-CLAIMED[b]).slice(0,ks.length-300).forEach(x=>delete CLAIMED[x]);localStorage.setItem('mhd_claimed',JSON.stringify(CLAIMED))}catch(e){}}
function giftVisible(g,h){if(g.admin&&CLAIMED['g:'+g.id+':'+(DB.me&&DB.me.id)])return false;if(!g.admin)return true;const op=Array.isArray(g.opened)?g.opened:[];if(op.length)return false;return true}
// ---------- 開門 ----------
// 12/20 島主：進別人家不用抓整個島的資料 → 只抓這一家（後端 getHome：房子、牠們家的毛孩和來玩的毛孩、便利貼、錢袋）；舊後端沒有這個動作就照舊整島同步
let HF=0;async function homeFetch(hid){const n=++HF;let d;try{d=await api('getHome',Object.assign(cred(),{houseId:hid}))}catch(e){if(/不認識的動作/.test(e&&e.message||''))sync(true);return}
  if(n!==HF||!d||!d.house||!home||home.id!==hid)return;const H=d.house;if(!Array.isArray(H.poops))H.poops=[];const i=DB.houses.findIndex(h=>h.id===hid);if(i>=0)DB.houses[i]=H;else DB.houses.push(H);
  const P=d.pets||[];P.forEach(p=>{const j=DB.pets.findIndex(x=>x.id===p.id);if(j>=0)DB.pets[j]=p;else DB.pets.push(p)});DB.pets=DB.pets.filter(p=>p.houseId!==hid||P.some(x=>x.id===p.id));
  if(Array.isArray(d.notes))DB.notes=(DB.notes||[]).filter(x=>x.houseId!==hid).concat(d.notes);if(Array.isArray(d.drops))DB.drops=(DB.drops||[]).filter(x=>x.houseId!==hid).concat(d.drops.filter(x=>!PICKED.has(x.id)));
  DB.owned[hid]=Array.isArray(H.owned)?H.owned:[];keepPending();rerender()}
// v10.12：現在該出現在這個家畫面上的毛孩（openHome 和同步重畫都用這份，才不會每次同步都以為有變、把家重開）；碗還在的時候，正在吃的不會突然跑上二樓
function homePets(hid){const eating=home&&home.id===hid&&home.bowl?home.pets.map(r=>r.id):[];
  return petsOf(hid).filter(p=>(!outAt(p.id)||outAt(p.id).id===hid)&&(eating.includes(p.id)||!up2(p))).concat(guestsOf(hid).map(g=>pet(g.petId)).filter(p=>p.houseId!==hid&&!jobNow(p.id))).concat(workersAt(hid).map(w=>pet(w.petId)).filter(p=>p&&p.houseId!==hid))}
function openHome(hid,keep){
  if(hid===PARK_ID)return parkOpen();   // v9.64：公園換成新公園（js/park2.js），不再用家的畫面
  if(hid===SHOP_ID||FACH[hid])return home&&home.id===hid?facSync():hid===SHOP_ID?openShop2():undefined;   // v8.17：毛二街是公共區域，不是「家」的畫面
  if(home&&home.fac){facEnd();document.querySelectorAll('.centerv').forEach(x=>x.remove());cEls=[]}
  const h=house(hid);if(!h)return;hRecent(hid);
  if(XTMV&&XTMV.hid!==hid)xtTipOff();
  if(placing&&(!home||home.id!==hid||!canEdit(hid))){placing=null;$('#home').classList.remove('placing');if($('#gcancel'))$('#gcancel').remove()}
  hpfQueue=[];$('#island').classList.add('hidden');$('#home').classList.remove('hidden');
  setHname(h);useRoom(h);if(!isMhH(h)){$('#roombg').src=roomImg(h.room);$('#hback').style.backgroundImage=`url(${roomImg(h.room)})`}if(!ONLINE)spawnPoops(h);
  const prev=home&&home.id===hid?home.pets:[],bowl=home&&home.id===hid&&home.bowl||null;
  const plist=homePets(hid);
  // Release only pets that leave. A same-house sync reuses active pets.
  if(home){
    const staying=home.id===hid?new Set(plist.map(p=>p.id)):null;
    home.pets.forEach(r=>{if(!staying?.has(r.id))hTpEnd(r)});
  }
  home={id:hid,pets:plist.map((p,i)=>{const o=prev.find(q=>q.id===p.id);
    return Object.assign(o?Object.assign(o,{el:null,tentEl:null}):{id:p.id,x:220+(i%3)*200,y:900+(i%2)*120,tx:0,ty:0,state:'idle',until:performance.now()+500+i*600,facing:1,hop:0,anim:null,welcome:!keep},{guest:p.houseId!==hid})}),bowl};
  if(!keep&&home.pets.length){home.pets.forEach((r,i)=>{r.tx=300+i*120;r.ty=1110;r.state='walk';r.goal='welcome'})}
  renderHome();cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(tick);
  if(!keep&&DB.me&&h.npc)visitReward(hid);
  if(!keep&&DB.me&&!isFamily(hid)&&!h.npc){const v={id:DB.me.id,nick:DB.me.nick,at:Date.now()};const day=todayTW();
    if(!h.visits||h.visits.day!==day)h.visits={day,list:[]};const L=h.visits.list;const i=L.findIndex(x=>x.id===v.id);if(i>=0)L[i]=v;else L.push(v);
    call('visit',{playerId:DB.me.id,houseId:hid},true).catch(()=>{});visitReward(hid);renderFoot2()}
  if(ONLINE&&!keep){homeFetch(hid);pingWhere()}
  $('#foot').innerHTML='';   // v8.17：下面的說明文字全部拿掉（島主 12/16）
  window.scrollTo(0,0);
}
// v1.91：毛孩頭像列排在右上按鈕（毛孩、家、民宿、農田、徵才…）下面，不會被擋住
// v2.77：毛孩頭像在左邊，排在家人列下面
// v2.94：家人列和毛孩頭像放進同一個直欄（.leftcol），頭像自然排在家人列下面，不用量位置，進房間不會上下跳
// v9.30「毛孩」收合鈕搬到左上最上面（跟右邊「展開」同一排、同一款）
function placeHeads(){const v=$('#visits'),p=$('#petheads');if(!v||!p)return;let c=v.parentElement;if(!c.classList.contains('leftcol')){c=document.createElement('div');c.className='leftcol';v.parentElement.insertBefore(c,v);c.appendChild(v);c.appendChild(p)}
  const t=p.querySelector('.phtog');if(!t){if(!p.children.length)c.querySelectorAll(':scope>.phtog').forEach(x=>x.remove());return}c.querySelectorAll(':scope>.phtog').forEach(x=>x.remove());c.prepend(t)}
// v2.79：毛孩頭像開／關會記住（跟音效一樣：存在手機，也存進帳號 DB.game.ph），換家、重開都照上次的
const PH={get fold(){try{const v=localStorage.getItem('mhd_ph');if(v!=null)return v==='1'}catch(e){}return !!(DB&&DB.game&&DB.game.ph)},set fold(on){try{localStorage.setItem('mhd_ph',on?'1':'0')}catch(e){}if(DB&&DB.game){DB.game.ph=on?1:0;save()}}};
// v6.10：家人＋今天來過（一般家左上角、豪宅左上角共用）
function visHTML(hid){const h=house(hid),L=h.visits&&h.visits.day===todayTW()?h.visits.list||[]:[];const M=membersOf(h.id);
  return (M.length?`<div>👥 家人 ${M.length}/${MAX_MEMBERS}：${M.map(m=>(isOn(m.id)?'🟢':'')+esc(m.nick)+lvTag(m.id)).join('、')}</div>`:'')+(L.length?`<div>🐾 今天來過：${L.slice().reverse().slice(0,5).map(v=>esc(v.nick)+lvTag(v.id)).join('、')}${L.length>5?` 等 ${L.length} 人`:''}</div>`:'')}
function renderFoot2(){
  const h=house(home.id),L=h.visits&&h.visits.day===todayTW()?h.visits.list||[]:[];
  const M=membersOf(h.id);
  $('#visits').innerHTML=visHTML(h.id);
  $('#visits').onclick=()=>peopleSheet(h.id);
  const own=petsOf(h.id),gs=guestsOf(h.id).map(g=>pet(g.petId)).filter(p=>p.houseId!==h.id&&!jobNow(p.id)).concat(workersAt(h.id).map(w=>pet(w.petId)).filter(p=>p&&p.houseId!==h.id));
  const heads=own.concat(gs).map(p=>{const o=outAt(p.id),away=o&&o.id!==h.id,sl=!away&&sleepState(p);return `<button class="ph1${away?' away':''}" data-pid="${p.id}" title="${esc(p.name)}"><img src="${petHead(p)}" alt="">${away?(jobNow(p.id)?'<i>💼</i>':'<i>🐾</i>'):sl?'<i>💤</i>':p.houseId!==h.id?'<i>🏠</i>':''}</button>`}).join('');
  $('#petheads').innerHTML=heads?`<button class="act ftog phtog noic${PH.fold?' fold':''}" aria-label="收起毛孩頭像"><img src="assets/icon/tri_d.webp?v=622" alt=""><span>${PH.fold?'毛孩':''}</span></button>`+heads:'';$('#petheads').classList.toggle('fold',PH.fold);{const t=$('#petheads .phtog');if(t)t.onclick=e=>{e.stopPropagation();PH.fold=!PH.fold;$('#petheads').classList.toggle('fold',PH.fold);t.classList.toggle('fold',PH.fold);t.querySelector('span').textContent=PH.fold?'毛孩':''}}placeHeads();setTimeout(placeHeads,400);$('#petheads').querySelectorAll('[data-pid]').forEach(b=>b.onclick=()=>{const pid=b.dataset.pid,pp=pet(pid),o=outAt(pid),jw=jobNow(pid);if(jw&&o&&o.id!==h.id)return toast(`${pp.name} 在${JOB_PLACE[jw.place]}打工中 💼 ${JOB_SLOTS[jw.slot][1]}:00 下班`);if(o&&o.id!==h.id){if(pp.houseId===h.id&&isFamily(h.id))return recallSheet(pp,o);toast(`${pp.name} 出門去 ${o.name} 玩了 🐾`)}idCard(pid)});
  $('#visits').style.display=M.length||L.length?'':'none';
  $('#nightdim').classList.toggle('on',isNight());
}
// v9.48（島主 12/20：豪宅居民看到舊家）：豪宅的家不畫一般家的地板和房間圖；網路慢、豪宅程式還沒下載好時先蓋「豪宅準備中」，好了自動打開
// v9.52（島主 12/20：點進每個家都要等）：記住最近去過的家；在小島閒著時，先把自己家和最近去過的家要用的圖抓進手機，點進去就不用等下載
function hRecent(hid){try{let L=JSON.parse(localStorage.getItem('mhd_rv')||'[]');L=[hid].concat(L.filter(x=>x!==hid)).slice(0,6);localStorage.setItem('mhd_rv',JSON.stringify(L))}catch(e){}}
const HPF=new Set();
let hpfT=0,hpfBusy=false,hpfQueue=[];
function homePrefetchSoon(){clearTimeout(hpfT);hpfT=setTimeout(homePrefetch,2500)}
function homePrefetch(){
  const c=navigator.connection;
  if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
  if(document.hidden||$('#island').classList.contains('hidden'))return;
  if(gameBusy())return homePrefetchSoon();
  let L=[];try{L=JSON.parse(localStorage.getItem('mhd_rv')||'[]')}catch(e){}
  if(DB.me&&DB.me.houseId)L=[DB.me.houseId].concat(L);
  const urls=new Set();
  for(const hid of [...new Set(L)].slice(0,6)){
    const h=house(hid);
    if(!h||isParkH(h))continue;
    if(isMhH(h)){if(window.MH&&MH.prefetch)MH.prefetch(hid);continue}
    urls.add(roomImg(h.room));
    if(typeof itemSrc==='function')for(const t of h.toys||[])urls.add(itemSrc(t.item));
  }
  hpfQueue=[...urls].filter(u=>u&&!HPF.has(u));
  homeWarmNext();
}
function homeWarmNext(){
  if(hpfBusy||!hpfQueue.length||document.hidden||$('#island').classList.contains('hidden'))return;
  if(gameBusy())return homePrefetchSoon();
  const u=hpfQueue.shift();
  hpfBusy=true;
  if(HPF.size>=512)HPF.delete(HPF.values().next().value);
  HPF.add(u);
  warmUrl(u).finally(()=>setTimeout(()=>{hpfBusy=false;homeWarmNext()},60));
}
// v9.60：先抓圖只放進手機快取（不解成圖片放在記憶體），點進去時直接從快取拿
function warmUrl(u){try{return fetch(u).then(r=>r.blob()).then(()=>0,()=>0)}catch(e){return Promise.resolve(0)}}
const isMhH=h=>!!(h&&h.mh&&typeof h.mh==='object'&&Array.isArray(h.mh.r));
function mhWait(on){let w=document.getElementById('mhwait');if(!on){if(w)w.remove();return}if(w)return;w=document.createElement('div');w.id='mhwait';w.innerHTML='<div class="mhw1">豪宅準備中…</div><button class="mhw2">回小島</button>';w.querySelector('.mhw2').onclick=()=>{mhWait(false);$('#back').click()};document.body.appendChild(w)}
function renderHome(){
  const h=house(home.id);$('#feed').style.display='';$('#board').style.display='';$('#addnote').style.display='';$('#notebook').style.display='';
  $('#feed').textContent='🍖 餵飯';$('#feed').onclick=()=>feedNow();$('#sweep').style.display='';$('#giftbtn').style.display='';
  $('#famtools').innerHTML=isFamily(h.id)?`<button class="act" id="ft1">＋ 毛孩</button><button class="act" id="ft2">⚙️ 家</button>`:(DB.me&&!DB.me.houseId?`<button class="act" id="ft3">🔑 我是家人</button>`:'');
  if(hasF2(h)||hasFarm(h)||hasShow(h)){$('#famtools').insertAdjacentHTML('beforeend',(hasFarm(h)?'<button class="act" id="ftfarm"><img class="mic" src="assets/icon/farm.webp?v=622" alt="">農田</button>':'')+(hasF2(h)?`<button class="act ib" id="ftup"><img class="mic" src="assets/icon/inn.webp?v=622" alt="">${esc(innName(h))}</button>`:'')+(hasF2(h)&&+h.inn2?`<button class="act ib" id="ftup2"><img class="mic" src="assets/icon/inn.webp?v=622" alt="">${esc(innName(h,1))}</button>`:'')+(hasShow(h)?`<button class="act sb" id="ftshow">🗄️ ${esc(showName(h))}</button>`:'')+(hasShow(h)&&h.show.b?`<button class="act sb" id="ftshow2">🗄️ ${esc(showName(h,1))}</button>`:'')+(hasShow(h)&&h.show.c?`<button class="act sb" id="ftshow3">🗄️ ${esc(showName(h,2))}</button>`:''));
    if($('#ftup'))$('#ftup').onclick=()=>openFloor2(h.id);if($('#ftup2'))$('#ftup2').onclick=()=>openFloor2(h.id,1);if($('#ftfarm'))$('#ftfarm').onclick=()=>openFarm(h.id);if($('#ftshow'))$('#ftshow').onclick=()=>openShow(h.id);if($('#ftshow2'))$('#ftshow2').onclick=()=>openShow(h.id,1);if($('#ftshow3'))$('#ftshow3').onclick=()=>openShow(h.id,2)}
  if($('#ft1'))$('#ft1').onclick=()=>petForm(h.id);
  if($('#ft2'))$('#ft2').onclick=()=>houseSettings(h.id);
  if($('#ft3'))$('#ft3').onclick=()=>joinFlow(h.id);
  $('#walkbtn').style.display=isFamily(h.id)?'none':'';$('#walkbtn').onclick=walkForm;
  $('#giftbtn').innerHTML=isFamily(h.id)?'<span class="ii ic"><img src="assets/item/z4_01.webp" alt=""></span>佈置':'🎁 送禮';$('#giftbtn').onclick=()=>isFamily(h.id)?toyPlacer():giftForm();
  const ps=petsOf(h.id);
  $('#emptyhome').innerHTML=ps.length?'':`<div class="empty-home">${isFamily(h.id)?'家裡還沒有毛孩<br><button id="eh">＋ 新增第一隻毛孩</button>':'這個家還在準備中'}</div>`;
  if($('#eh'))$('#eh').onclick=()=>petForm(h.id);
  renderBoard();renderFloor();renderFoot2();
  if(h.npc){['#giftbtn','#addnote','#notebook'].forEach(s=>{const e=$(s);if(e)e.style.display='none'});$('#famtools').innerHTML='';$('#emptyhome').innerHTML=''}   // v6.38：NPC 的家可以餵飯、打掃、遛遛（不能送禮、留言）
  if(window.MH){if(MH.on(houseRaw(home.id)))MH.open(home.id);else MH.close()}   // v4.00：🏰 豪宅蓋在原本的家上面
  else if(isMhH(houseRaw(home.id)))mhWait(true);
}
$('#back').onclick=()=>{mhWait(false);if(window.MH)MH.close();cancelAnimationFrame(raf);xtTipOff();home?.pets?.forEach(hTpEnd);home=null;$('#floor').replaceChildren();placing=null;$('#home').classList.remove('placing');if($('#gcancel'))$('#gcancel').remove();if(ONLINE){sync(true);pingWhere()}$('#home').classList.add('hidden');$('#island').classList.remove('hidden');renderIsland();renderFoot();window.scrollTo(0,0)};
// ---------- 留言板 ----------
// v2.74：右邊那排按鈕上面加一個三角形，可以整排收起來看完整的便條（平常是開著的，換一個家就再打開）
const FT={get fold(){try{return localStorage.getItem('mhd_ft')==='1'}catch(e){return false}},set fold(on){try{localStorage.setItem('mhd_ft',on?'1':'0')}catch(e){}},hid:null};   // v4.35：右邊選單收起來會記住（換家、豪宅都一樣）
setTimeout(()=>{const ft=document.getElementById('famtools');if(ft&&window.MutationObserver)new MutationObserver(()=>famTog()).observe(ft,{childList:true})},0);
function famTog(){const ft=$('#famtools');if(!ft)return;const n=ft.querySelectorAll('.act:not(.ftog)').length;let t=ft.querySelector('.ftog');if(!n){if(t)t.remove();return}
  if(!t){t=document.createElement('button');t.className='act ftog noic';t.onclick=e=>{e.stopPropagation();FT.fold=!FT.fold;famTog()}}if(ft.firstElementChild!==t)ft.prepend(t);
  ft.classList.toggle('fold',FT.fold);t.innerHTML=`<img src="assets/icon/tri_d.webp?v=622" alt="">${FT.fold?'<span>展開</span>':''}`;t.setAttribute('aria-label',FT.fold?'展開按鈕':'收起按鈕')}
// v7.43：便條改成照框的大小排、上下左右置中（原本 4~6 張時從上面排下來，很多房間會往下跑或下面空一截）
function boardLay(b){const bw=b.clientWidth,bh=b.clientHeight,ns=[...b.querySelectorAll('.note')],n=ns.length;if(!bw||!bh||!n)return;const g=.1,A=268/240;let best=null;
  for(let c=1;c<=Math.min(n,3);c++){const r=Math.ceil(n/c),cw=Math.min(bw/(c+(c+1)*g),bh/(r+(r+1)*g)/A,bw*.42);if(!best||cw>best.cw+.01)best={c,r,cw}}
  const {c,r,cw}=best,ch=cw*A,gy=(bh-r*ch)/(r+1);ns.forEach((el,i)=>{const row=Math.floor(i/c),inRow=Math.min(c,n-row*c),gx=(bw-inRow*cw)/(inRow+1),col=i%c;
    const V={position:'absolute',left:gx+col*(cw+gx)+'px',top:gy+row*(ch+gy)+'px',width:cw+'px',height:ch+'px','min-height':'0',margin:'0','box-sizing':'border-box',padding:`${(ch*.22).toFixed(1)}px ${(cw*.1).toFixed(1)}px ${(ch*.12).toFixed(1)}px`};for(const q in V)el.style.setProperty(q,V[q],'important')})}
function renderBoard(){if(home&&FT.hid!==home.id){FT.hid=home.id}famTog();
  const h=house(home.id),B=BOARDS[h.room]||BOARDS.basic1,ins=10;
  const b=$('#board');Object.assign(b.style,hp(B[0]+ins,B[1]+ins),{width:((B[2]-B[0]-2*ins)/RW*100)+'%',height:((B[3]-B[1]-2*ins)/RH*100)+'%'});
  b.classList.remove('wantb','abs');$('#addnote').style.display='';
  const all=DB.notes.filter(n=>n.houseId===home.id).sort((a,c)=>a.createdAt-c.createdAt),list=all.slice(-6);b.style.gridTemplateRows=list.length<=3?'repeat(1,minmax(0,1fr))':'';b.classList.toggle('one',list.length<=3);   // v2.83：3 張以下排一排，便條不會被壓扁
  b.innerHTML=list.map((n,i)=>{const rc=(n.replies||[]).length;return n.hidden?`<button class="note fold nimg" data-id="${n.id}" style="${noteBg(n.color)};transform:rotate(${[-4,3,-2,5,-3,2][i%6]}deg)"><span>🔒<br>秘密便條</span><small>— ${esc(n.by)}</small></button>`
    :`<button class="note nimg" data-id="${n.id}" style="${noteBg(n.color)};transform:rotate(${[-4,3,-2,5,-3,2][i%6]}deg)">
    <span>${n.secret?'🔒':''}${esc([...n.text].slice(0,12).join(''))}${[...n.text].length>12?'…':''}</span><small>${rc?`💬${rc} `:''}— ${esc(n.by)}</small></button>`}).join('')
    +(list.length?'':`<button class="note empty" id="boardadd" aria-label="貼便利貼">＋</button>`);
  b.querySelectorAll('.note[data-id]').forEach(el=>el.onclick=()=>noteView(el.dataset.id));b.classList.add('abs');boardLay(b);
  if(!b._ro&&window.ResizeObserver){b._ro=new ResizeObserver(()=>{if(b.classList.contains('abs'))boardLay(b)});b._ro.observe(b)}
  if($('#boardadd'))$('#boardadd').onclick=noteForm;
  $('#notebook').textContent=`📒 ${all.length}`;
}
function noteBook(){
  const all=DB.notes.filter(n=>n.houseId===home.id).sort((a,c)=>c.createdAt-a.createdAt);
  openModal(`<h3>📒 ${esc(house(home.id).name)} 的留言簿</h3><p class="lead">共 ${all.length} 張便利貼，軟木板上只貼最新的 6 張</p>
    ${all.length?all.map(n=>{const rc=(n.replies||[]).length;return `<button class="nb${n.hidden?' fold':''}" data-id="${n.id}" style="background:${ncShow(n.color)}"><span>${n.hidden?'🔒 秘密便條（只有這家的家人看得到）':(n.secret?'🔒 ':'')+esc(n.text)}</span><small>— ${esc(n.by)}・${ago(n.createdAt)}${rc&&!n.hidden?`・💬 ${rc} 則回覆`:''}</small></button>`}).join(''):'<div class="locked">還沒有人留言</div>'}
    <div class="row2 sticky"><button data-close>關閉</button><button class="primary" id="nbadd">📝 貼便利貼</button></div>`);
  $('#sheet').querySelectorAll('.nb').forEach(el=>el.onclick=()=>noteView(el.dataset.id,true));
  $('#nbadd').onclick=noteForm;
}
function noteView(id,fromBook){
  const n=DB.notes.find(x=>x.id===id);if(!n)return;const canTear=isFamily(n.houseId)||(DB.me&&n.byId===DB.me.id),h=house(n.houseId)||{name:''};
  if(n.hidden){openModal(`<div style="text-align:center"><div class="giftopen">🔒</div><h3>${esc(n.by)} 的秘密便條</h3><p class="lead">這張便條摺起來了，只有「${esc(h.name)}」的家人和 ${esc(n.by)} 看得到</p></div>
    <div class="row2">${fromBook?'<button id="nbback">← 留言簿</button>':''}<button data-close>關閉</button></div>`);if($('#nbback'))$('#nbback').onclick=noteBook;return}
  const R=n.replies||[],me=DB.me&&DB.me.id;
  openModal(`<h3>${n.secret?'🔒':'📝'} ${esc(n.by)} 的${n.secret?'秘密便條':'便利貼'}</h3><p class="lead">${ago(n.createdAt)}${n.secret?`・只有「${esc(h.name)}」的家人和 ${esc(n.by)} 看得到`:''}</p><div style="background:${ncShow(n.color)};padding:18px;border-radius:6px;font-size:18px;line-height:1.6;box-shadow:0 2px 4px rgba(0,0,0,.15);white-space:pre-wrap;user-select:text">${esc(n.text)}</div>
    <div class="nreplies">${R.length?R.map(r=>`<div class="nrep"><b>${esc(r.by)}</b>${esc(r.text)}<small>${ago(r.at)}${!String(r.id).startsWith('tmp')&&(isFamily(n.houseId)||r.byId===me)?` <button class="mini" data-dr="${r.id}">刪除</button>`:''}</small></div>`).join(''):'<div class="nrep none">還沒有人回覆</div>'}</div>
    ${DB.me&&!String(n.id).startsWith('tmp')?`<div class="nrbox"><input id="nrin" maxlength="40" placeholder="回覆 ${esc(n.by)}…（40 字內）"><button class="primary" id="nrsend">回覆</button></div>`:''}
    ${canTear?'<button class="btn-d" id="tear">撕掉這張</button>':''}<div class="row2">${fromBook?'<button id="nbback">← 留言簿</button>':''}<button data-close>關閉</button></div>`);
  if($('#nbback'))$('#nbback').onclick=noteBook;
  if($('#nrsend'))$('#nrsend').onclick=async()=>{if(!needMe())return;const t=$('#nrin').value.trim();if(!t)return toast('先寫點什麼再回覆喔');
    const tmp={id:'tmp'+uid(),by:DB.me.nick,byId:DB.me.id,text:t,at:Date.now()};n.replies=(n.replies||[]).concat(tmp);REPLYP[n.id]={list:n.replies,t:Date.now()};noteView(id,fromBook);renderBoard();sfx('tap');
    try{const r=await call('replyNote',Object.assign(cred(),{id:n.id,text:t}),true);n.replies=r.replies||n.replies;REPLYP[n.id]={list:n.replies,t:Date.now()};toast('回覆好了 💬')}
    catch(e){n.replies=(n.replies||[]).filter(x=>x!==tmp);delete REPLYP[n.id];toast('回覆沒成功：'+e.message)}
    if(!$('#modal').classList.contains('hidden')&&$('#nrin'))noteView(id,fromBook);renderBoard()};
  $('#sheet').querySelectorAll('[data-dr]').forEach(b=>b.onclick=async e=>{if(!armBtn(e.target,'確定刪除？'))return;
    try{const r=await call('deleteReply',Object.assign(cred(),{id:n.id,replyId:b.dataset.dr}),true);n.replies=r.replies||[];REPLYP[n.id]={list:n.replies,t:Date.now()};noteView(id,fromBook);renderBoard()}catch(err){toast(err.message)}});
  if($('#tear'))$('#tear').onclick=async e=>{if(!armBtn(e.target,'確定要撕掉嗎？再按一次'))return;
    const bak=n;GONE[id]=Date.now();DB.notes=DB.notes.filter(x=>x.id!==id);renderBoard();toast('撕掉了');if(fromBook)noteBook();else closeModal();
    call('deleteNote',{id,playerId:DB.me.id,pw:isFamily(n.houseId)?DB.me.pw:''},true).catch(err=>{delete GONE[id];DB.notes.push(bak);renderBoard();toast('沒撕成功：'+err.message)})};
}
// 剛回覆的先記著，同步回來的舊資料不會把它蓋掉
const REPLYP={};function keepReplies(){const nw=Date.now();for(const id in REPLYP){const o=REPLYP[id];if(nw-o.t>120000){delete REPLYP[id];continue}const n=(DB.notes||[]).find(x=>x.id===id);if(n&&!n.hidden)n.replies=o.list}}
function needMe(){if(!DB.me){onboarding();return false}if(ONLINE&&!myHouse()){privateNote();return false}return true}
function privateNote(){openModal(`<div style="text-align:center"><div class="giftopen">🔒</div><h3>這是私人小島</h3><p class="lead">要島主邀請才能加入，加入之後就可以摸毛孩、留言、送禮囉</p></div>
  <div class="row2"><button data-close>先逛逛</button><button class="primary" id="pvj">我有邀請碼／家人密碼</button></div>`);$('#pvj').onclick=()=>{closeModal();onboarding()}}
function noteForm(){
  if(!needMe())return;let color=NOTE_COLORS[0];const h=house(home.id);
  openModal(`<h3>📝 在「${esc(h.name)}」貼便利貼</h3>
    ${fld('nt','想說的話（40 字以內）',`<textarea id="nt" maxlength="40" placeholder="例如：今天也好可愛！"></textarea>`)}<div class="count" id="ntc">0 / 40</div>
    <div class="flabel">便利貼顏色</div><div class="swatches" id="ncol">${NOTE_COLORS.map((c,i)=>`<button style="background:${ncShow(c)}" data-c="${c}" class="${i?'':'on'}" aria-label="顏色 ${i+1}"></button>`).join('')}</div>
    ${!isFamily(h.id)?'<label class="chk"><input type="checkbox" id="nsec"> 🔒 秘密便條（只有這家的家人和你看得到，其他人只看到摺起來的便條）</label>':''}
    <div class="err" id="nerr"></div>
    <div class="row2"><button data-close>取消</button><button class="primary" id="nsave">貼上去</button></div>`);
  const ta=$('#nt');ta.oninput=()=>{$('#ntc').textContent=[...ta.value].length+' / 40';$('#nerr').textContent=''};
  $('#ncol').onclick=e=>{const b=e.target.closest('button');if(!b)return;color=b.dataset.c;$('#ncol').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
  $('#nsave').onclick=async()=>{const t=ta.value.trim();if(!t){$('#nerr').textContent='先寫點什麼再貼喔';return}const sec=$('#nsec')&&$('#nsec').checked?1:'';
    let n;if(ONLINE){n=optAdd('notes',{id:'tmp'+uid(),houseId:h.id,by:DB.me.nick,byId:DB.me.id,text:t,color,createdAt:Date.now(),secret:sec});feedPush(`${DB.me.nick} 在 ${h.name} 貼了${sec?'一張秘密便條 🔒':'便利貼 📝'}`);const nn=n;
      call('addNote',{playerId:DB.me.id,note:{houseId:h.id,text:t,color,secret:sec}},true).then(r=>optDone('notes',nn,r)).catch(e=>{optFail('notes',nn);renderBoard();toast('便利貼沒貼成功：'+e.message)})}
    else{try{n=await call('addNote',{playerId:DB.me.id,note:{houseId:h.id,text:t,color,secret:sec}})}catch(e){$('#nerr').textContent=e.message;return}}
    closeModal();renderBoard();
    if(isFamily(h.id))toast('便利貼貼好了 📝（貼在自己家不算任務喔）');
    else{const g=DB.game,d=todayTW();if(g.noteDay[0]!==d)g.noteDay=[d,0];
      if(g.noteDay[1]<3){g.noteDay[1]++;toast('便利貼貼好了 📝');earn('note')}else toast('便利貼貼好了 📝（今天的留言任務已經滿了）')}};
  setTimeout(()=>ta.isConnected&&ta.focus(),60);
}
$('#addnote').onclick=noteBook;   // v5.01：留言＝打開留言簿（下面就能貼便利貼）
$('#bagA').onclick=()=>shopSheet();
$('#notebook').onclick=noteBook;
// ---------- 地板 ----------
const petScale=y=>(0.78+0.32*(y-840)/(1170-840))*(home&&home.ps||1);
function tentSpot(p,i){const k=hash01(p.id+'tent');return {x:FLOOR.x0+70+k*(FLOOR.x1-FLOOR.x0-140),y:FLOOR.y0+40+hash01(p.id+'ty')*120}}
function renderFloor(){if(home&&home.fac)return facMess();if(home&&isMhH(houseRaw(home.id))){$('#floor').innerHTML='';return}
  const f=$('#floor');f.innerHTML='';const h=house(home.id);useRoom(h);
  (h.toys||[]).forEach(t=>{const it=ITEMS[t.item]||{},el=document.createElement('button');el.className='toy'+(t.flip?' flip':'')+(it.an?' an-'+it.an:'')+(it.flat?' flat':'');el.innerHTML=itemIcon(t.item,'toyi');el.setAttribute('aria-label',it.name||'玩具');
    if(it.sz)el.style.setProperty('--sz',it.sz);el.dataset.tid=t.id;
    Object.assign(el.style,hp(t.x,t.y),{zIndex:it.flat?1:Math.round(t.y)-300});el.onclick=e=>{e.stopPropagation();if(placing){if(placing.toy===t){placing=null;if($('#gcancel'))$('#gcancel').remove();renderFloor();return toast('沒有移動')}toast('這格已經有家具了，換一格放吧');return}const kk=hTpKindT(t);if(kk){const sm=kk==='carry'||kk==='poke',go=canEdit(home.id)&&hTpCall(t,kk);if(sm||go){if(!/^(rug|fly|nap)$/.test(kk))tpTap(el.firstElementChild,t.item,kk==='poke');const sn=toySnd(t.item);if(sn)sfx(sn)}else if(!toyPlay(el,t.item)&&kk!=='rug'){tpTap(el.firstElementChild,t.item);const sn=toySnd(t.item);if(sn)sfx(sn)}}else{toyPlay(el,t.item);if(canEdit(home.id))hToyCall(t)}toyMenu(t)};f.appendChild(el)});
  xtDraw(f,houseRaw(h.id)||h,1);
  const GV=(h.gifts||[]).filter(g=>giftVisible(g,h));
  (DB.drops||[]).filter(d=>d.houseId===h.id&&!PICKED.has(d.id)&&(+d.fl||1)!==2).forEach(d=>{const el=document.createElement('button');let dx=d.x,dz=Math.round(d.y)+4;GV.forEach(g=>{if(Math.abs(g.x-dx)<80&&Math.abs(g.y-d.y)<70){dx=g.x+(d.x>=g.x?90:-90);if(dx<FLOOR.x0+30||dx>FLOOR.x1-30)dx=g.x+(d.x>=g.x?-90:90);dz=Math.max(dz,Math.round(g.y)+4)}});el.className='gift coin'+(d.gold?' gold':'');el.innerHTML=`<span class="ii toyi"><img src="assets/ui/money_bag.webp" alt="" onerror="this.onerror=null;this.src='assets/icon/coin.webp'"></span>`;el.setAttribute('aria-label',d.gold?'金色福袋':'錢袋');
    Object.assign(el.style,hp(dx,d.y),{zIndex:2560+Math.round(dz/10)});el.onclick=e=>{e.stopPropagation();pickCoin(d,el)};f.appendChild(el)});
  (h.gifts||[]).filter(g=>giftVisible(g,h)).forEach(g=>{const el=document.createElement('button');el.className='gift'+(g.admin?' gadmin':'');el.innerHTML=`<span class="ii toyi"><img src="assets/ui/${g.admin?'gift_admin':'gift_box'}.webp" alt="" onerror="this.onerror=null;this.src='assets/icon/gift.webp'"></span>`;el.setAttribute('aria-label',g.admin?'島主的禮物':'禮物');
    Object.assign(el.style,hp(g.x,g.y),{zIndex:2440+Math.round(g.y/10)});el.onclick=e=>{e.stopPropagation();openGift(g.id)};f.appendChild(el)});
  (h.poops||[]).forEach(p=>{const el=document.createElement('button');el.className='poop';el.innerHTML='<img src="assets/home/poop.webp" alt="">';el.setAttribute('aria-label','清便便');
    Object.assign(el.style,hp(p.x,p.y),{zIndex:2600});
    el.onclick=e=>{e.stopPropagation();if(!needMe())return;sfx('sweep');fx('✨',p.x,p.y-40);GONEPOOP[p.id]=Date.now();h.poops=h.poops.filter(x=>x.id!==p.id);renderFloor();const nm=(petsOf(h.id)[0]||{}).name||h.name;
      toast(`你幫 ${nm} 清了便便 🧹`);earn('poop');if(ONLINE)feedPush(`${DB.me.nick} 幫 ${nm} 清了大便 🧹`);
      call('cleanPoop',{playerId:DB.me.id,houseId:h.id,poopId:p.id},true).catch(()=>{})};f.appendChild(el)});
  if(home.bowl){const el=document.createElement('div');el.className='bowl';el.innerHTML=`<img src="assets/home/bowl_${home.bowl.empty?'empty':'full'}.webp" alt="">`;Object.assign(el.style,hp(BOWL.x,BOWL.y),{zIndex:Math.round(BOWL.y)});f.appendChild(el)}
  home.pets.forEach((r,i)=>{const p=pet(r.id);if(!p)return;
    const el=document.createElement('div');el.className='pet';el.setAttribute('role','button');el.setAttribute('aria-label',p.name);el.tabIndex=0;
    
    
    el.innerHTML=`${jobTag(p.id)}<div class="body"><img src="${petBody(p)}" alt=""><div class="shadow"></div>${wearHTML(p)}</div><span class="nm">${r.guest?'🐾 ':''}${esc(p.name)}${popKing(p.id)?'<span class="crownk">🏅</span>':''}</span>`;
    const im=el.querySelector('img');r.ar=r.ar||1;im.onload=()=>{r.ar=im.naturalHeight/im.naturalWidth;placePet(r)};im.onerror=()=>{if(!im.dataset.fb){im.dataset.fb=1;im.src=defBody(p.species)}};
    el.onclick=e=>{e.stopPropagation();if(r.hdrag||Date.now()-(r.hdragEnd||0)<600)return;doPat(r,p);petMenu(r,p)};r.el=el;r._pk2=null;r._pu=null;hDragBind(r);f.appendChild(el);   // v1.83：點毛孩就直接摸摸，連點一直摸
    const sp=tentSpot(p,i),tw=230*petScale(sp.y),te=document.createElement('div');te.className='tent';
    te.innerHTML=`<img src="assets/home/bed_${(Math.floor(hash01((p.houseId||'')+'bed')*6)+i)%6+1}.webp" alt="" onerror="this.src='assets/ui/tent.webp'"><span class="zz">${[0,1,2].map(()=>`<i>Z</i>`).join('')}</span><span class="flag"><img src="${petHead(p)}" alt=""></span><span class="nm" id="tl_${r.id}"></span>`;
    Object.assign(te.style,hp(sp.x-tw/2,sp.y-tw*0.98),{width:(tw/RW*100)+'%',zIndex:Math.round(sp.y)});
    te.onclick=e=>{e.stopPropagation();sleepMenu(r,p)};
    r.tentEl=te;r.tent=sp;f.appendChild(te);r.sleep=undefined;petLook(r);placePet(r)});
  if(!isSpecialH(h))renderGuestsOnFloor(f,h);
  if(!isSpecialH(h)){camHang(f,h,1);thiefDraw(f,h,1,FLOOR);scamDraw(f,h,1,FLOOR)}
  questDraw(f,h,1,FLOOR);
  $('#home').classList.toggle('placing',!!placing);if(placing)drawGrid();else if($('#gcancel'))$('#gcancel').remove();
}
// 外觀：餓到縮小、生氣（每幾秒算一次）
function petLook(r){const p=pet(r.id);if(!p||!r.el)return;const h=house(home.id);
  r.hs=hungerScale(p);r.angry=!r.guest&&mood(p,house(p.houseId)||h)<20;
  r.el.classList.toggle('starve',r.hs<0.995);r.el.classList.toggle('angry',r.angry);dirtLook(r._bd&&r._bd.isConnected?r._bd:r.el.querySelector('.body'),home.fac?null:p);if(r.tentEl)r.tentEl.classList.toggle('starve',r.hs<0.995)}
const homeVis=()=>!!home&&(home.fac?home.fl.isConnected:!$('#home').classList.contains('hidden'));
setInterval(()=>{if(homeVis())home.pets.forEach(petLook)},3000);
// ---------- 動作 ----------
const ACTS={
  flip:{dur:1100,f:(t)=>({rot:t*720,dy:-Math.sin(t*Math.PI)*28,c:1})},
  chase:{dur:1700,f:(t)=>{const a=t*Math.PI*4;return {dx:Math.sin(a)*30,dy:-Math.abs(Math.sin(a*2))*6,sx:Math.cos(a)||0.01}}},
  stomp:{dur:900,f:(t)=>({dy:-Math.abs(Math.sin(t*Math.PI*4))*12,dx:Math.sin(t*Math.PI*8)*4})},
  jump:{dur:1200,f:(t)=>({dy:-Math.abs(Math.sin(t*Math.PI*3))*40,sq:t%0.333<0.05?0.85:1})},
  stretch:{dur:1400,f:(t)=>{const k=Math.sin(t*Math.PI);return {sx:1+0.28*k,sq:1-0.18*k}}},
  roll:{dur:1500,f:(t)=>({rot:t<0.5?t*2*180:180+(t-0.5)*2*180,dy:-Math.sin(t*Math.PI)*12})},
  wiggle:{dur:1600,f:(t)=>({rot:Math.sin(t*Math.PI*6)*8})},
  scr:{dur:4400,f:(t)=>({rot:Math.sin(t*Math.PI*16)*8})},
  dodge:{dur:600,f:(t)=>({dx:Math.sin(t*Math.PI)*60,dy:-Math.sin(t*Math.PI)*20})},
  pop:{dur:900,f:(t)=>({dy:-Math.sin(t*Math.PI)*70,sq:t<0.15?0.8:1})},
  spin:{dur:1500,f:(t)=>{const a=t*Math.PI*6;return {sx:Math.cos(a)||.01,dy:-Math.abs(Math.sin(a))*12}}},   // v8.07：原地左右翻來翻去彈跳
  droop:{dur:1600,f:(t)=>{const k=Math.sin(t*Math.PI);return {dy:k*6,sq:1+0.1*k,rot:-4*k}}},
};
function actWeights(p){const t=p.trait;if(t==='調皮'){const w=actWeights(Object.assign({},p,{trait:'活潑'}));return Object.assign(w,{walk:3.5,zoom:4.5,flip:2.2,chase:2.2,jump:3,toy:w.toy?4:0,stretch:.5,stare:.4})}const mates=home?home.pets.filter(x=>x.id!==p.id&&x.el&&!x.sleep).length:0;const play=mates?(home.pets.some(x=>x.guest)?3:1):0;const toys=home&&hToys().length?(t==='活潑'?3:1.5):0;return {play,toy:toys,walk:5,zoom:t==='活潑'?3:1,flip:t==='活潑'?1.5:0.8,chase:t==='活潑'?1.5:0.8,jump:t==='活潑'?2:1,stretch:t==='愛睡'?3:1,roll:t==='黏人'?2:0.6,stare:t==='貪吃'?2:0.5}}
function pickAct(p){const w=actWeights(p),tot=Object.values(w).reduce((a,b)=>a+b,0);let x=Math.random()*tot;for(const k in w){if((x-=w[k])<0)return k}return 'walk'}
function startAnim(r,type){r.anim={type,t0:performance.now()}}
let HK=0,HKt=0;function homeK(){const n=performance.now();if(n-HKt>1000||!HK){HKt=n;HK=(home&&home.fac?home.fl:$('#home')).clientHeight/RH}return HK}   // v3.94：不要每一格都量畫面高度（會逼瀏覽器重排版）
function placePet(r){
  if(!r.el)return;const p=pet(r.id);if(!p)return;
  if(r.sleep===undefined||Math.random()<0.01){const s=home.fac?null:sleepState(p);const was=r.sleep;r.sleep=s;
    if(was&&!s){r.x=r.tent.x+40;r.y=r.tent.y+20;startAnim(r,'pop');r.pz={k:'stretch',u:performance.now()+2600};r.state='idle';r.until=performance.now()+1200}}
  const asleep=!!r.sleep;if(r.el._as!==asleep||(r.tentEl&&r.tentEl._as!==asleep)){r.el._as=asleep;if(r.tentEl)r.tentEl._as=asleep;r.el.style.display=asleep?'none':'';if(r.tentEl)r.tentEl.style.display=asleep?'':'none'}
  const pc=poseOf(p);
  if(r.tentEl){const te=r.tentEl,on=!!pc;if(te._hp!==on||te._pu!==pc||(on&&te._wn!==pc.wn)){te._hp=on;te._pu=pc;te._wn=pc&&pc.wn;te.classList.toggle('hp',on);let si=te.querySelector('img.tsp');if(on&&!si){si=document.createElement('img');si.className='tsp';si.alt='';te.appendChild(si)}if(on){si.src=pc.u.sleep;si.style.width=(215/230*Math.sqrt(1.1/Math.min(1.8,Math.max(.6,pc.ar.stand)))*pc.w.sleep*100).toFixed(1)+'%'}{const ow=te.querySelector('.tspw');if(ow)ow.remove();if(on&&pc.wa&&pc.wa.sleep){const h=poseWearHTML(pc,p,'sleep');if(h){const d=document.createElement('div');d.className='tspw';d.style.width=si.style.width;d.style.aspectRatio=pc.r[4][2]+'/'+pc.r[4][3];d.innerHTML=h;te.appendChild(d)}}}}}
  if(asleep){const lb=$('#tl_'+r.id),tx=`${p.name}・${r.sleep.label} ${r.sleep.icon}`;if(lb&&lb.textContent!==tx)lb.textContent=tx;const ts=(r.hs||1)<0.995?`scale(${r.hs})`:'';if(r.tentEl&&r.tentEl._ts!==ts){r.tentEl._ts=ts;r.tentEl.style.transform=ts}return}
  const bd0=r._bd&&r._bd.isConnected?r._bd:(r._bd=r.el.querySelector('.body'));let pk=null;
  if(pc){pk=hPoseKey(r,performance.now());if(r._pk2!==pk||r._pu!==pc||r._wn!==pc.wn){r._pk2=pk;r._pu=pc;r._wn=pc.wn;if(bd0)poseSkin(bd0,pc,pk,bd0.querySelector(':scope>img'))}}else if(r._pu){r._pu=null;r._pk2=null;const im=bd0&&bd0.querySelector(':scope>img'),we=bd0&&bd0.querySelector(':scope>.wear');if(im)im.src=petBody(p);if(we)we.style.cssText=''}
  const ar0=pc?pc.ar.stand:(r.ar||1.1),arK=pc?pc.ar[pk]:(r.ar||1),hs=r.keepS!=null?r.keepS:(r.hs||1),s=petScale(r.y)*hs,w=215*s*Math.sqrt(1.1/Math.min(1.8,Math.max(.6,ar0)))*(pc?pc.w[pk]||1:1);   // v2.58：照面積算，瘦高、寬扁的照片看起來一樣大
  {const ry=r.bx?hBxY(r,w*arK):r.y-(r.yo||0),L=((r.x-w/2)/HPW*100).toFixed(2)+'%',T=((ry-w*arK)/RH*100).toFixed(2)+'%',W=(w/HPW*100).toFixed(2)+'%',Z=''+(r.bx?Math.round(r.bx.t.y)-301:Math.round(r.y)),key=L+T+W+Z;if(r.el._pk!==key){r.el._pk=key;Object.assign(r.el.style,{left:L,top:T,width:W,zIndex:Z})}}   // v3.94：值沒變就不寫，手機才不會每一格都重畫
  let dy=r.state==='walk'?-Math.abs(Math.sin(r.hop))*(r.fast?20:14)*s:0,dx=0,sq=r.state==='happy'?1+Math.sin(r.hop*2)*0.06:1,sx=1,rot=r.fast?r.facing*8:0;
  let ctr=0;if(r.anim){const A=ACTS[r.anim.type],t=(performance.now()-r.anim.t0)/A.dur;if(t>=1)r.anim=null;else{const o=A.f(t);dy+=(o.dy||0)*s;dx+=(o.dx||0)*s;rot+=(o.rot||0)*r.facing;if(o.sq)sq=o.sq;if(o.sx)sx=o.sx;if(o.c)ctr=1}}
  if(pc){rot=0;sq=1;if(!(r.anim&&r.anim.type==='spin'))sx=1;ctr=0;if(r.state==='walk')dy*=.35}
  const k=homeK(),bd=r._bd&&r._bd.isConnected?r._bd:(r._bd=r.el.querySelector('.body')),to=ctr?'50% 50%':'',tf=`translate(${(dx*k).toFixed(1)}px,${(dy*k).toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scaleX(${(r.facing*sq*sx).toFixed(3)}) scaleY(${(2-sq).toFixed(3)})`;
  if(bd._to!==to){bd._to=to;bd.style.transformOrigin=to}if(bd._tf!==tf){bd._tf=tf;bd.style.transform=tf}
  if(bd._car)carryPos(bd,p,pk||'stand');if(r.bx)bxClip(r.el,r.bx.el,r.bx.tail,r.facing>0)   // v8.08
}
// v7.73：一般的家活潑版用哪一張動作
const HPOSE={flip:'jump',jump:'jump',pop:'jump',dodge:'jump',chase:'play',roll:'play',wiggle:'play',scr:'stretch',stretch:'stretch',droop:'lie',stomp:'stand'};
function hPoseKey(r,now){if(r.state!==r._ps){r._ps=r.state;r.i0=now;r.rk=null;r.wa=Math.random()<.2}if(r.hdrag)return 'stand';const z=r.pz;if(z&&z.u>now)return z.k;
  if(r.anim&&HPOSE[r.anim.type])return HPOSE[r.anim.type];if(r.state==='walk')return Math.floor(now/(r.fast?130:220))%2?'stand':'walk';if(r.ask)return 'sit';
  if(r.state==='idle'&&now-r.i0>2200){if(!r.rk){const x=r._pu&&r._pu.x,q=Math.random();r.rk=!x?(q<.5?'sit':'lie'):q<.3?'sit':q<.55?'lie':q<.72?'belly':q<.84?'groom':q<.92?'happy':'stand'}return r.rk}return 'stand'}
function tick(now){
  if(!home)return;if(home.fac&&!home.fl.isConnected)return facEnd();if(!fgDue(now,'h')){raf=IDLE?idleRaf(tick,()=>raf,v=>raf=v):requestAnimationFrame(tick);return}const dt=Math.min(0.08,(now-last)/1000);last=now;if(++RWN%3===0)resWalkTick();   // v8.50：跟著省電節拍（每秒 20 格）
  if(!(home.fac&&FDE))home.pets.forEach(r=>{if(!r.el)return;const p=pet(r.id);if(!p)return;
    if(r.sleep){placePet(r);return}
    if(r.hdrag){placePet(r);return}
    if(placing){if(!r.aside){const G=gG(),A=home.pets.filter(x=>x.el&&!x.sleep),i=A.indexOf(r),y=G.y0+4;r.aside=1;r.goal=null;r.fast=true;r.legs=1;r.tx=gX(y,(i+.5)/Math.max(1,A.length));r.ty=y;r.state='walk';if(i===0)setTimeout(()=>petSay(r,null,'借過借過～'),150)}if(r.state==='idle'){r.until=now+600;placePet(r);return}}else if(r.aside){r.aside=0;if(r.state==='idle')r.until=now+400+Math.random()*1200}
    if(r.state==='idle'&&now>r.until&&!r.anim){
      const hungry=!r.guest&&isHungry(p)&&!home.bowl;
      if(r.angry&&Math.random()<0.3){startAnim(r,'stomp');r.until=now+2600;fx('💢',r.x+30,r.y-190*petScale(r.y));if(Math.random()<0.6)petSay(r,null,['哼！','哼！不理你','生氣氣💢'][Math.floor(Math.random()*3)]);placePet(r);return}
      if(hIdle(r,p,now)){placePet(r);return}
      if(hScr(r,p,now)){placePet(r);return}
      if(home.fac&&facIdle(r,p,now)){placePet(r);return}
      if(hToyThink(r,p,now)){placePet(r);return}   // v8.08：自己玩玩具
      if(Math.random()<.1){startAnim(r,'spin');r.until=now+ACTS.spin.dur+800+Math.random()*1200;if(Math.random()<.35)petSay(r,null,hpick(['轉圈圈～','咻咻咻！','看我轉！','嘿嘿～']));placePet(r);return}   // v8.07：偶爾原地翻來翻去彈跳（10%）
      const a=hungry&&Math.random()<0.6?'stare':pickAct(p);
      if(a==='walk'||a==='zoom'){r.fast=a==='zoom';r.legs=a==='zoom'?3+Math.floor(Math.random()*3):1;xtPt(r);r.state='walk'}
      else if(a==='play'&&hSocial(r,p,now)){}
      else if(a==='play'){const others=home.pets.filter(x=>x!==r&&x.el&&!x.sleep);const o=others[Math.floor(Math.random()*others.length)];if(o){r.tgt=o;r.tx=o.x+(o.x>r.x?-90:90);r.ty=o.y;r.state='walk';r.goal='play';r.fast=Math.random()<0.5}else r.until=now+800}
      else if(a==='toy'){const T=hToys();const t=T[Math.floor(Math.random()*T.length)];if(t){r.tx=t.x+(Math.random()<0.5?-60:60);r.ty=t.y;r.state='walk';r.goal='toy'}else{r.until=now+1000}}
      else if(a==='stare'){r.tx=BOWL.x+(Math.random()<0.5?-80:80);r.ty=BOWL.y-20;r.state='walk';r.goal='stare'}
      else{startAnim(r,a);r.until=now+ACTS[a].dur+800+Math.random()*1500}
    }
    if(r.state==='happy'&&now>r.until){r.state='idle';r.until=now+800}
    if(r.state==='walk'){const dx=r.tx-r.x,dy=r.ty-r.y,dist=Math.hypot(dx,dy),sp=(r.fast?330:110)*dt;if(Math.abs(dx)>2)r.facing=dx>0?1:-1;
      if(dist<=sp){r.x=r.tx;r.y=r.ty;
        if(r.goal==='eat'){r.goal=null;r.state='happy';r.until=now+2200;fx('❤️',r.x,r.y-160*petScale(r.y));sfx('eat');
          if(r.revive){r.revive=false;r.keepS=null;petLook(r);fx('💨',r.x,r.y-90*petScale(r.y));if(r.el){r.el.classList.add('revive');setTimeout(()=>r.el&&r.el.classList.remove('revive'),1800)}startAnim(r,'pop');setTimeout(()=>petSay(r,null,'活過來了！'),700)}
          else setTimeout(()=>petSay(r,'full'),1200);setTimeout(()=>fx('💕',r.x+30,r.y-170*petScale(r.y)),400)}
        else if(r.goal==='bath'){r.goal=null;r.fast=false;bathIn(r)}
        else if(r.goal==='fn'){r.goal=null;r.fast=false;r.state='idle';r.until=now+1500+Math.random()*1500;const f=r.gfn;r.gfn=null;if(f)f(now)}
        else if(r.goal==='welcome'){r.goal=null;startAnim(r,'jump');r.state='idle';r.until=now+1500;fx('👋',r.x,r.y-170*petScale(r.y))}
        else if(r.goal==='play'){r.goal=null;r.fast=false;const o=r.tgt;r.facing=o&&o.x>r.x?1:-1;startAnim(r,'jump');r.state='idle';r.until=now+1800;if(o&&!o.sleep&&o.state!=='walk'){o.facing=-r.facing;startAnim(o,'jump');o.until=now+1800}fx('🎵',(r.x+(o?o.x:r.x))/2,r.y-180*petScale(r.y))}
        else if(r.goal==='toy'){r.goal=null;startAnim(r,Math.random()<0.5?'roll':'wiggle');r.state='idle';r.until=now+2200;const T=hToys().slice().sort((a,b)=>Math.hypot(a.x-r.x,a.y-r.y)-Math.hypot(b.x-r.x,b.y-r.y))[0];if(T)fx((ITEMS[T.item]||{}).emo||'✨',T.x,T.y-50)}
        else if(r.goal==='stare'){r.goal=null;r.facing=BOWL.x>r.x?1:-1;startAnim(r,'wiggle');r.state='idle';r.until=now+2500;fx('🍖？',r.x,r.y-170*petScale(r.y));if(Math.random()<0.5)setTimeout(()=>petSay(r,null,'肚子咕嚕～'),900)}
        else if(r.fast&&--r.legs>0){xtPt(r)}
        else{r.fast=false;r.state='idle';r.until=now+1500+Math.random()*3500}}
      else{r.x+=dx/dist*sp;r.y+=dy/dist*sp;r.hop+=dt*(r.fast?18:11)}}
    if(r.state==='happy')r.hop+=dt*9;placePet(r)});
  raf=requestAnimationFrame(tick);
}
const FXEMO={'💦':'sweat','💞':'hearts','💢':'mad','❗':'excl','❓':'q','💗':'heart'};   // v7.72：島主畫的表情貼紙
const FXIMG={'💕':'heart','❤️':'heart','💖':'heart','✨':'star','🎉':'firework','🍖？':'question','🎵':'notes','💤':'z'};
function fx(ch,x,y){const el=document.createElement('div');el.className='fx';if(FXEMO[ch])el.innerHTML=`<img class="emo" src="assets/mh/emo_${FXEMO[ch]}.webp" alt="">`;else if(FXIMG[ch])el.innerHTML=`<img src="assets/fx/fx_${FXIMG[ch]}.webp" alt="" onerror="this.replaceWith('${ch}')">`;else el.textContent=ch;Object.assign(el.style,hp(x,y));flEl().appendChild(el);setTimeout(()=>el.remove(),1400)}
