// 毛很多｜星寶活動
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= ⭐ 星寶活動：毛球的星寶（v1.64） =================
// 島主在後台按「開始」後兩週；每個人各自算：星寶一天 4 個時段出現、每人每天最多找到 3 次（不告訴玩家）、集滿 10 次去找毛球
const NXT='<img class="mic" src="assets/icon/next.webp?v=622" alt="">下一句',STAR_GOAL=10,STAR_DAY_MAX=3,STAR_WIN_H=2,STAR_SEGS=[[7,10],[10,13],[13,16],[16,19],[19,22],[22,27]],MQ_EVERY=30*60000,STAR_ROOM='starhouse',STAR_COINS=500;
function starEv(){const s=DB.star;if(!s||!+s.start)return null;const end=+s.end||(+s.start+14*864e5),now=Date.now();return {start:+s.start,end,on:now>=+s.start&&now<end}}
function starG(){const g=DB.game;if(!g.star||typeof g.star!=='object')g.star={n:0,day:'',dn:0,got:[],met:false,done:false};if(!Array.isArray(g.star.got))g.star.got=[];return g.star}
const starDone=()=>!!(starG().done||DB.starDone);
const gameDay=t=>twDay(t-4*HOUR);   // 島上的一天從早上 4 點開始
function dayBase(key){const [y,m,d]=key.split('-').map(Number);return Date.UTC(y,m-1,d)-TWO}
function starWindows(key){const b=dayBase(key);return STAR_SEGS.map(([a,z],i)=>{const st=a+hash01(key+'sw'+i)*(z-a-STAR_WIN_H);return {id:key+'#'+i,s:b+st*HOUR,e:b+(st+STAR_WIN_H)*HOUR}})}
const starWin=now=>starWindows(gameDay(now)).find(w=>now>=w.s&&now<w.e)||null;
function starToday(){const s=starG(),k=gameDay(Date.now());if(s.day!==k){s.day=k;s.dn=0}return s}
function starHouses(){const mine=DB.me&&DB.me.houseId;return DB.houses.filter(h=>!isSpecialH(h)&&!isOutH(h)&&h.id!==mine).map(h=>h.id).sort()}
const starCan=()=>{const E=starEv();return !!(E&&E.on&&DB.me&&myHouse()&&!starDone())};
// 現在星寶躲在哪一家（只有自己看得到；不在自己家）
function starSpot(){if(!starCan())return null;const s=starToday(),now=Date.now();if(s.n>=STAR_GOAL||s.dn>=STAR_DAY_MAX)return null;
  const w=starWin(now);if(!w||s.got.includes(w.id))return null;const L=starHouses();if(!L.length)return null;const k=DB.me.id+w.id;
  return {w,hid:L[Math.floor(hash01(k)*L.length)],x:Math.round(FLOOR.x0+60+hash01(k+'x')*(FLOOR.x1-FLOOR.x0-120)),y:Math.round(FLOOR.y0+50+hash01(k+'y')*(FLOOR.y1-FLOOR.y0-90))}}
// 🔍 毛球的提示（v1.79）：星寶不在 → 直接說不在；在 → 每按一次更清楚：方向 → 旁邊是誰 → 直接說哪一家
const starHintLv={};
function starPos(h){return h&&window.I5&&I5.pos?I5.pos(h.id):null}   // v9.12：新小島上的位置
function starHint(s){const sp=starSpot(),back='<div class="row2"><button id="mqb">← 回去</button><button data-close class="primary">好</button></div>';
  if(!sp){mqSay('mq_worry',esc(s.dn>=STAR_DAY_MAX?'星寶今天玩累了，現在不在島上……明天再來找吧！':'星寶現在好像不在島上，晚點再來找吧！'),back);$('#mqb').onclick=mqTalk;return}
  const h=house(sp.hid),p=starPos(h),lv=starHintLv[sp.w.id]=Math.min(3,(starHintLv[sp.w.id]||0)+1);let t;
  if(lv===1||!p&&lv===2){if(p){const fx=p.x/p.W,fy=(p.y-700)/720,lr=fx<.38?'左':fx>.62?'右':'',ud=fy<.33?'上':fy>.67?'下':'';t=`我覺得星寶躲在小島的${lr||ud?(lr+(ud?(lr?ud+'方':ud+'面'):'邊')):'正中間'}那一帶……`}else t='星寶躲在某一家裡，再讓我想想……'}
  else if(lv===2){const L=DB.houses.filter(x=>x.id!==h.id&&!isParkH(x)).map(x=>({n:x.name,p:starPos(x)})).filter(x=>x.p).concat([{n:'毛毛商店',p:starPos({id:'f_sh01'})},{n:'毛毛公園',p:starPos({id:'f_gate'})}].filter(x=>x.p));
    const d=o=>Math.hypot(o.p.x-p.x,o.p.y-p.y),near=L.sort((a,b)=>d(a)-d(b))[0];t=near?`我看到了！星寶躲的那一家，就在「${near.n}」旁邊！`:'她就在附近，再找找看！'}
  else t=`就是「${h.name}」！星寶就躲在那裡，快去！`;
  mqSay('mq_search',esc(t),lv<3?'<div class="row2"><button id="mqb">← 回去</button><button id="mqh2" class="primary">🔍 再多一點提示</button></div>':back);
  $('#mqb').onclick=mqTalk;if($('#mqh2'))$('#mqh2').onclick=()=>starHint(s)}
