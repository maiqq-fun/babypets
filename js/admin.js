// 毛很多｜島主後台、轉移碼、防止雙擊縮放
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 👑 島主 =================
function setHname(h){setTimeout(()=>{if(typeof isHomeUpd==='function')isHomeUpd()},900);const mh=myHouse(),gb=$('#gohome'),own=!!(mh&&h&&mh.id===h.id),k=own?'island':'home';gb.style.visibility=mh&&h?'':'hidden';if(gb.dataset.k!==k){gb.dataset.k=k;gb.innerHTML=`<img src="assets/icon/${k}.webp?v=622" alt="">`;gb.setAttribute('aria-label',own?'去小島':'回我家')}   // v6.23：自己家時這格變「去小島」   // v5.03：自己家時隱形但佔位，委託鈕位置不跳
$('#hname').innerHTML=`<b>${esc(h.name)}</b>${h.motto?`<small>${esc(h.motto)}</small>`:''}`}
let logoTaps=0,logoT=0;
(function(){const lg=document.querySelector('#island .logo');lg.style.setProperty('pointer-events','auto','important');
  let lgT=null;lg.addEventListener('click',()=>{const n=Date.now();logoTaps=n-logoT<800?logoTaps+1:1;logoT=n;clearTimeout(lgT);if(logoTaps>=5){logoTaps=0;adminSheet();return}lgT=setTimeout(()=>{if(logoTaps===1)manualRefresh()},700)});
  let lpT=null;lg.addEventListener('touchstart',()=>{lpT=setTimeout(()=>{lpT=null;adminSheet()},1500)},{passive:true});['touchend','touchmove','touchcancel'].forEach(ev=>lg.addEventListener(ev,()=>{if(lpT){clearTimeout(lpT);lpT=null}},{passive:true}));lg.addEventListener('contextmenu',e=>e.preventDefault())})();
const adminPw=()=>{try{return localStorage.getItem('mhd_admin')||''}catch(e){return ''}};
async function adminCall(a,o){return call(a,Object.assign({adminPw:adminPw(),playerId:DB.me&&DB.me.id},o||{}))}
function giftDesc(g){const a=[];if(+g.coins)a.push('🪙'+g.coins);if(+g.tickets)a.push('🎟️'+g.tickets);if(g.item&&+g.n)a.push(((ITEMS[g.item]||{}).name||g.item)+'×'+g.n);return a.join(' ')||'禮物'}
function adminGiftStatus(){const L=[];DB.houses.forEach(h=>(h.gifts||[]).filter(g=>g.admin).forEach(g=>{const mem=(DB.players||[]).filter(p=>p.houseId===h.id),op=Array.isArray(g.opened)?g.opened:[],wait=mem.filter(p=>!op.includes(p.id)).map(p=>p.nick);
  L.push(`<div class="frow"><span>${esc(h.name)}<small>${esc(giftDesc(g))}${g.at?'・'+ago(+g.at):''}${wait.length?'・還沒拆：'+wait.map(esc).join('、'):''}</small></span><span><b>已拆 ${Math.min(op.length,mem.length||op.length)}/${mem.length||'?'} 人</b></span></div>`)}));
  return L.length?`<div class="sec adm"><h4>🎁 島主禮物狀態<span>有人拆過，訪客就看不到；拆過一週會自動收掉</span></h4>${L.join('')}</div>`:''}
async function adminSheet(){
  if(!DB.me)return toast('先取個暱稱再來');RM.on=0;
  if(!adminPw()){openModal(`<h3>👑 島主登入</h3>${fld('apw','島主密碼','<input id="apw" type="password" autocomplete="off">')}<div class="err" id="aerr"></div><div class="row2"><button data-close>取消</button><button class="primary" id="ago">登入</button></div>`);
    $('#ago').onclick=async()=>{try{localStorage.setItem('mhd_admin',$('#apw').value)}catch(e){}try{await adminCall('adminLogin');adminSheet()}catch(e){try{localStorage.removeItem('mhd_admin')}catch(x){}$('#aerr').textContent=e.message}};return}
  if(!$('#modal').classList.contains('hidden'))closeModal();   // v8.29：從子頁回來＝關掉子頁，後台還在原本捲到的地方
  // v1.88：有上次的資料就先秒開，再在背後更新（有變才重畫）
  if(ADM_D&&ADM_D._by===DB.me.id){adminRender(ADM_D);adminRefresh();return}
  let d;try{d=await adminCall('adminLogin')}catch(e){if(/密碼/.test(e.message)){try{localStorage.removeItem('mhd_admin')}catch(x){}}return toast(e.message)}
  d._by=DB.me.id;ADM_D=d;ADM_AT=Date.now();adminRender(d)}
