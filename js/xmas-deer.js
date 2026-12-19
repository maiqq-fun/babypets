// 毛很多｜小麋鹿豆豆的聖誕禮物
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🎄 小麋鹿豆豆的聖誕禮物（v2.02）=================
// 島主在後台按「開始」到 12/25；禮物一天 4 個時段（紅／綠）＋晚上 8～10 點金色，每人每天最多撿 3 個、手上最多拿 3 個
// 每 30 分鐘換一家；撿到時看標籤上的謎語，送到對的家；猜錯 3 次被風吹走；有時候會撿到搗蛋小雪人，偷走手上一個禮物
const XM_GOAL={r:4,g:4,y:2},XM_DAY_MAX=3,XM_HAND=3,XM_TRIES=3,XM_COINS=5000,XM_ALL=100,XM_SEGS=[[8,11],[11,14],[14,17],[17,20]],XM_MOVE=30*60000;
const XM_CN={r:'紅色',g:'綠色',y:'金色'},XM_IMG={r:'xm_gift_r',g:'xm_gift_g',y:'xm_gift_y'};
ITEMS.xm_fig={name:'聖誕豆豆（限定）',emo:'🦌',kind:'fig',price:0,img:'assets/xmas/xm_fig.webp',limited:1};
function xmEv(){const s=DB.xmas;if(!s||!+s.start)return null;const now=Date.now();return {start:+s.start,end:+s.end,total:+s.total||0,on:now>=+s.start&&now<+s.end}}
function xmG(){const g=DB.game;if(!g.xmas||typeof g.xmas!=='object')g.xmas={day:'',dn:0,got:[],hand:[],d:{r:0,g:0,y:0},met:false,done:false};const x=g.xmas;
  if(!Array.isArray(x.got))x.got=[];if(!Array.isArray(x.hand))x.hand=[];x.d=Object.assign({r:0,g:0,y:0},x.d||{});return x}
function xmToday(){const x=xmG(),k=gameDay(Date.now());if(x.day!==k){x.day=k;x.dn=0}return x}
const xmDone=()=>!!(xmG().done||DB.xmasDone);
const xmFull=x=>x.d.r>=XM_GOAL.r&&x.d.g>=XM_GOAL.g&&x.d.y>=XM_GOAL.y;
const xmSent=x=>x.d.r+x.d.g+x.d.y;
const xmCan=()=>{const E=xmEv();return !!(E&&E.on&&DB.me&&myHouse()&&!xmDone())};
function xmWindows(key){const b=dayBase(key);return XM_SEGS.map(([a,z],i)=>{const st=a+hash01(key+'xw'+i)*(z-a-2);return {id:key+'#'+i,s:b+st*HOUR,e:b+(st+2)*HOUR}}).concat([{id:key+'#y',s:b+20*HOUR,e:b+22*HOUR,gold:1}])}
const xmWin=now=>xmWindows(gameDay(now)).find(w=>now>=w.s&&now<w.e)||null;
// 有人住的別人家
function xmHouses(){const mine=DB.me&&DB.me.houseId,P=DB.players||[];return DB.houses.filter(h=>!isSpecialH(h)&&!isOutH(h)&&h.id!==mine&&(!P.length||P.some(p=>p.houseId===h.id))).map(h=>h.id).sort()}
function xmSpot(){if(!xmCan())return null;const x=xmToday(),now=Date.now();if(x.dn>=XM_DAY_MAX)return null;const w=xmWin(now);if(!w||x.got.includes(w.id))return null;
  const L=xmHouses();if(!L.length)return null;const k=DB.me.id+w.id,mv=Math.floor(now/XM_MOVE),hk=k+'m'+mv;
  const c=w.gold?'y':hash01(k+'c')<.5?'r':'g',snow=!w.gold&&hash01(k+'sn')<.18;
  return {w,c,snow,hid:L[Math.floor(hash01(hk)*L.length)],x:Math.round(FLOOR.x0+60+hash01(hk+'x')*(FLOOR.x1-FLOOR.x0-120)),y:Math.round(FLOOR.y0+50+hash01(hk+'y')*(FLOOR.y1-FLOOR.y0-90))}}
