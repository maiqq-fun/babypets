// 毛很多｜我的設定、任務抽卡、動態、通知中心、島主信箱、加到主畫面
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 我的設定 =================
$('#me').onclick=()=>{
  if(!DB.me)return onboarding();
  const h=myHouse();
  openModal(`<h3>👤 ${esc(DB.me.nick)}</h3><p class="lead">${h?`你是「${esc(h.name)}」的家人`:'你還沒有家，正在島上逛逛'}</p>
    ${fld('mn','暱稱',`<input id="mn" maxlength="12" value="${esc(DB.me.nick)}">`)}
    <div class="row2"><button class="primary" id="msave">儲存暱稱</button></div>
    <div class="big3" style="margin-top:14px">
      ${h?`<button id="mhome"><span class="e">🏠</span><span>回我家<small>${esc(h.name)}</small></span></button>`:`<button id="mbuild"><span class="e">🏠</span><span>蓋我的家<small>選一塊空地</small></span></button><button id="mjoin"><span class="e">🔑</span><span>加入家人的家<small>需要家庭鑰匙碼</small></span></button>`}
    </div>
    <div class="row2" style="margin-top:10px"><button id="mguide">📲 加到主畫面</button><button id="minv">🔗 複製邀請連結</button></div>${ONLINE&&myHouse()?'<div class="row2"><button id="mmail" class="mbtn"><img class="mic" src="assets/icon/mail.webp?v=622" alt="">島主信箱</button></div>':''}
    <div class="row2" style="margin-top:8px"><button id="msnd">${sndOn?'🔊 音效：開':'🔇 音效：關'}</button>${ONLINE?`<button id="mpush">🔔 通知…</button>`:''}</div>
    <p class="lead" style="font-size:11px;opacity:.6;margin:8px 0 0">App 版本 ${typeof APP_VER!=='undefined'?APP_VER:''}</p>
    <div class="row2" style="margin-top:8px"><button id="mci">${((DB.game.ci||{}).last)===todayTW()?'📅 簽到 ✅':'📅 每日簽到'}</button><button id="mdm">📋 今日任務</button></div>
    ${ONLINE?`<div class="codebox"><div><small>我的 PIN 碼（4 個數字，換手機、被登出時用）</small><b>${esc(DB.me.pin||'同步後就會出現')}</b></div><span class="cbtns"><button id="mpine">✏️ 改</button></span></div>`:''}
    ${ONLINE&&h?`<div class="codebox"><div><small>我的家庭鑰匙碼（6 碼，新家人加入、舊家人回家時用）</small><b>${esc(h.key||'同步後就會出現')}</b></div><span class="cbtns"><button id="mkey">複製</button> <button id="mkeye">✏️ 改</button></span></div>`:''}
    ${ONLINE?'<p class="lead" style="font-size:12px;text-align:center;margin:4px 0">兩組都可以隨時改，忘記的話問島主</p><div class="row2" style="margin-top:4px"><button id="mrec">🔑 登入其他帳號</button></div>':''}
    ${adminPw()?'<div class="row2" style="margin-top:10px"><button id="madmin">👑 島主後台'+(DB.amail?' <b class="mbadge">📮 '+DB.amail+'</b>':'')+'</button></div>':''}
    <div class="row2" style="margin-top:10px"><button data-close>關閉</button></div>`);
  $('#mguide').onclick=()=>homeGuide(false);if($('#mmail'))$('#mmail').onclick=()=>mailAdminSheet();$('#msnd').onclick=()=>{sndOn=!sndOn;avSave('snd',sndOn);$('#msnd').textContent=sndOn?'🔊 音效：開':'🔇 音效：關';updSndBtns();if(sndOn)sfx('tap')};if($('#madmin'))$('#madmin').onclick=adminSheet;$('#mci').onclick=checkinSheet;$('#mdm').onclick=missionsSheet;if($('#mrec'))$('#mrec').onclick=()=>{closeModal();loginFlow((myHouse()||{}).id)};
  if($('#mpine'))$('#mpine').onclick=pinSheet;if($('#mkeye'))$('#mkeye').onclick=keySheet;if($('#mkey'))$('#mkey').onclick=async()=>{const k=(myHouse()||{}).key;if(!k)return;try{await navigator.clipboard.writeText(k);toast('家庭鑰匙碼已複製 🔑')}catch(e){toast(k)}};if($('#mpush')){$('#mpush').onclick=pushSheet;refreshPushBtn()}
  if($('#mcode'))$('#mcode').onclick=async()=>{const c=DB.me.code;if(!c)return;try{await navigator.clipboard.writeText(c);toast('轉移碼已複製 🔑')}catch(e){toast(c)}};
  $('#minv').onclick=async()=>{const u=inviteUrl();try{await navigator.clipboard.writeText(u);toast('邀請連結已複製，貼到 LINE 給朋友吧 🔗')}catch(e){toast(u)}};
  $('#msave').onclick=async()=>{const n=$('#mn').value.trim();if(!n)return toast('暱稱不能空白');
    try{await call('savePlayer',{player:{id:DB.me.id,nick:n,game:DB.game}})}catch(e){toast(e.message);return}DB.me.nick=n;save();closeModal();toast('暱稱改好了')};
  if($('#mhome'))$('#mhome').onclick=()=>{closeModal();openHome(h.id)};
  if($('#mbuild'))$('#mbuild').onclick=()=>{closeModal();autoHome()};
  if($('#mjoin'))$('#mjoin').onclick=()=>ONLINE?keyJoinFlow():joinFlow();
};

