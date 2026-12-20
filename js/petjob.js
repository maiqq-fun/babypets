// 毛很多｜毛孩打工
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 💼 毛孩打工（v1.90） =================
// 毛二街「賣萌」、毛毛公園「撿垃圾」：徵才單隨機時間貼在公布欄（1～2 小時就撕掉）→ 投履歷 → 隔天早上 4 點抽籤、寄信公布
// 臨時工讀 1 班、短期工讀 3～7 天（每天同一時段）；急徵先搶先贏。時間到毛孩自己去上班，下班回家把薪水交給家人
const JOB_SLOTS=[[8,12],[13,17],[18,22]],JOB_SLOT_NAME=['早班','午班','晚班'],JOB_SEATS=3,JOB_PAY=180,JOB_BONUS=300,JOB_RAISE=30,JOB_LATE=30;   // v2.22：薪水 60 → 180
const JOB_PLACE={shop:'毛二街',park:'毛毛公園',arcade:'玩個毛',center:'島民中心',pshop:'毛毛商店',deco:'毛宅裝潢'},JOB_WORK={shop:'賣萌',park:'撿垃圾',arcade:'顧遊戲機台',center:'櫃台小幫手',pshop:'理貨',deco:'試躺樣品沙發'},JOB_HID={shop:SHOP_ID,park:PARK_ID,arcade:'arcade',center:'center',pshop:'pshop',deco:'deco'};
const JOB_TXT={shop:['徵！會賣萌的毛孩，會翻肚優先','毛二街徵店貓店狗！只要可愛就好','誠徵招財毛孩，會對客人眨眼加分','店長說最近客人變少了，徵可愛店員','徵：會坐在櫃檯上發呆的毛孩','徵賣萌專員，供餐（小魚乾）'],
  park:['垃圾多到海鷗都在抱怨，急徵撿垃圾小幫手','公園徵環保小尖兵！','徵：鼻子靈、會把瓶子叼回來的毛孩','落葉掃不完啦！徵撿垃圾毛孩','公園管理員腰痛，徵代班小幫手','旅客亂丟垃圾，徵巡邏毛孩']};
const JOB_SAY={shop:{貪吃:['（偷看架上的零食）','這個……可以吃一口嗎？','店長沒在看吧？'],愛睡:['好睏……上班好累','（站著打瞌睡）','還有幾分鐘下班……'],活潑:['歡迎光臨～！','要不要買點什麼？','今天有特價喔！'],高冷:['……結帳嗎','（愛理不理）','要買就快點'],黏人:['你要走了嗎？再陪我一下','客人～摸摸我','不要走嘛～'],'':['歡迎光臨～','我在上班喔！','要買什麼呢？']},
  park:{貪吃:['這個垃圾聞起來好香……','有人掉了餅乾！','（偷偷舔了一下）'],愛睡:['撿完這個就休息……','（躺在落葉堆裡）','好想睡午覺'],活潑:['我撿到三個瓶子了！','垃圾別跑！','公園變乾淨了～'],高冷:['……不要亂丟垃圾','（瞪著亂丟垃圾的旅客）','哼，又是寶特瓶'],黏人:['你也來幫忙撿嘛～','陪我一起巡邏好不好','你看我撿得好不好？'],'':['我在撿垃圾喔！','公園要乾乾淨淨','不要亂丟垃圾喔']}};