function ddSpot(){if(!xmCan())return null;const L=xmHouses();if(!L.length)return null;const k=DB.me.id+'dd'+Math.floor(Date.now()/MQ_EVERY);let i=Math.floor(hash01(k)*L.length);
  const sp=xmSpot();if(sp&&L[i]===sp.hid&&L.length>1)i=(i+1)%L.length;const m=mqSpot&&mqSpot();if(m&&L[i]===m.hid&&L.length>2)i=(i+2)%L.length;
  return {hid:L[i],x:Math.round(FLOOR.x0+90+hash01(k+'x')*120),y:Math.round(FLOOR.y0+40+hash01(k+'y')*60)}}
function xmSig(){const a=xmSpot(),b=ddSpot();return (a?a.hid+a.w.id:'')+'|'+(b?b.hid:'')}
function renderXmas(f,h){const sp=xmSpot();
  if(sp&&sp.hid===h.id){const el=document.createElement('button');el.className='xmgift noic'+(sp.c==='y'?' y':'');el.setAttribute('aria-label','聖誕禮物');el.innerHTML=`<img src="assets/xmas/${XM_IMG[sp.c]}.webp" alt="">`;
    Object.assign(el.style,hp(sp.x,sp.y),{zIndex:2550});el.onclick=e=>{e.stopPropagation();if(!placing)xmPick(sp,el)};f.appendChild(el)}
  const dd=ddSpot();if(dd&&dd.hid===h.id){const el=document.createElement('button');el.className='ddnpc noic';el.setAttribute('aria-label','豆豆');
    el.innerHTML=`<img src="assets/story/${xmFull(xmG())?'dd_happy':'dd_worry'}.webp" alt=""><span class="snm">豆豆</span>`;
    Object.assign(el.style,hp(dd.x,dd.y),{zIndex:Math.round(dd.y)});el.onclick=e=>{e.stopPropagation();if(!placing)ddTalk()};f.appendChild(el)}}
// ---------- 謎語：只出島上只有一家符合的題目 ----------
function xmRegion(h){const p=starPos(h);if(!p)return '';const fx=p.x/p.W,fy=(p.y-700)/720,lr=fx<.37?'左':fx>.69?'右':'',ud=fy<.25?'上':fy>.75?'下':'';return lr&&ud?lr+ud+'角':lr?lr+'邊':ud?(ud==='上'?'上面':'下面'):'正中間'}
const xmPick1=L=>L[Math.floor(Math.random()*L.length)];
function xmRiddle(c){const T=xmHouses().map(house).filter(Boolean),ALL=DB.houses.filter(h=>!isSpecialH(h)&&!isOutH(h));if(!T.length)return null;
  const nm=p=>String(p.name||'').trim(),cnt=(L,f)=>{const m={};L.forEach(x=>{const k=f(x);m[k]=(m[k]||0)+1});return m};
  const red=()=>{const N=cnt(DB.pets,nm),C=[];T.forEach(h=>petsOf(h.id).forEach(p=>{if(nm(p)&&N[nm(p)]===1)C.push({h,p})}));if(!C.length)return null;const o=xmPick1(C);
    return {t:`送給家裡有一隻叫「${nm(o.p)}」的毛孩的那一家`,to:o.h.id}};
  const gold=()=>{const P=[];ALL.forEach(h=>petsOf(h.id).forEach(p=>{if(nm(p))P.push({h,p,k:(p.species||'')+'|'+nm(p)[0]+'|'+xmRegion(h)})}));const N=cnt(P,o=>o.k);
    const C=P.filter(o=>T.includes(o.h)&&o.p.species&&xmRegion(o.h)&&N[o.k]===1);if(!C.length)return null;const o=xmPick1(C);
    return {t:`這一家有一隻${o.p.species==='其他'?'毛孩':o.p.species}，名字的第一個字是「${nm(o.p)[0]}」，家住在小島的${xmRegion(o.h)}`,to:o.h.id}};
  const r=(c==='y'?gold():null)||red()||{t:`送給「${(xmPick1(T)).name}」`,to:null};if(!r.to){const h=xmPick1(T);r.t=`送給「${h.name}」`;r.to=h.id}
  // 提示：說一家住在附近的
  const th=house(r.to),tp=starPos(th),near=DB.houses.filter(x=>x.id!==th.id&&!isSpecialH(x)&&!isOutH(x)&&starPos(x)).sort((a,b)=>Math.hypot(starPos(a).x-tp.x,starPos(a).y-tp.y)-Math.hypot(starPos(b).x-tp.x,starPos(b).y-tp.y))[0];
  r.hint=near?`我記得……是住在「${near.name}」附近的那幾家之一喔！`:'我只記得那一家離這裡不遠……';return r}
