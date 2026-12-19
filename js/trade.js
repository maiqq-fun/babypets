// 毛很多｜公仔交換
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🔄 公仔交換（v2.06）=================
// 提出時自己那隻先交給後端保管（背包扣掉）；對方答應才互換；婉拒／取消／3 天沒回，下次同步自動退回
const XC_RE=/^bb\d+_\d{2}$/,XC_MAX=3,XC_ST={wait:'等對方回覆',ok:'換好了 🎉',no:'對方婉拒了',cancel:'已取消',exp:'過期了'};
const xcName=id=>(ITEMS[id]||{}).name||'公仔',xcImg=id=>{const m=/^bb(\d+)_(\d{2})$/.exec(id);return m?bbImg(+m[1],+m[2]-1):''};
const xcMine=()=>(DB.trades||[]).filter(t=>DB.me&&t.from===DB.me.id),xcIn=()=>(DB.trades||[]).filter(t=>DB.me&&t.to===DB.me.id&&t.st==='wait');
const XCDONE=new Set(),XCSEEN=new Set((()=>{try{return JSON.parse(localStorage.getItem('mhd_xcseen')||'[]')}catch(e){return []}})());
// 同步回來：領回結果、提醒有新邀請
function xcSync(){if(!DB.me||!ONLINE)return;
  xcMine().filter(t=>t.st!=='wait'&&!t.fromDone&&!XCDONE.has(t.id)).forEach(t=>{XCDONE.add(t.id);
    call('tradeClaim',Object.assign(cred(),{id:t.id}),true).then(r=>{if(!r||r.already||!r.item)return;bagAdd(r.item,1);t.fromDone=1;
      if(t.st==='ok'){sfx('gift');const show=()=>openModal(`<div style="text-align:center"><div class="giftopen"><img src="${xcImg(r.item)}" alt="" style="width:130px"></div><h3>🔄 交換成功！</h3><p class="lead">${esc(t.toNick)} 答應了！<br>你用「${esc(xcName(t.give))}」換到了「<b>${esc(xcName(r.item))}</b>」<br>已經放進背包了</p></div><div class="row2"><button data-close class="primary">太好了 🎉</button></div>`);
        if($('#modal').classList.contains('hidden'))show();else topPop(`🔄 ${t.toNick} 答應交換了！你拿到「${xcName(r.item)}」`,show)}
      else topPop(`🔄 ${t.toNick} 這次不想換，「${xcName(r.item)}」退回背包了`)}).catch(()=>XCDONE.delete(t.id))});
  const fresh=xcIn().filter(t=>!XCSEEN.has(t.id));if(fresh.length){fresh.forEach(t=>XCSEEN.add(t.id));try{localStorage.setItem('mhd_xcseen',JSON.stringify([...XCSEEN].slice(-60)))}catch(e){}
    setTimeout(()=>topPop(`🔄 ${fresh[0].fromNick} 想用「${xcName(fresh[0].give)}」換你的「${xcName(fresh[0].want)}」${fresh.length>1?`（還有 ${fresh.length-1} 個邀請）`:''}`,()=>xcSheet('in')),1200)}
  const b=$('#fsxc');if(b)b.innerHTML='🔄 公仔交換'+(xcIn().length?`<span class="bdot">${xcIn().length}</span>`:'')}
// 自己有沒有這隻（背包或自己家的展示櫃）
// v2.66：交換卡片上直接寫「你有幾隻」（背包＋展示櫃）
function xcHave(id){const b=+(bag()[id]||0),s=xcShowN(myHouse(),id),n=b+s;return `<small class="xchave${n?'':' none'}">${n?`背包 ${b}・家裡 ${s}`:'你家還沒有'}</small>`}
function xcCard(t,mine){const other=mine?t.toNick:t.fromNick,a=mine?t.give:t.want,b=mine?t.want:t.give;
  return `<div class="xcrow" style="flex-wrap:wrap"><div class="xcfig"><img src="${xcImg(a)}" alt="">${mine?'你給':'他要'}<br><b>${esc(xcName(a))}</b>${t.st==='wait'?xcHave(a):''}</div><div class="xcarr">⇄</div>
    <div class="xcfig"><img src="${xcImg(b)}" alt="">${mine?'你要':'他給'}<br><b>${esc(xcName(b))}</b>${t.st==='wait'?xcHave(b):''}</div>
    <div style="width:100%"><div class="xcmeta">${mine?'跟':'來自'} ${esc(other)}・${ago(t.at)}・${XC_ST[t.st]||''}</div>
    ${t.st==='wait'?`<div class="xcbtns">${mine?`<button data-xcc="${t.id}">取消</button>`:`<button data-xcn="${t.id}">婉拒</button><button class="primary" data-xcy="${t.id}">答應交換</button>`}</div>`:''}</div></div>`}