let ADM_AT=0,ADM_TOK=0;
const adminOpen=()=>$('#admv').classList.contains('on');
// v8.29：後台改成獨立一頁（#admv），不放在一般彈窗裡：別的通知跳出來不會把後台蓋掉、點外面不會關掉；子頁（彈窗）關掉就回到後台原本捲到的位置
let ADM_ST=0;
function admShow(html){const v=$('#admv'),sh=$('#admsh'),st=v.classList.contains('on')?sh.scrollTop:ADM_ST;sh.innerHTML=html;v.classList.add('on');sh.scrollTop=st;ADM_ST=st}
function admClose(){ADM_ST=0;$('#admv').classList.remove('on');$('#admsh').innerHTML=''}
$('#admsh').addEventListener('scroll',()=>{ADM_ST=$('#admsh').scrollTop},{passive:true});
$('#admv').addEventListener('click',e=>{if(e.target.closest('[data-close]'))admClose()});
async function adminRefresh(){const tok=++ADM_TOK;let d;try{d=await call('adminLogin',{adminPw:adminPw(),playerId:DB.me&&DB.me.id},true)}catch(e){return}
  if(tok!==ADM_TOK)return;d._by=DB.me.id;const same=JSON.stringify(d)===JSON.stringify(ADM_D);ADM_D=d;ADM_AT=Date.now();if(same||!adminOpen())return;
  const ae=document.activeElement;if(ae&&$('#admsh').contains(ae)&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)&&ae.value)return;   // 正在打字就不重畫
  adminRender(d)}