// ---------- 撿禮物 ----------
function xmPick(sp,el){if(!needMe())return;const x=xmToday();if(x.got.includes(sp.w.id))return;
  if(sp.snow){x.got=x.got.concat(sp.w.id).slice(-80);let stolen=null;if(x.hand.length){stolen=x.hand.splice(Math.floor(Math.random()*x.hand.length),1)[0]}save();
    el.innerHTML='<img src="assets/xmas/xm_snowman.webp" alt="">';el.classList.add('picked');sfx&&sfx('tap');setTimeout(()=>el.remove(),700);updXmBtn();
    return setTimeout(()=>openModal(`<div style="text-align:center"><img src="assets/xmas/xm_snowman.webp" alt="" style="width:130px"><h3>⛄ 是搗蛋小雪人！</h3>
      <p class="lead">${stolen?`它搶走了你手上的${XM_CN[stolen.c]}禮物，一溜煙跑掉了……<br>禮物被它藏起來了，要重新找`:'它對你做了個鬼臉，咻一下跑掉了……還好你手上沒有禮物'}</p>
      <p class="lead" style="font-size:12px">撿到禮物要趕快送出去，不然會被小雪人偷走喔</p></div><div class="row2"><button data-close class="primary">可惡！</button></div>`),400)}
  if(x.hand.length>=XM_HAND)return toast(`手上已經有 ${XM_HAND} 個禮物了，先送出去再來撿`);
  const q=xmRiddle(sp.c);if(!q)return toast('島上還沒有別的家可以送禮');
  x.got=x.got.concat(sp.w.id).slice(-80);x.dn=(+x.dn||0)+1;const g={id:uid(),c:sp.c,t:q.t,to:q.to,hint:q.hint,tries:0,at:Date.now()};x.hand.push(g);save();
  sfx('gift');el.classList.add('picked');fx('✨',sp.x,sp.y-60);setTimeout(()=>el.remove(),700);updXmBtn();
  setTimeout(()=>openModal(`<div style="text-align:center"><div class="giftopen"><img src="assets/xmas/${XM_IMG[g.c]}.webp" alt="" style="width:110px"></div><h3>🎁 撿到${XM_CN[g.c]}禮物！</h3>
    <div class="xmtag">🏷️ 標籤上寫著：<br><b>${esc(g.t)}</b><small>猜到是哪一家，就去那一家按「🎁 送禮」。猜錯 ${XM_TRIES} 次禮物會被風吹走</small></div></div>
    <div class="row2"><button data-close class="primary">好，去送！</button></div>`),500)}
// ---------- 送禮（在別人家）----------
function xmGiveSheet(hid){const x=xmG(),h=house(hid);if(!h)return;sfx('tap');
  openModal(`<h3>🎁 要送哪一份給「${esc(h.name)}」？</h3><div class="xmhand">${x.hand.map(g=>`<button data-xg="${g.id}"><img src="assets/xmas/${XM_IMG[g.c]}.webp" alt=""><span><b>${esc(g.t)}</b><br><small>還可以猜 ${XM_TRIES-g.tries} 次</small></span></button>`).join('')}</div>
    <div class="row2"><button data-close>先不要</button></div>`);
  $('#sheet').querySelectorAll('[data-xg]').forEach(b=>b.onclick=()=>xmGive(hid,b.dataset.xg))}
function xmGive(hid,gid){const x=xmG(),g=x.hand.find(y=>y.id===gid),h=house(hid);if(!g||!h)return;
  if(g.to!==hid){g.tries++;const gone=g.tries>=XM_TRIES;if(gone)x.hand=x.hand.filter(y=>y!==g);save();updXmBtn();sfx&&sfx('tap');
    return mqSay('dd_worry',gone?`嗚……禮物被風吹走了……<br>沒關係，我們再找一個！`:`好像不是這一家耶……<br>標籤上寫的是：「${esc(g.t)}」<br>還可以猜 ${XM_TRIES-g.tries} 次，再想想看！`,
      `<div class="row2">${gone?'':'<button id="xmh">🔍 問豆豆提示</button>'}<button data-close class="primary">好</button></div>`),$('#xmh')&&($('#xmh').onclick=()=>mqSay('dd_search',esc(g.hint)))}
  x.hand=x.hand.filter(y=>y!==g);x.d[g.c]++;save();updXmBtn();sfx('levelup');
  const n=xmSent(x),full=xmFull(x);
  call('xmasGive',Object.assign(cred(),{toHouseId:hid,c:g.c}),true).then(r=>{if(r&&DB.xmas)DB.xmas.total=+r.total||DB.xmas.total;updXmBtn()}).catch(()=>{});
  if(n===5)call('xmasNote',Object.assign(cred(),{n}),true).catch(()=>{});
  if(ONLINE)feedPush(`🎁 ${DB.me.nick} 幫豆豆把禮物送到了「${h.name}」`);
  mqSay(full?'dd_happy':'dd_wave',`送到了！「${esc(h.name)}」收到禮物了 🎉<br>${xmProg(x)}${full?'<b>全部的禮物都送完了！快去找豆豆！</b>':`還差：${['r','g','y'].filter(k=>x.d[k]<XM_GOAL[k]).map(k=>`${XM_CN[k]} ${XM_GOAL[k]-x.d[k]} 個`).join('、')}`}`)}
