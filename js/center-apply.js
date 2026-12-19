// 毛很多｜島民中心：擴建申請、都更、訂製裝潢、島主審核
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🏛️ 島民中心：擴建申請 =================
function expBuilt(h,k){if(k==='floor2'){h.floor2=1;h.room2=h.room2||'basic1';h.toys2=Array.isArray(h.toys2)?h.toys2:[];h.inn={at:Date.now()}}else if(k==='farm')h.farm={n:FARM_N0,p:[]};else if(k==='show')h.show=showNorm(null);else if(k==='inn2')Object.assign(h,{inn2:1,room3:h.room3||'basic1',toys3:h.toys3||[],innb:{at:Date.now()}});else if(k==='show2'){const s=showNorm(h.show);s.b={room:'basic'};h.show=showNorm(s)}else if(k==='show3'){const s=showNorm(h.show);s.c={room:'basic'};h.show=showNorm(s)}}
function expStatus(h,k){if(k==='floor2'&&hasF2(h))return 'done';if(k==='farm'&&hasFarm(h))return 'done';if(k==='show'&&hasShow(h))return 'done';if(k==='inn2'&&+h.inn2)return 'done';if(k==='show2'&&hasShow(h)&&h.show.b)return 'done';if(k==='show3'&&hasShow(h)&&h.show.c)return 'done';const a=(DB.applies||[]).find(x=>x.houseId===h.id&&x.kind===k&&x.st==='wait');return a?'wait':''}
function centerExpand(){const h=myHouse();if(!h)return toast('要有家才能擴建');const g=DB.game,lv=g.lv||1,wait=false;
  if(window.MH&&MH.on(h)){const f3=MH.has3&&!MH.has3(h);openModal(`<div class="cute kp"><div class="cuhd"><img src="assets/icon/expand.webp?v=622" alt=""><h3>擴建</h3><span class="cucoin">🪙${(g.coins||0).toLocaleString()}</span></div>
      <div class="cubub"><img src="assets/shop2/npc_dclerk_sitc.webp" alt=""><p>你家已經是<b>豪宅</b>了！<br>想多一格房間，回家自己蓋就好～</p></div>
      <div class="custeps"><div><i>1</i>回到豪宅</div><div><i>2</i>按下面的「擴建」</div><div><i>3</i>在那一層，<br>往旁邊加一格</div></div><div class="cuprice">每加一格 <b>🪙5000</b></div>
      ${MH.has3?(f3?`<div class="cucard"><img src="assets/icon/expand.webp?v=622" alt=""><div><b>加蓋三樓</b><small>送一座樓梯，<br>放在二樓有樓梯口的空間。</small><small>三樓先蓋 1 格，<br>之後一樣按「擴建」往右加。</small></div><button class="primary" id="mhF3c" ${(g.coins||0)<MH.F3C?'disabled':''}>加蓋<small>🪙${MH.F3C.toLocaleString()}</small></button></div>`:'<div class="cucard"><img src="assets/icon/expand.webp?v=622" alt=""><div><b>三樓</b><small>你家已經有三樓了</small></div><span class="ok">已擴建</span></div>'):''}</div><div class="row2"><button data-close class="primary">好</button></div>`);
    if($('#mhF3c'))$('#mhF3c').onclick=async e=>{const b=e.currentTarget;if(!armBtn(b,'確定加蓋？'))return;b.disabled=true;const ok=await MH.add3(h.id);if(ok){closeModal();toast('三樓蓋好了！回家按上下鍵的「上」就看得到');try{if(window.MH&&MH.cur&&MH.cur.hid===h.id)MH.refresh()}catch(x){}}else b.disabled=false};return}
  const card=(k,ic,desc)=>{const s=expStatus(h,k);return `<div class="expc"><img src="assets/icon/${ic}.webp?v=622" alt=""><div><b>${EXPN[k]}</b><small>${desc}</small>${s==='done'?'':`<em>🪙${expCostOf(k,h)}</em>`}</div>${s==='done'?'<span class="ok">已擴建</span>':s==='wait'?'<span>審核中</span>':`<button data-ap="${k}" ${wait?'disabled':''}>擴建</button>`}</div>`};
  openModal(`<h3 class="mh3"><img class="mic" src="assets/icon/expand.webp?v=622" alt="" style="width:34px;height:34px">申請擴建</h3>
    <div class="cute kp"><div class="cubub"><img src="assets/shop2/npc_dclerk_sitc.webp" alt=""><p>付錢馬上蓋好！<br>你現在的金幣 ${g.coins||0}</p></div></div>
    ${card('floor2','inn','佈置一間房，旅客來住會付租金')}
    ${card('farm','farm','種番茄、南瓜，收成拿去賣')}
    ${hasF2(h)?card('inn2','inn','可以取名，房租是第一間的一半'):''}
    ${card('show','expand','擺展示櫃、相框和公仔')}
    ${hasShow(h)?card('show2','expand','再多一間，櫃子倉庫共用'):''}
    ${hasShow(h)&&h.show.b?card('show3','expand','再多一間，最多三間'):''}
    ${window.MH?`<div class="expc"><img src="assets/icon/expand.webp?v=622" alt=""><div><b>升級成豪宅</b><small>兩層樓、房間可以打通</small><small>展示間有幾間就蓋幾間</small>${MH.upMiss(h).length?`<small class="ms">還差：${MH.upMiss(h).join('、')}</small>`:''}<em>🪙${MH.COST}</em></div><button id="mhUp" ${MH.upMiss(h).length?'disabled':''}>${MH.upMiss(h).length?'還不行':'升級'}</button></div>`:''}
    <div class="row2"><button id="myap">📋 我的申請</button><button data-close>關閉</button></div>`);
  $('#myap').onclick=myApplies;if($('#mhUp'))$('#mhUp').onclick=()=>MH.upSheet();
  $('#sheet').querySelectorAll('[data-ap]').forEach(b=>b.onclick=()=>applyForm(b.dataset.ap))}
