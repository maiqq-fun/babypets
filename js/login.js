// 毛很多｜第一次打開、新手圖卡、登入與加入毛很多、蓋房子
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 第一次打開 =================
let PENDING_INVITE='';
const isGuest=()=>{try{return localStorage.getItem('mhd_guest')==='1'}catch(e){return false}};
function setGuest(on){try{on?localStorage.setItem('mhd_guest','1'):localStorage.removeItem('mhd_guest')}catch(e){}updGuestBar()}
function onboarding(){if(ONLINE)return introCards('start',(()=>{try{return !!localStorage.getItem('mhd_intro')}catch(e){return false}})());onboardingOld()}
// ================= v1.83 新手圖卡、加入現有家庭（點自己＋換機碼）、iPhone 加入主畫面 =================
const INTRO_SL=[   // v8.16：島民指南重做（島主：講細一點、不要像廣告、說明每個公共空間、不要怪怪斷行 → 一行一件事）
  {art:`<img src="assets/isle5/B_day.webp" alt="" style="width:66%;height:92%;object-fit:cover;object-position:center 45%;border-radius:26px;top:0"><img src="assets/ui/logo.webp" alt="" style="width:56%;bottom:-2%">`,h:'歡迎來到毛很多島',L:[['這是哪裡','大家一起養毛孩的小島，每一間房子都住著真的島民和他們的毛孩。'],['怎麼開始','認領一間空房子，把家裡的毛孩搬上島，就能照顧牠、佈置家。'],['島上有什麼','你的家、別人的家，還有六個公共空間：毛二街、毛毛商店、島民中心、玩個毛、毛宅裝潢、毛毛公園。'],['想再看一次','到島民中心按「島民指南」。']]},
  {art:`<img src="assets/npcpet/s1_1.webp" alt="" style="width:40%;left:8%;bottom:4%"><img src="assets/npcpet/s1_2.webp" alt="" style="width:40%;right:6%;bottom:4%"><img src="assets/bath/bub_1.webp" alt="" style="width:20%;top:4%;left:40%">`,h:'照顧毛孩',L:[['餵飯','按「餵飯」，碗會裝滿，毛孩餓了會自己去吃。'],['摸摸','點毛孩就是摸摸，常常摸感情會變好，感情升級有謝禮。'],['打掃','家裡有便便時按「打掃」清乾淨。'],['洗澡','毛孩偶爾會弄髒，家裡擺浴缸幫牠洗，或用乾洗噴霧，洗完有金幣。'],['換衣服','點毛孩打開衣櫃，帽子、領結的位置可以自己調。']]},
  {art:`<img src="assets/isle5/ha03.webp" alt="" style="width:46%;left:6%;bottom:4%"><img src="assets/item/z4_01.webp" alt="" style="width:26%;right:10%;top:8%">`,h:'你的家',L:[['佈置','家人按下面的「佈置」，把背包裡的東西擺出來，可以拖、放大縮小。'],['民宿','蓋好民宿後，旅客會來住、付房租，擺的東西越多房租越高。'],['農田','種種子、澆水、收成，收成的菜賣給菜叔。'],['豪宅','條件達到就能升級成豪宅，可以蓋到三樓、自己隔間。條件在毛宅裝潢的「申請擴建」看得到。']]},
  {art:`<img src="assets/center/debby_stand.webp" alt="" style="width:30%;left:12%;bottom:2%"><img src="assets/icon/tasks.webp?v=622" alt="" style="width:24%;right:14%;top:10%">`,h:'島民中心',L:[['旅客委託','島民拜託你的事：找人、找失物、跑腿、送東西，做完有謝禮、加好感。'],['旅客圖鑑','看你認識的島民和好感，好感越高，送的禮物越好。'],['毛孩圖鑑','島上每一家的家長和毛孩都在這裡。'],['島民指南','就是現在這份說明。'],['島主信箱','回報問題、遊戲許願、想說的話，都可以寫給島主。'],['徵才','毛孩可以去打工賺薪水，每個公共空間都有徵才。']]},
  {art:`<img src="assets/shop2/npc_pclerk_stand.webp" alt="" style="width:28%;left:14%;bottom:2%"><img src="assets/item/cookie.webp" alt="" style="width:24%;right:14%;top:12%">`,h:'毛毛商店',L:[['毛孩專區','零食、服飾、玩具、睡窩、貓跳台，毛孩用的都在這裡。'],['生活百貨','家具、燈、掛畫、植物，買了放進背包，回家佈置。'],['鎖頭','有鎖頭的是豪宅限定，升級成豪宅才能用。'],['聖誕樹掛飾','家裡有聖誕樹才看得到，買掛飾裝飾聖誕樹。']]},
  {art:`<img src="assets/shop2/shop_blindbox.webp" alt="" style="width:34%;left:8%;bottom:4%"><img src="assets/shop2/npc_veg_stand.webp" alt="" style="width:26%;right:12%;bottom:2%">`,h:'毛二街',L:[['二手選物','大家賣掉的東西，價錢比較便宜。'],['特價出清','每天換一批，價錢是二手價的四分之一。'],['抽盲盒','抽公仔，有機會抽到隱藏版。'],['公仔交換','跟其他島民交換重複的公仔。'],['公仔寄賣','把公仔放上去，自己定價賣給別人。'],['賣菜','收成的菜賣給菜叔，菜叔每天也有一個小任務。']]},
  {art:`<img src="assets/shop2/npc_dclerk_stand.webp" alt="" style="width:28%;left:14%;bottom:2%"><img src="assets/icon/palette.webp?v=622" alt="" style="width:24%;right:14%;top:10%">`,h:'毛宅裝潢',L:[['裝監視器','一次 🪙3000、永久有效，小偷一來就當場被抓。'],['申請擴建','蓋農田、民宿、第二間民宿，或升級成豪宅。'],['客製化','把想要的房間告訴島主，幫你訂做。'],['訂購裝潢','一般房屋買房間場景、民宿和展示間背景；豪宅買門和窗戶。'],['許願','想要什麼新東西，寫信跟島主說。']]},
  {art:`<img src="assets/arcade/arc_mole.webp" alt="" style="width:30%;left:6%;bottom:2%"><img src="assets/arcade/arc_dance.webp" alt="" style="width:30%;left:35%;bottom:6%"><img src="assets/arcade/arc_pusher.webp" alt="" style="width:28%;right:6%;bottom:2%">`,h:'玩個毛',L:[['六台遊戲','彈珠台、毛起來吃、舞池尋寶、整貨王、打地鼠、推金幣，一局要付金幣。'],['獎品','分數越高，送的零食、玩具或金幣越好。'],['排行榜','每週一結算，每個遊戲前三名有金幣獎金。'],['今日挑戰','每天指定一個遊戲，一局達到目標就送一隻盲盒公仔。']]},
  {art:`<img src="assets/park/park_map.webp" alt="" style="width:62%;height:88%;object-fit:cover;object-position:20% 30%;border-radius:22px;top:4%"><img src="assets/park/an_duck_walk.webp" alt="" style="width:20%;right:12%;bottom:6%">`,h:'毛毛公園',L:[['找東西','每隔幾小時會冒出要找的東西，清單在右下角。'],['解鎖區域','找到夠多就會打開新的一區。'],['散步','島民、小動物和大家的毛孩都在公園散步。']]},
  {art:`<img src="assets/npcpet/s1_3.webp" alt="" style="width:40%;left:8%;bottom:4%"><img src="assets/icon/leash.webp?v=622" alt="" style="width:22%;right:14%;top:10%">`,h:'遛遛和打工',L:[['遛遛','在別人家或公共空間按「遛遛」，帶自己的毛孩過去玩 30 分鐘，大家都看得到。'],['打工','在「徵才」投履歷，錄取後時間到毛孩會自己去上班，下班把薪水帶回家。'],['打工地點','毛二街、毛毛公園、玩個毛、島民中心、毛毛商店、毛宅裝潢。']]},
  {art:`<img src="assets/thief/thief_w1.webp" alt="" style="width:44%;left:4%;bottom:4%"><img src="assets/pet/pet_cam.webp" alt="" style="width:22%;right:14%;top:2%"><img src="assets/npc/r19_stand.webp" alt="" style="width:26%;right:6%;bottom:4%">`,h:'小偷和扒手',L:[['玩具小偷','看到小偷就點牠報警，幫別人抓到有獎金。'],['監視器','裝了監視器，小偷來偷會當場被抓。'],['扒手、詐騙','有些島民其實是扒手，錢被拿走的話，10 分鐘內找到他就能拿回來。']]},
  {art:`<img src="assets/ui/money_bag.webp" alt="" style="width:30%;left:10%;top:10%"><img src="assets/farm/crop_pumpkin_3.webp" alt="" style="width:28%;right:10%;top:12%"><img src="assets/icon/rent.webp?v=622" alt="" style="width:26%;left:37%;bottom:2%">`,h:'賺金幣的方法',L:[['每天簽到','連續簽到有獎勵。'],['民宿房租','旅客住民宿會付租金。'],['種菜','收成賣給菜叔。'],['打工','毛孩上班領薪水。'],['委託','幫島民的忙有謝禮。'],['錢袋','各家常常掉錢袋，看到就點一下。']]}];
