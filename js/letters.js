// 毛很多｜島主信箱（在通知裡）
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= ✉️ 島主信箱（在通知裡） =================
const LGONE={},LSTATE={};
function unreadLetters(){return (DB.letters||[]).filter(l=>!l.read).length}
function lgIcon(l){return `<img class="lgi" src="assets/${l.read?'icon_mail_open':'icon_letter'}.webp?v=622" alt="" onerror="this.replaceWith('✉️')">`}
function lgGift(l){const a=[];if(l.room)a.push(`🏠 ${esc(l.roomName||rName(l.room))}`);if(+l.coins)a.push(`🪙 ${l.coins}`);if(+l.tickets)a.push(`🎟️ ${l.tickets}`);if(l.item&&ITEMS[l.item]&&+l.n)a.push(`${ITEMS[l.item].name} ×${l.n}`);return a}
function lettersSec(){const L=DB.letters||[];if(!L.length)return '';const u=unreadLetters();
  return `<div class="sec lgsec"><h4>✉️ 信箱${u?`<b class="lgu">${u} 封未讀</b>`:''}<span>${L.length} 封</span></h4>
    ${L.slice(0,3).map(l=>`<button class="lgrow${l.read?'':' unread'}" data-lg="${l.id}">${lgIcon(l)}<span class="t"><b>👑 島主｜${esc(l.title)}</b><small>${ago(l.at)}${lgGift(l).length&&!l.claimed?'・附禮物 🎁':''}</small></span>${l.read?'':'<i class="dot"></i>'}</button>`).join('')}
    ${L.length>3?'<button class="lgmore" id="lgall">▸ 看全部信件</button>':''}</div>`}
function bindLetters(back){const S=$('#sheet');S.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>openLetter(b.dataset.lg,back));if($('#lgall'))$('#lgall').onclick=()=>allLetters(back)}
function allLetters(back){const L=DB.letters||[];
  openModal(`<h3>✉️ 信箱</h3><div class="lglist">${L.map(l=>`<button class="lgrow${l.read?'':' unread'}" data-lg="${l.id}">${lgIcon(l)}<span class="t"><b>👑 島主｜${esc(l.title)}</b><small>${new Date(l.at).toLocaleDateString('zh-TW')}${lgGift(l).length&&!l.claimed?'・附禮物 🎁':''}</small></span>${l.read?'':'<i class="dot"></i>'}</button>`).join('')||'<div class="locked">還沒有信</div>'}</div>
    <div class="row2"><button id="lgback">返回</button></div>`);
  $('#lgback').onclick=back;bindLetters(back)}