function applyForm(k){const h=myHouse(),g=DB.game;if((g.lv||1)<EXP_LV)return toast(`要 Lv.${EXP_LV} 以上才能擴建，再加油一下！`);const COST=expCostOf(k,h);if((g.coins||0)<COST)return toast(`金幣不夠，要 🪙${COST}`);
  openModal(`<h3>擴建${EXPN[k]}</h3><p class="lead">付 🪙${COST}，馬上就蓋好 🏗️</p>
    <input id="apn" type="hidden" value=""><div class="err" id="aperr"></div>
    <div class="row2"><button id="apb">← 回去</button><button class="primary" id="apok">蓋！（🪙${COST}）</button></div>`);
  $('#apb').onclick=centerExpand;
  $('#apok').onclick=async e=>{const btn=e.currentTarget;btn.disabled=true;
    try{const a=await call('applyExpand',Object.assign(cred(),{houseId:h.id,kind:k,note:$('#apn').value.trim(),lv:g.lv||1}));g.coins=(g.coins||0)-COST;save();updTix&&updTix();sfx('coin');(DB.applies=DB.applies||[]).unshift(a);
      if(a.st==='ok'){expBuilt(h,k);sfx('levelup');renderIsland&&renderIsland();
        openModal(`<div style="text-align:center"><img src="assets/icon/${k==='farm'?'farm':/^show/.test(k)?'expand':'inn'}.webp?v=622" alt="" style="width:90px"><h3>${EXPN[k]}蓋好了！</h3><p class="lead">${k==='farm'?'門口多了一塊田，快去種點什麼吧 🌱':k==='show'?'家裡多了展示間，快去買櫃子吧 🗄️':k==='show2'?'家裡多了第二間展示間，可以幫它取名字喔 🗄️':k==='show3'?'家裡多了第三間展示間，可以幫它取名字喔 🗄️':k==='inn2'?'家裡多了第二間民宿，快去佈置、取名字吧 🛏️':'家裡多了民宿，快去佈置吧 🛏️'}</p></div><div class="row2"><button data-close class="primary">好耶</button></div>`);if(ONLINE)sync(true)}
      else openModal(`<div style="text-align:center"><img src="assets/icon/renew.webp?v=622" alt="" style="width:90px"><h3>申請送出了！</h3><p class="lead">島主看過之後會寄信通知你 🐾</p></div><div class="row2"><button data-close class="primary">好</button></div>`)}
    catch(x){$('#aperr').textContent=x.message;btn.disabled=false}}}