function introCards(mode,startLast){const start=mode==='start';try{localStorage.setItem('mhd_intro','1')}catch(e){}
  const last=start?`<div class="islide"><div class="amy"><img src="assets/center/debby_sitc.webp" alt=""><div class="obub">準備好了嗎？<br>你想怎麼開始呢～</div></div>
      <div class="ichoices"><button class="ibtn pri" id="ojoin"><img src="assets/icon/mail.webp?v=622" alt=""><span>加入毛很多<small>我是新玩家：有島主推薦碼，或家庭鑰匙碼</small></span></button>
        <button class="ibtn" id="obuild"><img src="assets/icon/deco.webp?v=622" alt=""><span>登入毛很多<small>我已經有帳號：選家庭、打 PIN 碼</small></span></button>
        <button class="ibtn" id="oguest"><img src="assets/npc/r62_stand.webp" alt=""><span>我是遊客（先逛逛）<small>先看看大家的毛孩，之後再決定</small></span></button></div>
      </div>`:'';
  openModal(`<div class="intro"><button class="iskip" id="iskip">略過</button><div class="itrack" id="itrack">${INTRO_SL.map(x=>`<div class="islide${x.L?' il':''}"><div class="iart"><div class="iblob"></div>${x.art}</div><h2>${x.h}</h2>${x.L?`<ul class="ilist">${x.L.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`:`<p>${x.p}</p>`}</div>`).join('')}${last}</div>
    <div class="idots" id="idots"></div><button class="ibtn pri" id="inext">下一頁</button></div>`,true);
  const T=$('#itrack'),N=T.children.length,cur=()=>Math.round(T.scrollLeft/T.clientWidth),D=$('#idots');D.innerHTML='<i></i>'.repeat(N);
  const upd=()=>{const i=cur(),end=i===N-1;[...D.children].forEach((d,k)=>d.classList.toggle('on',k===i));$('#inext').textContent=end?(start?'':'知道了！'):i===N-2&&start?'開始吧！':'下一頁';$('#inext').style.display=end&&start?'none':'';$('#iskip').style.visibility=end?'hidden':'visible'};
  T.addEventListener('scroll',()=>requestAnimationFrame(upd));upd();
  $('#inext').onclick=()=>{if(cur()===N-1)return closeModal();T.scrollTo({left:(cur()+1)*T.clientWidth,behavior:'smooth'})};
  $('#iskip').onclick=()=>{if(!start)return closeModal();T.scrollTo({left:(N-1)*T.clientWidth,behavior:'smooth'})};
  if(startLast)setTimeout(()=>{T.scrollLeft=(N-1)*T.clientWidth;upd()},30);
  if(start){$('#ojoin').onclick=joinStart;$('#obuild').onclick=()=>loginFlow();
    $('#oguest').onclick=()=>{setGuest(true);closeModal();renderIsland();toast('參觀中，想加入隨時點上面的「🔒 參觀中」')}}}