// 毛球每 30 分鐘換一家（每人看到的不一樣）
function mqSpot(){if(!starCan())return null;const L=starHouses();if(!L.length)return null;const sl=Math.floor(Date.now()/MQ_EVERY),k=DB.me.id+'mq'+sl;let i=Math.floor(hash01(k)*L.length);
  const sp=starSpot();if(sp&&L[i]===sp.hid&&L.length>1)i=(i+1)%L.length;return {hid:L[i],x:Math.round(FLOOR.x1-90-hash01(k+'x')*120),y:Math.round(FLOOR.y0+40+hash01(k+'y')*60)}}
const starSig=()=>{const a=starSpot(),b=mqSpot();return (a?a.hid+a.w.id:'')+'|'+(b?b.hid:'')+'|'+xmSig()};
let lastStarSig='';
function renderStar(f,h){lastStarSig=starSig();
  const sp=starSpot();if(sp&&sp.hid===h.id){const el=document.createElement('button');el.className='sbstar noic';el.setAttribute('aria-label','星寶');el.innerHTML='<img src="assets/story/sb_wow.webp" alt="">';
    Object.assign(el.style,hp(sp.x,sp.y),{zIndex:2550});el.onclick=e=>{e.stopPropagation();if(!placing)starPick(sp,el)};f.appendChild(el)}
  const mq=mqSpot();if(mq&&mq.hid===h.id){const el=document.createElement('button');el.className='mqnpc noic';el.setAttribute('aria-label','毛球');
    el.innerHTML=`<img src="assets/story/${starG().n>=STAR_GOAL?'mq_happy':'mq_worry'}.webp" alt=""><span class="snm">毛球</span>`;
    Object.assign(el.style,hp(mq.x,mq.y),{zIndex:Math.round(mq.y)});el.onclick=e=>{e.stopPropagation();if(!placing)mqTalk()};f.appendChild(el)}}
// 時段一換就重畫（例如星寶剛出現、毛球換家）
setInterval(()=>{if(!home||$('#home').classList.contains('hidden')||!$('#modal').classList.contains('hidden')||document.querySelector('.gacha'))return;if(starSig()!==lastStarSig)renderFloor();updStarBtn()},30000);
const sbIcons=n=>`<div class="sbprog">${Array.from({length:STAR_GOAL},(_,i)=>`<img src="assets/story/sb_happy.webp" alt="" class="${i<n?'on':''}">`).join('')}</div>`;
function starPick(sp,el){if(!needMe())return;const s=starToday();if(s.got.includes(sp.w.id))return;
  s.got=s.got.concat(sp.w.id).slice(-60);s.n=Math.min(STAR_GOAL,(+s.n||0)+1);s.dn=(+s.dn||0)+1;save();sfx('gift');
  el.classList.add('picked');fx('✨',sp.x,sp.y-60);if(s.n===5)call('starNote',Object.assign(cred(),{n:5}),true).catch(()=>{});setTimeout(()=>el.remove(),700);updStarBtn();
  const say=['被、被發現了！','嗚……你看到我了……','你、你是毛球的朋友嗎？'][Math.floor(Math.random()*3)];
  setTimeout(()=>openModal(`<div style="text-align:center"><div class="giftopen"><img src="assets/story/sb_wow.webp" alt="" style="width:120px"></div><h3>⭐ 找到星寶了！</h3><p class="lead">「${say}」</p>${sbIcons(s.n)}
    <p class="lead">${s.n} / ${STAR_GOAL}${s.n>=STAR_GOAL?'・集滿了！快去找毛球吧！他也躲在大家家裡':'・她一溜煙又躲到別的地方去了'}</p></div><div class="row2"><button data-close class="primary">好</button></div>`),500)}