function openLetter(id,back){const l=(DB.letters||[]).find(x=>x.id===id);if(!l)return;
  if(!l.read){l.read=true;LSTATE[id]=Object.assign(LSTATE[id]||{},{read:true});updBell();if(ONLINE)call('readLetter',{playerId:DB.me.id,letterId:id},true).catch(()=>{})}
  const g=lgGift(l);
  const lt=Array.isArray(l.loot)&&l.loot.length?l.loot:null;
  openModal(`<div class="letter"><div class="lghead"><img src="assets/icon_${lt?'siren':'mail_admin'}.webp?v=622" alt="" onerror="this.remove()"><div><b>${esc(l.title)}</b><small>${lt?'毛很多警察局':'島主'}・${new Date(l.at).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}${l.all?'・寄給全部島民':l.fam?'・寄給全家':''}</small></div></div>
    <div class="lgbody">${esc(l.body||'').replace(/\n/g,'<br>')}</div>
    ${lt?`<div class="lgloot">${lt.map(x=>`<div class="lgl${x.s?' sold':''}">${itemIcon(x.k,'big')}<span>${esc((ITEMS[x.k]||{}).name||'')}</span>${x.s?'<em>在毛二街</em>':''}</div>`).join('')}</div>${lt.some(x=>x.s)?'<button class="primary lgshop" id="lgshop">去毛二街買回來</button>':''}`:''}
    ${g.length?`<div class="lgatt"><div>🎁 附上的禮物：${g.join('、')}</div>${l.claimed?'<button disabled>已經領過了</button>':'<button class="primary" id="lgclaim">領取禮物</button>'}</div>`:''}</div>
    <div class="row2"><button id="lgdel" class="danger">刪除這封信</button><button id="lgb">返回</button></div>`);
  $('#lgb').onclick=back;if($('#lgshop'))$('#lgshop').onclick=()=>{closeModal();house(SHOP_ID)?tradeSheet('buy'):toast('毛二街還沒開')};
  $('#lgdel').onclick=e=>{if(!armBtn(e.target,'確定刪除？'))return;LGONE[id]=1;DB.letters=DB.letters.filter(x=>x.id!==id);updBell();toast('信刪掉了');back();if(ONLINE)call('hideLetter',{playerId:DB.me.id,letterId:id},true).catch(()=>{})};
  if($('#lgclaim'))$('#lgclaim').onclick=()=>{const G=DB.game;if(l.claimed||CLAIMED['l:'+id]){l.claimed=true;toast('這封信的禮物已經領過了');return openLetter(id,back)}markClaimed('l:'+id);l.claimed=true;LSTATE[id]=Object.assign(LSTATE[id]||{},{claimed:true});
    if(+l.tickets)G.tickets=(G.tickets||0)+ +l.tickets;if(l.item&&ITEMS[l.item]&&+l.n)bagAdd(l.item,+l.n);if(l.room&&myHouse()){const hid=myHouse().id,own=new Set(DB.owned[hid]||[]);own.add(l.room);DB.owned[hid]=[...own]}const b=$('#lgclaim').getBoundingClientRect();grant(0,+l.coins||0,{x:b.left+b.width/2,y:b.top});save();updTix();sfx('gift');
    toast(`領到了：${g.join('、')} 🎉`);openLetter(id,back);
    call('claimLetter',{playerId:DB.me.id,letterId:id},true).catch(e=>{const dup=/領過/.test(e.message);if(!dup){l.claimed=false;delete LSTATE[id].claimed;delete CLAIMED['l:'+id]}G.coins=Math.max(0,(G.coins||0)-(+l.coins||0));if(+l.tickets)G.tickets-= +l.tickets;if(l.item&&+l.n)bagAdd(l.item,-l.n);save();updTix();toast(dup?'這封信的禮物之前已經領過了，剛剛的先收回喔':'領取沒成功：'+e.message)})}}
// 有新信時跳出提示（每封只跳一次）
function announceLetters(){if(!DB.me)return;let seen=[];try{seen=JSON.parse(localStorage.getItem('mhd_lgseen')||'[]')}catch(e){}
  const nw=(DB.letters||[]).filter(l=>!l.read&&!seen.includes(l.id));if(!nw.length)return;
  const go=()=>{if(!$('#modal').classList.contains('hidden'))return setTimeout(go,2500);try{localStorage.setItem('mhd_lgseen',JSON.stringify(seen.concat(nw.map(l=>l.id)).slice(-100)))}catch(e){}
    const th=nw.find(l=>Array.isArray(l.loot)&&l.loot.length);
    if(th){openModal(`<div style="text-align:center"><div class="lgpop"><img src="assets/icon_siren.webp?v=622" alt=""></div><h3>你不在的時候，家裡遭小偷了！</h3><p class="lead">小偷偷走了這 ${th.loot.length} 個東西 😭</p><div class="lgloot">${th.loot.map(x=>`<div class="lgl${x.s?' sold':''}">${itemIcon(x.k,'big')}<span>${esc((ITEMS[x.k]||{}).name||'')}</span>${x.s?'<em>在毛二街</em>':''}</div>`).join('')}</div></div>
      <div class="row2"><button data-close>知道了</button><button class="primary" id="lgopen">看警察局的信</button></div>`);sfx('gift');$('#lgopen').onclick=()=>openLetter(th.id,()=>$('#bell').click());return}
    openModal(`<div style="text-align:center"><div class="lgpop"><img src="assets/icon_mail_admin.webp?v=622" alt="" onerror="this.replaceWith('✉️')"></div><h3>你有 ${nw.length>1?nw.length+' 封':'一封'}島主的信 ✉️</h3><p class="lead">${esc(nw[0].title)}</p></div>
      <div class="row2"><button data-close>等等再看</button><button class="primary" id="lgopen">打開看看</button></div>`);
    sfx('gift');$('#lgopen').onclick=()=>openLetter(nw[0].id,()=>$('#bell').click())};
  setTimeout(go,1800)}
