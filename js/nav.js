// 毛很多｜獎勵共用、從別人家回自己家、家人與訪客、叫毛孩回家、手動更新
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 獎勵共用 =================
function grant(x,c,from){const g=DB.game;c=Math.round(+c||0);x=Math.round(+x||0);g.xp=(g.xp||0)+x;g.coins=(g.coins||0)+c;g.lv=g.lv||1;let up=0;while(g.xp>=xpNeed(g.lv)){g.xp-=xpNeed(g.lv);g.lv++;g.tickets++;g.coins=(g.coins||0)+LV_BONUS;up++}
  save();updTix();if(x||c){if(c)sfx('coin');flyReward(x,c,from)}if(up)setTimeout(()=>{toast(`🎉 升到 Lv.${g.lv}！送你 ${up} 張抽卡券 🎟️＋🪙${up*LV_BONUS}`);sfx('levelup')},900)}
function randItems(kind,n){const L=Object.entries(ITEMS).filter(([,i])=>i.kind===kind&&!i.limited&&!i.off&&!i.bday).map(([id])=>id);const out=[];for(let i=0;i<n;i++)out.push(L[Math.floor(Math.random()*L.length)]);return out}

// ================= 🏠 從別人家直接回自己家 =================
$('#gohome').onclick=()=>{const mh=myHouse();if(!mh||!home)return;if(home.id===mh.id)return $('#back').click();const h=house(home.id),mine=petsOf(mh.id).map(p=>p.id);
  const here=guestsOf(h.id).filter(g=>mine.includes(g.petId));
  const go=()=>{closeModal();openHome(mh.id)};
  if(!here.length)return go();
  const names=here.map(g=>esc(pet(g.petId).name)).join('、');
  openModal(`<div style="text-align:center"><h3>🏠 要回家了</h3><p class="lead">${names} 還在「${esc(h.name)}」玩，要一起帶回家嗎？</p></div>
    <div class="row2"><button id="ghs">自己先回去</button><button class="primary" id="ghb">一起帶回家</button></div>`);
  $('#ghs').onclick=go;
  $('#ghb').onclick=()=>{here.forEach(g=>{PEND.home[g.petId]={t:Date.now()};delete PEND.walk[g.petId];call('walkHome',{playerId:DB.me.id,petId:g.petId},true).catch(()=>{})});
    h.guests=(h.guests||[]).filter(g=>!here.includes(g));toast(`帶 ${names} 回家了 🏠`);go()}};

// ================= 👥 家人與訪客（等級） =================
function lvOf(id){const p=(DB.players||[]).find(x=>x.id===id);return p&&+p.lv?+p.lv:0}
function lvTag(id){const n=lvOf(id);return (n?`<b class="lvtag">Lv${n}</b>`:'')+titleTag(id)}
function coinOf(id){if(DB.me&&id===DB.me.id)return +(DB.game.coins||0);const p=(DB.players||[]).find(x=>x.id===id);return p&&p.coins!=null?+p.coins:null}
function coinTag(id){const n=coinOf(id);return n==null?'':`<span class="cointag"><img src="assets/icon/coin.webp?v=622" alt="金幣">${n.toLocaleString()}</span>`}
function peopleSheet(hid){const h=house(hid),M=membersOf(hid),L=h.visits&&h.visits.day===todayTW()?(h.visits.list||[]).slice().reverse():[];
  openModal(`<h3>🏠 ${esc(h.name)}</h3>
    <div class="sec"><h4>👥 家人<span>${M.length} / ${MAX_MEMBERS}</span></h4>${M.length?M.map(m=>`<div class="frow"><span>${onDot(m.id)} ${esc(m.nick)} ${lvTag(m.id)||''}${ONLINE&&!isOn(m.id)&&lastOn(m.id)?`<small class="ago">（${lastOn(m.id)}）</small>`:''}</span><span>${isFamily(hid)?coinTag(m.id):''}</span></div>`).join(''):'<div class="locked">還沒有家人</div>'}</div>
    <div class="sec"><h4>🐾 今天來過<span>${L.length} 人</span></h4>${L.length?L.map(v=>`<div class="frow"><span>${onDot(v.id)} ${esc(v.nick)} ${lvTag(v.id)}</span><span class="ago">${v.at?ago(+v.at):''}</span></div>`).join(''):'<div class="locked">今天還沒有人來</div>'}</div>
    <div class="row2"><button data-close>關閉</button></div>`)}

// ================= 📣 叫在外面玩的毛孩回家 =================
function recallSheet(p,o){
  openModal(`<div style="text-align:center"><div class="giftopen"><img class="rch" src="${petHead(p)}" alt=""></div><h3>${esc(p.name)} 正在「${esc(o.name)}」玩</h3><p class="lead">要叫牠回家嗎？</p></div>
    <div class="row2"><button id="rcid">看身分證</button><button class="primary" id="rcgo">叫回家 🏠</button></div>`);
  $('#rcid').onclick=()=>idCard(p.id);
  $('#rcgo').onclick=()=>{o.guests=(o.guests||[]).filter(x=>x.petId!==p.id);PEND.home[p.id]={t:Date.now()};delete PEND.walk[p.id];
    call('walkHome',{playerId:DB.me.id,petId:p.id},true).catch(()=>{});closeModal();openHome(home.id,true);toast(`${p.name} 回家了 🏠`);
    setTimeout(()=>{const r=home&&home.pets.find(x=>x.id===p.id);if(r)petSay(r,null,'我回來了～')},900)}}

// ================= 🔄 手動更新（點 logo） =================
let refreshing=false;
async function manualRefresh(){if(refreshing)return;if(!ONLINE){toast('試做版不用更新喔 ✨');return}refreshing=true;$('#cap').classList.remove('hidden');
  try{await sync(true);if(typeof renderIsland==='function'&&$('#home').classList.contains('hidden'))renderIsland();toast('已更新 ✨')}catch(e){toast('更新失敗，請檢查網路')}
  finally{refreshing=false;$('#cap').classList.add('hidden')}}