// ================= 任務・抽卡 =================
const RAR={N:{name:'普通',color:'#c9a47a',glow:'rgba(255,230,190,.5)',w:70},R:{name:'稀有',color:'#5b9bd5',glow:'rgba(120,190,255,.8)',w:25},SSR:{name:'超稀有',color:'#e8a400',glow:'rgba(255,215,90,1)',w:5},H:{name:'限定款',color:'#9b6bd6',glow:'rgba(190,150,255,.9)',w:0},C:{name:'訂製款',color:'#e0a020',glow:'rgba(255,210,90,.9)',w:0}};
const CARDS=[
  {id:'study',name:'午後書房',r:'N'},{id:'garden',name:'陽光花園房',r:'N'},{id:'cafe',name:'貓咪咖啡廳',r:'N'},{id:'beach',name:'海邊小木屋',r:'N'},
  {id:'sakura',name:'櫻花和室',r:'R'},{id:'forest',name:'蘑菇森林房',r:'R'},{id:'cloud',name:'雲朵房間',r:'R'},{id:'xmas',name:'聖誕小屋',r:'R'},
  {id:'ocean',name:'海底房間',r:'SSR'},{id:'star',name:'星空閣樓',r:'SSR'},{id:'space',name:'太空艙',r:'SSR'},
  {id:'dessert',name:'甜點小舖',r:'N'},{id:'library',name:'貓咪圖書館',r:'N'},{id:'cabin',name:'森林樹屋',r:'N'},
  {id:'arcade',name:'電玩小窩',r:'R'},{id:'washitsu',name:'和風茶室',r:'R'},{id:'circus',name:'馬戲團',r:'R'},
  {id:'party',name:'生日派對房',r:'H'},
  {id:'surf',name:'衝浪小屋',r:'N'},{id:'redcheck',name:'夢奇奇屋',r:'H'},
  {id:'pinkroom',name:'粉紅化妝間',r:'R'},{id:'street',name:'街頭塗鴉房',r:'R'},{id:'nightmkt',name:'港口夜市',r:'R'},{id:'hiphop',name:'嘻哈霓虹房',r:'R'},{id:'hawaiicat',name:'KITTY屋',r:'H'},
  {id:'sweetdevil',name:'酷洛米屋',r:'H'},{id:'ufobase',name:'外星人基地',r:'SSR'},{id:'pearl',name:'珍珠貝殼房',r:'SSR'},{id:'princess',name:'公主珠寶房',r:'SSR'},
  {id:'calibeach',name:'加州海灘',r:'R'},{id:'starhouse',name:'星星探險屋',r:'H'},{id:'snoopy',name:'史努比房',r:'H'},{id:'stussy',name:'Stussy房',r:'H'},
  {id:'spacecat',name:'星際貓咪太空站',r:'SSR'},{id:'crystalstar',name:'水晶占星密室',r:'SSR'},
  {id:'magicattic',name:'魔法閣樓',r:'R'},{id:'clouddream',name:'雲朵星夢房',r:'R'},{id:'catbakery',name:'甜甜貓咪烘焙坊',r:'R'},{id:'monsterroom',name:'小怪獸遊戲間',r:'R'},{id:'starcircus',name:'星光馬戲團',r:'R'},
  {id:'mushroomstudy',name:'蘑菇燈小書房',r:'N'},{id:'sunnypet',name:'毛孩陽光客廳',r:'N'},{id:'cattreehouse',name:'貓咪樹屋閣樓',r:'N'},
].map(c=>Object.assign(c,{img:`assets/room/room_card_${c.id}.webp`}));
const owned=hid=>new Set((DB.owned[hid]||[]).filter(id=>/^f2shop_/.test(id)||CARDS.some(c=>c.id===id)||(typeof customRoom==='function'&&customRoom(id))));
function cardArt(c){return `<img src="${c.img}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`}
function updTix(){const n=DB.game.tickets;$('#tixn').textContent=n;$('#tixn').style.display=n?'flex':'none'}
function burst(ov,n){for(let i=0;i<n;i++){const s=document.createElement('div');s.className='sp';s.textContent=['✨','⭐','💖','🌟'][i%4];
  const a=Math.random()*Math.PI*2,d=120+Math.random()*120;s.style.left='50%';s.style.top='50%';s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');
  s.style.animationDelay=(Math.random()*.3)+'s';ov.appendChild(s);setTimeout(()=>s.remove(),1700)}}

$('#qbH').onclick=()=>questBoard();$('#bagH').onclick=()=>bagSheet();
// v4.73：🎒 背包（下排按鈕，隨時看自己背包；跟商店的背包分頁同一份資料）
let BAGC='all';
function bagSheet(c){if(!needMe())return;if(c)BAGC=c;const C=[['all','全部'],['toy','🧸 玩具家具',['toy','care']],['fig','公仔',['fig']],['treat','🍤 零食',['treat']],['farm','🌱 種子作物',['seed','crop']],['xdeco','🎄 聖誕擺飾',['xdeco']]];
  const all=bagList(),tot=all.reduce((a,[,n])=>a+n,0),cnt=ks=>all.filter(([id])=>!ks||ks.includes(ITEMS[id].kind)).length,tabs=C.filter(([k,,ks])=>k==='all'||cnt(ks));if(!tabs.some(t=>t[0]===BAGC))BAGC='all';
  const ks=(C.find(t=>t[0]===BAGC)||[])[2],L=all.filter(([id])=>!ks||ks.includes(ITEMS[id].kind));
  openModal(`<h3>🎒 我的背包</h3><p class="lead">共 ${tot} 樣</p>${tabs.length>2?`<div class="tcats">${tabs.map(([k,n,ks])=>`<button data-bgc="${k}" class="${k===BAGC?'on':''}">${n}${k==='all'?'':` ${cnt(ks)}`}</button>`).join('')}</div>`:''}
    ${L.length?`<div class="shopgrid">${L.map(([id,n])=>`<div class="si">${mkBtn(id)}${itemIcon(id,'big')}<div class="sn">${esc(ITEMS[id].name)}</div><div class="sf">× ${n}</div></div>`).join('')}</div>`:'<div class="locked">背包是空的，去商店買點東西吧</div>'}
    <div class="row2" style="margin-top:12px"><button class="ghost" data-bgshop>去商店</button><button class="primary" data-close>關閉</button></div>`);
  document.querySelectorAll('[data-bgc]').forEach(b=>b.onclick=()=>bagSheet(b.dataset.bgc));const s=document.querySelector('[data-bgshop]');if(s)s.onclick=()=>shopSheet();const x=document.querySelector('[data-close]');if(x&&!x.onclick)x.onclick=()=>closeModal()}