const xmProg=x=>`<div class="xmprog">${['r','g','y'].map(k=>`<span><img src="assets/xmas/${XM_IMG[k]}.webp" alt="">${Math.min(x.d[k],XM_GOAL[k])}/${XM_GOAL[k]}</span>`).join('')}</div>`;
// ---------- 豆豆的對話 ----------
function ddTalk(){if(!needMe())return;const x=xmToday(),E=xmEv();if(!E)return;sfx('tap');
  if(xmFull(x))return xmEnding();
  if(!x.met)return mqSeq([['dd_lost','嗚嗚……這裡是哪裡……？'],['dd_lost','我是豆豆，是聖誕老公公的小麋鹿……今天第一次出來送禮物。'],['dd_worry','結果飛到一半，一陣大風把雪橇上的禮物全部吹散了，掉進島上大家的家裡……'],
      ['dd_search','每份禮物上都有標籤，寫著要送給誰。可是標籤寫得好奇怪，像謎語一樣……'],['dd_worry','你可以幫我找禮物，再送到對的家嗎？紅色、綠色各 4 份，還有 2 份很珍貴的金色禮物。'],
      ['dd_wow','啊！要小心搗蛋小雪人！它會假裝成禮物，把你手上的禮物偷走……撿到禮物要趕快送出去喔！'],['dd_wave','全部送完再來找我，我會好好謝謝你的！']],'交給我！',()=>{x.met=true;save();toast('🎄 去大家家裡找找禮物吧！');updXmBtn()});
  const w=xmWin(Date.now());let t;
  if(x.dn>=XM_DAY_MAX)t='今天撿夠多禮物了，明天再一起找吧！手上的禮物記得送出去喔～';
  else if(!w)t='現在好像沒有禮物掉在島上……晚點再來找找看吧！金色禮物只有晚上 8 點到 10 點才會出現喔。';
  else if(x.got.includes(w.id))t='剛剛那份已經被你撿走了，下一份晚點才會掉下來～';
  else t=w.gold?'我看到金色禮物在發光！現在正是晚上，快去找！它每 30 分鐘就會換一家喔！':'現在島上有一份禮物！它每 30 分鐘就會換一家，快去找！';
  mqSay('dd_worry',esc(t),`<div class="row2"><button id="ddh">🔍 給我提示</button><button id="ddp">🎒 看看進度</button></div><div class="row2"><button data-close>掰掰</button></div>`);
  $('#ddh').onclick=()=>ddHint();
  $('#ddp').onclick=()=>{mqSay('dd_wave',`你已經送出 <b>${xmSent(x)}</b> 份禮物！${xmProg(x)}手上還有 ${x.hand.length} 份還沒送${E?`<small class="mqleft">活動還剩 ${xmLeft()}・全島一起送了 ${E.total} / ${XM_ALL} 份</small>`:''}`,'<div class="row2"><button id="mqb">← 回去</button><button data-close class="primary">好</button></div>');$('#mqb').onclick=ddTalk}}