// ---------- 毛球的對話 ----------
function mqSay(img,text,btns){openModal(`<div class="mqd"><img src="assets/story/${img}.webp" alt=""><div class="mqbub">${text}</div></div>${btns||'<div class="row2"><button data-close class="primary">好</button></div>'}`)}
function mqSeq(lines,endBtn,onEnd){let i=0;const show=()=>{const L=lines[i],last=i===lines.length-1;
  mqSay(L[0],esc(L[1]),`<div class="row2">${last?`<button class="primary" id="mqend">${endBtn}</button>`:'<button class="primary" id="mqn"><img class="mic" src="assets/icon/next.webp?v=622" alt="">下一句</button>'}</div>`);
  if($('#mqn'))$('#mqn').onclick=()=>{i++;show()};if($('#mqend'))$('#mqend').onclick=()=>{closeModal();onEnd&&onEnd()}};show()}
function mqTalk(){if(!needMe())return;const s=starToday(),E=starEv();if(!E)return;sfx('tap');
  if(s.n>=STAR_GOAL)return reunion();
  if(!s.met)return mqSeq([['mq_lost','嗚嗚……你、你是誰？'],['mq_lost','我是毛球，是個探險家……可是我把最重要的朋友「星寶」弄丟了。'],['mq_lost','她是一顆縫補過的星星，頭上有粉紅色蝴蝶結。她很怕生，一緊張就會躲起來……'],
      ['mq_worry','她好像躲進島上大家的家裡了。你可以幫我找找看嗎？'],['mq_worry','找到她的時候，她會在地上發呆，輕輕點她一下就好。'],['mq_worry','等你找到 10 次，再來找我好不好？我也會在島上到處找……']],'交給我！',()=>{s.met=true;save();toast('⭐ 去大家家裡找星寶吧！')});
  const n=s.n,left=E.end-Date.now();let img='mq_worry',t,t0='';
  if(s.dn>=STAR_DAY_MAX)t='星寶今天好像玩累了，跑去睡覺了……明天再一起找吧！';
  else if(!starWin(Date.now()))t=['星寶現在不在島上喔……晚點再來找找看吧！','星寶現在不在島上，不知道跑去哪裡睡覺了……晚點再來吧！','我找遍了，星寶現在不在島上……我們晚點再一起找！'][Math.floor(Math.random()*3)];
  else if(s.got.includes(starWin(Date.now()).id))t='你剛剛找到星寶之後，她又一溜煙跑走了，現在不在島上……晚點再來找吧！';
  else t0=['星寶現在在島上！她躲在某一家裡，快去找找看！','我剛剛好像看到星寶跑過去了！她現在就在島上！'][Math.floor(Math.random()*2)];
  if(t0){t=t0;if(left<2*864e5)t+='我們差不多要離開這座島了，要加油喔！';else if(n>=5){img='mq_happy';t+=`你已經找到 ${n} 次了，就快了！`}}
  mqSay(img,esc(t),`<div class="row2"><button id="mqh">🔍 給我一點提示</button><button id="mqp">🎒 看看進度</button></div><div class="row2"><button data-close>掰掰</button></div>`);
  $('#mqh').onclick=()=>starHint(s);
  $('#mqp').onclick=()=>{mqSay('mq_bag',`你已經找到 <b>${n} / ${STAR_GOAL}</b> 次！${n<STAR_GOAL?`還差 ${STAR_GOAL-n} 次就好了！`:''}${sbIcons(n)}<small class="mqleft">活動還剩 ${starLeft()}</small>`,'<div class="row2"><button id="mqb">← 回去</button><button data-close class="primary">好</button></div>');$('#mqb').onclick=mqTalk}}