// ================= v2.35 登入毛很多（家庭＋PIN 碼）・加入毛很多（島主推薦碼／家庭鑰匙碼） =================
const KEY_CH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function randKey(){let k='';do{k='';for(let i=0;i<6;i++)k+=KEY_CH[Math.floor(Math.random()*KEY_CH.length)]}while(!(/[A-Z]/.test(k)&&/[0-9]/.test(k)));return k}
const randPin=()=>String(1000+Math.floor(Math.random()*9000));
const normKey=v=>String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const keyValid=k=>/^[A-Z0-9]{6}$/.test(k)&&/[A-Z]/.test(k)&&/[0-9]/.test(k);
const famSel=(id,hid)=>`<select id="${id}">${DB.houses.filter(h=>!isSpecialH(h)).sort((a,b)=>a.name.localeCompare(b.name,'zh-Hant')).map(h=>`<option value="${h.id}" ${h.id===hid?'selected':''}>${esc(h.name)}</option>`).join('')}</select>`;
// 🔑 登入毛很多
function loginFlow(hid){
  openModal(`<h3>🔑 登入毛很多</h3><p class="lead">選你的家，點自己的名字，再打你的 PIN 碼</p>
    ${fld('lh','我的家',famSel('lh',hid))}<div class="fmlist" id="lml"></div>
    <div class="row2"><button id="lback">返回</button></div><p class="lead" style="font-size:12px;text-align:center">忘記 PIN 碼的話問島主・<button class="ilink" id="lold">用以前的轉移碼登入</button></p>`,true);
  const draw=()=>{const h=house($('#lh').value),L=h?membersOf(h.id):[];$('#lml').innerHTML=L.length?L.map(m=>`<button data-lm="${m.id}"><span><b>${esc(m.nick)}</b><small>Lv${lvOf?lvOf(m.id):''}</small></span></button>`).join(''):'<p class="lead">這家還沒有家人</p>';
    $('#lml').querySelectorAll('[data-lm]').forEach(b=>b.onclick=()=>pinLogin(h,L.find(m=>m.id===b.dataset.lm),()=>loginFlow(h.id)))};
  $('#lh').onchange=draw;draw();$('#lback').onclick=onboarding;$('#lold').onclick=recoverSheet}
