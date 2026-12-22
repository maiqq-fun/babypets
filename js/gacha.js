// 毛很多｜限定玩具、抽卡與等級、睡覺選單、遛遛
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 限定玩具 =================
Object.assign(ITEMS,{
  crown:{name:'皇冠軟墊',emo:'👑',kind:'toy',price:0,limited:true},starlamp:{name:'星星小夜燈',emo:'🌟',kind:'toy',price:0,limited:true},
  rainbow:{name:'彩虹球',emo:'🌈',kind:'toy',price:0,limited:true},castle:{name:'毛孩城堡',emo:'🏰',kind:'toy',price:0,limited:true}});
// 第八次更新：新玩具（sz＝大小倍率、an＝動畫）
Object.assign(ITEMS,{
  robot:{name:'掃地機器人',emo:'🤖',kind:'toy',price:160,sz:1.25,an:'roam'},
  bubble:{name:'泡泡機',emo:'🫧',kind:'toy',price:120,sz:1.2,fxk:'bubble'},
  purifier:{name:'空氣清淨機',emo:'🌬️',kind:'toy',price:150,sz:1.35,an:'glowb'},
  dehumid:{name:'除濕機',emo:'💧',kind:'toy',price:140,sz:1.3,fxk:'cloud'},
  fountain:{name:'自動飲水機',emo:'⛲',kind:'toy',price:120,sz:1.25,an:'ripple'},
  train:{name:'小火車',emo:'🚂',kind:'toy',price:100,sz:1.2,an:'train'},
  swing:{name:'鞦韆',emo:'🪢',kind:'toy',price:90,sz:1.6,an:'sway'},
  cattree:{name:'貓跳台',emo:'🐈',kind:'toy',price:120,sz:1.7},
  scratch:{name:'貓抓板',emo:'🐾',kind:'toy',price:60,sz:1.3},
  piggy:{name:'小豬撲滿',emo:'🐷',kind:'toy',price:70,sz:1.1,an:'shine'},
  teddy:{name:'熊熊玩偶',emo:'🧸',kind:'toy',price:60,sz:1.2,fxk:'heart'},
  tumbler:{name:'不倒翁',emo:'🐱',kind:'toy',price:50,sz:1.05,an:'tumble'},
  blanket:{name:'小毯毯',emo:'🧺',kind:'toy',price:40,sz:1.5,flat:true},
  rings:{name:'套圈圈',emo:'⭕',kind:'toy',price:40,sz:1.05},
  squeaky:{name:'尖叫雞',emo:'🐔',kind:'toy',price:40,sz:1.1,fxk:'squawk'},
  trash:{name:'垃圾堆',emo:'🗑️',kind:'toy',price:20,sz:1.2,an:'rummage'},
  xmastree:{name:'聖誕樹',emo:'🎄',kind:'toy',price:0,limited:true,sz:1.6,an:'twinkle'},
  crystal:{name:'開運水晶',emo:'🔮',kind:'toy',price:0,limited:true,sz:1.2,an:'glowp'}
});
// v1.36：新玩具與零食
// v1.66 新玩具 32 款（黑白奶茶色系＋狗狗玩具）
Object.assign(ITEMS,{
  n_bowl:{name:'骨頭飼料碗',emo:'🥣',kind:'toy',price:50,sz:1.1},
  n_catbed:{name:'黑貓耳睡床',emo:'🛏️',kind:'toy',price:110,sz:1.45},
  n_cattree:{name:'貓咪公寓跳台',emo:'🐈',kind:'toy',price:150,sz:1.75},
  n_fishrope:{name:'魚骨拉繩',emo:'🐟',kind:'toy',price:40,sz:1.05,an:'tumble'},
  n_carrier:{name:'外出提籠',emo:'🧳',kind:'toy',price:90,sz:1.3},
  n_catpillow:{name:'貓臉抱枕',emo:'🐱',kind:'toy',price:50,sz:1.15},
  n_pawlamp:{name:'肉球小夜燈',emo:'🐾',kind:'toy',price:70,sz:1.15,an:'glowb'},
  n_humid:{name:'貓耳加濕器',emo:'💨',kind:'toy',price:110,sz:1.25,fxk:'cloud'},
  n_treatjar:{name:'骨頭零食罐',emo:'🫙',kind:'toy',price:60,sz:1.1},
  n_litter:{name:'貓砂屋',emo:'🏠',kind:'toy',price:80,sz:1.35},
  n_spacepack:{name:'太空艙背包',emo:'🎒',kind:'toy',price:100,sz:1.3},
  n_cavebed:{name:'星星貓窩',emo:'⭐',kind:'toy',price:120,sz:1.45},
  n_groom:{name:'美容工具籃',emo:'🪮',kind:'toy',price:70,sz:1.15},
  n_bonecab:{name:'骨頭收納櫃',emo:'🗄️',kind:'toy',price:120,sz:1.5},
  n_armchair:{name:'懶骨頭沙發',emo:'🛋️',kind:'toy',price:130,sz:1.5},
  n_bookshelf:{name:'打盹書櫃',emo:'📚',kind:'toy',price:100,sz:1.4},
  n_lava:{name:'熔岩燈',emo:'🔮',kind:'toy',price:80,sz:1.25,an:'glowp'},
  n_diffuser:{name:'蝴蝶結香氛',emo:'🎀',kind:'toy',price:60,sz:1.15},
  n_memoboard:{name:'照片網格板',emo:'🖼️',kind:'toy',price:70,sz:1.35},
  n_mouse:{name:'小老鼠玩偶',emo:'🐭',kind:'toy',price:40,sz:1.0,an:'tumble'},
  n_balltower:{name:'軌道球塔',emo:'🎡',kind:'toy',price:70,sz:1.15,an:'wob'},
  n_ringrope:{name:'麻花拉環',emo:'⭕',kind:'toy',price:40,sz:1.05},
  n_feeder:{name:'貓咪漏食球',emo:'🟤',kind:'toy',price:50,sz:1.05,an:'tumble'},
  n_tunnel:{name:'貓咪隧道',emo:'🕳️',kind:'toy',price:90,sz:1.4},
  n_springstar:{name:'彈簧星星',emo:'🌟',kind:'toy',price:50,sz:1.1,an:'wob'},
  n_bonepillow:{name:'蝴蝶結骨頭枕',emo:'🦴',kind:'toy',price:50,sz:1.15},
  n_ropeknot:{name:'拔河繩結',emo:'🪢',kind:'toy',price:35,sz:1.05},
  n_dogplush:{name:'愛心狗狗玩偶',emo:'🐶',kind:'toy',price:60,sz:1.15,fxk:'heart'},
  n_spikyball:{name:'刺刺球',emo:'🔵',kind:'toy',price:35,sz:1.0,an:'tumble'},
  n_puzzleball:{name:'骨頭漏食球',emo:'🟣',kind:'toy',price:50,sz:1.05,an:'tumble'},
  n_teether:{name:'彩虹潔牙圈',emo:'🌈',kind:'toy',price:40,sz:1.05},
  n_frisbee:{name:'飛盤',emo:'🥏',kind:'toy',price:40,sz:1.05}
});
Object.assign(ITEMS,{
  tuna:{name:'鮪魚罐頭',emo:'🥫',kind:'treat',price:20,fav:['貓']},
  catgrass:{name:'貓草',emo:'🌿',kind:'treat',price:15,fav:['貓','兔']},
  milk:{name:'寵物牛奶',emo:'🥛',kind:'treat',price:15,fav:['狗','其他']},
  sweetpotato:{name:'地瓜乾',emo:'🍠',kind:'treat',price:15,fav:['狗']},
  apple:{name:'蘋果片',emo:'🍎',kind:'treat',price:10,fav:['兔','倉鼠']},
  pudding:{name:'布丁',emo:'🍮',kind:'treat',price:25,fav:['其他','貓']},
  chewstick:{name:'潔牙棒',emo:'🦴',kind:'treat',price:20,fav:['狗']},
  strawberry:{name:'草莓',emo:'🍓',kind:'treat',price:10,fav:['兔','鳥']},
  sofa:{name:'貓掌沙發',emo:'🛋️',kind:'toy',price:120,sz:1.5},
  globe:{name:'地球儀',emo:'🌍',kind:'toy',price:70,sz:1.15,an:'wob'},
  mushlamp:{name:'蘑菇檯燈',emo:'🍄',kind:'toy',price:80,sz:1.45,an:'glowb'},
  monstera:{name:'龜背芋盆栽',emo:'🪴',kind:'toy',price:60,sz:1.4,an:'sway'},
  yarnbasket:{name:'毛線籃',emo:'🧶',kind:'toy',price:50,sz:1.15},
  dinerbowl:{name:'雙碗餐桌',emo:'🥣',kind:'toy',price:60,sz:1.25},
  record:{name:'唱片機',emo:'🎶',kind:'toy',price:90,sz:1.15,fxk:'notes'},
  pumpkin:{name:'南瓜燈',emo:'🎃',kind:'toy',price:50,sz:1.2,an:'glowb'},
  fishbowl:{name:'金魚缸',emo:'🐠',kind:'toy',price:100,sz:1.25,an:'ripple',fxk:'bubble'},
  heater:{name:'小暖爐',emo:'🔥',kind:'toy',price:110,sz:1.3,an:'glowb'},
  coatrack:{name:'衣帽架',emo:'🧣',kind:'toy',price:60,sz:1.6},
  clock:{name:'老爺鐘',emo:'🕰️',kind:'toy',price:120,sz:1.9,fxk:'tick'},
  cocoa:{name:'可可小圓桌',emo:'☕',kind:'toy',price:50,sz:1.2,fxk:'cloud'},
  books:{name:'書堆',emo:'📚',kind:'toy',price:40,sz:1.1},
  piano:{name:'小鋼琴',emo:'🎹',kind:'toy',price:150,sz:1.6,fxk:'notes'},
  plantshelf:{name:'花架',emo:'🌼',kind:'toy',price:90,sz:1.6,an:'sway'},
  slide:{name:'溜滑梯',emo:'🛝',kind:'toy',price:120,sz:1.6},
  teepee:{name:'帳篷小屋',emo:'⛺',kind:'toy',price:130,sz:1.6},
  rainbowball:{name:'彩虹大球',emo:'🔴',kind:'toy',price:60,sz:1.25,an:'tumble'},
  fan:{name:'電風扇',emo:'🌀',kind:'toy',price:70,sz:1.3,an:'wob'},
  balloons:{name:'氣球束',emo:'🎈',kind:'toy',price:40,sz:1.5,an:'float'},
  unicorn:{name:'獨角獸搖搖馬',emo:'🦄',kind:'toy',price:0,limited:true,sz:1.4,an:'tumble'},
  balloonair:{name:'熱氣球',emo:'🎈',kind:'toy',price:0,limited:true,sz:1.5,an:'float'},
  gacha:{name:'扭蛋機',emo:'🍬',kind:'toy',price:0,limited:true,sz:1.3,an:'shine'}
});
// ================= 🎟️ 抽卡與等級 =================
// v9.23：抽卡和「我的設定」合成一顆按鈕（#me）；上面不用滑就看得到：今日任務、等級、金幣、抽卡券
// v9.30：升級與獎勵說明（從個人頁搬到島民中心右側）
function rewSheet(){
  openModal(`<div class="rewsh"><h3 style="text-align:center">升級與獎勵</h3>
  <div class="rewc"><div class="rw"><img src="assets/icon/up.webp?v=622" alt=""><div><b>怎麼升級</b><p>在島上做任何事都會加愛心，集滿就升一級，送 1 張抽卡券和 🪙${LV_BONUS}</p></div></div>
    <div class="rw"><img src="assets/icon/coin.webp?v=622" alt=""><div><b>怎麼賺錢</b><p>照顧毛孩、去別人家串門子、跟旅客聊天、做每日任務都會給金幣；路上的錢袋要快點撿！等級到了還可以蓋民宿、種菜賺更多</p></div></div></div>
  <div class="sec"><h4>每件事的獎勵</h4><div class="frow"><span>每日簽到</span><span>見簽到卡・連續 7 天送抽卡券</span></div>${Object.values(REW).map(e=>`<div class="frow"><span>${e.n}</span><span>${e.x?`+${e.x} 💗`:''}${e.c?` +${e.c} 🪙`:''}${e.cap?`・前 ${e.cap} 次`:''}${e.cap&&e.after&&(e.after.x||e.after.c)?`<small class="aft">之後 ${e.after.x?`+${e.after.x} 💗`:''}${e.after.c?` +${e.after.c} 🪙`:''}</small>`:e.cap?'<small class="aft">之後沒有</small>':''}</span></div>`).join('')}</div>
  <div class="sec"><h4>卡包裡有什麼</h4><div class="rwpk">${[['零食包（隨機 3 個）',35],['玩具',23],['金幣 🪙100～2000',15],['房間（不會重複）',12],['配件',10]].map(([t,n])=>`<div><span>${t}</span><i style="width:${n*2.6}%"></i><em>${n}%</em></div>`).join('')}</div></div>
  <div class="row2" style="margin-top:12px"><button data-close>關閉</button></div></div>`)}