function starLeft(){const E=starEv();if(!E)return '';const m=Math.max(0,Math.floor((E.end-Date.now())/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d?`${d} 天 ${h} 小時`:h?`${h} 小時 ${m%60} 分`:`${m%60} 分鐘`}
// ---------- 重逢動畫 ----------
function reunion(){if(document.querySelector('.reunion'))return;const s=starG(),ov=document.createElement('div');ov.className='gacha reunion';
  ov.innerHTML=`<div class="rays" id="rays"></div><div class="ru-stage"><img class="ru-mq" src="assets/story/mq_worry.webp" alt=""><img class="ru-sb" src="assets/story/sb_happy.webp" alt=""><img class="ru-both" src="assets/story/mq_reunion.webp" alt=""></div>
    <div class="ru-bub" id="rub"></div><div class="gbtns on"><button class="primary" id="run"><img class="mic" src="assets/icon/next.webp?v=622" alt="">下一句</button></div>`;
  document.body.appendChild(ov);const bub=ov.querySelector('#rub'),btn=ov.querySelector('#run');let step=0,claimed=null;
  const say=t=>{bub.innerHTML=t;bub.classList.remove('in');void bub.offsetWidth;bub.classList.add('in')};
  const S=[
    ()=>{say('毛球：「那、那個是……星寶！？」');setTimeout(()=>ov.classList.add('fly'),300)},
    ()=>{ov.classList.add('hug');ov.querySelector('#rays').classList.add('on');burst(ov,24);sfx('levelup');say('星寶：「毛球～！我一直跟著這位朋友在島上玩，都不怕了喔！」')},
    ()=>say('毛球：「嗚哇哇哇……我好想妳……」'),
    ()=>say('毛球：「謝謝你！要不是你，我們可能永遠見不到面了。」'),
    ()=>say('毛球：「這是我們探險隊最珍貴的寶物，送給你！」'),
    async()=>{btn.disabled=true;btn.textContent='打開寶物中…';
      try{claimed=await call('starClaim',Object.assign(cred(),{n:s.n}),true)}catch(e){if(/領過/.test(e.message)){s.done=true;save();ov.remove();return toast('你已經領過毛球的寶物了 ⭐')}
        btn.disabled=false;btn.textContent='再試一次';step--;return toast('寶物沒拿到：'+e.message)}
      const c=+claimed.coins||STAR_COINS,room=claimed.room||STAR_ROOM,mh=myHouse();if(mh){const o=new Set(DB.owned[mh.id]||[]);o.add(room);DB.owned[mh.id]=[...o]}
      s.done=true;DB.starDone=Date.now();save();const r=btn.getBoundingClientRect();grant(0,c,{x:r.left+r.width/2,y:r.top});sfx('ssr');burst(ov,28);
      say(`<div class="ru-card"><img src="${roomImg(room)}" alt=""><div><b>限定房「${esc(cardById(room).name)}」</b><br>🪙 ${c} 金幣</div></div><small>房間可以到「⚙️ 家」換上</small>`);
      btn.disabled=false;btn.innerHTML=NXT;if(ONLINE)feedPush(`⭐ ${DB.me.nick} 幫毛球找回了星寶！`)},
    ()=>{say('毛球＆星寶：「我們要繼續去探險了！要好好照顧你家的毛孩喔～掰掰！」');btn.textContent='掰掰 👋'},
    ()=>{ov.classList.add('bye');btn.disabled=true;setTimeout(()=>{ov.remove();updStarBtn();if(home&&!$('#home').classList.contains('hidden'))renderFloor()},1700)}];
  btn.onclick=()=>{step++;const f=S[step];if(f)f()};S[0]()}
// ---------- 小島上的活動按鈕 ----------
function updStarBtn(){updXmBtn();const r=$('#irow2');if(!r)return;let b=$('#sbbtn');
  if(!b){b=document.createElement('button');b.id='sbbtn';b.className='circle sbbtn noic';b.setAttribute('aria-label','星寶活動');b.innerHTML='<img src="assets/story/sb_happy.webp" alt=""><span class="badge" id="sbn"></span>';b.onclick=starSheet;r.insertBefore(b,r.children[1]||null)}
  const E=starEv(),show=!!(E&&E.on&&DB.me&&myHouse()&&!starDone());b.style.display=show?'':'none';if(show){const n=starG().n;$('#sbn').textContent=n>=STAR_GOAL?'!':n;$('#sbn').style.display='flex'}}
function starSheet(){const E=starEv();if(!E)return;const s=starToday(),n=s.n;sfx('tap');
  openModal(`<div style="text-align:center"><img src="assets/story/${n>=STAR_GOAL?'mq_happy':'mq_lost'}.webp" alt="" style="width:130px"><h3>⭐ 毛球的星寶</h3>
    <p class="lead">探險家毛球的好朋友「星寶」走丟了，她很怕生，躲進了島上大家的家裡。<br>星寶只會在某些時間出來，找到她輕輕點一下；<br>集滿 ${STAR_GOAL} 次，再去找毛球（他也躲在大家家裡）。</p>
    ${sbIcons(n)}<p class="lead"><b>${n} / ${STAR_GOAL}</b>${n>=STAR_GOAL?'・集滿了！快去大家家裡找毛球':''}</p><p class="lead" style="font-size:12px">活動還剩 ${starLeft()}・完成可以拿到 🪙${STAR_COINS}＋限定房「星星探險屋」</p></div>
    <div class="row2"><button data-close class="primary">去找找看</button></div>`)}
// ---------- 👑 島主：開始／結束活動 ----------