function xcSheet(tab){if(!needMe())return;tab=tab||(xcIn().length?'in':'new');const nIn=xcIn().length;
  const tabs=`<div class="dctab"><button data-xt="in" class="${tab==='in'?'on':''}">📥 收到${nIn?`<span class="bdot">${nIn}</span>`:''}</button><button data-xt="out" class="${tab==='out'?'on':''}">📤 我發出的</button><button data-xt="new" class="${tab==='new'?'on':''}">＋ 發起</button></div>`;
  let body='';
  if(tab==='in'){const L=xcIn();body=L.length?L.map(t=>xcCard(t,false)).join(''):'<div class="locked">還沒有人想跟你換<br>櫃子擺滿一點，說不定就有人來問了</div>'}
  else if(tab==='out'){const L=xcMine();body=(L.length?L.map(t=>xcCard(t,true)).join(''):'<div class="locked">你還沒發出交換邀請</div>')+`<p class="lead" style="font-size:12px">同時最多 ${XC_MAX} 個・3 天沒回覆會自動退回</p>`}
  else{const P=(DB.players||[]).filter(p=>p.houseId&&p.id!==DB.me.id);
    body=`<p class="lead" style="font-size:13px">想跟誰換？可以看到他背包和展示櫃裡的公仔</p><div class="xcpl">${P.map(p=>{const L=xcTheirs(p),n=L.length,nw=L.filter(id=>!xcMy(id)).length,dup=L.filter(id=>xcCnt(p,id).t>=2).length;return `<button data-xp="${p.id}" ${n?'':'disabled'}>${esc(p.nick)}<small style="color:var(--soft)">　${n?`${n} 種${nw?`・🟢 ${nw} 種你沒有`:''}${dup?`・${dup} 種有多的`:''}`:'還沒有公仔'}</small></button>`}).join('')||'<div class="locked">島上還沒有其他人</div>'}</div>`}
  openModal(`<h3>🔄 公仔交換</h3>${tabs}${body}<div class="row2"><button data-close>關閉</button></div>`);
  $('#sheet').querySelectorAll('[data-xt]').forEach(b=>b.onclick=()=>xcSheet(b.dataset.xt));
  $('#sheet').querySelectorAll('[data-xp]').forEach(b=>b.onclick=()=>xcPickWant(b.dataset.xp));
  $('#sheet').querySelectorAll('[data-xcc]').forEach(b=>b.onclick=()=>xcCancel(b.dataset.xcc));
  $('#sheet').querySelectorAll('[data-xcn]').forEach(b=>b.onclick=()=>xcAnswer(b.dataset.xcn,false));
  $('#sheet').querySelectorAll('[data-xcy]').forEach(b=>b.onclick=()=>xcAnswer(b.dataset.xcy,true))}
// 對方有的公仔：背包＋他家展示櫃
// v2.24：每一款有幾隻（背包＋展示櫃）。後端舊版沒給背包數量時，背包算 1 隻
function showAllIt(h){if(!h||!hasShow(h))return [];const s=showNorm(h.show),L=s.it.slice();['b','c'].forEach(F=>{if(s[F]&&Array.isArray(s[F].it))L.push(...s[F].it)});return L}
// v6.71：我的收藏（只看自己）。盲盒：抽過（抽取紀錄／背包／寄賣中）彩色，家人放在展示間的半透明，其他黑影；島民公仔、明信片：背包／家裡／展示間／寄賣中有才顯示
const COL_CNT=(h,id)=>{let sh=0,fl=0;
  if(h&&hasShow(h))showAllIt(h).forEach(a=>a.forEach(x=>{if(x===id)sh++}));
  if(h)['mi0','mi1','mi2'].forEach(k=>(Array.isArray(h[k])?h[k]:[]).forEach(t=>{if(!t)return;if(Array.isArray(t.cf))t.cf.forEach(x=>{if(x===id)sh++});else if(t.k===id)fl++}));
  if(h)['toys','toys2','toys3'].forEach(k=>(Array.isArray(h[k])?h[k]:[]).forEach(t=>{if(t&&t.item===id)fl++}));
  if(h&&h.xt&&Array.isArray(h.xt.d))h.xt.d.forEach(d=>{if(d&&d.k===id)fl++});
  const cs=consL().filter(x=>x.item===id&&x.pid===(DB.me&&DB.me.id)).length;
  return {sh,fl,bg:bag()[id]||0,cs}};