Object.assign(JOB_TXT,{pshop:['毛毛商店徵理貨小幫手，會排罐罐優先','貨架又被翻亂了！徵整理貨架的毛孩','徵：幫忙試吃零食的毛孩（只能聞不能吃）','週末補貨日，徵力氣大的毛孩','徵會幫客人挑玩具的可愛店員','誠徵看門小店長，會搖尾巴加分'],deco:['毛宅裝潢徵試躺專員！會睡午覺優先','新沙發到貨，徵毛孩幫忙試坐','徵：會在樣品床上打滾的毛孩','展示間缺模特兒，徵上鏡頭的毛孩','徵幫客人試抓貓抓板的毛孩','誠徵裝潢小幫手，會叼尺優先']});
Object.assign(JOB_TXT,{arcade:['彈珠台的珠子又滾出來了，徵顧機台的毛孩','玩個毛徵小幫手！會喊加油優先','徵：盯著推金幣機台、不偷吃的毛孩','打地鼠機台缺人顧，急！','週末客人超多，徵帶位的毛孩','徵會幫客人加油的可愛店員'],
  center:['島民中心徵櫃台小幫手！','徵：會蓋章、會微笑的毛孩','信件好多拆不完，徵幫手','公告欄要整理，徵細心的毛孩','島民中心誠徵接待員，會打招呼優先','徵：幫忙送信到各家的毛孩']});
Object.assign(JOB_SAY,{arcade:{貪吃:['毛起來吃的零食可以分我嗎？','推出來的金幣是巧克力嗎？','（盯著彈珠台的燈一直閃）'],愛睡:['整貨王的櫃子看起來好好睡……','（趴在推金幣上睡著）','叮叮咚咚好吵喔zzz'],活潑:['今天的挑戰玩了嗎？','差一點點！再一次！','打地鼠要不要比一場？'],高冷:['……排行榜在那邊','（看著客人沒打中）','輸了不關我的事'],黏人:['我陪你玩一局好不好～','你贏了要給我摸摸喔','不要走啦再玩一下'],'':['歡迎來玩個毛！','舞池尋寶今天也很熱鬧','祝你破紀錄！']},
  center:{貪吃:['櫃台的糖果是給客人的……吧？','蓋完章可以吃點心嗎','（偷看抽屜裡的零食）'],愛睡:['（趴在櫃台上打瞌睡）','下一位……zzz','好想把章蓋在枕頭上'],活潑:['您好！請問要辦什麼？','這邊請～！','今天的公告看了嗎？'],高冷:['……抽號碼牌','（蓋章蓋得很用力）','排隊'],黏人:['你今天也來看我嗎～','辦完事再陪我聊一下','摸摸頭再走嘛'],'':['島民中心您好！','有什麼可以幫忙的嗎？','歡迎光臨～']}});
const JOB_RES={o:'認真上班，乖乖領薪水',g:`表現很好，被加薪了！之後每班 +🪙${JOB_RAISE}`,p:'客人太喜歡牠了，收到一份禮物 🎁',l:`遲到了……扣 🪙${JOB_LATE}`,s:'翹班了！這班沒有薪水 💢',f:'偷吃餅乾被開除了 🍪 2 天不能投履歷'};
const dsAdd=(ds,k)=>new Date(Date.parse(ds+'T00:00:00Z')+k*864e5).toISOString().slice(0,10);
const dsDiff=(a,b)=>Math.round((Date.parse(a+'T00:00:00Z')-Date.parse(b+'T00:00:00Z'))/864e5);
const shiftAt=(ds,slot,end)=>Date.parse(ds+'T00:00:00Z')-8*HOUR+JOB_SLOTS[slot][end?1:0]*HOUR;
const jobsD=()=>DB.jobs&&Array.isArray(DB.jobs.posts)?DB.jobs:{posts:[],roster:[]};
const jobPlaceOf=hid=>FACH[hid]?FACH[hid].fac:hid===SHOP_ID?'shop':hid===PARK_ID?'park':hid==='arcade'||hid==='center'||hid==='pshop'||hid==='deco'?hid:'';
const slotTxt=s=>`${JOB_SLOT_NAME[s]} ${JOB_SLOTS[s][0]}:00～${JOB_SLOTS[s][1]}:00`;
const mdTxt=ds=>ds.slice(5).replace('-','/').replace(/^0/,'');
function jobWhenTxt(o){return o.days>1?`${mdTxt(o.start||o.from)} 起連續 ${o.days} 天，每天${slotTxt(o.slot)}`:`${(o.start||o.from)===todayTW()?'今天':mdTxt(o.start||o.from)} ${slotTxt(o.slot)}`}
// 現在正在上班（翹班的那天不算）
function jobNow(pid,now){now=now||Date.now();const d=todayTW();
  return (jobsD().roster||[]).find(c=>c.petId===pid&&dsDiff(d,c.from)>=0&&dsDiff(d,c.from)<c.len&&now>=shiftAt(d,c.slot)&&now<shiftAt(d,c.slot,true)&&(c.res||'')[dsDiff(d,c.from)]!=='s')||null}