// ================= 金幣 =================
// ================= 家人 =================
const membersOf=hid=>(DB.players||[]).filter(p=>p.houseId===hid);
const MAX_MEMBERS=5;
// ================= 動態 =================
const aboutMe=t=>{const h=myHouse();if(!h||!DB.me)return false;if(t.startsWith(DB.me.nick+' '))return false;return t.includes(h.name)||petsOf(h.id).some(p=>t.includes(p.name))};
// v1.48：島上動態不洗版（小事合併、跑馬燈只放有看頭的事）
const FEED_MINOR=[[/^(\S+) 幫 (.+) 清了大便/,'poop'],[/^(\S+) 餵了 (.+) 🍖/,'feed'],[/^(\S+) 在 (.+) 餵了飯/,'feed'],[/^(\S+) 請 (.+) 吃了 /,'treat'],[/^(\S+) 在 (.+) 撿到 (\d+) 金幣/,'coin'],[/^(\S+) 在 (.+) 貼了便利貼/,'note'],[/^(\S+) 帶 (.+) 去 (.+) 玩/,'walk'],[/^(\S+) 量了體重/,'weight'],[/^💰 (\S+) 把 (.+) 賣給毛二街/,'sell']];
function feedKind(t){for(const [re,k] of FEED_MINOR){const m=re.exec(t);if(m)return {k,a:m[1],tgt:m[2]||'',amt:k==='coin'?+m[3]||0:0}}return null}
function feedGroups(){const now=Date.now(),src=DB.feed.filter(f=>now-f.at<24*HOUR),main=new Map(),daily=new Map();
  src.forEach(f=>{const mine=aboutMe(f.t),c=feedKind(f.t);
    if(!c){const k=f.t;if(main.has(k))main.get(k).n++;else main.set(k,{t:f.t,at:f.at,n:1,mine});return}
    const M=mine?main:daily,key='g|'+c.a+'|'+c.k+'|'+Math.floor(f.at/HOUR);let g=M.get(key);
    if(!g){g={grp:1,a:c.a,k:c.k,at:f.at,n:0,tg:new Set(),amt:0,mine,orig:f.t};M.set(key,g)}g.n++;g.tg.add(c.tgt);g.amt+=c.amt;if(f.at>g.at)g.at=f.at});
  const fin=x=>{if(!x.grp)return x;const T=[...x.tg],one=T.length===1;let t=x.orig,n=x.n;
    if(x.k==='poop')t=one?`${x.a} 幫 ${T[0]} 清了大便 🧹`:`${x.a} 幫 ${T.length} 隻毛孩清了大便 🧹`;
    else if(x.k==='feed')t=one?`${x.a} 餵了 ${T[0]} 🍖`:`${x.a} 餵了 ${T.length} 次毛孩 🍖`;
    else if(x.k==='treat')t=one?`${x.a} 請 ${T[0]} 吃零食 🍤`:`${x.a} 請 ${T.length} 隻毛孩吃零食 🍤`;
    else if(x.k==='coin'){t=x.n>1?`${x.a} 撿到 ${x.n} 袋錢，共 ${x.amt} 金幣 💰`:x.orig;n=1}
    else if(x.k==='note')t=one?`${x.a} 在 ${T[0]} 貼了便利貼 📝`:`${x.a} 在 ${T.length} 個家貼了便利貼 📝`;
    return {t,at:x.at,n,mine:x.mine}};
  const S=a=>[...a.values()].map(fin);
  return {main:S(main).sort((a,b)=>(b.mine-a.mine)||(b.at-a.at)),daily:S(daily).sort((a,b)=>b.at-a.at)}}