let COLH=null,COLOWN=true;
function myCollectSheet(hid){const mine=myHouse(),own=!hid||!!(mine&&hid===mine.id);if(own&&!needMe())return;const h=own?mine:house(hid);if(!h)return;COLH=h;COLOWN=own;
  const dr=own?bbData().d:{},me=DB.me&&DB.me.id;
  const shown=new Set();showAllIt(h).forEach(a=>a.forEach(x=>{if(x)shown.add(x)}));['mi0','mi1','mi2'].forEach(k=>(Array.isArray(h[k])?h[k]:[]).forEach(t=>{if(t&&Array.isArray(t.cf))t.cf.forEach(x=>{if(x)shown.add(x)})}));
  const fam=own?bbFamSet():new Set();
  const tile=(id,nm,img,st)=>`<button class="colt ${st}" data-cid="${esc(id)}" data-cn="${esc(nm)}" data-st="${st}"><img src="${img}" alt="" loading="lazy"></button>`;
  let secs='',nB=0,nT=0;
  bbAll().forEach(S=>{const d=Array.isArray(dr[S.id])?dr[S.id]:[];let got=0;const T=[];
    S.f.forEach((nm,i)=>{const id=bbId(S.id,i);
      if(!own){if(shown.has(id))T.push({id,nm,img:bbImg(S.id,i),st:'on'});return}
      const c=COL_CNT(h,id),ever=(+d[i]>0)||c.bg>0||c.cs>0;if(ever)got++;
      T.push({id,nm,img:bbImg(S.id,i),st:ever?'on':shown.has(id)||fam.has(id)?'half':'off'})});
    if(own){nB+=got;nT+=S.f.length}
    if(!T.length||(own&&S.off&&!got))return;
    const list=own&&S.off?T.filter(x=>x.st==='on'):T;
    secs+=`<div class="colsec"><h4>${esc(S.n)}<span>${own?`${got} / ${S.f.length}`:`${T.length} 款`}</span></h4><div class="colrow${own&&got===S.f.length?' done':''}"><div class="colbox"><img src="${bbBox(S.id)}" alt=""></div><div class="colgrid5">${list.map(x=>tile(x.id,x.nm,x.img,x.st)).join('')}</div></div></div>`});
  const pick=(pre)=>Object.keys(ITEMS).filter(k=>pre.test(k)&&!ITEMS[k].off).filter(k=>{if(!own)return shown.has(k);const c=COL_CNT(h,k);return c.sh+c.fl+c.bg+c.cs>0});
  const pcs=pick(/^qpc_/),figs=pick(/^qfig_/);
  if(pcs.length)secs+=`<div class="colsec"><h4>🎴 風景明信片<span>${pcs.length}</span></h4><div class="colgrid5 colonly">${pcs.map(k=>tile(k,ITEMS[k].name||k,itemSrc(k),'on')).join('')}</div></div>`;
  if(figs.length)secs+=`<div class="colsec"><h4>🧑‍🤝‍🧑 島民公仔<span>${figs.length}</span></h4><div class="colgrid5 colonly">${figs.map(k=>tile(k,ITEMS[k].name||k,itemSrc(k),'on')).join('')}</div></div>`;
  if(own)openModal(`<h3>📚 我的收藏</h3><p class="lead">盲盒抽過的會彩色，家人放在展示間的半透明，還沒有的是黑影。點一下看在哪裡。</p><p class="colsum">盲盒 ${nB} / ${nT} 隻</p>${secs||'<div class="locked">還沒有收藏，去盲盒店抽一抽吧</div>'}<div class="row2" style="margin-top:12px"><button data-close class="primary">好</button></div>`);
  else openModal(`<h3>${esc(h.name)} 的收藏</h3><p class="lead">只看得到他家展示間擺出來的收藏。</p>${secs||'<div class="locked">他家展示間還沒有收藏</div>'}<div class="row2" style="margin-top:12px"><button data-close class="primary">好</button></div>`);
  $('#sheet').querySelectorAll('[data-cid]').forEach(b=>b.onclick=e=>{e.stopPropagation();colBub(b)})}