function workersAt(hid,now){const pl=jobPlaceOf(hid);if(!pl)return [];now=now||Date.now();
  return (jobsD().roster||[]).filter(c=>c.place===pl&&jobNow(c.petId,now)===c&&pet(c.petId)).map(c=>({petId:c.petId,until:shiftAt(todayTW(),c.slot,true),job:c}))}
// 還沒做完的工作（今天或之後還有班）
function jobAhead(pid,now){now=now||Date.now();const d=todayTW();
  return (jobsD().roster||[]).find(c=>{if(c.petId!==pid)return false;const last=dsAdd(c.from,c.len-1),k=dsDiff(last,d);return k>0||(k===0&&now<shiftAt(d,c.slot,true))})||null}
function jobBan(pid){let u=0;(jobsD().roster||[]).forEach(c=>{const i=(c.res||'').indexOf('f');if(c.petId!==pid||i<0)return;const t=shiftAt(dsAdd(c.from,i),c.slot,true)+2*864e5;if(t>u)u=t});return u}
const jobPending=pid=>(jobsD().posts||[]).find(p=>(p.apps||[]).some(a=>a.petId===pid))||null;
const jobOpen=(place,now)=>{now=now||Date.now();return (jobsD().posts||[]).filter(p=>p.place===place&&now>=p.open&&now<p.close)};
function petJobStatus(p){const now=Date.now(),w=jobNow(p.id,now);if(w)return {t:`在${JOB_PLACE[w.place]}打工中 💼`};
  const a=jobAhead(p.id,now);if(a)return {t:`已經有工作（${jobWhenTxt(a)}）`};
  const b=jobBan(p.id);if(b>now)return {t:`剛被開除，在家反省中（還要 ${Math.ceil((b-now)/HOUR)} 小時）`};
  const q=jobPending(p.id);if(q)return {t:`已投${JOB_PLACE[q.place]}的履歷，等結果`,post:q};
  return {ok:1,t:'可以應徵'}}