function pinLogin(h,m,back){
  openModal(`<h3>🔢 你是「${esc(m.nick)}」嗎？</h3><p class="lead">輸入 ${esc(m.nick)} 的 4 位數 PIN 碼<br><small>在舊手機的「👤 我的設定」可以看到；忘記的話問島主</small></p>
    ${fld('pin','PIN 碼','<input id="pin" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off" placeholder="4 個數字" style="font-size:22px;letter-spacing:.3em;text-align:center">')}
    <div class="err" id="pinerr"></div><div class="row2"><button id="pinb">返回</button><button class="primary" id="pinok">登入</button></div>`,true);
  $('#pinb').onclick=back;setTimeout(()=>$('#pin')?.focus(),60);$('#pin').onkeydown=e=>{if(e.key==='Enter')$('#pinok').click()};
  $('#pinok').onclick=async e=>{const v=$('#pin').value.trim();if(!/^\d{4}$/.test(v))return $('#pinerr').textContent='PIN 碼是 4 個數字';const b=e.currentTarget;b.disabled=true;
    let r;try{r=await call('loginPin',{houseId:h.id,targetId:m.id,pin:v})}catch(x){$('#pinerr').textContent=x.message;b.disabled=false;return}
    const p=r.player;DB.me={id:p.id,nick:p.nick,houseId:p.houseId||null,pw:r.pw||'',code:p.code,pin:p.pin};
    if(p.game&&typeof p.game==='object')DB.game=fixGame(Object.assign({},p.game));
    DB.gameSynced=true;setGuest(false);try{localStorage.setItem(OKEY+'_g','1')}catch(x){}save();closeModal();updTix();toast(`歡迎回來，${p.nick}！🎉`);await sync(true);renderIsland();if(p.houseId)openHome(p.houseId)}}
// 🏠 加入毛很多
function joinStart(){
  openModal(`<h3>🏠 加入毛很多</h3><p class="lead">你是怎麼來的呢？</p>
    <div class="big3"><button id="js1"><span class="e">🎟️</span><span>我有島主推薦碼<small>自己蓋一棟新房子</small></span></button>
      <button id="js2"><span class="e">🔑</span><span>我有家庭鑰匙碼<small>家人已經在島上，跟他們住一起</small></span></button></div>
    <div class="row2"><button id="jsb">返回</button></div>`,true);
  $('#js1').onclick=inviteStep;$('#js2').onclick=()=>keyJoinFlow();$('#jsb').onclick=onboarding}
function keyJoinFlow(hid){
  openModal(`<h3>🔑 我有家庭鑰匙碼</h3><p class="lead">選家人的家，輸入家人給你的 6 碼鑰匙碼</p>
    ${fld('kh','哪一個家？',famSel('kh',hid))}
    ${fld('kk','家庭鑰匙碼','<input id="kk" maxlength="6" autocapitalize="characters" autocomplete="off" placeholder="例如：MAO8K2" style="font-size:20px;letter-spacing:.2em;text-align:center">','6 個英文或數字，家人在「👤 我的設定」看得到')}
    <div class="err" id="kerr"></div><div class="row2"><button id="kb">返回</button><button class="primary" id="kok">下一步</button></div>`,true);
  const ip=$('#kk');ip.oninput=()=>{ip.value=normKey(ip.value);$('#kerr').textContent=''};$('#kb').onclick=joinStart;
  $('#kok').onclick=async()=>{const h=house($('#kh').value),k=normKey(ip.value);if(k.length!==6)return $('#kerr').textContent='鑰匙碼是 6 個英文或數字';
    let r;try{r=await call('keyCheck',{houseId:h.id,key:k})}catch(e){$('#kerr').textContent=e.message;return}keyPick(h,k,r.members||[])}}
function keyPick(h,k,list){
  openModal(`<h3>🏠 「${esc(h.name)}」的家人</h3><p class="lead">以前就住這裡的話，點自己的名字用 PIN 碼回家</p>
    <div class="fmlist">${list.length?list.map(m=>`<button data-m="${m.id}"><span><b>${esc(m.nick)}</b><small>Lv${m.lv}・${m.on?ago(m.on):'很久沒上線'}</small></span></button>`).join(''):'<p class="lead">這家還沒有其他家人</p>'}</div>
    ${list.length<MAX_MEMBERS?'<div class="row2"><button class="primary" id="fmnew">＋ 我是新的家人</button></div>':'<p class="lead">這家已經滿 '+MAX_MEMBERS+' 個家人了</p>'}<div class="row2"><button id="fmback">返回</button></div>`,true);
  $('#fmback').onclick=()=>keyJoinFlow(h.id);
  $('#sheet').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>pinLogin(h,list.find(m=>m.id===b.dataset.m),()=>keyPick(h,k,list)));
  if($('#fmnew'))$('#fmnew').onclick=()=>nameStep(async()=>{let r;try{r=await call('keyJoin',{playerId:DB.me.id,houseId:h.id,key:k})}catch(e){toast(e.message);return}
      DB.me.houseId=h.id;DB.me.pw=r.pw;DB.famOk=true;save();toast(`歡迎回家！你現在是「${h.name}」的家人`);await sync(true);updGuestBar();openHome(h.id)},()=>keyPick(h,k,list),
    n=>{const same=list.find(m=>m.nick===n);if(same){$('#nerr').innerHTML=`這家已經有「${esc(n)}」了，<button class="ilink" id="nsame">我就是 ${esc(n)}</button>`;$('#nsame').onclick=()=>pinLogin(h,same,()=>keyPick(h,k,list));return false}return true})}