function colBub(b){document.querySelectorAll('.colbub').forEach(x=>x.remove());const id=b.dataset.cid,st=b.dataset.st,c=COL_CNT(COLH||myHouse(),id),r=b.getBoundingClientRect();
  const d=document.createElement('div');d.className='colbub';d.innerHTML=`<b>${esc(b.dataset.cn)}</b>`+(st==='on'?(COLOWN?`<span>展示間 ${c.sh}・家裡 ${c.fl}・背包 ${c.bg}${c.cs?'・寄賣中 '+c.cs:''}</span>`:`<span>展示間 ${c.sh}</span>`):st==='half'?'<span>家人放在展示間</span>':'<i>還沒抽到</i>');
  document.body.appendChild(d);const w=d.offsetWidth;d.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';d.style.top=(r.bottom+6+d.offsetHeight>innerHeight?r.top-d.offsetHeight-6:r.bottom+6)+'px';
  setTimeout(()=>document.addEventListener('click',function k(){d.remove();document.removeEventListener('click',k)}),0)}
function houseFigs(h){const L=[];showAllIt(h).forEach(a=>a.forEach(x=>{if(x)L.push(x)}));if(h)['toys','toys2','toys3'].forEach(k=>(Array.isArray(h[k])?h[k]:[]).forEach(t=>{if(t&&t.item)L.push(t.item)}));if(h)['mi0','mi1','mi2'].forEach(k=>(Array.isArray(h[k])?h[k]:[]).forEach(t=>{if(t&&t.k)L.push(t.k);if(t&&Array.isArray(t.cf))t.cf.forEach(x=>{if(x)L.push(x)})}));return L}
function xcShowN(h,id){let n=0;houseFigs(h).forEach(x=>{if(x===id)n++});return n}
function xcCnt(p,id){const b=(p.figs||[]).includes(id)?(p.figN&&p.figN[id]!=null?+p.figN[id]||0:1):0;return {b,s:xcShowN(house(p.houseId),id),t:b+xcShowN(house(p.houseId),id)}}
function xcMy(id){return (bag()[id]||0)+xcShowN(myHouse(),id)}
function xcTheirs(p){const S=new Set((p.figs||[]).filter(id=>XC_RE.test(id)&&ITEMS[id]));const h=house(p.houseId);
  houseFigs(h).forEach(id=>{if(id&&XC_RE.test(id)&&ITEMS[id])S.add(id)});return [...S].sort()}
function xcPickWant(pid){const p=(DB.players||[]).find(x=>x.id===pid);if(!p)return;const L=xcTheirs(p).map(id=>Object.assign({id,my:xcMy(id)},xcCnt(p,id))).sort((a,b)=>(a.my>0)-(b.my>0)||b.t-a.t||(a.id<b.id?-1:1));
  openModal(`<h3>🔄 想要 ${esc(p.nick)} 的哪一隻？</h3><p class="lead" style="font-size:12px">🟢 你還沒有的排前面・他有 2 隻以上的比較好換</p><div class="xcgrid">${L.map(x=>`<button data-w="${x.id}"${x.t>=2?' style="box-shadow:0 0 0 2px #7fb069 inset"':''}><img src="${xcImg(x.id)}" alt="">${esc(xcName(x.id))}<small style="display:block;font-size:11px;color:var(--soft);line-height:1.4">他有 ×${x.t}${x.s?`（展示 ${x.s}）`:''}<br>${x.my?`你有 ×${x.my}`:'<b style="color:#3d9a5b">🟢 你還沒有</b>'}</small></button>`).join('')}</div><div class="row2"><button id="xcb">← 回去</button></div>`);
  $('#xcb').onclick=()=>xcSheet('new');$('#sheet').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>xcPickGive(pid,b.dataset.w))}