function ddHint(){const x=xmG(),back='<div class="row2"><button id="mqb">← 回去</button><button data-close class="primary">好</button></div>';
  if(x.hand.length){mqSay('dd_search',`你想問哪一份禮物？<div class="xmhand">${x.hand.map(g=>`<button data-xh="${g.id}"><img src="assets/xmas/${XM_IMG[g.c]}.webp" alt=""><span>${esc(g.t)}</span></button>`).join('')}</div>`,back);
    $('#mqb').onclick=ddTalk;$('#sheet').querySelectorAll('[data-xh]').forEach(b=>b.onclick=()=>{const g=x.hand.find(y=>y.id===b.dataset.xh);mqSay('dd_search',esc(g.hint),back);$('#mqb').onclick=ddHint});return}
  const sp=xmSpot();let t;if(!sp)t='現在島上沒有掉在外面的禮物耶……晚點再來吧！';
  else{const p=starPos(house(sp.hid));t=p?`我覺得禮物掉在小島的${xmRegion(house(sp.hid))}那一帶……只知道這麼多了！`:'禮物掉在某一家裡，再找找看！'}
  mqSay('dd_search',esc(t),back);$('#mqb').onclick=ddTalk}
function xmLeft(){const E=xmEv();if(!E)return '';const m=Math.max(0,Math.floor((E.end-Date.now())/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d?`${d} 天 ${h} 小時`:h?`${h} 小時 ${m%60} 分`:`${m%60} 分鐘`}
// ---------- 結局：豆豆拉雪橇飛走、禮物雨 ----------
function xmEnding(){if(document.querySelector('.xmend'))return;const x=xmG(),ov=document.createElement('div');ov.className='bbov xmend';
  ov.innerHTML=`<div class="rays"></div><div class="ot">🎄 豆豆的聖誕禮物</div><div class="stg"><img class="who" src="assets/story/dd_wow.webp" alt=""></div><div class="ru-bub in" id="xmb" style="max-width:320px;margin:10px 16px;background:#fffaf0;color:#5a4030;border-radius:16px;padding:12px 14px;line-height:1.6"></div><div class="bts on"><button class="p" id="xmnext">下一句</button></div>`;
  document.body.appendChild(ov);const B=ov.querySelector('#xmb'),btn=ov.querySelector('#xmnext'),who=ov.querySelector('.who');let step=0;const say=t=>{B.innerHTML=t};
  const rain=n=>{for(let k=0;k<n;k++){const im=document.createElement('img');im.className='xmrain';im.src=`assets/xmas/${XM_IMG[['r','g','y'][k%3]]}.webp`;im.style.left=Math.random()*95+'vw';im.style.animationDuration=(2.2+Math.random()*2)+'s';im.style.animationDelay=(Math.random()*1.5)+'s';document.body.appendChild(im);setTimeout(()=>im.remove(),5000)}};
  const S=[()=>say('豆豆：「哇……你真的把禮物全部送完了！？」'),
    ()=>{who.src='assets/story/dd_happy.webp';ov.classList.add('reveal');sfx('levelup');say('豆豆：「大家都收到禮物了！聖誕老公公一定會誇獎我的！」')},
    ()=>{who.src='assets/xmas/xm_fig.webp';say('豆豆：「這是我的聖誕小公仔，全世界只有幫我送完禮物的人才拿得到喔！」')},
    async()=>{btn.disabled=true;btn.textContent='打開禮物中…';let r;
      try{r=await call('xmasClaim',Object.assign(cred(),{d:x.d}),true)}catch(e){if(/領過/.test(e.message)){x.done=true;save();ov.remove();return toast('你已經領過豆豆的禮物了 🎄')}btn.disabled=false;btn.textContent='再試一次';step--;return toast('禮物沒拿到：'+e.message)}
      const c=+r.coins||XM_COINS;x.done=true;DB.xmasDone=Date.now();bagAdd('xm_fig',1);save();const b=btn.getBoundingClientRect();grant(0,c,{x:b.left+b.width/2,y:b.top});sfx('ssr');ov.classList.add('gold');bbSpark(who,24,['✨','🎁','🌟']);
      say(`<div style="display:flex;gap:10px;align-items:center"><img src="assets/xmas/xm_fig.webp" alt="" style="width:70px"><div><b>限定公仔「聖誕豆豆」</b><br>🪙 ${c.toLocaleString()} 金幣</div></div><small>公仔在背包裡，可以放進展示間的櫃子</small>`);
      btn.disabled=false;btn.textContent='下一句';if(ONLINE)feedPush(`🎄 ${DB.me.nick} 幫小麋鹿豆豆送完了所有聖誕禮物！`)},
    ()=>{who.style.display='none';const sl=document.createElement('img');sl.className='sl';sl.src='assets/xmas/xm_sleigh.webp';ov.querySelector('.stg').appendChild(sl);rain(30);say('豆豆：「我要回去找聖誕老公公了！聖誕快樂～掰掰！」');btn.textContent='聖誕快樂 🎄'},
    ()=>{btn.disabled=true;ov.style.transition='opacity .8s';ov.style.opacity=0;setTimeout(()=>{ov.remove();updXmBtn();if(home&&!$('#home').classList.contains('hidden'))renderFloor()},850)}];
  btn.onclick=()=>{step++;const f=S[step];if(f)f()};S[0]()}
// ---------- 首頁按鈕 ----------
function updXmBtn(){try{window.MH&&MH.xmMenu&&MH.xmMenu()}catch(e){}const r=$('#irow2');if(!r)return;let b=$('#xmbtn');
  if(!b){b=document.createElement('button');b.id='xmbtn';b.className='circle sbbtn noic';b.setAttribute('aria-label','聖誕活動');b.innerHTML='<img src="assets/xmas/xm_icon.webp" alt=""><span class="badge" id="xmn"></span>';b.onclick=xmSheet;r.insertBefore(b,r.children[1]||null)}
  const show=xmCan();b.style.display=show?'':'none';if(show){const x=xmG();$('#xmn').textContent=xmFull(x)?'!':x.hand.length?'🎁':xmSent(x);$('#xmn').style.display='flex'}}
function xmSheet(){const E=xmEv();if(!E)return;const x=xmToday();sfx('tap');
  openModal(`<div style="text-align:center"><img src="assets/story/${xmFull(x)?'dd_happy':'dd_lost'}.webp" alt="" style="width:120px"><h3>🎄 豆豆的聖誕禮物</h3>
    <p class="lead">小麋鹿豆豆的禮物被風吹散，掉進了大家的家裡。<br>找到禮物，看標籤上的謎語，送到對的家！<br>金色禮物只在晚上 8～10 點出現，小心搗蛋小雪人 ⛄</p>
    ${xmProg(x)}<p class="lead">手上還有 ${x.hand.length} / ${XM_HAND} 份禮物${xmFull(x)?'・<b>送完了！快去找豆豆</b>':''}</p>
    <div style="text-align:left;font-size:12px;margin:6px 4px">🎄 全島一起送了 ${E.total} / ${XM_ALL} 份（達成後每個人 🪙300）<div class="xmbar"><i style="width:${Math.min(100,E.total/XM_ALL*100)}%"></i></div></div>
    <p class="lead" style="font-size:12px">活動還剩 ${xmLeft()}・全部送完拿 🪙${XM_COINS.toLocaleString()}＋限定公仔「聖誕豆豆」</p></div>
    <div class="row2">${x.hand.length?'<button id="xmhand">🏷️ 手上的標籤</button>':''}<button data-close class="primary">去找禮物</button></div>`);
  if($('#xmhand'))$('#xmhand').onclick=()=>openModal(`<h3>🏷️ 手上的禮物</h3><div class="xmhand">${x.hand.map(g=>`<button disabled><img src="assets/xmas/${XM_IMG[g.c]}.webp" alt=""><span><b>${esc(g.t)}</b><br><small>還可以猜 ${XM_TRIES-g.tries} 次</small></span></button>`).join('')}</div><div class="row2"><button data-close class="primary">好</button></div>`)}
// ---------- 👑 島主：開始／結束 ----------
function adminXmasSec(d){const S=d.xmas||DB.xmas,on=S&&+S.start&&Date.now()<+S.end;
  return `<div class="sec adm"><h4>🎄 豆豆的聖誕禮物<span>${!S||!+S.start?'還沒開始':on?`進行中・還剩 ${xmLeft()}・全島送了 ${+S.total||0} 份`:'已經結束'}</span></h4><p class="lead">按「開始」後到 12/25 晚上結束（已經過了就從現在算兩週）</p>
    <div class="row2"><button id="axm1" class="primary">${on?'重新開始':'現在開始'}</button>${on?'<button id="axm0" class="danger">提早結束</button>':''}</div></div>`}
function adminXmasBind(){const go=async(on,b)=>{if(!armBtn(b,on?'確定開始？':'確定結束？'))return;try{const r=await adminCall('adminXmas',{on:on?1:0});DB.xmas=r;updXmBtn();toast(on?'🎄 聖誕活動開始了！':'聖誕活動結束了');adminSheet()}catch(e){toast(e.message)}};
  if($('#axm1'))$('#axm1').onclick=e=>go(1,e.currentTarget);if($('#axm0'))$('#axm0').onclick=e=>go(0,e.currentTarget)}