function jobSay(p){const w=jobNow(p.id),S=JOB_SAY[w?w.place:'shop'],L=S[p.trait]||S[''];return L[Math.floor(Math.random()*L.length)]}
// 📋 公布欄
function jobBoard(place){if(!ONLINE)return toast('連線版才有打工喔');const now=Date.now(),O=jobOpen(place,now),mine=myHouse(),ps=mine?petsOf(mine.id):[];
  const card=p=>{const left=Math.max(1,Math.ceil((p.close-now)/60000)),L=JOB_TXT[place],t=L[p.t%L.length],mineApp=(p.apps||[]).filter(a=>ps.some(q=>q.id===a.petId));
    return `<div class="jobcard${p.rush?' rush':''}"><b>${p.rush?'⚡ 急徵！':'📋 '}${esc(t)}</b>
      <div>💼 工作：${JOB_WORK[place]}　${p.days>1?`📆 短期工讀 ${p.days} 天`:'⏱️ 臨時工讀'}</div>
      <div>📅 ${jobWhenTxt(p)}</div>
      <div>👥 名額 ${p.n} 位・${p.rush?'先搶先贏，馬上錄取':'明天早上抽籤、寄信公布'}</div>
      <div>🪙 每班 ${JOB_PAY}${p.days>1?`・做滿 ${p.days} 天加發 ${JOB_BONUS}`:''}</div>
      <div class="jobmeta">${p.rush?'':`已有 ${(p.apps||[]).length} 隻應徵・`}還剩 ${left>=60?Math.floor(left/60)+' 小時 '+(left%60)+' 分':left+' 分鐘'}就撕掉${mineApp.length?`<br>✅ ${mineApp.map(a=>esc((pet(a.petId)||{}).name||'')).join('、')} 已經投了`:''}</div>
      ${mine&&isFamily(mine.id)&&ps.length?`<div class="row2"><button class="primary" data-ja="${p.id}">✉️ 投履歷</button></div>`:''}</div>`};
  const sl=JOB_SLOTS.findIndex((x,i)=>now>=shiftAt(todayTW(),i)&&now<shiftAt(todayTW(),i,true)),W=workersAt(JOB_HID[place],now);
  const today=JOB_SLOTS.map((x,i)=>{const L=(jobsD().roster||[]).filter(c=>c.place===place&&c.slot===i&&dsDiff(todayTW(),c.from)>=0&&dsDiff(todayTW(),c.from)<c.len);
    return `<div class="frow"><span>${i===sl?'▶️ ':''}${slotTxt(i)}<small>${L.length?L.map(c=>esc((pet(c.petId)||{}).name||'?')+((c.res||'')[dsDiff(todayTW(),c.from)]==='s'?'（翹班）':'')).join('、'):''}${L.length<JOB_SEATS?`${L.length?'・':''}🐟 代班 ×${JOB_SEATS-L.length}`:''}</small></span></div>`}).join('');
  const st=ps.map(p=>{const s=petJobStatus(p);return `<div class="frow"><span><img src="${petHead(p)}" alt="" style="width:28px;height:28px;border-radius:50%;vertical-align:middle;margin-right:6px">${esc(p.name)}<small>${esc(s.t)}</small></span>${s.post&&isFamily(mine.id)?`<button class="mini" data-jc="${s.post.id}" data-jp="${p.id}">收回</button>`:''}</div>`}).join('');
  openModal(`<h3>📇 ${JOB_PLACE[place]} 徵才公布欄</h3><p class="lead">徵才單會在隨機的時間貼出來，2～3 小時就撕掉，常常來看看！</p>
    ${O.length?O.map(card).join(''):`<div class="locked">目前沒有徵才單<br><small>${W.length?'大家都在認真上班中':'下次經過再看看'}</small></div>`}
    <h4 style="margin:14px 0 4px">🗓️ 今天的班表</h4><div class="plist">${today}</div>
    ${ps.length?`<h4 style="margin:14px 0 4px">🐾 我家的毛孩</h4><div class="plist">${st}</div>`:''}
    <div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>`);
  $('#sheet').querySelectorAll('[data-ja]').forEach(b=>b.onclick=()=>jobApplyForm(b.dataset.ja,place));
  $('#sheet').querySelectorAll('[data-jc]').forEach(b=>b.onclick=async e=>{if(!armBtn(e.target,'確定收回？'))return;const P=(jobsD().posts||[]).find(x=>x.id===b.dataset.jc);
    try{await call('jobCancel',Object.assign(cred(),{postId:b.dataset.jc,petId:b.dataset.jp}));if(P)P.apps=(P.apps||[]).filter(a=>a.petId!==b.dataset.jp);toast('履歷收回來了');jobBoard(place)}catch(err){toast(err.message)}})}