function xcPickGive(pid,want){const p=(DB.players||[]).find(x=>x.id===pid);if(!p)return;const L=bagList('fig').filter(([id])=>XC_RE.test(id));
  if(!L.length)return openModal(`<div style="text-align:center"><h3>背包裡沒有可以換的公仔</h3><p class="lead">去毛二街抽盲盒，或把展示櫃裡的公仔收回背包，就能拿來換了</p></div><div class="row2"><button data-close class="primary">好</button></div>`);
  openModal(`<h3>🔄 用哪一隻跟 ${esc(p.nick)} 換「${esc(xcName(want))}」？</h3><p class="lead" style="font-size:12px">只能用背包裡的公仔換・送出後這隻先交給島上保管，對方沒答應就會退回</p>
    <div class="xcgrid">${L.map(([id,n])=>{const th=xcCnt(p,id).t;return `<button data-g="${id}">${mkBtn(id)}<img src="${xcImg(id)}" alt="">${esc(xcName(id))}<i>×${n}</i><small style="display:block;font-size:11px;color:var(--soft)">${th?`他有 ×${th}`:'<b style="color:#3d9a5b">他還沒有</b>'}</small></button>`}).join('')}</div><div class="row2"><button id="xcb">← 回去</button></div>`);
  $('#xcb').onclick=()=>xcPickWant(pid);
  $('#sheet').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const give=b.dataset.g;
    openModal(`<h3>確定要提出交換嗎？</h3><div class="xcrow"><div class="xcfig"><img src="${xcImg(give)}" alt="">你給<br><b>${esc(xcName(give))}</b></div><div class="xcarr">⇄</div><div class="xcfig"><img src="${xcImg(want)}" alt="">你要<br><b>${esc(xcName(want))}</b></div></div>
      <p class="lead" style="font-size:12px">${esc(p.nick)} 會收到通知，3 天內沒回覆會自動退回</p><div class="row2"><button id="xcno">← 回去</button><button class="primary" id="xcyes">送出邀請</button></div>`);
    $('#xcno').onclick=()=>xcPickGive(pid,want);
    $('#xcyes').onclick=async e=>{const bt=e.currentTarget;if(!((bag()[give]||0)>0))return toast('背包裡已經沒有這隻了');bt.disabled=true;bagAdd(give,-1);
      try{const r=await call('tradeOffer',Object.assign(cred(),{to:pid,give,want}));(DB.trades=DB.trades||[]).unshift(r.trade);sfx('tap');toast(`🔄 邀請送出了，等 ${p.nick} 回覆`);xcSheet('out')}
      catch(x){bagAdd(give,1);bt.disabled=false;toast(x.message)}}})}
async function xcCancel(id){const t=(DB.trades||[]).find(x=>x.id===id);if(!t)return;
  try{const r=await call('tradeCancel',Object.assign(cred(),{id}));Object.assign(t,r.trade);xcSync();setTimeout(()=>xcSheet('out'),400)}catch(e){toast(e.message)}}
async function xcAnswer(id,ok){const t=(DB.trades||[]).find(x=>x.id===id);if(!t)return;
  if(!ok){try{const r=await call('tradeAnswer',Object.assign(cred(),{id,ok:0}));Object.assign(t,r.trade);toast('婉拒了');xcSheet('in')}catch(e){toast(e.message)}return}
  const have=xcHave(t.want);if(!have)return toast(`你已經沒有「${xcName(t.want)}」了，沒辦法換`);
  try{const r=await call('tradeAnswer',Object.assign(cred(),{id,ok:1}));Object.assign(t,r.trade);
    if(have.bag)bagAdd(t.want,-1);else{const h=myHouse();showDo(h.id,{op:'take',pos:have.pos,i:have.i})}
    bagAdd(t.give,1);sfx('gift');
    openModal(`<div style="text-align:center"><div class="giftopen"><img src="${xcImg(t.give)}" alt="" style="width:120px"></div><h3>🔄 換好了！</h3><p class="lead">你用「${esc(xcName(t.want))}」換到了「${esc(xcName(t.give))}」<br>已經放進背包了</p></div><div class="row2"><button id="xcback">回交換所</button><button data-close class="primary">好</button></div>`);
    $('#xcback').onclick=()=>xcSheet('in')}catch(e){toast(e.message)}}
// 朋友展示間：點公仔 → 想跟他換
function xcFromShow(hid,id){const h=house(hid),it=ITEMS[id]||{};const M=(DB.players||[]).filter(p=>p.houseId===hid);
  const can=XC_RE.test(id)&&DB.me&&myHouse()&&M.length;
  openModal(`<div style="text-align:center">${itemIcon(id,'huge')}<h3>${esc(it.name||id)}</h3>${can?`<p class="lead" style="font-size:13px">喜歡的話，可以拿你的公仔跟${esc(h.name)}換</p>`:''}</div>
    <div class="row2"><button data-close>關閉</button>${can?'<button class="primary" id="xcgo">🔄 想跟他換</button>':''}</div>`);
  if($('#xcgo'))$('#xcgo').onclick=()=>{if(M.length===1)return xcPickGive(M[0].id,id);
    openModal(`<h3>要跟誰換？</h3><div class="xcpl">${M.map(p=>`<button data-xm="${p.id}">${esc(p.nick)}</button>`).join('')}</div><div class="row2"><button data-close>取消</button></div>`);
    $('#sheet').querySelectorAll('[data-xm]').forEach(b=>b.onclick=()=>xcPickGive(b.dataset.xm,id))}}

