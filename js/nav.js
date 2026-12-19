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

// v9.28 小島右下角的回家鈕：大小、位置跟家裡那排的「回我家」鈕一樣。在家時記下那顆鈕的位置（看螢幕大小），
// 小島照用；沒記過（還沒進過家、換了螢幕大小）就複製一份那排、貼在畫面最下面量（不顯示、量完馬上拿掉）
function isHomeUpd(){const mh=DB.me&&myHouse(),isl=$('#island'),gh=$('#gohome');let b=$('#isHome');
  const gr=gh&&gh.getBoundingClientRect(),gi=gh&&gh.querySelector('img'),key=innerWidth+'x'+innerHeight;
  if(gr&&gr.width){const v={k:key,l:gr.left,t:gr.top,w:gr.width,h:gr.height,iw:gi?gi.getBoundingClientRect().width:0};try{localStorage.setItem('mhd_ghr',JSON.stringify(v))}catch(e){}}
  if(!mh||!isl){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='isHome';b.className='circle gohome noic';b.setAttribute('aria-label','回我家');b.innerHTML='<img src="assets/icon/home.webp?v=622" alt="">';b.onclick=()=>{const h=myHouse();if(h)openHome(h.id)};isl.appendChild(b)}
  if(isl.classList.contains('hidden'))return;let v=null;try{v=JSON.parse(localStorage.getItem('mhd_ghr')||'null')}catch(e){}
  if(!v||v.k!==key){const box=document.createElement('div');box.className='fbot';box.style.cssText='position:fixed;left:0;right:0;bottom:0;visibility:hidden;pointer-events:none';
    box.appendChild($('#hrow').cloneNode(true));document.body.appendChild(box);const g=box.querySelector('.gohome');g.style.visibility='visible';
    const r=g.getBoundingClientRect(),im=g.querySelector('img');v={l:r.left,t:r.top,w:r.width,h:r.height,iw:im?im.getBoundingClientRect().width:0};box.remove()}
  if(!v.w)return;Object.assign(b.style,{left:v.l+'px',top:v.t+'px',width:v.w+'px',height:v.h+'px'});const bi=b.querySelector('img');if(bi&&v.iw)Object.assign(bi.style,{width:v.iw+'px',height:v.iw+'px'})}
addEventListener('resize',()=>setTimeout(isHomeUpd,200));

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

