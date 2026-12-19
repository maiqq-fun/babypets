// 毛很多｜身分證、自訂紀錄、生活照
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 身分證與紀錄 =================
function sparkline(ws){
  ws=ws.slice().sort((a,b)=>a.date.localeCompare(b.date)).slice(-12);
  if(ws.length<2)return '';
  const W=300,H=90,P=16,v=ws.map(w=>w.kg),pad=Math.max(0.05,(Math.max(...v)-Math.min(...v))*0.2),mn=Math.min(...v)-pad,mx=Math.max(...v)+pad;
  const X=i=>P+(W-2*P)*i/(ws.length-1),Y=x=>H-P-(H-2*P)*(x-mn)/(mx-mn),L=ws.length-1;
  const d=ws.map((w,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(w.kg).toFixed(1)).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="體重變化">
    <path d="${d} L${X(L)} ${H-P} L${X(0)} ${H-P} Z" style="fill:color-mix(in srgb,var(--cc,#ff9a6b) 22%,#fff)"/><path d="${d}" style="fill:none;stroke:var(--cc,#ff9a6b)" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${X(L)}" cy="${Y(ws[L].kg)}" r="4" style="fill:var(--cc,#ff9a6b)"/>
    <text x="${X(0)}" y="${H-2}" font-size="10" fill="#a08670">${ws[0].date.slice(0,7)}</text><text x="${X(L)}" y="${H-2}" font-size="10" fill="#a08670" text-anchor="end">${ws[L].date.slice(0,7)}</text>
    <text x="${X(L)-6}" y="${Y(ws[L].kg)-8}" font-size="12" fill="#5a4030" text-anchor="end">${ws[L].kg} kg</text></svg>`;
}
const money=n=>'$'+Math.round(n||0).toLocaleString('en-US');
function recList(kind,items,fam){
  if(!items.length)return '<div class="locked">還沒有紀錄</div>';
  return items.slice(0,8).map(r=>{
    let t='',v='';
    if(kind==='weights'){v=r.kg+' kg';t=r.late?'<small>補登</small>':''}
    if(kind==='medical'){t=`${esc(r.type)}${r.title?'：'+esc(r.title):''}<small>${[r.clinic&&'🏥 '+esc(r.clinic),r.next&&'⏰ 下次 '+esc(r.next)].filter(Boolean).join('　')}</small>`;v=r.cost?money(r.cost):''}
    if(kind==='expenses'){t=`${esc(r.cat)}${r.note?`<small>${esc(r.note)}</small>`:''}`;v=money(r.amount)}
    return `<div class="rec"><div class="d">${esc(r.date)}</div><div class="t">${t}</div><div class="v">${v}</div>${fam?`<button class="x" data-k="${kind}" data-id="${r.id}">刪除</button>`:''}</div>`}).join('');
}
// ---------- 自訂紀錄 ----------
const TTYPES={num:'🔢 數字',check:'✅ 打勾',count:'🔁 次數'};
const TEMPLATES=[
  {name:'喝水量',icon:'💧',type:'num',unit:'ml'},{name:'飯量',icon:'🍚',type:'num',unit:'g'},{name:'體溫',icon:'🌡️',type:'num',unit:'°C'},{name:'血糖',icon:'💉',type:'num',unit:'mg/dL'},
  {name:'吃藥',icon:'💊',type:'check'},{name:'刷牙',icon:'🪥',type:'check'},{name:'滴眼藥',icon:'👁️',type:'check'},{name:'梳毛',icon:'🪮',type:'check'},
  {name:'散步',icon:'🚶',type:'count'},{name:'尿尿',icon:'💦',type:'count'},{name:'嘔吐',icon:'🤢',type:'count'},
];
const ICONS=['📌','💧','🍚','🌡️','💉','💊','🪥','👁️','🪮','🚶','💦','🤢','🦴','🧸','🛁','✂️','🏃','😴','❤️','⭐'];
const trackersOf=p=>Array.isArray(p.trackers)?p.trackers:[];
const tlogsOf=(pid,tid)=>(DB.tlogs||[]).filter(l=>l.petId===pid&&l.tid===tid);
function daysBack(n){const out=[],t=Date.now();for(let i=n-1;i>=0;i--)out.push(twDay(t-i*86400e3));return out}
function trackerBlock(p,t,fam){
  const logs=tlogsOf(p.id,t.id),T=todayTW();
  let body='';
  if(t.type==='num'){const ws=logs.map(l=>({date:l.date,kg:+l.value})).sort((a,b)=>b.date.localeCompare(a.date));
    body=(ws.length>1?sparkline(ws).replace(/ kg</g,` ${esc(t.unit||'')}<`):'')+(ws.length?ws.slice(0,5).map(w=>{const l=logs.find(x=>x.date===w.date&&+x.value===w.kg);return `<div class="rec"><div class="d">${esc(w.date)}</div><div class="t"></div><div class="v">${w.kg} ${esc(t.unit||'')}</div>${fam&&l?`<button class="x" data-tl="${l.id}">刪除</button>`:''}</div>`}).join(''):'<div class="locked">還沒有紀錄</div>')}
  if(t.type==='check'){const set=new Set(logs.map(l=>l.date)),days=daysBack(14);let streak=0;for(let i=days.length-1;i>=0;i--){if(set.has(days[i]))streak++;else if(days[i]!==T)break}
    body=`<div class="chk">${days.map(d=>`<span class="${set.has(d)?'on':''}${d===T?' today':''}" title="${d}">${+d.slice(8)}</span>`).join('')}</div><div class="hint">${streak?`連續 ${streak} 天 🔥`:'最近 14 天'}</div>`}
  if(t.type==='count'){const days=daysBack(7),cnt=d=>logs.filter(l=>l.date===d).reduce((a,l)=>a+(+l.value||1),0),mx=Math.max(1,...days.map(cnt));
    body=`<div class="cnt"><b>${cnt(T)}</b><span>今天</span></div><div class="bars">${days.map(d=>`<span><i style="height:${cnt(d)/mx*100}%"></i><em>${+d.slice(8)}</em></span>`).join('')}</div>`}
  const act=!fam?`<span>${t.vis==='family'?'🔒 家人限定':'公開'}</span>`:t.type==='num'?`<button data-tadd="${t.id}">＋ 記錄</button>`:t.type==='check'?`<button data-tchk="${t.id}">${logs.some(l=>l.date===T)?'✅ 今天完成':'☐ 今天打勾'}</button>`:`<button data-tcnt="${t.id}">＋1 次</button>`;
  return `<div class="sec"><h4>${esc(t.icon||'📌')} ${esc(t.name)}${t.vis==='family'&&fam?' <small>🔒</small>':''} ${act}</h4>${body}</div>`;
}
async function addTLog(p,t,value,date){
  const log={petId:p.id,tid:t.id,date:date||todayTW(),value:String(value)};
  if(!ONLINE){let r;try{r=await call('addTLog',Object.assign(cred(),{log}),true)}catch(e){toast(e.message);return false}earn('rec');return true}
  const o=optAdd('tlogs',Object.assign({id:'tmp'+uid(),createdAt:Date.now(),by:DB.me.nick},log));earn('rec');
  call('addTLog',Object.assign(cred(),{log}),true).then(r=>optDone('tlogs',o,r)).catch(e=>{optFail('tlogs',o);toast('紀錄沒存成功：'+e.message)});return true;
}
function trackerManager(pid){
  const p=pet(pid);let list=trackersOf(p).map(t=>({...t}));
  const draw=()=>{openModal(`<h3>⚙️ ${esc(p.name)} 的紀錄項目</h3><p class="lead">用不到的可以隱藏，資料會保留</p>
    ${list.length?list.map((t,i)=>`<div class="tm"><span class="ic">${esc(t.icon)}</span><span class="nm2">${esc(t.name)}<small>${TTYPES[t.type]}${t.unit?'・'+esc(t.unit):''}</small></span>
      <button data-vis="${i}">${t.vis==='family'?'🔒 家人':'🌐 公開'}</button><button data-hide="${i}">${t.hidden?'🙈 已隱藏':'👀 顯示'}</button><button data-del="${i}" class="x2">刪除</button></div>`).join(''):'<div class="locked">還沒有自訂項目</div>'}
    <div class="flabel" style="margin-top:12px">常用範本（點一下加入）</div>
    <div class="choices" id="tpl">${TEMPLATES.filter(x=>!list.some(t=>t.name===x.name)).map((x,i)=>`<button type="button" data-i="${TEMPLATES.indexOf(x)}">${x.icon} ${x.name}</button>`).join('')}</div>
    <details style="margin-top:12px"><summary>自己建立新項目</summary>
      ${fld('tn','名稱',`<input id="tn" maxlength="8" placeholder="例如：吃保健品">`)}
      <div class="field"><div class="flabel">圖示</div><div class="choices" id="tic">${ICONS.map((c,i)=>`<button type="button" data-v="${c}" class="${i?'':'on'}">${c}</button>`).join('')}</div></div>
      <div class="field"><div class="flabel">類型</div>${choiceGroup('tty',Object.values(TTYPES),TTYPES.num)}</div>
      ${fld('tu','單位（數字類才需要）',`<input id="tu" maxlength="6" placeholder="例如：ml、g、次">`)}
      <div class="row2"><button id="tnew">＋ 加入</button></div></details>
    <div class="err" id="terr"></div>
    <div class="row2 sticky"><button id="tback">返回</button><button class="primary" id="tsave">儲存</button></div>`,false,p.card);
    $('#sheet').querySelectorAll('[data-vis]').forEach(b=>b.onclick=()=>{const t=list[+b.dataset.vis];t.vis=t.vis==='family'?'public':'family';draw()});
    $('#sheet').querySelectorAll('[data-hide]').forEach(b=>b.onclick=()=>{const t=list[+b.dataset.hide];t.hidden=!t.hidden;draw()});
    $('#sheet').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(!armBtn(b,'紀錄也會看不到，確定？'))return;list.splice(+b.dataset.del,1);draw()});
    $('#tpl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=TEMPLATES[+b.dataset.i];list.push({id:uid(),...x,vis:'public',hidden:false});draw()};
    bindChoice('tic');bindChoice('tty');
    $('#tnew').onclick=()=>{const n=$('#tn').value.trim();if(!n){$('#terr').textContent='請填名稱';return}
      const type=Object.keys(TTYPES).find(k=>TTYPES[k]===choiceVal('tty'))||'num';list.push({id:uid(),name:n,icon:choiceVal('tic')||'📌',type,unit:type==='num'?$('#tu').value.trim():'',vis:'public',hidden:false});draw()};
    $('#tback').onclick=()=>idCard(pid);
    $('#tsave').onclick=()=>{const old=p.trackers;p.trackers=list;toast('紀錄項目已儲存');idCard(pid);
      call('savePet',Object.assign(cred(),{pet:{id:pid,name:p.name,trackers:JSON.stringify(list)}}),true).catch(e=>{p.trackers=old;toast('紀錄項目沒存成功：'+e.message)})};
  };draw();
}
// ---------- 生活照 ----------
async function makePhoto(file){const img=await fileToImg(file);const M=1000,s=Math.min(1,M/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',0.8)}
const photosOf=p=>Array.isArray(p.photos)?p.photos:[];
function photoView(pid,i){const p=pet(pid),fam=isFamily(p.houseId),ph=photosOf(p);
  openModal(`<img src="${ph[i]}" alt="" style="width:100%;border-radius:14px;display:block">
    ${fam?'<button class="btn-d" id="phdel">刪除這張照片</button>':''}<div class="row2"><button id="phback">← 返回</button></div>`,false,p.card);
  $('#phback').onclick=()=>idCard(pid);
  if($('#phdel'))$('#phdel').onclick=async e=>{if(!armBtn(e.target,'確定刪除？'))return;const list=ph.filter((_,j)=>j!==i);
    const old=p.photos;p.photos=list;idCard(pid);call('savePet',Object.assign(cred(),{pet:{id:pid,name:p.name,photos:JSON.stringify(list)}}),true).catch(err=>{p.photos=old;toast('沒刪成功：'+err.message)})};
}
// ---------- 身分證 ----------
// v6.57：毛孩身分證的打工紀錄（後端 v116 pet.wk）
function jobRecHTML(p){const w=p.wk||{},pl=w.pl||{};
  const where=Object.keys(JOB_PLACE).filter(k=>pl[k]).map(k=>`${JOB_PLACE[k]} ${pl[k]} 班`).join('・')||'還沒上過班';
  return `<div class="sec jobrec"><h4>💼 打工紀錄</h4><div class="frow"><span>上過班</span><span>${+w.n||0} 班</span></div><div class="frow"><span>累積時數</span><span>${+w.h||0} 小時</span></div><div class="frow"><span>各地點</span><span>${where}</span></div><div class="frow"><span>加薪 ／ 收禮</span><span>${+w.g||0} ／ ${+w.p||0} 次</span></div><div class="frow"><span>遲到 ／ 翹班 ／ 被開除</span><span>${+w.l||0} ／ ${+w.s||0} ／ ${+w.f||0} 次</span></div><div class="frow"><span>闖禍</span><span>${+w.br||0} 次（賠 🪙${+w.brAmt||0}）</span></div><div class="frow"><span>總共賺</span><span>🪙${+w.earn||0}</span></div></div>`}
function idCard(pid){
  const p=pet(pid),h=house(p.houseId),fam=isFamily(p.houseId),sibs=petsOf(p.houseId);
  const ws=DB.weights.filter(w=>w.petId===pid).sort((a,b)=>b.date.localeCompare(a.date));
  const md=DB.medical.filter(w=>w.petId===pid).sort((a,b)=>b.date.localeCompare(a.date));
  const ex=DB.expenses.filter(w=>w.petId===pid).concat(md.filter(m=>m.cost).map(m=>({...m,cat:'醫療・'+m.type,amount:m.cost,note:m.title,fromMed:true}))).sort((a,b)=>b.date.localeCompare(a.date));
  const ym=todayTW().slice(0,7),month=ex.filter(e=>e.date.startsWith(ym)).reduce((s,e)=>s+(+e.amount||0),0);
  const trs=trackersOf(p).filter(t=>!t.hidden&&(fam||t.vis!=='family')),ph=photosOf(p);
  openModal(`${sibs.length>1?`<div class="sibs">${sibs.map(s=>`<button data-sib="${s.id}" class="${s.id===pid?'on':''}"><img src="${petHead(s)}" alt=""><span>${esc(s.name)}</span></button>`).join('')}</div>`:''}
  <div class="idcard idimg" style="--cc:${ccShow(p.card||'#ff9a6b')};--idf:url(assets/idcard/idf_${idKey(p.card)}.webp)">
    <div class="idhead"><b class="idl noic">毛很多島 居民證</b><b class="idl noic">No.${String(p.no).padStart(4,'0')}</b></div>
    <div class="idbody"><div class="idphoto"><img src="${petHead(p)}" alt="${esc(p.name)}"></div>
      <dl class="idfields"><div class="idname">${esc(p.name)} ${p.sex?`<span style="color:${p.sex==='♀'?'#e86a92':'#5b9bd5'}">${p.sex}</span>`:''}</div>
        <dt>種類</dt><dd>${esc(p.species)}${p.breed?'・'+esc(p.breed):''}</dd>
        <dt>生日</dt><dd>${esc(p.birthday||'—')}${isBirthday(p.birthday)?' 🎂':''}</dd>
        <dt>年紀</dt><dd>${ageText(p.birthday)}</dd>
        ${p.color?`<dt>毛色</dt><dd>${esc(p.color)}</dd>`:''}
        ${p.fixed?`<dt>結紮</dt><dd>${esc(p.fixed)}</dd>`:''}
        <dt>住址</dt><dd>${esc(h.name)}</dd>
        ${fam&&p.chip?`<dt>晶片 🔒</dt><dd style="font-variant-numeric:tabular-nums">${esc(p.chip)}</dd>`:''}
        ${fam&&p.allergy?`<dt>注意 🔒</dt><dd>${esc(p.allergy)}</dd>`:''}
      </dl></div>
    <div class="idbottom">${p.trait?`<span class="trt">${esc(p.trait)}</span> `:''}${greets(p).map(x=>'💬 '+esc(x)).join('<br>')}
      <div class="idstat">🍖 飽足 ${bar(fullness(p),'var(--cc)')}</div>${DB.me?`<div class="idstat">💗 ${plLine(p)}</div>`:''}
      ${(()=>{const fr=(Array.isArray(p.friends)?p.friends:[]).map(pet).filter(Boolean);return fr.length?`<div class="idstat">🐾 毛孩朋友：${fr.slice(0,6).map(f=>esc(f.name)).join('、')}</div>`:''})()}
      ${(()=>{const pf=p.pf||{},L=Object.keys(pf).filter(k=>+pf[k]>=PF_FR).sort((a,b)=>pf[b]-pf[a]).map(pet).filter(Boolean);return L.length?`<div class="idstat"><img class="plti" src="assets/mh/emo_hearts.webp" alt=""> 好朋友：${L.slice(0,6).map(f=>esc(f.name)).join('、')}</div>`:''})()}
      ${(()=>{const o=outAt(p.id);return o&&o.id!==p.houseId?`<div class="idstat">🐾 正在 ${esc(o.name)} 玩</div>`:''})()}
      ${(()=>{const s=sleepState(p);return s?`<div class="idstat">${s.icon} 現在${s.label==='賴床中'?'賴床中':'在睡'+(s.label==='晚安'?'覺':s.label)}</div>`:''})()}
      <img class="idsp" src="assets/idcard/ids_${idKey(p.card)}.webp" alt=""></div>
  </div>
  ${fam?`<div class="row2"><button id="ied">✏️ 編輯資料</button><button id="itm">⚙️ 紀錄項目</button></div><div class="row2"><button id="icl">👗 衣櫃・換裝</button></div>`:''}
  ${jobRecHTML(p)}
  ${ph.length||fam?`<div class="sec"><h4>📷 生活照 <span>${ph.length} / 5</span></h4><div class="photos">${ph.map((u,i)=>`<button data-ph="${i}"><img src="${u}" alt=""></button>`).join('')}
    ${fam&&ph.length<5?`<label class="phadd">＋<input type="file" accept="image/*" id="phin" hidden></label>`:''}</div></div>`:''}
  <div class="sec"><h4>⚖️ 體重 ${fam?'<button data-add="weights">＋ 記錄</button>':'<span>公開</span>'}</h4>${sparkline(ws)}${fam?recList('weights',ws,fam):(ws.length?'':'<div class="locked">還沒有紀錄</div>')}</div>
  ${trs.map(t=>trackerBlock(p,t,fam)).join('')}
  <div class="sec"><h4>🩺 醫療紀錄 ${fam?'<button data-add="medical">＋ 新增</button>':'<span>🔒 家人限定</span>'}</h4>${fam?recList('medical',md,fam):'<div class="locked">家人才看得到</div>'}</div>
  <div class="sec"><h4>🧾 支出 ${fam?'<button data-add="expenses">＋ 記一筆</button>':'<span>🔒 家人限定</span>'}</h4>
    ${fam?`<div style="font-size:13px;color:var(--soft);margin-bottom:4px">本月 ${money(month)}・醫療費用會自動算進來</div>${recList('expenses',ex.map(e=>e.fromMed?{...e,id:''}:e),fam).replace(/<button class="x" data-k="expenses" data-id="">刪除<\/button>/g,'')}`:'<div class="locked">家人才看得到</div>'}</div>
  <div class="row2" style="margin-top:14px"><button data-close>關閉</button></div>`,false,p.card||'#ff9a6b');
  const S=$('#sheet');
  S.querySelectorAll('[data-sib]').forEach(b=>b.onclick=()=>idCard(b.dataset.sib));
  if($('#ied'))$('#ied').onclick=()=>petForm(p.houseId,pid);if($('#icl'))$('#icl').onclick=()=>closetSheet(pid);
  if($('#itm'))$('#itm').onclick=()=>trackerManager(pid);
  S.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>photoView(pid,+b.dataset.ph));
  if($('#phin'))$('#phin').onchange=async e=>{const f=e.target.files[0];if(!f)return;const lab=e.target.parentElement;lab.textContent='…';
    try{let url=await makePhoto(f);if(ONLINE)url=(await call('upload',Object.assign(cred(),{dataUrl:url}),true)).url;const list=ph.concat(url).slice(0,5);
      await call('savePet',Object.assign(cred(),{pet:{id:pid,name:p.name,photos:JSON.stringify(list)}}),true);p.photos=list;toast('生活照已加入 📷');idCard(pid)}
    catch(err){toast(err.message);idCard(pid)}};
  S.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>recForm(pid,b.dataset.add));
  S.querySelectorAll('.rec .x[data-k]').forEach(b=>b.onclick=async()=>{if(!armBtn(b,'確定？'))return;
    const k=b.dataset.k,id=b.dataset.id,o=DB[k].find(x=>x.id===id);GONE[id]=Date.now();DB[k]=DB[k].filter(x=>x.id!==id);idCard(pid);toast('已刪除');
    call('deleteRecord',Object.assign(cred(),{kind:k,id}),true).catch(e=>{delete GONE[id];if(o)DB[k].push(o);toast('沒刪成功：'+e.message)})});
  S.querySelectorAll('[data-tl]').forEach(b=>b.onclick=async()=>{if(!armBtn(b,'確定？'))return;
    const id=b.dataset.tl,o=(DB.tlogs||[]).find(x=>x.id===id);GONE[id]=Date.now();DB.tlogs=DB.tlogs.filter(x=>x.id!==id);idCard(pid);
    call('deleteTLog',Object.assign(cred(),{id}),true).catch(e=>{delete GONE[id];if(o)DB.tlogs.push(o);toast('沒刪成功：'+e.message)})});
  const tr=id=>trackersOf(p).find(t=>t.id===id);
  S.querySelectorAll('[data-tchk]').forEach(b=>b.onclick=async()=>{const t=tr(b.dataset.tchk),T=todayTW(),ex=tlogsOf(pid,t.id).find(l=>l.date===T);b.disabled=true;
    if(ex){GONE[ex.id]=Date.now();DB.tlogs=DB.tlogs.filter(x=>x.id!==ex.id);call('deleteTLog',Object.assign(cred(),{id:ex.id}),true).catch(e=>{delete GONE[ex.id];DB.tlogs.push(ex);toast('沒取消成功：'+e.message)})}
    else if(await addTLog(p,t,1))toast(`${t.icon} ${t.name} 打勾了`);idCard(pid)});
  S.querySelectorAll('[data-tcnt]').forEach(b=>b.onclick=async()=>{const t=tr(b.dataset.tcnt);b.disabled=true;if(await addTLog(p,t,1))toast(`${t.icon} ${t.name} +1`);idCard(pid)});
  S.querySelectorAll('[data-tadd]').forEach(b=>b.onclick=()=>{const t=tr(b.dataset.tadd),T=todayTW();
    openModal(`<h3>${esc(t.icon)} ${esc(p.name)} 的${esc(t.name)}</h3><div class="two">${fld('td','日期',`<input id="td" type="date" max="${T}" value="${T}">`)}${fld('tv',`數值${t.unit?'（'+esc(t.unit)+'）':''}`,`<input id="tv" type="number" step="any" inputmode="decimal">`)}</div>
      <div class="err" id="tverr"></div><div class="row2"><button id="tvb">返回</button><button class="primary" id="tvok">儲存</button></div>`,false,p.card);
    $('#tvb').onclick=()=>idCard(pid);
    $('#tvok').onclick=async e=>{const v=parseFloat($('#tv').value);if(isNaN(v)){$('#tverr').textContent='請填數值';return}e.target.disabled=true;e.target.textContent='送出中…';
      if(await addTLog(p,t,v,$('#td').value)){toast('記好了 ✨');idCard(pid)}else{e.target.disabled=false;e.target.textContent='儲存'}}});
}
function recForm(pid,kind){
  const p=pet(pid),T=todayTW();let inner='',title='';
  if(kind==='weights'){title=`⚖️ ${esc(p.name)} 的體重`;inner=`<div class="two">${fld('rd','日期',`<input id="rd" type="date" max="${T}" value="${T}">`)}${fld('rv','體重（公斤）',`<input id="rv" type="number" step="0.01" min="0" inputmode="decimal">`)}</div><div class="hint">今天登記今天的體重，才會算進「量體重」任務喔</div>`}
  if(kind==='medical'){title=`🩺 ${esc(p.name)} 的醫療紀錄`;inner=`<div class="field"><div class="flabel">類型</div>${choiceGroup('rt',MED_TYPES,'看診')}</div>
    <div class="two">${fld('rd','日期',`<input id="rd" type="date" value="${T}">`)}${fld('rc','費用（可不填）',`<input id="rc" type="number" min="0" inputmode="numeric">`)}</div>
    ${fld('rti','內容',`<input id="rti" maxlength="30" placeholder="例如：三合一疫苗、皮膚過敏">`)}
    <div class="two">${fld('rcl','醫院',`<input id="rcl" maxlength="20">`)}${fld('rn','下次回診',`<input id="rn" type="date">`)}</div>`}
  if(kind==='expenses'){title=`💰 ${esc(p.name)} 的支出`;inner=`<div class="field"><div class="flabel">分類</div>${choiceGroup('rt',EXP_CATS,'飼料')}</div>
    <div class="two">${fld('rd','日期',`<input id="rd" type="date" value="${T}">`)}${fld('rv','金額',`<input id="rv" type="number" min="0" inputmode="numeric">`)}</div>
    ${fld('rno','備註',`<input id="rno" maxlength="30" placeholder="例如：主食罐一箱">`)}`}
  openModal(`<h3>${title}</h3>${inner}<div class="err" id="rerr"></div><div class="row2"><button id="rback">返回</button><button class="primary" id="rok">儲存</button></div>`,false,p.card||'#ff9a6b');
  if($('#rt'))bindChoice('rt');
  $('#rback').onclick=()=>idCard(pid);
  $('#rok').onclick=async()=>{const date=$('#rd').value||T,base={petId:pid,date,by:DB.me.nick};let rec,late=false;
    if(kind==='weights'){const v=parseFloat($('#rv').value);if(!(v>0)){$('#rerr').textContent='請填體重';return}late=date!==T;rec={...base,kg:Math.round(v*100)/100,late:late?'1':''}}
    if(kind==='medical')rec={...base,type:choiceVal('rt'),cost:Math.max(0,parseFloat($('#rc').value)||0),title:$('#rti').value.trim(),clinic:$('#rcl').value.trim(),next:$('#rn').value};
    if(kind==='expenses'){const a=parseFloat($('#rv').value);if(!(a>0)){$('#rerr').textContent='請填金額';return}rec={...base,cat:choiceVal('rt'),amount:a,note:$('#rno').value.trim()}}
    if(ONLINE){const o=optAdd(kind,Object.assign({id:'tmp'+uid(),createdAt:Date.now()},rec));if(kind==='weights')feedPush(`${p.name} 量了體重 ⚖️`);
      call('addRecord',Object.assign(cred(),{kind,rec}),true).then(r=>optDone(kind,o,r)).catch(e=>{optFail(kind,o);toast('紀錄沒存成功：'+e.message)})}
    else{try{await call('addRecord',Object.assign(cred(),{kind,rec}))}catch(e){$('#rerr').textContent=e.message;return}}
    if(kind==='weights'&&!late&&DB.game.weightDay!==T){DB.game.weightDay=T}
    if(kind==='weights'&&!late)earn('rec');
    toast('記好了 ✨');idCard(pid)};
}