function feedView(){return feedGroups().main}
const feedText=f=>(f.mine?'⭐ ':'')+f.t+(f.n>1?` ×${f.n}`:'');
let fi=0;
function tickerShow(){
  const el=$('#ticker'),v=feedView(),seen=+(localStorage.getItem('mhd_feedseen')||0);
  const list=v.length?v:feedGroups().daily.slice(0,1);
  if(!list.length&&!(DB.notice&&DB.notice.t)){el.style.display='none';return}el.style.display='';
  const unread=DB.feed.filter(f=>f.at>seen&&!(DB.me&&f.t.startsWith(DB.me.nick+' '))).length;
  // v1.83：島主公告在跑馬燈只跑一次（每則公告每台手機一次），之後看通知列
  let tks=0;try{tks=+(localStorage.getItem('mhd_tknt')||0)}catch(e){}
  const NT=DB.notice&&DB.notice.t&&+DB.notice.at!==tks&&(+DB.notice.until||!DB.notice.at||Date.now()-DB.notice.at<24*HOUR)?{t:'👑 島主公告：'+DB.notice.t,n:1,mine:false,nt:1}:null,L2=[];if(NT)L2.push(NT);list.forEach(x=>L2.push(x));const f=NT||L2[fi%Math.max(1,L2.length)];if(!f){el.style.display='none';return}el.style.opacity=0;
  if(f.nt)try{localStorage.setItem('mhd_tknt',String(+DB.notice.at||1))}catch(e){}
  setTimeout(()=>{el.classList.toggle('gold',!!f.nt);el.innerHTML=`${unread?`<b class="unread">${unread>99?'99+':unread}</b>`:'📣'} ${esc(feedText(f))}`;el.style.opacity=1},L2.length>1?300:0);
}
setInterval(()=>{if(feedView().length>1||(DB.notice&&DB.notice.t)){fi++;tickerShow()}},4000);
// 新的島主公告：打開 App 跳一次卡片
function noticePop(){const n=DB.notice;if(!n||!n.t||!n.at)return;let seen=0;try{seen=+(localStorage.getItem('mhd_noticeseen')||0)}catch(e){}if(+n.at<=seen)return;
  let tries=0;const t=setInterval(()=>{if(++tries>40)return clearInterval(t);try{if(+(localStorage.getItem('mhd_noticeseen')||0)>=+n.at)return clearInterval(t)}catch(e){}if(!$('#modal').classList.contains('hidden')||document.querySelector('.gacha'))return;clearInterval(t);
    try{localStorage.setItem('mhd_noticeseen',String(n.at))}catch(e){}
    openModal(`<div class="ncard"><div class="ncrown"><img src="assets/icon/notice.webp?v=622" alt=""></div><h3>島主公告</h3><p>${esc(n.t)}</p><small>${ago(+n.at)}</small></div><div class="row2"><button data-close class="primary">知道了</button></div>`)},1500)}
$('#ticker').onclick=()=>{
  try{localStorage.setItem('mhd_feedseen',Date.now())}catch(e){}
  const G=feedGroups(),v=G.main,dl=G.daily,old=DB.feed.filter(f=>Date.now()-f.at>=24*HOUR).slice(0,20);
  const row=(t,when,mine)=>`<div class="frow${mine?' mine':''}"><span>${esc(t)}</span><span class="ago">${when}</span></div>`;
  openModal(`<h3>📣 島上動態</h3><p class="lead">⭐ 是跟你家有關的</p>
    <div class="flist">${v.length?v.map(f=>row(feedText(f),ago(f.at),f.mine)).join(''):'<div class="locked">24 小時內還沒有大新聞</div>'}</div>
    ${dl.length?`<details style="margin-top:10px"><summary>🧹 大家的日常（${dl.length}）</summary><div class="flist">${dl.map(f=>row(feedText(f),ago(f.at),false)).join('')}</div></details>`:''}
    ${old.length?`<details style="margin-top:10px"><summary>更早的動態</summary><div class="flist">${old.map(f=>row(f.t,ago(f.at),false)).join('')}</div></details>`:''}
    <div class="row2" style="margin-top:14px"><button data-close>關閉</button></div>`);
  tickerShow();
};
// ================= 通知中心 =================
function notices(){
  const h=myHouse(),out=[];if(!h)return out;const now=Date.now();
  petsOf(h.id).forEach(p=>{if(isHungry(p)){const o=outAt(p.id);out.push({ic:'🍖',t:`${p.name} 肚子餓了，快去餵牠`,go:'home'})}
    if(p.birthday){const b=p.birthday.slice(5),days=[0,1,2,3,4,5,6,7].find(k=>twDay(now+k*86400e3).slice(5)===b);if(days!==undefined)out.push({ic:'🎂',t:days?`${p.name} 再 ${days} 天生日`:`今天是 ${p.name} 的生日！`,go:'home'})}});
  const UG=myGiftsUnopened(),ua=UG.filter(g=>g.admin).length,ub=UG.length-ua;if(ua)out.push({ic:'👑',t:`島主送了 ${ua} 份禮物到你家，快回家拆！`,go:'home'});if(ub)out.push({ic:'🎁',t:`家裡有 ${ub} 份禮物還沒拆`,go:'home'});
  const pp=(h.poops||[]).length;if(pp)out.push({ic:'💩',t:`家裡有 ${pp} 坨便便等人清`,go:'home'});
  (DB.medical||[]).forEach(m=>{if(m.next){const d=(new Date(m.next)-new Date(todayTW()))/86400e3;const p=pet(m.petId);if(p&&d>=0&&d<=7)out.push({ic:'🩺',t:`${p.name} ${d?d+' 天後':'今天'}要回診（${m.type}${m.title?'・'+m.title:''}）`,go:'home'})}});
  return out;
}
// v2.33：畫面上方的通知條（便利貼、公仔交換共用）
function topPop(text,go){const b=document.createElement('button');b.className='notepop';b.innerHTML=`<b>${esc(text)}</b>${go?'<small>點一下去看看 👉</small>':''}`;document.querySelectorAll('.notepop').forEach(o=>o.remove());document.body.appendChild(b);sfx&&sfx('gift');
  b.onclick=()=>{b.remove();if(go){closeModal();go()}};setTimeout(()=>{if(b.isConnected)b.classList.add('out');setTimeout(()=>b.remove(),500)},9000)}