function myApplies(){const L=(DB.applies||[]).filter(a=>myHouse()&&a.houseId===myHouse().id);
  openModal(`<h3>📋 我家的申請</h3>${L.length?L.map(a=>`<div class="frow"><span><b>${EXPN[a.kind]||a.kind}</b><small>${esc(a.nick||'')}・${ago(+a.at)}${a.reply?`<br>島主：${esc(a.reply)}`:''}</small></span><span>${a.st==='ok'?'<img class="mic" src="assets/icon/ok.webp?v=622" alt="">核准':a.st==='no'?'<img class="mic" src="assets/icon/no.webp?v=622" alt="">沒通過':'⏳ 審核中'}</span></div>`).join(''):'<div class="locked">還沒有申請過</div>'}
    <div class="row2"><button id="myb">← 回去</button></div>`);$('#myb').onclick=centerExpand}
// ================= 🏗️ 島民中心：都更・外牆整修（v1.77） =================
// 家人申請、Lv7、🪙300（送出先扣，駁回全額退）、一個家 30 天一次、只能選島上沒人用的款式；島主審核（跟擴建同一套）

// ---------- 👑 島主：審核擴建・都更 ----------



// ================= 🎨 訂製裝潢（v1.69） =================
// 島民中心申請：🪙500、一個家 30 天一次、全島最多 3 件排隊；島主照描述生圖、上傳後寄信給申請人（只屬於那一家）
const DECO_COST=1000;
MAILN.deco='訂製裝潢';MAILT.deco='🎨 訂製裝潢';
const customRoom=id=>(typeof DB!=='undefined'&&Array.isArray(DB.rooms)?DB.rooms:[]).find(r=>r.id===id);
function decoForm(){const h=myHouse();if(!h)return toast('要有家才能申請訂製裝潢');if(!ONLINE)return toast('試做版沒有訂製裝潢');const g=DB.game,last=+h.decoAt||0,wait=decoWait(h);let img='';
  // v6.12：不再一個月一次——上一件做好（或退回）之後隨時可以再訂；版面改可愛、字照句子換行
  openModal(`<div class="cute kp"><div class="cuhd"><img src="assets/icon/deco.webp?v=622" alt=""><h3>訂製裝潢</h3><span class="cucoin">🪙${(g.coins||0).toLocaleString()}</span></div>
    <div class="cubub"><img src="assets/center/center_npc_wave.webp" alt=""><p>想要什麼樣的房間？<br>跟我說說看，島主會照著幫你做～</p></div>
    ${wait?`<div class="dclim">你家上一件訂製還在做，<br>做好之後就可以再訂囉 🛠️</div>`:''}
    <div class="cusec">① 要哪一種？</div><div class="dkinds" id="dfl">${DECO_KINDS.map(([k,n,d,ic])=>`<button type="button" data-f="${k}" class="${k==='b'?'on':''}" ${k!=='b'&&!hasF2(h)?'disabled':''}><span class="dki">${ic}</span><span><b>${n}</b><small>${k!=='b'&&!hasF2(h)?'要先有民宿<br>':''}${d}</small></span></button>`).join('')}</div>
    <div class="cusec">② 你希望打造什麼樣的房間呢？</div><p class="lead" style="font-size:13px;margin:0 0 6px">描述得越仔細越好！<br>風格、主色系、主題、氣氛⋯都可以寫</p>
    <textarea id="dtx" rows="6" maxlength="400" style="display:block;width:100%;box-sizing:border-box;min-height:150px;font-size:16px" placeholder="例如：想要粉紅色和奶油色的星空房間，有一扇大圓窗看得到月亮，牆上掛小燈串，氣氛溫暖安靜，像睡前的感覺"></textarea><div class="mcnt"><span id="dcn">0</span> / 400</div>
    <div class="row2"><label class="mimg"><input type="file" accept="image/*" id="dfile" hidden><span id="dimgl">📷 附一張參考圖（可以不附）</span></label></div><div id="dprev"></div>
    <div class="cusec">③ 折扣碼（有的話）</div><input id="dcode" maxlength="20" autocomplete="off" placeholder="打對就免費許願" style="width:100%;box-sizing:border-box">
    <div class="cuinfo"><div>🪙 一次 ${DECO_COST}<small>有折扣碼免費</small></div><div>🏠 只屬於你家<small>別人買不到</small></div><div>💌 做好寄信<small>請留意信箱</small></div><div>💰 做不出來<small>全額退款</small></div></div><div class="err" id="derr"></div></div>
    <div class="row2"><button data-close>取消</button><button class="primary" id="dsend" ${wait?'disabled':''}>${`送出（🪙${DECO_COST}）`}</button></div>`);
  let dfl='b';if($('#dfl'))$('#dfl').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;dfl=b.dataset.f;$('#dfl').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
  const tx=$('#dtx');$('#dcode').oninput=e=>{if(!wait)$('#dsend').textContent=e.target.value.trim()?'用折扣碼送出':`送出（🪙${DECO_COST}）`};tx.oninput=()=>$('#dcn').textContent=tx.value.length;
  $('#dfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{img=await shrinkImg(f);$('#dprev').innerHTML=`<img class="mshot" src="${img}" alt="">`;$('#dimgl').textContent='📷 換一張'}catch(x){$('#derr').textContent='這張圖讀不進來，換一張試試'}};
  $('#dsend').onclick=async e=>{const v=tx.value.trim();if(v.length<5)return $('#derr').textContent='多描述一點你想要的房間吧';const hasCode=!!$('#dcode').value.trim();
    if(wait)return $('#derr').textContent='你家上一件訂製還在做，做好之後就可以再訂';if(!hasCode&&(g.coins||0)<DECO_COST)return $('#derr').textContent=`金幣不夠，要 🪙${DECO_COST}（有折扣碼可以免費）`;const b=e.currentTarget;b.disabled=true;b.textContent='送出中…';$('#derr').textContent='小島處理訂製比較慢，請等一下，不要關掉喔 🙏';
    const code=($('#dcode')&&$('#dcode').value.trim())||'';let r;
    try{try{r=await call('decoApply',Object.assign(cred(),{text:v,img,code,kind:dfl,f2:dfl!=='b'}),true)}
      catch(x){if(!/太慢|連不上|忙/.test(x.message))throw x;   // v1.83：逾時不一定是失敗 → 先同步看看是不是已經送出了
        await sync(true);const hh=house(h.id);if(!(hh&&+hh.decoAt&&Date.now()-hh.decoAt<10*60000))throw x;r={free:hh.decoFree?1:0}}
      const cost=r&&r.free?0:DECO_COST;g.coins=(g.coins||0)-cost;save();updTix&&updTix();h.decoAt=Date.now();sfx('coin');
      openModal(`<div style="text-align:center"><img src="assets/icon/deco.webp?v=622" alt="" style="width:96px"><h3>申請送出了！</h3><p class="lead">島主會照你的描述幫你裝潢<br>完成後會寄信給你，請留意信箱 💌</p></div><div class="row2"><button data-close class="primary">好</button></div>`)}
    catch(x){$('#derr').textContent=x.message;b.disabled=false;b.textContent=$('#dcode').value.trim()?'用折扣碼送出':`送出（🪙${DECO_COST}）`}}}
// ---------- 👑 島主：處理訂製申請 ----------
// v2.99：上傳訂製房時直接拉位置：黃色框＝佈告欄（一樓）／層板位置（民宿），藍線＝地板最上緣
function posEditor(el,img,P,kind){const W=848,H=1264,lab=kind==='b'?'佈告欄（放民宿時是層板）':'層板位置';
  el.innerHTML=`<p class="lead" style="font-size:12px;margin:8px 0 0">${kind==='d'?'這種不放層板，只要拉藍線到牆和地板交界':'拉黃色框到'+(kind==='b'?'佈告欄':'空牆')+'上（右下角圓點調大小）；藍線拉到牆和地板交界'}</p>
    <div class="redit" id="pe"><img src="${img}" alt="">${P.board?`<div class="rebd" id="peb"><i class="rh"></i><span>${lab}</span></div>`:''}<div class="refl" id="pef"><i class="fl"></i><i class="fr"></i><span>地板從這裡開始</span></div></div>`;
  const box=el.querySelector('#pe'),bd=el.querySelector('#peb'),fl=el.querySelector('#pef');
  const draw=()=>{if(bd){const b=P.board;Object.assign(bd.style,{left:b[0]/W*100+'%',top:b[1]/H*100+'%',width:(b[2]-b[0])/W*100+'%',height:(b[3]-b[1])/H*100+'%'})}
    Object.assign(fl.style,{top:P.floor.y0/H*100+'%',left:P.floor.t[0]/W*100+'%',width:(P.floor.t[1]-P.floor.t[0])/W*100+'%'})};draw();
  const cl=(v,a,b)=>Math.round(Math.max(a,Math.min(b,v)));
  const drag=(t,fn)=>{if(!t)return;t.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();const r=box.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY,st=JSON.parse(JSON.stringify(P));
    const mv=e=>{fn((e.clientX-sx)/r.width*W,(e.clientY-sy)/r.height*H,st);draw()},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)}};
  if(bd){drag(bd,(dx,dy,st)=>{const w=st.board[2]-st.board[0],h=st.board[3]-st.board[1],x=cl(st.board[0]+dx,0,W-w),y=cl(st.board[1]+dy,0,H-h);P.board=[x,y,x+w,y+h]});
    drag(bd.querySelector('.rh'),(dx,dy,st)=>{P.board=[st.board[0],st.board[1],cl(st.board[2]+dx,st.board[0]+60,W),cl(st.board[3]+dy,st.board[1]+60,H)]})}
  drag(fl,(dx,dy,st)=>{P.floor.y0=cl(st.floor.y0+dy,300,1150)});
  drag(fl.querySelector('.fl'),(dx,dy,st)=>{P.floor.t=[cl(st.floor.t[0]+dx,0,st.floor.t[1]-120),st.floor.t[1]]});
  drag(fl.querySelector('.fr'),(dx,dy,st)=>{P.floor.t=[st.floor.t[0],cl(st.floor.t[1]+dx,st.floor.t[0]+120,W)]})}