function adminRender(d){
  DB.adminId=DB.me.id;
  const hs=d.houses.map(h=>`<option value="${h.id}">${esc(h.name)}</option>`).join(''),its=Object.entries(ITEMS).map(([id,i])=>`<option value="${id}">${i.emo} ${esc(i.name)}</option>`).join('');
  admShow(`<button class="xclose" data-close aria-label="關閉">✕</button><h3>👑 島主後台</h3>
  <div class="row2" style="margin-bottom:8px"><button class="primary mbtn" id="amail"><img class="mic" src="assets/icon/mail.webp?v=622" alt="">島民來信</button><button id="abbcat">🎁 盲盒公仔型錄</button></div><div class="mlist" id="amprev"></div>
  <div class="sec adm"><h4>🔑 邀請碼<span>${(d.invites||[]).filter(x=>!x.usedBy&&!x.void).length} 組可用</span></h4><p class="lead">每組只能用一次，給要蓋房子的朋友</p>
    <div class="row2"><input id="ainn" maxlength="20" placeholder="備註（例如：給小明）"><button id="ainb">產生 1 組</button></div>
    <div class="invl">${(d.invites||[]).slice(0,30).map(x=>`<div class="frow"><span><b class="code">${esc(x.code)}</b><small>${x.usedBy?`已被 ${esc(x.usedNick||'')} 使用`:x.void?'已作廢':'未使用'}${x.note?'・'+esc(x.note):''}</small></span>${!x.usedBy&&!x.void?`<span><button class="mini" data-icp="${esc(x.code)}">複製</button> <button class="mini" data-ivd="${esc(x.code)}">作廢</button></span>`:''}</div>`).join('')||'<div class="locked">還沒有邀請碼</div>'}</div></div>
  <div class="sec adm"><h4>📣 公告<span>${d.notice&&d.notice.t?(+d.notice.until?(Date.now()<+d.notice.until?'還會貼 '+noticeLeft(d.notice):'已到期'):'一直顯示'):'沒有公告'}</span></h4><p class="lead">會貼在島民中心的公告欄、通知、跑馬燈；到期自動撤下</p><input id="an" maxlength="60" placeholder="寫公告內容" value="${esc(d.notice&&d.notice.t&&!(+d.notice.until&&Date.now()>+d.notice.until)?d.notice.t:'')}">
    <div class="row2" style="margin-top:6px"><select id="andays"><option value="1">貼 1 天</option><option value="3" selected>貼 3 天</option><option value="7">貼 7 天</option><option value="0">一直顯示</option></select></div><label class="chk"><input type="checkbox" id="anp"> 📲 同時推播給大家</label><div class="row2"><button id="anb" class="primary">貼上公告</button>${d.notice&&d.notice.t?'<button id="anx" class="danger">撤下公告</button>':''}</div></div>
  <div class="sec adm"><h4>💰 撒錢</h4><p class="lead">島上現在有 ${d.drops} 個錢袋還沒被撿</p>
    <div class="row2"><select id="arh"><option value="">隨機幾家</option>${hs}</select><input id="arn" type="number" min="1" max="10" value="3" style="max-width:80px" aria-label="幾袋"></div>
    <div class="row2"><input id="ara" type="number" min="0" max="999" placeholder="每袋金額（空白＝隨機）"><button id="arb">撒下去</button></div></div>
  <div class="sec adm"><h4>🎁 送禮到家</h4><p class="lead">禮物盒會出現在那個家的地上，一個家一份，第一個拆的家人拿走</p><div class="row2"><select id="agp">${hs}<option value="__all__">全島（每個家都送一份）</option></select></div>
    <div class="row2"><input id="agc" type="number" min="0" placeholder="金幣"><input id="agt" type="number" min="0" placeholder="抽卡券"></div>
    <div class="row2"><select id="agi"><option value="">（不送道具）</option>${its}</select><input id="agn" type="number" min="0" placeholder="數量" style="max-width:80px"></div>
    <div class="row2"><select id="agr"></select></div><p class="lead" id="agrh" style="margin:0"></p>
    <input id="agm" maxlength="40" placeholder="想說的話（可以不填）"><div class="row2"><button id="agb">送出</button></div></div>
  <div class="sec adm"><h4>✉️ 寫信</h4><div class="row2"><select id="alto"><option value="*">全部島民</option><optgroup label="🏠 寄給整個家（家人每人一封）">${DB.houses.filter(h=>d.players.some(p=>p.houseId===h.id)).map(h=>`<option value="h:${h.id}">${esc(h.name)}（全家）</option>`).join('')}</optgroup><optgroup label="👤 寄給一個人">${d.players.map(p=>`<option value="${p.id}">${esc(p.nick)}${p.house?'（'+esc(p.house)+'）':''}</option>`).join('')}</optgroup></select></div>
    <input id="alt" maxlength="30" placeholder="標題（例如：週末活動開始囉）"><textarea id="alb" rows="4" maxlength="500" placeholder="想說的話"></textarea>
    <p class="lead" style="margin:6px 0 0">附上禮物（可以不填，收件人要按「領取」）</p>
    <div class="row2"><input id="alc" type="number" min="0" placeholder="金幣"><input id="alk" type="number" min="0" placeholder="抽卡券"></div>
    <div class="row2"><select id="ali"><option value="">（不附道具）</option>${its}</select><input id="aln" type="number" min="0" placeholder="數量" style="max-width:80px"></div>
    <div class="row2"><select id="alr"></select></div><p class="lead" id="alrh" style="margin:0"></p>
    <div class="row2"><button id="alsend">寄出</button></div></div>
  ${adminXmasSec(d)}
  <div class="sec adm"><h4>🏠 NPC 家佈置授權</h4><p class="lead">選玩家，讓他佈置指定的 NPC 家；可以隨時取消、還原</p><div class="row2"><button id="anpg">設定授權</button></div></div>
  <div class="sec adm"><h4>🏠 家的管理</h4><div class="row2"><select id="ahh">${hs}</select></div>
    <p class="lead" id="ahkey" style="font-size:13px"></p><div class="row2"><input id="ahp" maxlength="6" autocapitalize="characters" placeholder="新的家庭鑰匙碼（6 碼英數）"><button id="ahpb">改鑰匙碼</button></div>
    <div class="row2"><button id="ahrb" class="danger">收回成空地</button></div><p class="lead">收回會刪掉這個家的毛孩和紀錄，不能復原</p></div>
  ${adminUploadSec(d)}
  <div class="sec adm"><h4>🙋 玩家列表<span>${d.players.length} 人・🔔 ${d.players.filter(p=>p.pushSt==='on').length} 人有開通知・全島 🪙${d.players.reduce((a,p)=>a+(+p.coins||0),0).toLocaleString()}</span></h4><p class="lead">照金幣多到少排，點 ⚙️ 可以改金幣、轉移碼<br>🔔 收得到通知・🔕 沒開・📲 還沒加主畫面・❔ 還沒更新到新版</p><div class="plist">${d.players.slice().sort((a,b)=>(+b.coins||0)-(+a.coins||0)).map(p=>`<div class="frow"><span>${pushIc(p)}${esc(p.nick)}<small>${p.house?esc(p.house):'沒有家'}・Lv.${p.lv}・🪙${p.coins}${p.createdAt?'・'+new Date(p.createdAt).toLocaleDateString('zh-TW',{month:'numeric',day:'numeric'})+' 加入':''}</small></span><span>${p.house?'':`<button class="mini danger" data-dpl="${p.id}">刪除</button> `}<button class="mini" data-code="${esc(p.code)}">${esc(p.code)||'—'}</button> <button class="mini" data-apl="${p.id}" aria-label="管理">⚙️</button></span></div>`).join('')}</div><p class="lead">點轉移碼可以複製，傳給換手機的朋友</p></div>
  ${adminGiftStatus()}
  <div class="row2"><button id="aout">登出島主</button><button data-close class="primary">關閉</button></div>`);
  const S=$('#admsh'),ok=m=>{toast(m);sync(true)};
  adminXmasBind();adminUploadBind(d);
  $('#anpg').onclick=()=>npcGrantSheet();$('#amail').onclick=adminMailSheet;$('#abbcat').onclick=()=>bbCatalog();
  call('adminMailList',{adminPw:adminPw(),playerId:DB.me&&DB.me.id},true).then(L=>{if(!Array.isArray(L)||!$('#amail'))return;const un=L.filter(m=>!m.read);if(!un.length)return;
    const bd=document.createElement('span');bd.className='ubadge';bd.textContent=un.length>99?'99+':un.length;$('#amail').appendChild(bd);
    const box=$('#amprev');if(!box)return;
    box.innerHTML=un.slice(0,3).map(m=>`<button class="mrow unread" data-pmid="${m.id}"><span class="mt">${mic(m.type in MAILN?m.type:'talk',30)}</span><span class="mn">${m.anon?'<img class="mic" src="assets/icon/anon.webp?v=622" alt="">匿名':esc(m.nick)}<small>${esc(m.text.slice(0,24))}${m.text.length>24?'…':''}${m.img?' 📷':''}</small></span><span class="ago">${ago(m.at)}</span></button>`).join('')+(un.length>3?`<div class="lead" style="text-align:center;margin:0">還有 ${un.length-3} 封未讀，點上面「島民來信」看全部</div>`:'');
    box.querySelectorAll('[data-pmid]').forEach(b=>b.onclick=()=>adminMailOne(L.find(m=>m.id===b.dataset.pmid)))}).catch(()=>{});
  $('#anb').onclick=async()=>{const t=$('#an').value.trim();if(!t)return toast('先寫公告內容');const days=+$('#andays').value;try{await adminCall('adminNotice',{text:t,days,push:!!($('#anp')&&$('#anp').checked)});const at=Date.now();DB.notice={t,at,until:days?at+days*864e5:0};fi=0;tickerShow();ok('公告貼上了 📣');adminSheet()}catch(e){toast(e.message)}};
  if($('#anx'))$('#anx').onclick=async e=>{if(!armBtn(e.currentTarget,'確定撤下？'))return;try{await adminCall('adminNotice',{text:''});DB.notice=null;fi=0;tickerShow();ok('公告撤下了');adminSheet()}catch(x){toast(x.message)}};
  $('#arb').onclick=async()=>{try{await adminCall('adminRain',{houseId:$('#arh').value,n:+$('#arn').value||1,amt:+$('#ara').value||0});ok('撒好了，等大家去撿 💰');adminSheet()}catch(e){toast(e.message)}};
  const OWN=d.owned||DB.owned||{},roomOpts=()=>{const own=new Set(OWN[$('#agp').value]||[]),L=CARDS.filter(c=>!c.limitedOnly),A=L.filter(c=>!own.has(c.id));$('#agr').innerHTML=`<option value="">（不送房間）</option>`+A.map(c=>`<option value="${c.id}">${esc(c.name)}${c.r==='H'?'（隱藏版）':''}</option>`).join('');$('#agrh').textContent=A.length?`這個家已經有 ${L.length-A.length} / ${L.length} 間，清單只列還沒有的`:'這個家所有房間都有了'};
  const roomOpts0=roomOpts,roomOptsX=()=>{roomOpts0();if($('#agp').value==='__all__')$('#agrh').textContent='全島模式：已經有這間房間的家會自動跳過'};roomOptsX();$('#agp').onchange=roomOptsX;
  $('#agb').onclick=async e=>{const o={houseId:$('#agp').value,coins:+$('#agc').value||0,tickets:+$('#agt').value||0,item:$('#agi').value,n:+$('#agn').value||0,msg:$('#agm').value.trim(),room:$('#agr').value};if(o.room)o.roomName=cardById(o.room).name;
    if(!o.coins&&!o.tickets&&!(o.item&&o.n)&&!o.room)return toast('要送點什麼喔');
    if(o.houseId==='__all__'){const H=d.houses||[];if(!H.length)return toast('島上還沒有家');const btn=e.target;if(!armBtn(btn,`確定送給全島 ${H.length} 個家？`))return;
      btn.disabled=true;let okN=0,skip=0,fail='';
      btn.textContent='送出中…';try{const r=await adminCall('adminGiftAll',o);okN=r.ok;skip=r.skip;fail=r.fail||''}catch(x){fail=x.message}
      btn.disabled=false;btn.classList.remove('armed');btn.textContent='送出';if(okN&&ONLINE)feedPush('👑 島主送給全島每一家一份禮物，快回家拆！🎁');
      toast(`全島送出了：${okN} 個家收到禮物盒${skip?`，${skip} 個家已有房間而跳過`:''}${fail?`（有失敗：${fail}）`:''} 👑`);
      ['agc','agt','agn','agm'].forEach(k=>$('#'+k).value='');$('#agi').value='';$('#agr').value='';sync(true);return}
    try{await adminCall('adminGiftHouse',o);toast('送出了，禮物盒已經放在他們家 👑');['agc','agt','agn','agm'].forEach(k=>$('#'+k).value='');$('#agi').value='';$('#agr').value='';sync(true)}catch(e){toast(e.message)}};
  S.querySelectorAll('[data-apl]').forEach(b=>b.onclick=()=>{const p=d.players.find(x=>x.id===b.dataset.apl);if(p)adminPlayerSheet(p)});
  S.querySelectorAll('[data-code]').forEach(b=>b.onclick=async()=>{const c=b.dataset.code;if(!c)return;try{await navigator.clipboard.writeText(c);toast('轉移碼已複製：'+c)}catch(e){toast(c)}});
  const ahk=()=>{const x=(d.houses||[]).find(y=>y.id===$('#ahh').value);$('#ahkey').textContent=x?`🔑 「${x.name}」的家庭鑰匙碼：${x.key||'（還沒產生）'}`:''};$('#ahh').addEventListener('change',ahk);ahk();
  $('#ahpb').onclick=async()=>{const v=normKey($('#ahp').value);if(!keyValid(v))return toast('要 6 個英文或數字，英文和數字都要有');try{await adminCall('adminResetPw',{houseId:$('#ahh').value,key:v});const x=(d.houses||[]).find(y=>y.id===$('#ahh').value);if(x)x.key=v;ahk();toast('鑰匙碼改好了，記得告訴他們家 🔑')}catch(e){toast(e.message)}};
  $('#ahrb').onclick=async()=>{const h=house($('#ahh').value);if(!h||!window.confirm(`確定要把「${h.name}」收回成空地嗎？毛孩和紀錄都會刪掉，不能復原。`))return;try{await adminCall('adminRemoveHouse',{houseId:h.id});ok('收回了');adminSheet()}catch(e){toast(e.message)}};
  $('#ainb').onclick=async()=>{try{const r=await adminCall('adminInviteNew',{n:1,note:$('#ainn').value.trim()});const c=r&&r[0];try{await navigator.clipboard.writeText(c)}catch(e){}toast(`邀請碼 ${c} 已複製 🔑`);adminSheet()}catch(e){toast(e.message)}};
  S.querySelectorAll('[data-icp]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.icp);toast('已複製 '+b.dataset.icp)}catch(e){toast(b.dataset.icp)}});
  S.querySelectorAll('[data-ivd]').forEach(b=>b.onclick=async()=>{if(!armBtn(b,'確定？'))return;try{await adminCall('adminInviteVoid',{code:b.dataset.ivd});toast('作廢了');adminSheet()}catch(e){toast(e.message)}});
  S.querySelectorAll('[data-dpl]').forEach(b=>b.onclick=async()=>{if(!armBtn(b,'確定？'))return;try{await adminCall('adminDeletePlayer',{id:b.dataset.dpl});toast('刪掉了');adminSheet()}catch(e){toast(e.message)}});
  const letRooms=()=>{const to=$('#alto').value,L=CARDS.filter(c=>!c.limitedOnly);let A,tip;
    if(to==='*'){const any=new Set();Object.values(OWN).forEach(o=>(o||[]).forEach(x=>any.add(x)));A=L.filter(c=>!any.has(c.id));tip=A.length?'寄給全島：只列全島都還沒有的房間':'寄給全島：沒有全島都沒有的房間'}
    else{const hid=to.startsWith('h:')?to.slice(2):((d.players.find(p=>p.id===to)||{}).houseId||'');if(!hid){A=[];tip='這個人還沒有家，不能附房間'}else{const own=new Set(OWN[hid]||[]);A=L.filter(c=>!own.has(c.id));tip=A.length?`他們家已經有 ${L.length-A.length} / ${L.length} 間，清單只列還沒有的`:'他們家所有房間都有了'}}
    $('#alr').innerHTML=`<option value="">（不附房間）</option>`+A.map(c=>`<option value="${c.id}">${esc(c.name)}${c.r==='H'?'（隱藏版）':''}</option>`).join('');$('#alrh').textContent=tip};
  letRooms();$('#alto').onchange=letRooms;
  $('#alsend').onclick=async()=>{const o={to:$('#alto').value,title:$('#alt').value.trim(),body:$('#alb').value.trim(),coins:+$('#alc').value||0,tickets:+$('#alk').value||0,item:$('#ali').value,n:+$('#aln').value||0,room:$('#alr').value};if(o.room)o.roomName=cardById(o.room).name;
    if(!o.title)return toast('信要有標題喔');try{await adminCall('adminLetter',o);toast(o.to==='*'?'信寄給全部島民了 ✉️':o.to.startsWith('h:')?'信寄給全家了 ✉️':'信寄出了 ✉️');['alt','alb','alc','alk','aln'].forEach(k=>$('#'+k).value='');$('#ali').value='';if(o.room){const hid=o.to==='*'?'':o.to.startsWith('h:')?o.to.slice(2):((d.players.find(p=>p.id===o.to)||{}).houseId||'');if(hid)OWN[hid]=(OWN[hid]||[]).concat(o.room)}letRooms();sync(true)}catch(e){toast(e.message)}};
  $('#aout').onclick=()=>{try{localStorage.removeItem('mhd_admin')}catch(e){}admClose();toast('已登出島主')};
}

// ================= 🔑 轉移碼：換手機找回帳號 =================
function recoverSheet(){
  openModal(`<h3>🔑 我是老玩家</h3><p class="lead">輸入舊手機上的轉移碼，等級、金幣、背包和家都會回來。忘記的話可以問島主。</p>
    ${fld('rc','轉移碼','<input id="rc" placeholder="例如：MH-7K3P9Q" autocapitalize="characters" autocomplete="off">')}<div class="err" id="rerr"></div>
    <div class="row2"><button id="rback">返回</button><button class="primary" id="rgo">找回</button></div>`,true);
  $('#rback').onclick=()=>onboarding();
  $('#rgo').onclick=async()=>{const c=$('#rc').value.trim();if(!c){$('#rerr').textContent='請輸入轉移碼';return}
    let r;try{r=await call('recoverPlayer',{code:c})}catch(e){$('#rerr').textContent=e.message;return}
    const p=r.player;DB.me={id:p.id,nick:p.nick,houseId:p.houseId||null,pw:r.pw||'',code:p.code};
    if(p.game&&typeof p.game==='object')DB.game=fixGame(Object.assign({},DB.game||{},p.game));
    DB.gameSynced=true;try{localStorage.setItem(OKEY+'_g','1')}catch(e){}save();closeModal();updTix();toast(`歡迎回來，${p.nick}！🎉`);await sync(true);renderIsland()}}


// 不要讓兩下點擊或雙指縮放畫面
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});['gesturestart','gesturechange'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
let lastTouchEnd=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastTouchEnd<350&&!e.target.closest('input,textarea,select'))e.preventDefault();lastTouchEnd=n},{passive:false});