// 😊 改 PIN 碼、家庭鑰匙碼
function pinSheet(){openModal(`<h3>🔢 改我的 PIN 碼</h3><p class="lead">換手機、被登出時，選家庭＋點自己名字＋打這組就能登入</p>
    ${fld('np','新的 PIN 碼',`<input id="np" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off" value="${esc(DB.me.pin||'')}" style="font-size:22px;letter-spacing:.3em;text-align:center">`,'4 個數字')}<div class="err" id="nperr"></div>
    <div class="row2"><button data-close>取消</button><button class="primary" id="npok">儲存</button></div>`);
  $('#npok').onclick=async()=>{const v=$('#np').value.trim();if(!/^\d{4}$/.test(v))return $('#nperr').textContent='PIN 碼是 4 個數字';
    try{const r=await call('setPin',{playerId:DB.me.id,pin:v});DB.me.pin=r.pin;save();closeModal();toast('PIN 碼改好了 🔢')}catch(e){$('#nperr').textContent=e.message}}}
function keySheet(){const h=myHouse();if(!h)return;openModal(`<h3>🔑 改家庭鑰匙碼</h3><p class="lead">新家人加入、舊家人回家時要打這組。改了之後，已經在家裡的家人不會被登出</p>
    ${fld('nk','新的家庭鑰匙碼',`<input id="nk" maxlength="6" autocapitalize="characters" autocomplete="off" value="${esc(h.key||'')}" style="font-size:20px;letter-spacing:.2em;text-align:center">`,'6 個英文或數字，英文和數字都要有')}<div class="err" id="nkerr"></div>
    <div class="row2"><button data-close>取消</button><button class="primary" id="nkok">儲存</button></div>`);
  const ip=$('#nk');ip.oninput=()=>{ip.value=normKey(ip.value);$('#nkerr').textContent=''};
  $('#nkok').onclick=async()=>{const k=normKey(ip.value);if(!keyValid(k))return $('#nkerr').textContent='要 6 個英文或數字，英文和數字都要有';
    try{const r=await call('setKey',Object.assign(cred(),{key:k}));h.key=r.key;closeModal();toast('家庭鑰匙碼改好了 🔑')}catch(e){$('#nkerr').textContent=e.message}}}
// 加入現有家庭：打對家庭密碼 → 列出家人 → 點自己＋換機碼，或「我是新的家人」
function famPick(h,pw,list){
  const recent=m=>m.on&&Date.now()-m.on<864e5;
  openModal(`<h3>🏠 「${esc(h.name)}」的家人</h3><p class="lead">哪一個是你？點自己的名字，用換機碼接回原本的帳號</p>
    <div class="fmlist">${list.length?list.map(m=>`<button data-m="${m.id}"><span><b>${esc(m.nick)}</b><small>Lv${m.lv}・${m.on?ago(m.on):'很久沒上線'}</small></span>${recent(m)?'<em>是你嗎？</em>':''}</button>`).join(''):'<p class="lead">這家還沒有其他家人</p>'}</div>
    ${list.length<MAX_MEMBERS?'<div class="row2"><button id="fmnew">＋ 我是新的家人</button></div>':'<p class="lead">這家已經滿 '+MAX_MEMBERS+' 個家人了</p>'}<div class="row2"><button id="fmback">返回</button></div>`,true);
  $('#fmback').onclick=()=>joinFlow(h.id);
  $('#sheet').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>pinStep(h,pw,list.find(m=>m.id===b.dataset.m),list));
  let warned=false;
  if($('#fmnew'))$('#fmnew').onclick=()=>nameStep(async()=>{try{await call('joinHouse',{playerId:DB.me.id,houseId:h.id,pw})}catch(e){toast(e.message);return}
      DB.me.houseId=h.id;DB.me.pw=pw;DB.famOk=true;save();toast(`歡迎回家！你現在是「${h.name}」的家人`);await sync(true);updGuestBar();openHome(h.id)},()=>famPick(h,pw,list),
    n=>{const same=list.find(m=>m.nick===n);
      if(same){$('#nerr').innerHTML=`這家已經有「${esc(n)}」了，<button class="ilink" id="nsame">我就是 ${esc(n)}</button>`;$('#nsame').onclick=()=>pinStep(h,pw,same,list);return false}
      if(list.length&&!warned){warned=true;$('#nerr').innerHTML=`你確定不是 ${list.map(m=>'「'+esc(m.nick)+'」').join('、')} 嗎？<br>如果你剛剛是在網頁玩，請按「返回」點自己的名字。<br>確定是新的家人，就再按一次「下一步」`;return false}
      return true})}
function pinStep(h,pw,m,list){
  openModal(`<h3>🔢 你是「${esc(m.nick)}」嗎？</h3><p class="lead">輸入 ${esc(m.nick)} 的 4 位數換機碼<br><small>在舊手機（或網頁版）的「👤 我的設定」可以看到；忘記的話請島主幫忙</small></p>
    ${fld('pin','換機碼','<input id="pin" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off" placeholder="例如：3821" style="font-size:22px;letter-spacing:.3em;text-align:center">')}
    <div class="err" id="pinerr"></div><div class="row2"><button id="pinb">返回</button><button class="primary" id="pinok">接回帳號</button></div>`,true);
  $('#pinb').onclick=()=>famPick(h,pw,list);setTimeout(()=>$('#pin')?.focus(),60);
  $('#pin').onkeydown=e=>{if(e.key==='Enter')$('#pinok').click()};
  $('#pinok').onclick=async e=>{const v=$('#pin').value.trim();if(!/^\d{4}$/.test(v))return $('#pinerr').textContent='換機碼是 4 個數字';const b=e.currentTarget;b.disabled=true;
    let r;try{r=await call('claimMember',{houseId:h.id,pw,targetId:m.id,pin:v})}catch(x){$('#pinerr').textContent=x.message;b.disabled=false;return}
    const p=r.player;DB.me={id:p.id,nick:p.nick,houseId:p.houseId||null,pw:r.pw||pw,code:p.code,pin:p.pin};
    if(p.game&&typeof p.game==='object')DB.game=fixGame(Object.assign({},p.game));
    DB.gameSynced=true;setGuest(false);try{localStorage.setItem(OKEY+'_g','1')}catch(x){}save();closeModal();updTix();toast(`歡迎回來，${p.nick}！🎉`);await sync(true);renderIsland();if(p.houseId)openHome(p.houseId)}}
function onboardingOld(){
  openModal(`<div class="deco"><img src="assets/ui/logo_deco.webp" alt=""><span>歡迎來到毛很多</span></div><p class="lead">${ONLINE?'這是一座私人小島，有島主的邀請碼或家人密碼才能加入':'你想怎麼開始？'}</p>
    <div class="big3">
      <button id="o1"><span class="e">🏠</span><span>${ONLINE?'加入毛很多':'蓋我自己的家'}<small>${ONLINE?'我是新玩家：有島主推薦碼或家庭鑰匙碼':'在島上選一塊空地，替你的毛孩建檔'}</small></span></button>
      <button id="o2"><span class="e">🔑</span><span>${ONLINE?'登入毛很多':'加入家人的家'}<small>${ONLINE?'我已經有帳號：選家庭、打 PIN 碼':'家人已經蓋好房子，一起照顧毛孩'}</small></span></button>
      <button id="o3"><span class="e">👀</span><span>先看看<small>參觀小島和大家的毛孩，不用取名字</small></span></button>
    </div>`,true);
  $('#o1').onclick=ONLINE?joinStart:inviteStep;
  $('#o2').onclick=()=>ONLINE?loginFlow():joinFlow();
  if($('#o4'))$('#o4').onclick=recoverSheet;
  $('#o3').onclick=()=>{setGuest(true);closeModal();renderIsland();toast('參觀中，想加入隨時點上面的「🔒 參觀中」')};
}
function inviteStep(){
  if(!ONLINE)return nameStep(autoHome);
  openModal(`<h3>🏠 蓋一棟房子</h3><p class="lead">輸入島主給你的邀請碼（一組只能用一次）</p>
    ${fld('ivc','島主給的邀請碼',`<input id="ivc" placeholder="例如：MAO-4821" autocapitalize="characters" autocomplete="off" value="${esc(PENDING_INVITE)}">`)}
    <div class="err" id="iverr"></div><div class="row2"><button id="ivb">返回</button><button class="primary" id="ivok">下一步</button></div>`,true);
  $('#ivb').onclick=onboarding;
  $('#ivok').onclick=async()=>{const c=$('#ivc').value.trim();if(!c){$('#iverr').textContent='請輸入邀請碼';return}
    try{await call('checkInvite',{invite:c})}catch(e){$('#iverr').textContent=e.message;return}
    PENDING_INVITE=c;nameStep(autoHome)};
}
function nameStep(next,back,check){
  openModal(`<div class="deco"><img src="assets/ui/logo_deco.webp" alt=""><span>取一個暱稱</span></div><p class="lead">大家在動態和便利貼上會看到這個名字</p>
    ${fld('nick','你的暱稱',`<input id="nick" maxlength="12" placeholder="例如：小麥" value="${esc(DB.me?.nick||'')}">`)}
    ${ONLINE?fld('npin','我的 PIN 碼（4 個數字）',`<input id="npin" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off" placeholder="${nameStep.pp=DB.me?.pin||randPin()}">`,'換手機、被登出時登入用。不打的話就用灰字這組，之後在「👤 我的設定」看得到、也可以改'):''}
    <div class="err" id="nerr"></div><div class="row2"><button id="nback">返回</button><button class="primary" id="nnext">下一步</button></div>`,true);
  $('#nback').onclick=back||onboarding;
  $('#nnext').onclick=async()=>{const n=$('#nick').value.trim();if(!n){$('#nerr').textContent='請先輸入暱稱';return}if(check&&!check(n))return;
    const me={id:DB.me?.id||(uid()+uid()),nick:n,houseId:DB.me?.houseId||null,pw:DB.me?.pw||''};
    const pv=$('#npin')?($('#npin').value.trim()||nameStep.pp):'';if(pv&&!/^\d{4}$/.test(pv)){$('#nerr').textContent='PIN 碼是 4 個數字';return}if(pv)me.pin=pv;
    try{await call('savePlayer',Object.assign({player:{id:me.id,nick:n,game:DB.game}},pv?{pin:pv}:{}))}catch(e){$('#nerr').textContent=e.message;return}
    DB.me=me;save();setGuest(false);closeModal();next()};
  $('#nick').onkeydown=e=>{if(e.key==='Enter')$('#nnext').click()};
  setTimeout(()=>$('#nick')?.focus(),60);
}
function updGuestBar(){let g=$('#guestbar');if(!g){g=document.createElement('button');g.id='guestbar';g.className='noic';g.onclick=()=>onboarding();$('#icol').appendChild(g)}
  const show=ONLINE&&DB.synced&&!myHouse();g.style.display=show?'':'none';g.textContent=DB.me?'🔒 還沒有家・點這裡加入':'🔒 參觀中・點這裡加入'}
function joinFlow(hid){
  const fresh=!DB.me;const mine=myHouse();if(mine){toast(`你已經是「${mine.name}」的家人，要先退出才能加入別的家`);return}
  const list=DB.houses.filter(h=>!isSpecialH(h)).sort((a,b)=>a.name.localeCompare(b.name,'zh-Hant'));
  openModal(`<h3>🔑 加入現有家庭</h3><p class="lead">選你家，輸入家人告訴你的家庭密碼</p>
    ${fld('jh','哪一個家？',`<select id="jh">${list.map(h=>`<option value="${h.id}" ${h.id===hid?'selected':''}>${esc(h.name)}（${membersOf(h.id).length}/${MAX_MEMBERS}）</option>`).join('')}</select>`)}
    ${fld('jp','家庭密碼',`<input id="jp" type="password" autocomplete="off">`,ONLINE?'不知道的話問一下家人':'試做版的示範家庭，密碼都是 1234')}
    <div class="err" id="jerr"></div>
    <div class="row2"><button ${fresh?'id="jback"':'data-close'}>${fresh?'返回':'取消'}</button><button class="primary" id="jok">${fresh?'下一步':'加入'}</button></div>`,fresh);
  if($('#jback'))$('#jback').onclick=onboarding;
  $('#jok').onclick=async()=>{const h=house($('#jh').value),pw=hashPw($('#jp').value);
    if(fresh&&ONLINE){let L;try{L=await call('famMembers',{houseId:h.id,pw})}catch(e){$('#jerr').textContent=e.message;return}
      return famPick(h,pw,L);
      return nameStep(async()=>{try{await call('joinHouse',{playerId:DB.me.id,houseId:h.id,pw})}catch(e){toast(e.message);return}
        DB.me.houseId=h.id;DB.me.pw=pw;DB.famOk=true;save();toast(`歡迎回家！你現在是「${h.name}」的家人`);await sync(true);updGuestBar();openHome(h.id)},()=>joinFlow(h.id))}
    if(fresh)return nameStep(()=>joinFlow(h.id));
    try{await call('joinHouse',{playerId:DB.me.id,houseId:h.id,pw})}catch(e){$('#jerr').textContent=e.message;return}
    DB.me.houseId=h.id;DB.me.pw=pw;DB.famOk=true;const mp=(DB.players||[]).find(x=>x.id===DB.me.id);if(mp)mp.houseId=h.id;else (DB.players=DB.players||[]).push({id:DB.me.id,nick:DB.me.nick,houseId:h.id});save();closeModal();toast(`歡迎回家！你現在是「${h.name}」的家人`);
    if(!$('#home').classList.contains('hidden'))openHome(h.id);else renderIsland();sync(true)};
}

// ================= 蓋房子 =================
// v9.12 島主：新玩家不用選地，自動拿一個空地號蓋家（後端 v138 起 200～299）；在新小島上會住進島主放的空房子（isle5.js emptyIn）
function freeSlot(){const used=new Set(DB.houses.map(h=>+h.slot)),np=new Set();try{Object.values((DB.isle5&&DB.isle5.v)||{}).forEach(o=>{if(o&&+o.np)np.add(+o.np)})}catch(e){}
  const a=Array.from({length:HOME_N},(_,k)=>S3+k).filter(s=>!used.has(s)),b=a.filter(s=>!np.has(s));return (b.length?b:a)[0]||0}
function autoHome(){if(myHouse())return toast('你已經有家了，一個人只能住一間喔');const s=freeSlot();if(!s)return toast('小島上的房子都住滿了，等島主蓋新房子喔');buildFlow(s)}
function buildFlow(slot){
  const B={slot,style:0,name:'',motto:'',room:'basic1'};
  const steps=n=>`<div class="steps">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;
  function s2(){
    openModal(`<h3>🏷️ 幫你的家取名字</h3>${steps(2)}
      ${fld('bn','家的名字',`<input id="bn" maxlength="10" value="${esc(B.name)}" placeholder="例如：麥麥的家">`,'會顯示在島上房子下面，10 個字以內')}
      ${fld('bm','狀態列（可不填）',`<input id="bm" maxlength="20" value="${esc(B.motto)}" placeholder="例如：今天也在掉毛">`)}
      <div class="field"><div class="flabel">家裡的房間</div>${roomPicker('brm',B.room)}</div>
      <div class="err" id="berr"></div>
      <div class="row2"><button id="bb">上一步</button><button class="primary" id="b2">下一步</button></div>`);
    bindRoom('brm',v=>B.room=v);
    $('#bb').onclick=closeModal;
    $('#b2').onclick=()=>{B.name=$('#bn').value.trim();B.motto=$('#bm').value.trim();
      if(!B.name){$('#berr').textContent='請幫你的家取個名字';return}
      if(DB.houses.some(h=>h.name===B.name)){$('#berr').textContent='島上已經有同名的家了，換一個吧';return}s3()};
    setTimeout(()=>$('#bn')?.focus(),60);
  }
  function s3(){
    openModal(`<h3>🔑 設定家庭鑰匙碼</h3>${steps(3)}<p class="lead">家人要加入你家時，選你家＋打這組鑰匙碼就能一起照顧毛孩</p>
      ${ONLINE?fld('pinv','島主推薦碼',`<input id="pinv" placeholder="例如：MAO-4821" autocapitalize="characters" autocomplete="off" value="${esc(B.invite||PENDING_INVITE||'')}">`,'這是私人小島，要有邀請碼才能蓋房子'):''}
      ${fld('p1','家庭鑰匙碼（6 個英文或數字）',`<input id="p1" maxlength="6" autocomplete="off" autocapitalize="characters" placeholder="${esc(B.kp||(B.kp=randKey()))}" value="${esc(B.pw1||'')}" style="letter-spacing:.2em">`,'不打的話就用灰字這組。之後在「👤 我的設定」看得到、也可以改')}
      <div class="err" id="perr"></div>
      <div class="row2"><button id="pb">上一步</button><button class="primary" id="b3">蓋好了！</button></div>`);
    $('#pb').onclick=s2;
    $('#p1').oninput=()=>{$('#p1').value=normKey($('#p1').value);B.pw1=$('#p1').value};
    $('#b3').onclick=async()=>{const a=ONLINE?(normKey($('#p1').value)||B.kp):$('#p1').value.trim()||B.kp,b=a,inv=$('#pinv')?$('#pinv').value.trim():'';B.invite=inv;
      if(ONLINE&&!inv){$('#perr').textContent='請輸入島主推薦碼';return}
      if(ONLINE&&!keyValid(a)){$('#perr').textContent='鑰匙碼要 6 個英文或數字，英文和數字都要有';return}
      if(a!==b){$('#perr').textContent='兩次輸入的密碼不一樣';return}
      const pw=hashPw(a);let r;
      try{r=await call('buildHouse',{playerId:DB.me.id,house:{slot:B.slot,style:B.style,name:B.name,motto:B.motto,room:B.room},pw,key:a,invite:inv})}catch(e){$('#perr').textContent=e.message;return}
      DB.me.houseId=r.houseId;DB.me.pw=pw;DB.famOk=true;PENDING_INVITE='';save();setTimeout(updGuestBar,0);
      if(ONLINE)await sync(true);
      closeModal();renderIsland();openHome(r.houseId);setTimeout(()=>petForm(r.houseId),600)};
  }
  s2();
}

function roomChoices(hid){const o=hid?owned(hid):new Set();return ROOMS.map(([k,n])=>({k,n,tag:'初始'})).concat(CARDS.filter(c=>o.has(c.id)).map(c=>({k:c.id,n:c.name,tag:RAR[c.r].name,f2:!!c.f2}))).concat((DB.rooms||[]).filter(r=>(r.r||'CU')==='CU'&&o.has(r.id)).map(r=>({k:r.id,n:r.name,tag:'訂製款',cu:1,f2:!!r.f2}))).concat((typeof F2SHOP!=='undefined'?F2SHOP:[]).filter(r=>o.has(r.id)).map(r=>({k:r.id,n:r.n,tag:'商店款',f2:1}))).concat((DB.rooms||[]).filter(r=>r.r==='F2'&&o.has(r.id)).map(r=>({k:r.id,n:r.name,tag:'商店款',f2:1})))}
function roomPicker(id,cur,hid,fl){const list=roomChoices(hid);return `<div class="rooms" id="${id}">${list.map(r=>{const lock=r.f2&&fl!==2;return `<button type="button" data-v="${r.k}" ${lock?'disabled':''} class="${r.k===cur?'on':''}${r.cu?' cu':''}${lock?' f2lock':''}"><img src="${roomImg(r.k)}" alt="">${r.cu?'<i class="cub"><img src="assets/icon/custom.webp?v=622" alt=""></i>':''}${r.f2?'<em class="f2tag">民宿專用</em>':''}<span>${esc(r.n)}${lock?'<small>（民宿專用）</small>':''}</span></button>`}).join('')}</div><div class="hint">${hid?'抽卡抽到的房間也會出現在這裡':'抽卡可以解鎖更多房間'}</div>`}
function bindRoom(id,cb){const g=$('#'+id);g.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));cb(b.dataset.v)}}