function jobApplyForm(postId,place){const P=(jobsD().posts||[]).find(x=>x.id===postId),mine=myHouse();if(!P||!mine)return;const ps=petsOf(mine.id);let pick=null;
  openModal(`<h3>✉️ 投履歷：${JOB_PLACE[place]}${JOB_WORK[place]}</h3><p class="lead">${esc(jobWhenTxt(P))}</p>
    <div class="shopgrid">${ps.map(p=>{const s=petJobStatus(p),here=(P.apps||[]).some(a=>a.petId===p.id);return `<button class="si pick" data-jpk="${p.id}" ${s.ok&&!here?'':'disabled'}><span class="ii big"><img src="${petHead(p)}" alt="" style="border-radius:50%"></span><div class="sn">${esc(p.name)}</div><div class="sf">${here?'已經投了':esc(s.t)}</div></button>`}).join('')}</div>
    <div class="field"><label for="jmsg">一句自我介紹（選填，20 字內）</label><input id="jmsg" maxlength="20" placeholder="例：我很會翻肚！"></div>
    <div class="row2"><button data-close>取消</button><button class="primary" id="jsend" disabled>送出履歷</button></div>`);
  $('#sheet').querySelectorAll('[data-jpk]').forEach(b=>b.onclick=()=>{pick=b.dataset.jpk;$('#sheet').querySelectorAll('[data-jpk]').forEach(x=>x.classList.toggle('on',x===b));$('#jsend').disabled=false});
  $('#jsend').onclick=async()=>{if(!pick)return;const p=pet(pick),msg=$('#jmsg').value.trim().slice(0,20);
    try{const r=await call('jobApply',Object.assign(cred(),{postId,petId:pick,msg}));
      (P.apps=P.apps||[]).push({petId:pick,houseId:mine.id,msg});closeModal();sfx('gift');
      if(r&&r.hired){toast(`⚡ 搶到了！${p.name} ${r.when} 上班`);sync(true)}else toast(`${p.name} 的履歷送出了！明天早上公布結果 ✉️`)}
    catch(e){toast(e.message);if(/慢了一步|撕掉/.test(e.message))sync(true)}}}
// 💰 下班領薪水：同一個家的家人誰先打開誰領（存進他的金幣）
let jobPayAt=0;
function jobPayCheck(){const mine=myHouse();if(!ONLINE||!mine||!isFamily(mine.id)||Date.now()-jobPayAt<60000)return;if(!$('#modal').classList.contains('hidden')){clearTimeout(jobPayCheck.t);jobPayCheck.t=setTimeout(jobPayCheck,6000);return}const now=Date.now();
  const due=(jobsD().roster||[]).some(c=>c.houseId===mine.id&&c.paid<c.len&&now>=shiftAt(dsAdd(c.from,c.paid),c.slot,true));if(!due)return;jobPayAt=now;
  call('jobPay',cred(),true).then(r=>{const L=(r&&r.list)||[];if(!L.length)return;const g=DB.game;let sum=0;const gifts=[];
    L.forEach(x=>{sum+=+x.coins||0;if(x.gift){const T=Object.entries(ITEMS).filter(([k,y])=>y.kind==='treat'&&!y.bday&&!y.limited&&!y.off&&y.price>0);if(T.length){const [id,y]=T[Math.floor(Math.random()*T.length)];bagAdd(id,1);gifts.push(y.name)}}
      const c=(jobsD().roster||[]).find(c=>c.petId===x.petId&&c.place===x.place&&c.slot===x.slot);if(c)c.paid=Math.max(c.paid,dsDiff(x.day,c.from)+1)});
    g.coins=(g.coins||0)+sum;save();updHud();sfx(sum?'coin':'tap');
    openModal(`<div style="text-align:center"><div class="giftopen">💼</div><h3>毛孩打工回來了！</h3></div>
      <div class="plist">${L.map(x=>{const p=pet(x.petId)||{name:'毛孩'};return `<div class="frow"><span>${p.head||p.id?`<img src="${petHead(p)}" alt="" style="width:28px;height:28px;border-radius:50%;vertical-align:middle;margin-right:6px">`:''}${esc(p.name)}・${mdTxt(x.day)} ${JOB_PLACE[x.place]}${JOB_SLOT_NAME[x.slot]}<small>${x.code==='s'&&qAfterWalk(x)?'昨天玩得太晚，睡過頭翹班了！這班沒有薪水。':x.code==='g'&&x.days<=1?`表現很好，店長多給了 🪙${JOB_RAISE}`:JOB_RES[x.code]||JOB_RES.o}${x.bonus?`<br>🎉 ${x.days} 天全勤！加發 🪙${x.bonus}`:''}</small></span><b>🪙${x.coins}</b></div>`}).join('')}</div>
      <p class="lead" style="text-align:center">一共 🪙${sum}${gifts.length?`，還有 ${gifts.join('、')} 🎁（放進背包了）`:''}</p>
      <div class="row2"><button ${L.some(x=>x.brk)?'id="jbk"':'data-close'}>辛苦了 🐾</button></div>`);
    const B=L.filter(x=>x.brk&&x.brk.amt>0);if(B.length)$('#jbk').onclick=()=>jobFine(B,0)}).catch(()=>{jobPayAt=0})}