function missionsSheet(){
  if(!DB.me)return onboarding();
  const h=myHouse(),own=h?owned(h.id):new Set(),g=DB.game,xp=g.xp||0,lv=g.lv||1,isMH=!!(h&&window.MH&&MH.on(h));
  openModal(`<h3>👤 ${esc(DB.me.nick)}</h3><p class="lead" style="margin-bottom:8px">${h?`你是「${esc(h.name)}」的家人`:'你還沒有家，正在島上逛逛'}</p>
  ${dmHTML()}
  ${tdHTML()}
  <div class="mystat">
    <div class="mt lv"><small>等級</small><b>Lv.${lv}</b><div class="xpbar"><i style="width:${Math.min(100,xp/xpNeed(lv)*100)}%"></i></div><em>${xp} / ${xpNeed(lv)} 💗</em></div>
    <div class="mt coin"><small>金幣</small><b>🪙 ${g.coins||0}</b><button id="toshop">去商店</button></div>
    <div class="mt tix"><small>抽卡券</small><b>${g.tickets} 張</b><button id="draw" ${g.tickets&&h?'':'disabled'}>開卡包</button></div>
  </div>
  ${h?'':'<div class="hint" style="text-align:center;margin:-4px 0 10px">有家之後才能開卡包，券會先幫你存著</div>'}
  <div class="mday">${[['mci','calendar','簽到',((g.ci||{}).last)===todayTW()],['mveg','vegsell','菜叔蔬果任務',!!(PKP.hard()||vqGet()).done],['marc','claw','玩個毛挑戰',!!acGet().done]].map(([id,ic,t,ok])=>`<button id="${id}" class="noic${ok?' ok':''}"><img src="assets/icon/${ic}.webp?v=622" alt=""><span>${t}</span>${ok?'<img class="mok" src="assets/icon/check.webp?v=622" alt="">':''}</button>`).join('')}</div>
  ${h?'':'<div class="row2"><button id="mbuild">🏠 蓋我的家</button><button id="mjoin">🔑 加入家人的家</button></div>'}
  ${adminPw()?'<div class="row2"><button id="madmin">👑 島主後台'+(DB.amail?' <b class="mbadge">📮 '+DB.amail+'</b>':'')+'</button></div>':''}
  <div class="sec"><h4>⚙️ 設定</h4>
    ${fld('mn','暱稱',`<input id="mn" maxlength="12" value="${esc(DB.me.nick)}">`)}
    <div class="row2"><button class="primary" id="msave">儲存暱稱</button></div>
    <div class="row2" style="margin-top:8px"><button id="mguide">📲 加到主畫面</button><button id="minv">🔗 複製邀請連結</button></div>${ONLINE&&h?'<div class="row2"><button id="mmail" class="mbtn"><img class="mic" src="assets/icon/mail.webp?v=622" alt="">島主信箱</button></div>':''}
    <div class="row2" style="margin-top:8px"><button id="msnd">${sndOn?'🔊 音效：開':'🔇 音效：關'}</button>${ONLINE?`<button id="mpush">🔔 通知…</button>`:''}</div>
    ${ONLINE?`<div class="codebox"><div><small>我的 PIN 碼（4 個數字，換手機、被登出時用）</small><b>${esc(DB.me.pin||'同步後就會出現')}</b></div><span class="cbtns"><button id="mpine">✏️ 改</button></span></div>`:''}
    ${ONLINE&&h?`<div class="codebox"><div><small>我的家庭鑰匙碼（6 碼，新家人加入、舊家人回家時用）</small><b>${esc(h.key||'同步後就會出現')}</b></div><span class="cbtns"><button id="mkey">複製</button> <button id="mkeye">✏️ 改</button></span></div>`:''}
    ${ONLINE?'<p class="lead" style="font-size:12px;text-align:center;margin:4px 0">兩組都可以隨時改，忘記的話問島主</p><div class="row2" style="margin-top:4px"><button id="mrec">🔑 登入其他帳號</button></div>':''}
    <p class="lead" style="font-size:11px;opacity:.6;margin:8px 0 0">App 版本 ${typeof APP_VER!=='undefined'?APP_VER:''}</p></div>
  ${DB.me?plMineHTML():''}
  ${h&&isMH?`<div class="sec"><h4>🏰 ${esc(h.name)}・豪宅</h4><details class="earn"><summary>🏠 房間收藏（${CARDS.filter(c=>c.r!=='H'&&own.has(c.id)).length} / ${CARDS.filter(c=>c.r!=='H'&&!c.off).length}）・換回一般房子可使用</summary>`:''}
  ${h?`<div class="sec"${isMH?' style="margin:0;border:0;padding:0;background:none;box-shadow:none"':''}>${isMH?'':`<h4>🏠 ${esc(h.name)}・房間收藏<span>${CARDS.filter(c=>c.r!=='H'&&own.has(c.id)).length} / ${CARDS.filter(c=>c.r!=='H'&&!c.off).length}</span></h4>`}
  <div class="coll">${ROOMS.map(([k,n])=>`<div class="mini" style="--rc:#d8c8b4" title="${n}（初始）"><div class="art"><img src="${roomImg(k)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div><em>初始</em></div>`).join('')}
  ${CARDS.filter(c=>(c.r!=='H'&&!c.off)||own.has(c.id)).map(c=>{const o=own.has(c.id);return `<div class="mini ${o?'':'locked'}" style="--rc:${RAR[c.r].color}" title="${o?c.name:'未收集'}"><div class="art">${cardArt(c)}</div>${o?'':'<span>？</span>'}</div>`}).join('')}</div>
  <div class="hint">外框：<span style="color:${RAR.N.color}">■ 普通</span>　<span style="color:${RAR.R.color}">■ 稀有</span>　<span style="color:${RAR.SSR.color}">■ 超稀有</span>${CARDS.some(c=>c.r==='H'&&own.has(c.id))?`　<span style="color:${RAR.H.color}">■ 限定款</span>`:''}・${isMH?'豪宅不能用這些房間，換回一般房子就能在「⚙️ 家」換':'在「⚙️ 家」可以換房間'}</div></div>
  ${isMH?`</details>${isFamily(h.id)?'<div class="row2" style="margin-top:8px"><button id="mhdown">🏠 變回一般房子</button></div><div class="hint">豪宅限定的家具將無法使用，且下次要升級成豪宅要重新付費</div>':''}</div>`:''}
`:''}
  <div class="row2" style="margin-top:14px"><button data-close>關閉</button></div>`);
  $('#draw').onclick=()=>{closeModal();openPack()};
  $('#toshop').onclick=()=>shopSheet();if($('#mhdown'))$('#mhdown').onclick=()=>MH.downSheet();
  $('#mguide').onclick=()=>homeGuide(false);if($('#mmail'))$('#mmail').onclick=()=>mailAdminSheet();$('#msnd').onclick=()=>{sndOn=!sndOn;avSave('snd',sndOn);$('#msnd').textContent=sndOn?'🔊 音效：開':'🔇 音效：關';updSndBtns();if(sndOn)sfx('tap')};if($('#madmin'))$('#madmin').onclick=adminSheet;$('#mci').onclick=checkinSheet;if($('#mrec'))$('#mrec').onclick=()=>{closeModal();loginFlow((myHouse()||{}).id)};
  if($('#mpine'))$('#mpine').onclick=pinSheet;if($('#mkeye'))$('#mkeye').onclick=keySheet;if($('#mkey'))$('#mkey').onclick=async()=>{const k=(myHouse()||{}).key;if(!k)return;try{await navigator.clipboard.writeText(k);toast('家庭鑰匙碼已複製 🔑')}catch(e){toast(k)}};if($('#mpush')){$('#mpush').onclick=pushSheet;refreshPushBtn()}
  $('#minv').onclick=async()=>{const u=inviteUrl();try{await navigator.clipboard.writeText(u);toast('邀請連結已複製，貼到 LINE 給朋友吧 🔗')}catch(e){toast(u)}};
  $('#msave').onclick=async()=>{const n=$('#mn').value.trim();if(!n)return toast('暱稱不能空白');
    try{await call('savePlayer',{player:{id:DB.me.id,nick:n,game:DB.game}})}catch(e){toast(e.message);return}DB.me.nick=n;save();closeModal();toast('暱稱改好了')};
  $('#mveg').onclick=()=>{vegSheet('quest');MBACK=missionsSheet};$('#marc').onclick=()=>{acSheet();MBACK=missionsSheet};   // v9.70：從個人頁點開的，關掉回個人頁
  if($('#mbuild'))$('#mbuild').onclick=()=>{closeModal();autoHome()};
  if($('#mjoin'))$('#mjoin').onclick=()=>ONLINE?keyJoinFlow():joinFlow();
}
// 🏰 v6.00：豪宅玩家抽卡抽到豪宅限定家具（不含樓梯、佈告欄這種一個家只有一個的）
function mhfPick(){const L=Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return it&&it.mho&&!it.off&&!it.honor&&!/^(st_|nb_)/.test(id)});return L.length?L[Math.floor(Math.random()*L.length)]:null}
function rollPack(h){
  const g=DB.game,own=owned(h.id),left=h.mh?[]:CARDS.filter(c=>c.r!=='H'&&!c.off&&!bgOff(c.id)&&!own.has(c.id));g.pity=(g.pity||0)+1;   // v4.30：豪宅的家抽不到房間背景
  let type;
  if(g.pity>=10)type=h.mh&&mhfPick()?'mhf':left.length?'room':'coin';
  else{const w={treat:42,toy:28,room:left.length?6:0,mhf:h.mh&&mhfPick()?15:0,limited:0,acc:accLeft(h.id).length?12:0,coin:18,cab:hasShow(h)?10:0};let x=Math.random()*Object.values(w).reduce((a,b)=>a+b,0);for(const k in w){if((x-=w[k])<0){type=k;break}}}
  if(type==='coin'){const r=Math.random(),pick=a=>a[Math.floor(Math.random()*a.length)];   // v2.14：卡包抽到金幣 100～2000
    return {type,amt:r<.017?2000:r<.083?pick([1000,1200,1500]):r<.306?pick([400,500,600,800]):pick([100,150,200,300])}}
  if(type==='room'){g.pity=0;const avail=Object.keys(RAR).filter(r=>left.some(c=>c.r===r));let x=Math.random()*avail.reduce((a,r)=>a+RAR[r].w,0),r=avail[0];for(const k of avail){if((x-=RAR[k].w)<0){r=k;break}}
    const pool=left.filter(c=>c.r===r);return {type,card:pool[Math.floor(Math.random()*pool.length)]}}
  const pick=f=>{const ids=Object.keys(ITEMS).filter(id=>f(ITEMS[id])&&!ITEMS[id].off);return ids[Math.floor(Math.random()*ids.length)]};
  if(type==='mhf'){g.pity=0;return {type,items:[mhfPick()]}}
  if(type==='acc'){const L=accLeft(h.id);return {type,acc:L[Math.floor(Math.random()*L.length)]}}
  if(type==='cab'){const L=Object.keys(SHOW_CABS),w2=L.map(id=>600/SHOW_CABS[id].p);let x=Math.random()*w2.reduce((a,b)=>a+b,0),id=L[0];for(let i=0;i<L.length;i++){if((x-=w2[i])<0){id=L[i];break}}return {type,cab:id}}   // 便宜的櫃子比較常出現
  if(type==='treat')return {type,items:[0,1,2,3,4].map(()=>pick(i=>i.kind==='treat'&&!i.bday))};   // v2.22：零食 3 → 5 個
  if(type==='toy')return {type,items:[0,1].map(()=>pick(i=>i.kind==='toy'&&!i.limited))};       // 玩具 1 → 2 個
  if(left.length===0&&g.pity>=10)g.pity=0;
  return {type:'limited',items:[pick(i=>i.limited)]};
}
const PACK_IMGS=['assets/ui/pack.webp','assets/arcade/card_back.webp','assets/arcade/card_back_mh.webp','assets/ui/logo.webp'];let packReady=null;
function preloadPack(){if(!packReady)packReady=Promise.all(PACK_IMGS.map(src=>new Promise(res=>{const i=new Image();i.onload=()=>{(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(res)};i.onerror=res;i.src=src})));return packReady}
setTimeout(preloadPack,2500);
function packNotice(go){openModal(`<div style="text-align:center"><div style="font-size:44px">🎉</div><h3>房間都收集完了！</h3><p class="lead">這次卡包會抽到零食、玩具或配件喔</p></div><div class="row2"><button data-close>先不要</button><button class="primary" id="pkgo">好，開卡包</button></div>`);$('#pkgo').onclick=()=>{closeModal();go()}}
function openPack(o){o=o||{};
  const h=myHouse();if(!h||(!o.free&&DB.game.tickets<1))return;
  if(!o.ok&&!h.mh&&CARDS.filter(c=>c.r!=='H').every(c=>owned(h.id).has(c.id)))return packNotice(()=>openPack(Object.assign({},o,{ok:1})));
  const R=rollPack(h);if(!o.free)DB.game.tickets--;
  let face,cap,rc,glow,ftxt='',rar='N';
  if(R.type==='room'){const c=R.card;rar=c.r;const own=owned(h.id);own.add(c.id);DB.owned[h.id]=[...own];rc=RAR[c.r].color;glow=RAR[c.r].glow;
    face=cardArt(c);cap=`<b>${'★'.repeat(c.r==='SSR'?3:c.r==='R'?2:1)} ${RAR[c.r].name}房間</b><span>${c.name}</span>`;
    ftxt=`${DB.me.nick} 為 ${h.name} 抽到了 ${c.r==='SSR'?'✨超稀有・':c.r==='R'?'稀有・':''}${c.name}${c.r==='SSR'?'✨':''}`;
    call('drawCard',Object.assign(cred(),{cardId:c.id,feedText:ftxt}),true).catch(e=>toast('收藏沒存到：'+e.message))}
  else if(R.type==='coin'){const big=R.amt>=1000;grant(0,R.amt);rar=R.amt>=2000?'SSR':big?'R':'N';rc=big?'#e8a400':'#e9c15c';glow=big?'rgba(255,214,90,1)':'rgba(255,230,160,.8)';
    face=`<div class="itemface" style="flex-direction:column;gap:6px"><img src="assets/ui/luckybag.webp" alt="" style="width:58%"><b style="font-size:26px;color:#a86a00">🪙${R.amt.toLocaleString()}</b></div>`;cap=`<b>${R.amt>=2000?'✨ 金幣大獎':'💰 金幣'}</b><span>${R.amt.toLocaleString()} 金幣</span>`;
    if(big){ftxt=`${DB.me.nick} 開卡包抽到 🪙${R.amt.toLocaleString()}${R.amt>=2000?' ✨大獎✨':''}！`;call('feedOnly',{playerId:DB.me.id,t:ftxt},true).catch(()=>{})}}
  else if(R.type==='cab'){const id=R.cab,C=SHOW_CABS[id];rar=C.p>=2000?'SSR':C.p>=1000?'R':'N';rc=C.p>=2000?'#e8a400':'#8fb4d9';glow=C.p>=2000?'rgba(255,214,90,1)':'rgba(190,220,255,.85)';
    face=`<div class="itemface"><img src="${showCabImg(id)}" alt="" style="max-width:78%;max-height:88%;object-fit:contain"></div>`;cap=`<b>🗄️ 展示櫃</b><span>${C.n}（原價 🪙${C.p}）</span>`;
    if(!showDo(h.id,{op:'buyCab',id}))toast('展示間倉庫放不下了，櫃子沒收到 😢')}
  else if(R.type==='acc'){const id=R.acc;addAccLocal(h.id,[id]);rar='R';rc='#d98cb3';glow='rgba(255,180,210,.85)';face=`<div class="itemface"><span class="ii huge"><img src="${accImg(id)}" alt=""></span></div>`;cap=`<b>👗 配件</b><span>${ACC[id].n}</span>`}
  else{R.items.forEach(id=>bagAdd(id,1));const lim=R.type==='limited',mf=R.type==='mhf';rar=lim?'SSR':R.type==='toy'||mf?'R':'N';
    rc=lim?'linear-gradient(#ff8fab,#ffd36e,#7fd1b9,#9b8cff)':mf?'#d9a441':R.type==='toy'?'#7fb069':'#e9a15c';glow=lim?'rgba(255,215,90,1)':'rgba(255,230,190,.6)';
    face=`<div class="itemface">${R.items.map(id=>itemIcon(id,R.items.length>1?'big':'huge')).join('')}</div>`;
    const names=R.items.map(id=>ITEMS[id].name);
    cap=`<b>${lim?'✨ 限定玩具':mf?'🏰 豪宅家具':R.type==='toy'?'🧸 玩具':'🍤 零食包'}</b><span>${lim?names[0]:names.join('、')}</span>`;
    if(lim){ftxt=`${DB.me.nick} 抽到了 ✨限定・${names[0]}✨`;call('feedOnly',{playerId:DB.me.id,t:ftxt},true).catch(()=>{})}}
  save();updTix();
  const ov=document.createElement('div');ov.className='gacha';ov.innerHTML=`<div class="rays" id="rays"></div><div class="hint2" id="gh">👆 點畫面任何地方撕開</div>
    <div class="stage-area"><div class="pack" id="pk" role="button" aria-label="撕開卡包"><div class="pbody"><img class="plogo" src="assets/ui/logo.webp" alt=""></div><div class="ptop"></div></div>
      <div class="card${R.type==='limited'?' gold':R.type==='mhf'?' mhc':''}" id="cd" style="--rc:${rc.startsWith('linear')?'#e8a400':rc};--glow:${glow}"><div class="in"><div class="face back"></div>
        <div class="face front ${rc.startsWith('linear')?'rainbow':''}"><div class="art">${face}</div><div class="cap">${cap}</div></div></div></div></div>
    <div class="gbtns" id="gb">${R.type==='room'?'<button id="guse" class="primary">換上這間</button>':''}<button id="gok" class="${R.type==='room'?'':'primary'}">${R.type==='room'?'收進收藏':R.type==='acc'?'收進衣櫃':R.type==='coin'?'收下金幣':'收進背包'}</button><button id="gmore">再抽一次</button></div>`;
  ov.classList.add('wait');document.body.appendChild(ov);const pk=ov.querySelector('#pk'),cd=ov.querySelector('#cd'),gh=ov.querySelector('#gh');let st=0;
  if(R.type==='room'){const ci=new Image();ci.src=R.card.img}
  let want=0;Promise.race([preloadPack(),new Promise(r=>setTimeout(r,2500))]).then(()=>requestAnimationFrame(()=>{ov.classList.remove('wait');if(want)pk.onclick()}));
  // v2.60：整個畫面都能點（撕卡包、翻卡片）；還在準備時先記著，好了自動撕
  ov.addEventListener('click',e=>{if(e.target.closest('button,a,input'))return;if(st===0){if(ov.classList.contains('wait')){want=1;return}if(e.target.closest('#pk'))return;pk.onclick()}else if(st===2&&!e.target.closest('#cd'))cd.onclick()});
  pk.onclick=()=>{if(st||ov.classList.contains('wait'))return;st=1;gh.textContent='';pk.classList.add('shake');setTimeout(()=>{pk.classList.remove('shake');pk.classList.add('torn')},900);setTimeout(()=>{pk.classList.add('gone');cd.classList.add('up');gh.textContent='👆 點畫面任何地方翻開';st=2},1500)};
  cd.onclick=()=>{if(st!==2)return;st=3;gh.textContent='';cd.classList.add('flip');sfx('flip');if(typeof rar!=='undefined'&&rar==='SSR')setTimeout(()=>sfx('ssr'),650);
    setTimeout(()=>{if(rar!=='N'){ov.querySelector('#rays').classList.add('on');burst(ov,rar==='SSR'?28:14)}
      gh.textContent=R.type==='coin'?(R.amt>=2000?'✨ 金幣大獎！ ✨':R.amt>=1000?'💰 大包金幣！':'💰 抽到金幣'):R.type==='limited'?'✨ 限定玩具！ ✨':R.type==='room'?(rar==='SSR'?'✨ 超稀有房間！ ✨':'抽到新房間！'):R.type==='mhf'?'抽到豪宅家具！':R.type==='toy'?'抽到玩具':R.type==='acc'?'抽到配件 👗':'抽到零食包';
      ov.querySelector('#gb').classList.add('on');ov.querySelector('#gmore').style.display=DB.game.tickets?'':'none';if(ONLINE&&ftxt)feedPush(ftxt)},700)};
  if(ov.querySelector('#guse'))ov.querySelector('#guse').onclick=async()=>{const b=ov.querySelector('#guse');b.disabled=true;b.textContent='換房間中…';
    const old=h.room;h.room=R.card.id;ov.remove();toast(`已經換成「${R.card.name}」🏠`);openHome(h.id);
    call('updateHouse',Object.assign(cred(),{patch:{room:R.card.id}}),true).catch(e=>{h.room=old;if(home&&home.id===h.id)openHome(h.id);toast('房間沒換成功：'+e.message)})};
  ov.querySelector('#gok').onclick=()=>{ov.remove();toast(R.type==='coin'?`🪙${R.amt.toLocaleString()} 放進錢包了`:R.type==='room'?`已收進「${h.name}」的房間收藏`:R.type==='acc'?'放進衣櫃了 👗 點自己家的毛孩就能穿':'放進背包了 🎒')};
  ov.querySelector('#gmore').onclick=()=>{ov.remove();openPack()};
}
// ================= 睡覺選單・頭像列 =================
function sleepMenu(r,p){
  const s=sleepState(p);if(!s){r.sleep=undefined;placePet(r);return}
  const mins=Math.max(1,Math.round((s.until-Date.now())/60000));
  openModal(`<h3>${s.icon} ${esc(p.name)} ${s.label==='賴床中'?'正在賴床':'在睡'+(s.label==='晚安'?'覺':s.label)}</h3><p class="lead">大約 ${mins>90?Math.round(mins/60)+' 小時':mins+' 分鐘'}後會自己醒來</p>
    <div class="big3"><button id="swake"><span class="e">🔔</span><span>叫醒牠<small>醒來後會陪大家玩 ${p.trait==='愛睡'?15:30} 分鐘</small></span></button>
    <button id="stuck"><span class="e">🛏️</span><span>輕輕蓋被子<small>讓牠繼續睡</small></span></button>
    ${r.guest?'':'<button id="sfeed"><span class="e">🍚</span><span>幫牠留飯<small>放在帳篷旁，不會吵醒牠</small></span></button>'}
    ${!r.guest&&isFamily(p.houseId)?'<button id="scl"><span class="e">👗</span><span>衣櫃・換裝<small>不會吵醒牠</small></span></button>':''}<button id="sid"><span class="e">🪪</span><span>看身分證</span></button></div>
    <div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>`,false,p.card);
  $('#sid').onclick=()=>idCard(p.id);if($('#scl'))$('#scl').onclick=()=>closetSheet(p.id);
  if($('#sfeed'))$('#sfeed').onclick=()=>{closeModal();feedNow(r)};
  $('#stuck').onclick=()=>{closeModal();if(r.tentEl){r.tentEl.classList.add('tuck');setTimeout(()=>r.tentEl&&r.tentEl.classList.remove('tuck'),900)}if(r.tent)fx('💕',r.tent.x,r.tent.y-120);if(DB.me)reward('wake');toast(`幫 ${p.name} 蓋好被子了 🛏️`)};
  $('#swake').onclick=async()=>{if(!needMe())return;const mins=p.trait==='愛睡'?15:30;p.wakeUntil=Date.now()+mins*60000;PEND.wake[p.id]={v:p.wakeUntil,t:Date.now()};setTimeout(()=>{const rr=home&&home.pets.find(x=>x.id===p.id);if(rr)petSay(rr,'woke')},1600);closeModal();
    r.sleep=undefined;placePet(r);reward('wake');toast(`${p.name} 醒來了！可以陪大家玩 ${mins} 分鐘`);
    call('wakePet',{playerId:DB.me.id,petId:p.id},true).catch(()=>{})};
}
// ================= 遛遛 =================
const WALK_MIN=30,GUEST_MAX=3;
function guestsOf(hid){const h=house(hid),now=Date.now();return ((h&&h.guests)||[]).filter(g=>+g.until>now&&pet(g.petId))}
function outAt(pid){const now=Date.now(),jw=typeof jobNow==='function'&&jobNow(pid,now);if(jw){const jh=house(JOB_HID[jw.place]);if(jh)return jh;if(JOB_PLACE[jw.place])return {id:jw.place,name:JOB_PLACE[jw.place]}}const ng=DB.me?npcGuests().find(g=>g.petId===pid):null;if(ng&&houseRaw(ng.hid))return houseRaw(ng.hid);return allWH().find(h=>(h.guests||[]).some(g=>g.petId===pid&&+g.until>now))}
function walkForm(hid){if(typeof hid!=='string')hid=null;   // v8.17：onclick=walkForm 會把事件傳進來（毛二街、公園按了沒反應的原因）
  if(!needMe())return;const mine=myHouse(),h=house(hid||(home&&home.id));if(!h)return;
  if(!mine)return toast('要先有自己的家和毛孩，才能帶毛孩出門喔');
  const ps=petsOf(mine.id);if(!ps.length)return toast('你家還沒有毛孩');
  const gmx=isParkH(h)||h.fac||isShopH(h)&&DB.facStaff!==undefined?PARK_GUESTS:GUEST_MAX;if(guestsOf(h.id).length>=gmx&&!guestsOf(h.id).some(g=>ps.some(p=>p.id===g.petId)))return toast(`這裡已經有 ${gmx} 位客人了，晚點再來`);
  const here=guestsOf(h.id).filter(g=>ps.some(p=>p.id===g.petId));
  openModal(`<h3>🐾 帶毛孩去「${esc(h.name)}」玩</h3><p class="lead">會在這裡玩 ${WALK_MIN} 分鐘，大家進來都看得到牠</p>
    <div class="shopgrid">${ps.map(p=>{const o=outAt(p.id);return `<button class="si pick" data-w="${p.id}" ${o&&o.id!==h.id?'':''}><span class="ii big"><img src="${petHead(p)}" alt="" style="border-radius:50%"></span><div class="sn">${esc(p.name)}</div><div class="sf">${jobNow(p.id)?'打工中 💼':o?(o.id===h.id?'正在這裡玩':'在 '+esc(o.name)+' 玩'):sleepState(p)?'在睡覺（會叫醒）':'在家'}</div></button>`}).join('')}</div>
    ${here.length?`<div class="row2"><button id="wback">🏠 把 ${here.map(g=>esc(pet(g.petId).name)).join('、')} 帶回家</button></div>`:''}
    <div class="row2" style="margin-top:10px"><button data-close>取消</button></div>`);
  if($('#wback'))$('#wback').onclick=()=>{for(const g of here){PEND.home[g.petId]={t:Date.now()};delete PEND.walk[g.petId];call('walkHome',{playerId:DB.me.id,petId:g.petId},true).catch(()=>{})}h.guests=(h.guests||[]).filter(g=>!here.includes(g));closeModal();if(isParkH(h))parkRefresh();else if(isFacH(h))facPetsNow();else openHome(h.id,true);toast('帶回家了 🏠')};
  $('#sheet').querySelectorAll('[data-w]').forEach(b=>b.onclick=async()=>{const p=pet(b.dataset.w);if(jobNow(p.id))return toast(`${p.name} 正在打工，下班才能帶出門喔 💼`);
    let g;if(ONLINE){const un=qActDo('walk',h.id,p.id);g={petId:p.id,ownerId:DB.me.id,ownerNick:DB.me.nick,until:Date.now()+WALK_MIN*60000};const gg=g;
      call('walkPet',{playerId:DB.me.id,houseId:h.id,petId:p.id},true).then(r=>{if(r)Object.assign(gg,r)}).catch(e=>{un();h.guests=(h.guests||[]).filter(x=>x!==gg);delete PEND.walk[p.id];if(isParkH(h))parkRefresh();else if(isFacH(h))facPetsNow();else if(home&&home.id===h.id)openHome(h.id,true);toast('遛遛沒成功：'+e.message)})}
    else{try{g=await call('walkPet',{playerId:DB.me.id,houseId:h.id,petId:p.id})}catch(e){toast(e.message);return}}
    allWH().forEach(x=>x.guests=(x.guests||[]).filter(y=>y.petId!==p.id));(h.guests=h.guests||[]).push(g);p.wakeUntil=g.until;PEND.walk[p.id]={hid:h.id,g,t:Date.now()};delete PEND.home[p.id];PEND.wake[p.id]={v:+g.until,t:Date.now()};
    petsOf(h.id).forEach(q=>{p.friends=[...new Set((p.friends||[]).concat(q.id))];q.friends=[...new Set((q.friends||[]).concat(p.id))]});
    closeModal();if(isParkH(h))parkRefresh();else if(isFacH(h))facPetsNow();else{openHome(h.id,true);try{if(window.MH&&MH.cur&&MH.cur.hid===h.id)MH.walkIn(p.id)}catch(e){}const r=home.pets.find(x=>x.id===p.id);if(r){r.x=430;r.y=1170;startAnim(r,'pop');setTimeout(()=>hWelcome(r),1600)}}
    if(!ONLINE)qAction('walk',h.id,p.id)();reward('walk');toast(`${p.name} 來 ${h.name} 玩了 🐾`);if(ONLINE)feedPush(`${DB.me.nick} 帶 ${p.name} 去 ${h.name} 玩 🐾`)});
}

document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&!t.dataset.fb&&/googleusercontent/.test(t.src)){t.dataset.fb=1;t.src='assets/pet/pet_head_other.webp'}},true);
$('#me').onclick=missionsSheet;