// 2) 鈴鐺：公仔交換的結果、收到的邀請
function tradeNews(){const me=DB.me;if(!me)return [];const old=Date.now()-3*86400e3,out=[];(DB.trades||[]).forEach(t=>{
  if(t.from===me.id&&t.st!=='wait'&&+t.doneAt>old)out.push({t:t.st==='ok'?`🔄 ${t.toNick} 答應交換了！你拿到「${xcName(t.want)}」`:`🔄 跟 ${t.toNick} 的交換${({no:'被婉拒了',cancel:'取消了',exp:'過期了'})[t.st]||'結束了'}，「${xcName(t.give)}」退回背包`,at:+t.doneAt});
  if(t.to===me.id&&t.st==='wait'&&+t.at>old)out.push({t:`🔄 ${t.fromNick} 想用「${xcName(t.give)}」換你的「${xcName(t.want)}」`,at:+t.at})});return out}
// v2.31：便利貼、回覆直接從便利貼資料算，不會被島上其他動態洗掉
function noteNews(){const h=myHouse(),me=DB.me;if(!h||!me)return [];const out=[],old=Date.now()-3*86400e3;
  (DB.notes||[]).forEach(n=>{if(n.houseId===h.id&&n.byId!==me.id&&+n.createdAt>old)out.push({t:`📝 ${n.by} 在你家貼了${n.secret?'秘密便條 🔒':'便利貼'}${n.text?`：「${n.text}」`:''}`,at:+n.createdAt,hid:n.houseId});
    if(n.byId===me.id||n.houseId===h.id)(n.replies||[]).forEach(r=>{if(r.byId!==me.id&&+r.at>old)out.push({t:`💬 ${r.by} 回覆了${n.byId===me.id?'你':'你家'}的便利貼：「${r.text}」`,at:+r.at,hid:n.houseId})})});return out}
function bellItems(){let seen=0;try{seen=+(localStorage.getItem('mhd_bellseen')||0)}catch(e){}return DB.feed.filter(f=>aboutMe(f.t)&&!/貼了(便利貼|一張秘密便條)/.test(f.t)&&Date.now()-f.at<3*86400e3).concat(noteNews()).concat(typeof xcName==='function'?tradeNews():[]).sort((a,b)=>b.at-a.at).map(f=>({...f,isNew:f.at>seen}))}
// 線上時有人留言、回覆 → 馬上跳出來（每次同步檢查，最多約 45 秒）
function notePop(){let last=0;try{last=+(localStorage.getItem('mhd_notepop')||0)}catch(e){}const L=noteNews(),now=Date.now();if(!last){try{localStorage.setItem('mhd_notepop',now)}catch(e){}return}
  const nw=L.filter(x=>x.at>last).sort((a,b)=>a.at-b.at);if(!nw.length)return;try{localStorage.setItem('mhd_notepop',Math.max(...nw.map(x=>x.at)))}catch(e){}
  const x=nw[nw.length-1],b=document.createElement('button');b.className='notepop';b.innerHTML=`<b>${esc(x.t)}</b>${nw.length>1?`<small>還有 ${nw.length-1} 則新留言</small>`:''}<small>點一下去看看 👉</small>`;
  document.querySelectorAll('.notepop').forEach(o=>o.remove());document.body.appendChild(b);sfx&&sfx('gift');b.onclick=()=>{b.remove();closeModal();openHome(x.hid);setTimeout(()=>{if(typeof noteBook==='function')noteBook()},700)};setTimeout(()=>{if(b.isConnected)b.classList.add('out');setTimeout(()=>b.remove(),500)},9000)}