// v3.31：💼 打工闖禍要賠償（先跳通知，按「賠償」才扣錢；不會扣到負的）
function jobFine(B,k){const x=B[k];if(!x)return closeModal();const p=pet(x.petId)||{name:'毛孩'},g=DB.game,amt=Math.min(+x.brk.amt||0,Math.max(0,g.coins||0));
  openModal(`<div style="text-align:center"><div class="giftopen">💢</div><h3>糟糕！${esc(p.name)}闖禍了</h3><p class="lead">${esc(p.name)}在${JOB_PLACE[x.place]}打工的時候，<br>${qAfterWalk(x)?'昨天玩到沒睡飽，':''}不小心打翻了${esc(x.brk.what||'店裡的東西')}……<br>店長說要賠償 <b>🪙${amt}</b></p></div><div class="row2"><button class="primary" id="jfp">賠償 🪙${amt}</button></div>`,true);
  $('#jfp').onclick=()=>{g.coins=Math.max(0,(g.coins||0)-amt);save();updHud();sfx('tap');toast(`賠了 🪙${amt}，下次小心點喔`);jobFine(B,k+1)}}
// 店、公園右上的「📋 徵才」按鈕
function jobBtn(place){if(!ONLINE)return;const n=jobOpen(place).length;$('#famtools').insertAdjacentHTML('beforeend',`<button class="act" id="fjob">📇 徵才${n?`<i class="jdot">${n}</i>`:''}</button>`);$('#fjob').onclick=()=>jobBoard(place)}
// 沒人上班的位子由旅客代班（在店裡、公園走來走去）
function renderJobSubs(f,h){const pl=jobPlaceOf(h.id),now=Date.now(),d=todayTW();if(!pl||!ONLINE)return;const sl=JOB_SLOTS.findIndex((x,i)=>now>=shiftAt(d,i)&&now<shiftAt(d,i,true));if(sl<0)return;
  const n=Math.max(0,JOB_SEATS-workersAt(h.id,now).length);if(!n)return;
  const pool=RG.slice().sort((a,b)=>hash01(d+pl+sl+'s'+a.i)-hash01(d+pl+sl+'s'+b.i)).slice(0,n);
  pool.forEach((g,k)=>{const x=FLOOR.x0+80+hash01(d+pl+k+'x')*(FLOOR.x1-FLOOR.x0-160),y=FLOOR.y0+40+hash01(d+pl+k+'y')*(FLOOR.y1-FLOOR.y0-80);
    const el=walker(f,g.img,x,y,(pl==='park'?180:200)*(g.sc||1),'代班',e=>{sayOn(e,['我是來代班的～','今天人手不夠，我來幫忙！','正職的毛孩呢？','代班也要認真！'][Math.floor(Math.random()*4)]);sfx('tap')});
    el.classList.add('gnpc');el._key='sub:'+h.id+':'+k;el._rest=Date.now()+500+Math.random()*2500})}