// v2.99：訂製分三種（b 通用佈告欄版、w 民宿空牆版、d 民宿裝潢設計版）
const DECO_KINDS=[['b','通用・佈告欄版','一樓、民宿都能用。<br>牆上有<b>佈告欄</b>：一樓可以貼便條，<br>放民宿會變成擺層板的地方。','📌'],['w','民宿・空牆版','只能放民宿。<br>留一大片空牆當<b>層板區</b>，可以掛比較多層板；<br>沒有佈告欄，不能貼便條。','🪵'],['d','民宿・裝潢設計版','只能放民宿。<br><b>滿版設計</b>，整面牆都畫好；<br>沒有佈告欄也沒有層板，只擺地上的玩具。','🎨']];
// v6.12：上一件訂製還沒做好（還沒寄房間、也還沒退回）就不能再訂
const decoWait=h=>{const t=+h.decoAt||0;if(!t)return false;return !(Array.isArray(DB.rooms)?DB.rooms:[]).some(r=>r.houseId===h.id&&+r.at>=t)};   // v3.10：寫清楚三種的差別（島主要求）
const decoKind=m=>m.kind||(m.f2?'w':'b');
const DECO_HEAD='請幫我畫一張遊戲的房間背景圖：3D 黏土風、可愛粉嫩、柔和打光的室內房間，正面視角，直式 2:3。',DECO_TAIL='下半部是寬敞、空曠、平整的地板（之後要放家具和毛孩，地板上不要有東西）。畫面裡不要有人物、動物，也不要有任何文字。';
const decoPrompt=(t,k)=>{k=k===true?'w':k===false||!k?'b':k;const mid=k==='w'?'上半部是牆面，牆的正中間留一大塊乾淨的空牆（大約畫面寬度的 4 成、從畫面高度 1/4 到 3/5 左右），上面什麼都不要放（不要佈告欄、層架、相框、海報、窗戶），之後要掛層板；窗戶、植物、燈和小佈置放在左右兩側。'
  :k==='d'?'上半部是牆面，整面牆可以盡情裝潢：窗戶、掛畫、層架、燈飾、植物都可以，不用留佈告欄或空牆。':'上半部是牆面和窗戶等裝飾，右上方的牆留一塊可以貼便利貼的軟木佈告欄（四四方方、看得清楚）。';
  return `${DECO_HEAD}${mid}${DECO_TAIL}\n\n房間主人的需求：「${t}」`};