function noticeSig(){return notices().map(x=>x.t.replace(/\d+/g,'#')).join('|')}
function updBell(){let sig='';try{sig=localStorage.getItem('mhd_bellsig')||''}catch(e){}const n=bellItems().filter(x=>x.isNew).length+unreadLetters(),st=notices().length&&noticeSig()!==sig?1:0,b=$('#belln');b.textContent=n?(n>99?'99+':n):st?'•':'';b.style.display=n||st?'flex':'none'}
$('#bell').onclick=()=>{
  if(!DB.me)return onboarding();if(ONLINE&&!$('#bell').dataset.r){$('#bell').dataset.r=1;sync(true).then(()=>{delete $('#bell').dataset.r;updBell()}).catch(()=>{delete $('#bell').dataset.r})}
  const st=notices(),it=bellItems();
  try{localStorage.setItem('mhd_bellseen',Date.now());localStorage.setItem('mhd_bellsig',noticeSig())}catch(e){}setTimeout(updBell,0);
  openModal(`<h3>🔔 通知</h3>
    ${DB.notice&&DB.notice.t?`<div class="ncard" style="margin:0 0 12px;padding:10px 12px"><b><img class="mic" src="assets/icon/notice.webp?v=622" alt="">島主公告</b><p style="font-size:15px;margin:6px 0 2px">${esc(DB.notice.t)}</p>${DB.notice.at?`<small>${ago(+DB.notice.at)}</small>`:''}</div>`:''}
    ${myHouse()?'':'<p class="lead">有家之後，這裡會通知你家的大小事</p>'}
    ${st.length?`<div class="sec" style="margin-top:0"><h4>📌 現在</h4>${st.map(x=>`<div class="frow"><span>${x.ic} ${esc(x.t)}</span></div>`).join('')}</div>`:''}
    ${lettersSec()}
    ${myHouse()&&ONLINE?'<div class="row2" style="margin-top:8px"><button id="bmail" class="mbtn"><img class="mic" src="assets/icon/mail.webp?v=622" alt="">寫信給島主（建議、回報、許願）</button></div>':''}
    <div class="sec"><h4>🏠 你家的新鮮事<span>最近 3 天</span></h4>${it.length?it.map(f=>`<div class="frow${f.isNew?' mine':''}"${f.hid?` data-bh="${f.hid}" style="cursor:pointer"`:''}><span>${f.isNew?'<b class="dot"></b>':''}${esc(f.t)}</span><span class="ago">${ago(f.at)}</span></div>`).join(''):'<div class="locked">還沒有新鮮事</div>'}</div>
    <div class="row2" style="margin-top:14px">${myHouse()?'<button id="bhome">🏠 回我家</button>':''}<button data-close>關閉</button></div>`);
  if($('#bhome'))$('#bhome').onclick=()=>{closeModal();openHome(myHouse().id)};if($('#bmail'))$('#bmail').onclick=()=>mailAdminSheet();$('#sheet').querySelectorAll('[data-bh]').forEach(r=>r.onclick=()=>{const hid=r.dataset.bh;closeModal();openHome(hid);setTimeout(()=>{if(typeof noteBook==='function')noteBook()},700)});
  bindLetters(()=>$('#bell').click());
  updBell();
};
// ---------- 📮 島主信箱（v1.53） ----------
const MAILT={bug:'🐞 回報問題',idea:'💡 建議',wish:'🌠 遊戲許願',talk:'💬 想說的話'};
const MAILN={bug:'回報問題',idea:'建議',wish:'遊戲許願',talk:'想說的話'};
const MAILP=[['bug','例如：在衣櫃按完成之後，帽子不見了！'],['wish','例如：想要一個飛機造型的小窩！'],['talk','想跟島主說什麼？想邀請朋友一起加入毛很多，或是其他建議都可以跟我說！']];   // v8.16：島主信箱分類
const mic=(k,s)=>`<img class="mic" src="assets/icon/${k}.webp?v=622" alt="" style="width:${s||22}px;height:${s||22}px">`;
const mtag=k=>MAILN[k]?mic(k)+MAILN[k]:'💬';
function shrinkImg(file){return new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=no;fr.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{
  for(const [W,q] of [[520,.6],[420,.5],[340,.45],[280,.4]]){const s=Math.min(1,W/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',q);if(d.length<=44000)return ok(d)}no(new Error('截圖太大了'))};im.src=fr.result};fr.readAsDataURL(file)})}
function mailAdminSheet(type){if(!DB.me)return onboarding();if(!ONLINE)return toast('試做版沒有島主信箱');let t=type&&type!=='idea'?type:'bug',img='';
  const draw=()=>{openModal(`<h3 class="mh3">${mic('mail',34)}島主信箱</h3><p class="lead" style="text-align:center">先選一種，再寫給島主</p>
    <div class="mtypes mtl">${MAILP.map(([k,ex])=>`<button data-mt="${k}" class="${k===t?'on':''}"><b>${mtag(k)}</b><small>（${ex}）</small></button>`).join('')}</div>
    <textarea id="mtx" maxlength="200" rows="5" placeholder="${t==='wish'?'想要什麼新東西？':t==='bug'?'在哪裡、做了什麼、發生什麼事？':'想跟島主說什麼？'}"></textarea><div class="mcnt"><span id="mcn">0</span> / 200</div>
    <div class="row2"><label class="mimg"><input type="file" accept="image/*" id="mfile" hidden><span id="mimgl">📷 附一張截圖（可以不附）</span></label></div><div id="mprev"></div>
    <label class="chk"><input type="checkbox" id="manon"> <img class="mic" src="assets/icon/anon.webp?v=622" alt="">匿名寄出（島主不會知道是誰）</label><div class="err" id="merr"></div>
    <div class="row2"><button data-close>取消</button><button class="primary" id="msend">寄出</button></div>`);
    const tx=$('#mtx');tx.oninput=()=>{$('#mcn').textContent=tx.value.length;$('#merr').textContent=''};
    $('#sheet').querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{const v=tx.value,a=$('#manon').checked;t=b.dataset.mt;draw();$('#mtx').value=v;$('#mcn').textContent=v.length;$('#manon').checked=a;showPrev()});
    const showPrev=()=>{$('#mprev').innerHTML=img?`<div class="mpv"><img src="${img}" alt=""><button id="mrm" aria-label="拿掉截圖">✕</button></div>`:'';$('#mimgl').textContent=img?'📷 換一張截圖':'📷 附一張截圖（可以不附）';if($('#mrm'))$('#mrm').onclick=()=>{img='';showPrev()}};showPrev();
    $('#mfile').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{img=await shrinkImg(f);showPrev()}catch(x){$('#merr').textContent='這張圖讀不進來，換一張試試'}};
    $('#msend').onclick=async()=>{const v=tx.value.trim();if(!v)return $('#merr').textContent='先寫點什麼再寄喔';const b=$('#msend');b.disabled=true;b.textContent='寄送中…';
      try{const r=await call('mailAdmin',{playerId:DB.me.id,type:t,text:v,img,anon:$('#manon').checked});sfx&&sfx('gift');
        openModal(`<div style="text-align:center"><div class="giftopen">${mic('mail',84)}</div><h3>島主收到了！</h3><p class="lead">會盡快回你 🐾${r&&r.left!=null?`<br><small>今天還可以寫 ${r.left} 封</small>`:''}</p></div><div class="row2"><button data-close class="primary">好</button></div>`)}
      catch(x){b.disabled=false;b.textContent='寄出';$('#merr').textContent=x.message}}};
  draw()}
async function adminMailSheet(){let L;try{L=await adminCall('adminMailList')}catch(e){return toast(e.message)}
  const un=L.filter(m=>!m.read).length;
  openModal(`<h3 class="mh3">${mic('mail',34)}島民來信</h3><p class="lead">${L.length?`共 ${L.length} 封${un?`，<b>${un} 封未讀</b>`:''}`:'還沒有人寫信來'}</p>
    <div class="mlist">${L.map(m=>`<button class="mrow${m.read?'':' unread'}" data-mid="${m.id}"><span class="mt">${mic(m.type in MAILN?m.type:'talk',30)}</span><span class="mn">${m.anon?'<img class="mic" src="assets/icon/anon.webp?v=622" alt="">匿名':esc(m.nick)}${m.replied?' <small>✅ 已回</small>':''}<small>${esc(m.text.slice(0,24))}${m.text.length>24?'…':''}${m.img?' 📷':''}</small></span><span class="ago">${ago(m.at)}</span></button>`).join('')}</div>
    <div class="row2"><button id="amback">← 島主後台</button></div>`);
  $('#amback').onclick=adminSheet;
  $('#sheet').querySelectorAll('[data-mid]').forEach(b=>b.onclick=()=>adminMailOne(L.find(m=>m.id===b.dataset.mid)))}
function adminMailOne(m){if(!m.read){m.read=true;DB.amail=Math.max(0,(+DB.amail||0)-1);updAdminBadge();adminCall('adminMailMark',{id:m.id,read:1}).catch(()=>{})}
  if(m.type==='deco')return adminDecoOne(m);
  openModal(`<h3 class="mh3">${mtag(m.type)}</h3><p class="lead">${m.anon?'<img class="mic" src="assets/icon/anon.webp?v=622" alt="">匿名島民':`${esc(m.nick)}${m.house?'・'+esc(m.house):''}`}・${ago(m.at)}</p>
    <div class="mbody">${esc(m.text)}</div>${m.img?`<img class="mshot" src="${m.img}" alt="截圖">`:''}
    <div class="sec adm"><h4>${mic('letter',20)} 回信${m.replied?'<span>已經回過了</span>':''}</h4><textarea id="arb" maxlength="500" rows="3" placeholder="想回什麼？"></textarea>
      <div class="row2"><input id="arc" type="number" min="0" placeholder="附金幣"><input id="art" type="number" min="0" placeholder="附抽卡券"></div>
      <div class="row2"><button class="primary" id="arsend">寄出回信</button></div></div>
    <div class="row2"><button id="amk">${m.read?'標成未讀':'標成已讀'}</button><button id="adel">🗑️ 刪除</button></div>
    <div class="row2"><button id="am2">← 島民來信</button></div>`);
  $('#am2').onclick=adminMailSheet;
  $('#amk').onclick=async()=>{m.read=!m.read;try{await adminCall('adminMailMark',{id:m.id,read:m.read?1:0})}catch(e){}adminMailSheet()};
  $('#adel').onclick=async e=>{if(!armBtn(e.target,'確定刪除？'))return;try{await adminCall('adminMailDelete',{id:m.id});toast('刪掉了')}catch(x){toast(x.message)}adminMailSheet()};
  $('#arsend').onclick=async()=>{const body=$('#arb').value.trim();if(!body)return toast('先寫回信內容');
    const title='📮 島主回信：'+(MAILT[m.type]||'').replace(/^\S+\s/,'');
    try{await adminCall('adminLetter',{to:m.fromId,title:title.slice(0,30),body,coins:+$('#arc').value||0,tickets:+$('#art').value||0});await adminCall('adminMailMark',{id:m.id,replied:1});m.replied=true;toast('回信寄出了');adminMailSheet()}catch(e){toast(e.message)}}}

// ---------- 🔔 通知真實狀態＋回報給島主（v1.54） ----------
const PUSHLBL={on:'🔔 通知：已開啟',off:'🔕 通知：未開啟',denied:'🔕 通知：被關掉',home:'📲 通知：先加主畫面',na:'🔕 通知：不支援'};
async function pushStatus(){if(!ONLINE||!DB.me)return '';if(isIOS&&!isStandalone())return 'home';if(!('Notification' in window)||!OS_ON)return 'na';
  const perm=Notification.permission;if(perm==='denied')return 'denied';if(perm!=='granted')return 'off';
  const st=await osState();return st&&st.ext===DB.me.id&&st.opted!==false&&st.sub?'on':'off'}
function pushReport(s){if(!ONLINE||!DB.me||!s)return;let last='';try{last=localStorage.getItem('mhd_pushrep')||''}catch(e){}
  const k=DB.me.id+':'+s+':'+todayTW();if(last===k)return;
  call('pushState',{playerId:DB.me.id,st:s},true).then(()=>{try{localStorage.setItem('mhd_pushrep',k)}catch(e){}}).catch(()=>{})}
async function refreshPushBtn(){const b=$('#mpush');if(!b)return;const s=await pushStatus();if(s&&$('#mpush')===b){b.textContent=PUSHLBL[s]||PUSHLBL.off;b.classList.toggle('pushoff',s!=='on')}pushReport(s)}
let pushChecked=0;function pushCheckLater(){if(pushChecked||!ONLINE||!DB.me)return;pushChecked=1;setTimeout(()=>pushStatus().then(pushReport),5000)}
const PUSHIC={on:'🔔',off:'🔕',denied:'🔕',home:'📲',na:'🔕'};
function pushIc(p){return `<span class="pic" title="${p.pushSt?PUSHLBL[p.pushSt]||'':'還沒回報'}">${PUSHIC[p.pushSt]||'❔'}</span>`}

// ================= 加到主畫面 =================
const isStandalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
const UA=navigator.userAgent,isIOS=/iPhone|iPad|iPod/.test(UA),inLine=/ Line\//i.test(UA),inApp=/FBAN|FBAV|Instagram|Line\//i.test(UA);
let installEvt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e});
if(ONLINE&&inLine&&!/openExternalBrowser=1/.test(location.search)){try{const u=new URL(location.href);u.searchParams.set('openExternalBrowser','1');location.replace(u.toString())}catch(e){}}
const inviteUrl=()=>{try{const u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('openExternalBrowser','1');return u.toString()}catch(e){return location.href}};
const SHARE_SVG='<svg width="18" height="20" viewBox="0 0 18 20" style="vertical-align:-3px"><path d="M9 1v12M5 5l4-4 4 4" fill="none" stroke="#2d7ff9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 8H3v11h12V8h-2" fill="none" stroke="#2d7ff9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let hgShown=false;
function hgDue(){if(isStandalone()||hgShown)return false;if(isIOS&&!inApp)return true;let s={};try{s=JSON.parse(localStorage.getItem('mhd_hg')||'{}')}catch(e){}return !((+s.n||0)>=3||(s.n&&Date.now()-(+s.at||0)<3*864e5))}
function hgThen(then){if(hgDue())homeGuide(true,then);else then()}
function homeGuide(auto,then){
  if(auto&&isStandalone())return then&&then();if(auto)hgShown=true;
  const lead=`<p class="lead hglead"><b>把毛很多加入主畫面，遊戲版面更完整</b><br>像 App 一樣一鍵打開，還能收到毛孩的通知 🐾</p>`;
  let ic='📲',ttl='加到主畫面',body;
  if(inApp){ic='🧭';ttl='先換到瀏覽器打開';body=`<p class="lead hglead"><b>在 LINE／IG 裡沒辦法加到主畫面</b><br>換到瀏覽器打開，遊戲版面更完整，資料也比較不會不見</p><ol class="steps2"><li>點右上或右下角的「⋯」</li><li>選「用預設瀏覽器開啟」或「在 Safari 中開啟」</li><li>打開後會再教你加到主畫面</li></ol><div class="row2"><button id="hgcopy">🔗 複製網址，自己貼到 Safari</button></div>`}
  else if(isIOS){const pin=DB.me&&DB.me.pin;body=lead+`<div class="a2st"><div><span class="n">1</span><span class="ic dots">•••</span><span>點右下角的<b>「•••」</b><small>如果下面是一整排按鈕，就直接點中間的分享 ${SHARE_SVG}</small></span></div>
      <div><span class="n">2</span><span class="ic">${SHARE_SVG}</span><span>點<b>「分享」</b></span></div>
      <div><span class="n">3</span><span class="ic">⊞</span><span>往下滑，點<b>「加入主畫面」</b></span></div>
      <div><span class="n">4</span><span class="ic" style="font-size:12px;color:#2f7cf6;font-weight:900">加入</span><span>右上角按<b>「加入」</b></span></div>
      <div><span class="n">5</span><span class="ic"><img src="assets/ui/logo.webp" alt=""></span><span>回到主畫面，<b>點毛很多的圖示</b>打開</span></div></div>
      ${DB.me&&DB.me.houseId?`<div class="a2tip">💡 從主畫面打開後選<b>「加入現有家庭」</b>→ 打家庭密碼 → 點自己的名字，再打這組<b>換機碼</b>就會接回你的帳號：<b class="a2pin">${pin?esc(pin):'－'}</b>${pin?'':'<br><small>（換機碼同步後會出現在「👤 我的設定」）</small>'}</div>`:''}`}
  else if(installEvt){ttl='把毛很多裝到手機';body=lead+`<p class="lead" style="font-size:12px">按一下就好，不用去商店下載</p><div class="row2"><button class="primary" id="doinstall">📲 安裝到手機</button></div>`}
  else body=lead+`<ol class="steps2"><li>點瀏覽器右上角的「⋮」</li><li>選「<b>加到主畫面</b>」或「安裝應用程式」</li></ol>`;
  openModal(`<div style="text-align:center"><div class="giftopen">${ic}</div><h3>${ttl}</h3></div>${isStandalone()?'<p class="lead">你已經是從主畫面打開的了 ✅</p>':body}
    <div class="row2" style="margin-top:12px">${auto?'<button id="hglater">之後再說</button><button class="primary" id="hgok">知道了</button>':'<button data-close>關閉</button>'}</div>`,!!auto);
  ['hglater','hgok'].forEach(k=>{if($('#'+k))$('#'+k).onclick=()=>{closeModal();if(then)then()}});
  if($('#doinstall'))$('#doinstall').onclick=async()=>{try{installEvt.prompt();await installEvt.userChoice}catch(e){}installEvt=null;closeModal()};
  if($('#hgcopy'))$('#hgcopy').onclick=async()=>{try{await navigator.clipboard.writeText(inviteUrl());toast('網址複製好了，打開 Safari 貼上就好')}catch(e){toast(inviteUrl())}};
  if(auto){try{const s=JSON.parse(localStorage.getItem('mhd_hg')||'{}');s.n=(+s.n||0)+1;s.at=Date.now();localStorage.setItem('mhd_hg',JSON.stringify(s))}catch(e){}}
}
// 第一次打開就跳（參觀的人也會跳）；之後再說 → 3 天後再跳，最多 3 次；從主畫面打開的不跳
(function(){if(!hgDue())return;let tries=0;const t=setInterval(()=>{if(++tries>60||!hgDue())return clearInterval(t);if(!$('#modal').classList.contains('hidden')||document.querySelector('.gacha'))return;clearInterval(t);homeGuide(true)},1200)})();