function adminDecoOne(m){const st=m.st||'wait',done=st==='done',no=st==='no';let img='';
  openModal(`<h3 class="mh3"><img class="mic" src="assets/icon/deco.webp?v=622" alt="" style="width:34px;height:34px">訂製裝潢</h3><p class="lead">${esc(m.nick)}${m.house?'・'+esc(m.house):''}・${ago(m.at)}・${m.free?'折扣碼（免費）':'已付 🪙'+(m.cost||DECO_COST)}<br><b>${(DECO_KINDS.find(x=>x[0]===decoKind(m))||DECO_KINDS[0])[1]}</b><br>${done?'<img class="mic" src="assets/icon/ok.webp?v=622" alt="">已經完成、寄出了':no?'<img class="mic" src="assets/icon/no.webp?v=622" alt="">已經退回、退款了':'⏳ 等你處理'}</p>
    <div class="mbody">${esc(m.text)}</div>${m.img?`<img class="mshot" src="${m.img}" alt="參考圖">`:''}
    <div class="sec adm"><h4>🪄 生圖指令<span>貼給 AI 就好</span></h4><div class="prompt" id="dpr">${esc(decoPrompt(m.text,decoKind(m)))}</div><div class="row2"><button id="dcp">📋 複製指令</button></div></div>
    ${!done&&!no?`<div class="sec adm"><h4><img class="mic" src="assets/icon/custom.webp?v=622" alt="">上傳做好的房間</h4>
      <input id="drn" maxlength="12" placeholder="房間名字（例如：小橘的星空房）">
      <div class="photo" style="margin-top:8px"><div class="pv" id="drp" style="aspect-ratio:848/1264;width:90px">🖼️</div><div class="info" id="dri">直的房間圖（會自動裁成 2:3）<div class="btns"><label>⬆️ 選圖<input type="file" accept="image/*" id="drf" hidden></label></div></div></div><div id="drpos"></div>
      <textarea id="drr" rows="2" maxlength="300" style="display:block;width:100%;box-sizing:border-box" placeholder="想跟他說的話（選填）"></textarea><div class="err" id="drerr"></div>
      <div class="row2"><button class="primary" id="drok"><img class="mic" src="assets/icon/ok.webp?v=622" alt="">完成並寄給他</button></div>
      <div class="row2"><button id="drno"><img class="mic" src="assets/icon/no.webp?v=622" alt="">做不出來，退回並退款</button></div></div>`:''}
    <div class="row2"><button id="amb2">← 島民來信</button></div>`);
  $('#amb2').onclick=adminMailSheet;
  $('#dcp').onclick=async()=>{try{await navigator.clipboard.writeText(decoPrompt(m.text,decoKind(m)));toast('指令已複製 📋')}catch(e){const r=document.createRange();r.selectNodeContents($('#dpr'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('已幫你選取，長按複製')}};
  if(done||no)return;
  const dk=decoKind(m),POS={board:dk==='w'?[254,330,594,700]:dk==='b'?[470,240,780,440]:null,floor:{y0:760,t:[120,730]}};
  $('#drf').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#dri').firstChild.textContent='處理中…';try{img=await roomCrop(f);$('#drp').innerHTML=`<img src="${img}" alt="" style="width:100%;height:100%;object-fit:cover">`;$('#dri').firstChild.textContent='✅ 裁好了（848×1264）';posEditor($('#drpos'),img,POS,dk)}catch(x){$('#dri').firstChild.textContent='這張圖讀不了，換一張'}};
  $('#drok').onclick=async e=>{const name=$('#drn').value.trim();if(!name)return $('#drerr').textContent='幫房間取個名字';if(!img)return $('#drerr').textContent='先選房間的圖';const b=e.currentTarget;b.disabled=true;
    try{b.textContent='上傳圖片中…';const up=await call('upload',Object.assign(cred(),{dataUrl:img}),true);b.textContent='寄信中…';
      const r=await adminCall('adminDecoFinish',{id:m.id,name,img:up.url,reply:$('#drr').value.trim(),board:POS.board||undefined,floor:POS.floor});const nr={id:r.roomId,name,img:up.url,houseId:m.houseId,r:'CU',f2:m.f2?1:'',floor:Object.assign({b:[0,848]},POS.floor)};if(POS.board)nr.board=POS.board;(DB.rooms=DB.rooms||[]).push(nr);applyRooms();m.st='done';toast('完成了！已經寄信給他 🎨');adminDecoOne(m)}
    catch(x){$('#drerr').textContent=x.message;b.disabled=false;b.innerHTML='<img class="mic" src="assets/icon/ok.webp?v=622" alt="">完成並寄給他'}};
  $('#drno').onclick=async e=>{if(!armBtn(e.currentTarget,'確定退回並退款？'))return;try{await adminCall('adminDecoRefund',{id:m.id,reply:$('#drr').value.trim()});m.st='no';toast('退回了，已經寄信退款');adminDecoOne(m)}catch(x){$('#drerr').textContent=x.message}}}
// 房間圖：裁成 848×1264、壓成 jpg（上傳雲端用）
function roomCrop(file){return new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=no;fr.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const W=848,H=1264,c=document.createElement('canvas');c.width=W;c.height=H;
  const s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s;c.getContext('2d').drawImage(im,(W-w)/2,(H-h)/2,w,h);ok(c.toDataURL('image/jpeg',.86))};im.src=fr.result};fr.readAsDataURL(file)})}
// ---------- 島主有沒讀的信：右上「我」的按鈕冒紅點、打開 App 提醒一次 ----------
let amailSeen=-1;
function updAdminBadge(){const b=$('#me');if(!b)return;b.querySelectorAll('.abadge').forEach(x=>x.remove());const n=+DB.amail||0;if(!n||!adminPw())return;
  const s=document.createElement('span');s.className='abadge';s.textContent=n>99?'99+':n;b.appendChild(s);
  if(n>amailSeen&&amailSeen>=0||amailSeen<0)toastOnce(n);amailSeen=n}
function toastOnce(n){try{const k='mhd_amailt',o=+(localStorage.getItem(k)||0);if(o===n)return;localStorage.setItem(k,String(n))}catch(e){}setTimeout(()=>toast(`📮 有 ${n} 封島民來信還沒看`),1500)}

