// 毛很多｜展示間牆面
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🧱 展示間牆面（v2.07）=================
const WL={neonY:20,shY:[34.5,47.5],shW:40,wmX:[29,71],wmW:38,wmY2:[30.5,45.5],wmY3:[27,35.5,44],wmNeon:20,cbB:53,cbW:36,frX:[19.5,19.5,80.5,80.5],frY:[27.5,43.5,27.5,43.5],frW:21,bdX:[78.5,88.5],bdY:[27,36,45],bdW:9};   // v2.26：牆上的東西放大約 1.25 倍   // 手機上舞台左右會被裁掉約 7%，兩側的東西往內靠
const stagePct=(w,a)=>w*(RW/RH)/a;   // 寬 w% 的圖，在舞台上是幾 % 高
const HON_N=k=>{const m=/^set:(\d+)$/.exec(k);if(m){const S=bbSer(+m[1]);return `集滿「${S?S.n:'盲盒'}」全系列`}return {hid:'抽到過隱藏版',star:'幫毛球找回星寶',xmas:'幫豆豆送完聖誕禮物',lv20:'Lv.20 資深島民',lv40:'Lv.40 傳奇島民',trade:'完成過公仔交換'}[k]||k};
const HON_IN=k=>{const m=/^set:(\d+)$/.exec(k);if(m)return `<img src="${bbBox(+m[1])}" alt="">`;return {hid:'<img src="assets/fx/fx_star.webp" alt="">',star:'<img src="assets/story/sb_happy.webp" alt="">',xmas:'<img src="assets/xmas/xm_icon.webp" alt="">',lv20:'20',lv40:'40',trade:'🔄'}[k]||'🏅'};
function wallItems(st,box,items,cls){items.forEach(o=>{const el=document.createElement('span');el.className='shwit';Object.assign(el.style,{left:o.x+'%',top:o.y+'%',width:o.w+'%',height:o.h+'%',zIndex:o.z||6});el.innerHTML=`<img src="${itemSrc(o.it)}" alt="">`;st.appendChild(el)})}
function renderWall(st,s,fam){const add=(el,css,fn)=>{Object.assign(el.style,css);if(fn)el.onclick=e=>{e.stopPropagation();fn()};st.appendChild(el);return el};
  const ghost=(txt,x,y,w,h,fn)=>{if(!fam)return;const g=document.createElement('button');g.className='shwghost';g.innerHTML=txt;add(g,{left:x+'%',top:y+'%',width:w+'%',height:h+'%',zIndex:3},fn)};
  // ✨ 霓虹招牌
  if(s.neon){const n=document.createElement('div');n.className='shneon';n.textContent=s.neon.t;n.style.setProperty('--nc',NEON_C[s.neon.c]);add(n,{left:'50%',top:(s.wm?WL.wmNeon:WL.neonY)+'%',zIndex:4},()=>fam?neonEdit():toast(`✨ ${s.neon.t}`))}
  else ghost('＋ 霓虹招牌',50,s.wm?WL.wmNeon:WL.neonY,30,4.5,()=>neonEdit());
  // 🪵 v3.58：層板牆（兩排／三排，每排左右兩塊），沒有相框和壁櫃
  if(s.wm){const n=shN(s),rows=n/2,fl=showRoomDef(s.room).f/1536*100,dy=2+Math.max(-4,Math.min(10,(fl-67.7)*.9));   // v3.59：跟著這間裝潢的牆地交界往下移
    // v3.62：上面不碰到霓虹、下面不被櫃子擋到、兩排不疊在一起；空間不夠就把層板縮小一點（最小 7 成）
    const D=100-fl,stA=RW/RH,cabTop=Math.min(100,...s.pos.map((cid,p)=>{if(!cid||!SHOW_CABS[cid])return 100;const C=SHOW_CABS[cid],front=p>=3,cw=front?30:26,w=Math.min(cw,C.a*(cw*.98)/stA);return fl+D*(front?.74:.14)-stagePct(w,C.a)}))-.8;
    const lim=s.neon?WL.wmNeon+4.5:21,rowG=(r,W)=>{const L=[0,1].map(c=>r*2+c).filter(k=>k<n&&s.wsh[k]).map(k=>{const S=WSH[s.wsh[k]],h=stagePct(W,S.a);return {up:h*S.y/100,dn:h*(1-S.y/100)}});return {up:L.length?Math.max(...L.map(g=>g.up)):4,dn:L.length?Math.max(...L.map(g=>g.dn)):2}};
    let W=WL.wmW,G=[],Y=[];
    for(let t=0;t<7;t++){G=Array.from({length:rows},(_,r)=>rowG(r,W));const need=G.reduce((a,g)=>a+g.up+g.dn,0)+.8*(rows-1);if(need<=cabTop-lim||W<=WL.wmW*.7)break;W=Math.max(WL.wmW*.7,W*(cabTop-lim)/need)}
    Y=(rows===3?WL.wmY3:WL.wmY2).map(y=>y+dy);
    for(let r=0;r<rows;r++){const mn=r?Y[r-1]+G[r-1].dn+G[r].up+.8:lim+G[0].up;if(Y[r]<mn)Y[r]=mn}
    const over=Y[rows-1]+G[rows-1].dn-cabTop;if(over>0){Y[rows-1]-=over;for(let r=rows-2;r>=0;r--){const mx=Y[r+1]-G[r+1].up-G[r].dn-.8;if(Y[r]>mx)Y[r]=mx}}
    for(let k=0;k<n;k++){const r=Math.floor(k/2),cx=WL.wmX[k%2],y=Y[r],id=s.wsh[k];
      if(!id){ghost('＋ 層板',cx,y-3,W*.7,5,()=>wallPick('sh',k));continue}
      const S=WSH[id],h=stagePct(W,S.a),top=y-h*S.y/100,x0=cx-W/2,el=document.createElement('button');el.className='shw';el.innerHTML=`<img class="wimg" src="assets/show/wsh_${id}.webp" alt="">`;
      add(el,{left:x0+'%',top:top+'%',width:W+'%',zIndex:5+r*2},()=>wallClose(shIt(k)));
      const J=wshJ(id),sw=W*J.g/5,bw=W*.76/5*J.s,ih=6.5*W/WL.wmW*J.s,I=[];for(let c=0;c<5;c++){const it=s.it[shIt(k)][c];if(it)I.push({it,x:x0+W*((1-J.g)/2+J.x)+sw*c+sw/2-bw/2,w:bw,y:y-ih,h:ih,z:6+r*2})}wallItems(st,null,I)}}
  // 🪵 層板 or 🏠 壁櫃
  else if(s.wcb){const C=WCB[s.wcb],h=stagePct(WL.cbW,C.a),top=WL.cbB-h,x0=50-WL.cbW/2,el=document.createElement('button');el.className='shw';el.innerHTML=`<img class="wimg" src="assets/show/wcb_${s.wcb}.webp" alt="">`;
    add(el,{left:x0+'%',top:top+'%',width:WL.cbW+'%',zIndex:5},()=>wallClose(5));
    const cw=(C.x[1]-C.x[0])/3,I=[];C.y.forEach((yb,r)=>{const prev=r?C.y[r-1]:yb-(C.y[1]-C.y[0]),hh=(yb-prev)*.8*h/100;for(let c=0;c<3;c++){const it=s.it[5][r*3+c];if(it)I.push({it,x:x0+(C.x[0]+cw*c)*WL.cbW/100,w:cw*WL.cbW/100,y:top+yb*h/100-hh,h:hh})}});wallItems(st,null,I)}
  else{let any=false;[0,1].forEach(r=>{const k=s.wsh[r];if(!k)return;any=true;const S=WSH[k],h=stagePct(WL.shW,S.a),y=WL.shY[r],top=y-h*S.y/100,x0=50-WL.shW/2,el=document.createElement('button');el.className='shw';
      el.innerHTML=`<img class="wimg" src="assets/show/wsh_${k}.webp" alt="">`;add(el,{left:x0+'%',top:top+'%',width:WL.shW+'%',zIndex:5+r*2},()=>wallClose(3+r));
      const J=wshJ(k),sw=WL.shW*J.g/5,bw=WL.shW*.76/5*J.s,ih=7*J.s,I=[];for(let c=0;c<5;c++){const it=s.it[3+r][c];if(it)I.push({it,x:x0+WL.shW*((1-J.g)/2+J.x)+sw*c+sw/2-bw/2,w:bw,y:y-ih,h:ih,z:6+r*2})}wallItems(st,null,I)});
    if(!any)ghost('＋ 層板<br>或壁櫃',50,(WL.shY[0]+WL.shY[1])/2-3,WL.shW,16,()=>{const has=k=>Object.keys(k==='sh'?WSH:WCB).some(id=>(+s.wo[k+':'+id]||0)>0);has('sh')?wallPick('sh',0):has('cb')?wallPick('cb',0):decoShop('wall')});   // v2.25：收起來的層板要拿得出來
    else [0,1].forEach(r=>{if(!s.wsh[r])ghost('＋ 層板',50,WL.shY[r]-3,WL.shW*.7,5,()=>wallPick('sh',r))})}
  // 📷 相框（層板牆沒有）
  if(!s.wm)[0,1,2,3].forEach(r=>{const k=s.wfr[r],cy=WL.frY[r],fx=WL.frX[r];if(!k)return ghost('＋<br>相框',fx,cy,WL.frW*.7,10,()=>wallPick('fr',r));
    const F=WFR[k],h=stagePct(WL.frW,F.a),el=document.createElement('button');el.className='shframe';const ho=F.h||[15,15,85,85],pt=wallPhoto(s.wfp[r],r,s);
    el.innerHTML=`${pt?`<img class="ph" src="${pt}" alt="" style="left:${ho[0]}%;top:${ho[1]}%;width:${ho[2]-ho[0]}%;height:${ho[3]-ho[1]}%">`:`<span class="ph" style="left:${ho[0]}%;top:${ho[1]}%;width:${ho[2]-ho[0]}%;height:${ho[3]-ho[1]}%">🐾</span>`}<img class="fimg" src="assets/show/wfr_${k}.webp" alt="">`;
    add(el,{left:(fx-WL.frW/2)+'%',top:(cy-h/2)+'%',width:WL.frW+'%',zIndex:4},()=>frameMenu(r))});
  // 🏆 榮譽牆：v2.34 右半邊改成相框，徽章改看下方的「🏆 榮譽牆」按鈕
  const B=[].slice(0,6),bh=stagePct(WL.bdW,WBADGE.a),ho=WBADGE.h;
  B.forEach((k,i)=>{const el=document.createElement('button');el.className='shbadge';el.innerHTML=`<span class="bin" style="left:${ho[0]}%;top:${ho[1]}%;width:${ho[2]-ho[0]}%;height:${ho[3]-ho[1]}%">${HON_IN(k)}</span><img src="assets/ui/wbadge.webp" alt="">`;
    add(el,{left:(WL.bdX[i%2]-WL.bdW/2)+'%',top:(WL.bdY[Math.floor(i/2)]-bh/2)+'%',width:WL.bdW+'%',zIndex:4},()=>honorSheet(s))});
}
// v2.34：同一隻毛孩掛在好幾個相框 → 依序放第 1、2、3…張照片（沒有下一張就用最後一張）
// v2.75：展示間＋民宿所有掛同一隻毛孩的相框，照掛上去的先後輪流用第 1、2、3…張（用完再從第 1 張開始）
function wallPhoto(pid,r,s,f2){if(!pid)return '';const p=pet(pid);if(!p)return '';const L=Array.isArray(p.photos)?p.photos.filter(Boolean):[];if(!L.length)return petHead(p);if(!s||r==null)return L[0];
  const A=[];s.wfr.forEach((x,i)=>{if(x&&s.wfp[i]===pid)A.push({k:'s'+i,t:+s.wfa[i]||0,o:i})});if(s.f2)s.f2.w.forEach((x,i)=>{if(x.startsWith('fr:')&&s.f2.fp[i]===pid)A.push({k:'f'+i,t:+s.f2.fa[i]||0,o:10+i})});
  A.sort((a,b)=>a.t-b.t||a.o-b.o);const k=Math.max(0,A.findIndex(a=>a.k===(f2?'f':'s')+r));return L[k%L.length]}
function honorSheet(s){const L=s.hon;openModal(`<h3>🏆 榮譽牆</h3>${L.length?`<div class="xcpl">${L.map(k=>`<div class="xcrow"><span style="width:38px;height:38px;display:inline-flex;align-items:center;justify-content:center">${HON_IN(k).replace('<img','<img style="width:34px;height:34px;object-fit:contain"')}</span><b style="flex:1">${esc(HON_N(k))}</b></div>`).join('')}</div>${L.length>6?`<p class="lead" style="font-size:12px">牆上只掛得下 6 個，全部 ${L.length} 個都在這裡</p>`:''}`:'<div class="locked">還沒有徽章</div>'}
  <p class="lead" style="font-size:12px">徽章會自動掛上：集滿一套盲盒、抽到隱藏版、完成星寶或聖誕活動、等級 20／40、完成公仔交換（全家人的都算）</p><div class="row2"><button data-close class="primary">好</button></div>`)}
// 近看層板、壁櫃
function wallClose(p,sel){const h=house(SHV.hid),s=showNorm(h.show),fam=isFamily(h.id)&&!!SHV.edit,cap=wallCap(s,p);if(!cap)return;let img,slots='';
  let bigA=1,imgTop=0,imgH=100;
  const isSh=itSh(p)>=0;
  if(isSh){const k=s.wsh[itSh(p)],S=WSH[k];img=`assets/show/wsh_${k}.webp`;const sw=76/5,hi=1/S.a,ht=.17,pad=Math.max(0,ht-S.y/100*hi),H=pad+hi;   // 扁的層板上面多留空間放公仔
    bigA=1/H;imgTop=pad/H*100;imgH=hi/H*100;const sb=(pad+S.y/100*hi)/H*100,sh=ht/H*100;
    for(let c=0;c<5;c++){const it=s.it[p][c];slots+=`<button class="shs shd${it?'':' empty'}${fam?' can':''}${sel===c?' sel':''}" data-i="${c}" style="left:${12+sw*c}%;width:${sw}%;top:${sb-sh}%;height:${sh}%">${it?`<img src="${itemSrc(it)}" alt="">`:''}</button>`}}
  else{const C=WCB[s.wcb];img=`assets/show/wcb_${s.wcb}.webp`;bigA=C.a;const cw=(C.x[1]-C.x[0])/3;C.y.forEach((yb,r)=>{const prev=r?C.y[r-1]:yb-(C.y[1]-C.y[0]),hh=(yb-prev)*.86;
    for(let c=0;c<3;c++){const i=r*3+c,it=s.it[5][i];slots+=`<button class="shs${it?'':' empty'}${fam?' can':''}${sel===i?' sel':''}" data-i="${i}" style="left:${C.x[0]+cw*c}%;width:${cw}%;top:${yb-hh}%;height:${hh}%">${it?`<img src="${itemSrc(it)}" alt="">`:''}</button>`}})}
  const nm=isSh?WSH[s.wsh[itSh(p)]].n:WCB[s.wcb].n,n=s.it[p].filter(Boolean).length;
  openModal(`<h3>${isSh?'🪵':'🏠'} ${esc(nm)}<small style="font-weight:normal;font-size:13px;color:var(--soft)">　${n}/${cap}</small></h3><div class="cabwrap"><div class="wallbig cabbig" style="--a:${bigA};aspect-ratio:${bigA}"><img src="${img}" alt="" style="position:absolute;left:0;top:${imgTop}%;width:100%;height:${imgH}%">${slots}</div></div>
    <p class="lead" style="font-size:12px;margin:6px 0 0">${fam?'點空格放公仔或玩具，點東西可以收回背包':'點公仔看看是什麼'}</p>
    <div class="row2">${fam?`<button id="wswap">🔁 換一款</button><button id="wput">收起來</button>`:''}<button data-close class="primary">關閉</button></div>`);
  if($('#wswap'))$('#wswap').onclick=()=>wallPick(isSh?'sh':'cb',isSh?itSh(p):0);
  if($('#wput'))$('#wput').onclick=()=>{if(showDo(SHV.hid,isSh?{op:'setW',kind:'sh',row:itSh(p),id:''}:{op:'setW',kind:'cb',id:''}))closeModal()};
  $('#sheet').querySelectorAll('.shs').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,it=showNorm(house(SHV.hid).show).it[p][i];
    if(!fam){if(it){if(XC_RE.test(it))xcFromShow(SHV.hid,it);else toast(`${(ITEMS[it]||{}).emo||''}${(ITEMS[it]||{}).name||'玩具'}`)}return}
    it?showItemMenu(p,i,it):showToyPick(p,i)})}
// 從倉庫挑一款掛上去
function wallPick(kind,row){const h=house(SHV?SHV.hid:(myHouse()||{}).id);if(!h)return;const s=showNorm(h.show),D=kind==='sh'?WSH:kind==='cb'?WCB:WFR,pre={sh:'wsh',cb:'wcb',fr:'wfr'}[kind],cur=kind==='sh'?s.wsh[row]:kind==='cb'?s.wcb:s.wfr[row];
  const own=Object.keys(D).filter(id=>(+s.wo[kind+':'+id]||0)>0),nm={sh:'層板',cb:'壁櫃',fr:'相框'}[kind];
  openModal(`<h3>${cur?'換成哪一款':'掛哪一款'}${nm}？</h3>${kind==='cb'?'<p class="lead" style="font-size:12px">壁櫃會取代兩排層板（層板上要先清空）</p>':''}
    <div class="shgrid">${own.map(id=>{const f=wFree(s,kind,id,kind==='cb'?0:row);return `<button class="si${id===cur?' on':''}" data-wp="${id}" ${f<=0&&id!==cur?'disabled':''}><img class="pv" src="assets/show/${pre}_${id}.webp" alt="" style="aspect-ratio:1"><div class="sn">${esc(D[id].n)}</div><div class="sf">${id===cur?'掛著':f>0?'倉庫 '+f:'都掛出去了'}</div></button>`}).join('')||`<div class="locked" style="grid-column:1/-1">還沒有${nm}，去裝潢目錄買一個吧</div>`}</div>
    ${kind==='sh'&&Object.keys(WCB).some(id=>(+s.wo['cb:'+id]||0)>0)?'<div class="row2"><button id="wpcb">🏠 改掛壁櫃</button></div>':''}${kind==='cb'&&Object.keys(WSH).some(id=>(+s.wo['sh:'+id]||0)>0)?'<div class="row2"><button id="wpsh">🪵 改掛層板</button></div>':''}
    <div class="row2"><button id="wpbuy">🛒 買${nm}</button><button data-close>關閉</button></div>`);
  $('#wpbuy').onclick=()=>decoShop('wall');if($('#wpcb'))$('#wpcb').onclick=()=>wallPick('cb',0);if($('#wpsh'))$('#wpsh').onclick=()=>wallPick('sh',Math.max(0,s.wsh.slice(0,shN(s)).indexOf('')));
  $('#sheet').querySelectorAll('[data-wp]').forEach(b=>b.onclick=()=>{const id=b.dataset.wp;if(id===cur)return closeModal();if(showDo(h.id,{op:'setW',kind,row,id})){sfx('tap');closeModal()}})}
function frameMenu(r){const h=house(SHV.hid),s=showNorm(h.show),fam=isFamily(h.id)&&!!SHV.edit,p=pet(s.wfp[r]),pt=wallPhoto(s.wfp[r]);
  if(!fam)return openModal(`<div style="text-align:center">${pt?`<img src="${pt}" alt="" style="width:180px;border-radius:14px">`:'<div class="locked">還沒放照片</div>'}<h3>${p?esc(p.name):'📷 相框'}</h3></div><div class="row2"><button data-close class="primary">好</button></div>`);
  const P=petsOf(h.id);
  openModal(`<h3>📷 ${esc(WFR[s.wfr[r]].n)}</h3><p class="lead" style="font-size:13px">放哪一隻毛孩的照片？（用毛孩資料裡的第一張照片，沒有的話用大頭照）</p>
    <div class="xcgrid">${P.map(x=>`<button data-fp="${x.id}" class="${x.id===s.wfp[r]?'on':''}"><img src="${wallPhoto(x.id)}" alt="" style="border-radius:10px;object-fit:cover">${esc(x.name)}</button>`).join('')||'<div class="locked" style="grid-column:1/-1">家裡還沒有毛孩</div>'}</div>
    <div class="row2"><button id="frsw">🔁 換相框</button><button id="frput">收起來</button><button data-close class="primary">關閉</button></div>`);
  $('#frsw').onclick=()=>wallPick('fr',r);$('#frput').onclick=()=>{if(showDo(h.id,{op:'setW',kind:'fr',row:r,id:''}))closeModal()};
  $('#sheet').querySelectorAll('[data-fp]').forEach(b=>b.onclick=()=>{if(showDo(h.id,{op:'frPet',row:r,pet:b.dataset.fp})){sfx('tap');closeModal()}})}
function neonEdit(){const hid=SHV?SHV.hid:(myHouse()||{}).id,h=house(hid);if(!h||!hasShow(h))return;const s=showNorm(h.show),g=DB.game,own=!!s.neon;let col=own?s.neon.c:'pink';
  openModal(`<h3>✨ 霓虹招牌${own?'':`<small style="font-weight:normal;font-size:13px;color:var(--soft)">　🪙${NEON_P}</small>`}</h3>
    <div style="background:#2a2030;border-radius:14px;padding:22px 8px;text-align:center;container-type:inline-size"><span class="shneon" id="neprev" style="position:relative;transform:none;left:auto;top:auto;display:inline-block">${esc(own?s.neon.t:h.name+'的收藏室')}</span></div>
    ${fld('netxt','招牌上的字（最多 12 個字）',`<input id="netxt" maxlength="12" value="${esc(own?s.neon.t:h.name+'的收藏室')}">`)}
    <div class="neonchips">${Object.entries(NEON_C).map(([k,c])=>`<button data-nc="${k}" style="background:${c}" class="${k===col?'on':''}" aria-label="${k}"></button>`).join('')}</div>
    <div class="row2"><button data-close>取消</button><button class="primary" id="nesave">${own?'儲存':'買下來（🪙'+NEON_P+'）'}</button></div>`);
  const upd=()=>{const e=$('#neprev');e.textContent=$('#netxt').value.trim()||'　';e.style.setProperty('--nc',NEON_C[col])};upd();$('#netxt').oninput=upd;
  $('#sheet').querySelectorAll('[data-nc]').forEach(b=>b.onclick=()=>{col=b.dataset.nc;$('#sheet').querySelectorAll('[data-nc]').forEach(x=>x.classList.toggle('on',x===b));upd()});
  $('#nesave').onclick=()=>{const t=$('#netxt').value.trim();if(!t)return toast('招牌要寫字');
    if(!own){if((g.coins||0)<NEON_P)return toast(`金幣不夠，要 🪙${NEON_P}`);g.coins-=NEON_P;save();updTix&&updTix();
      if(showDo(hid,{op:'neon',t,c:col},()=>{g.coins+=NEON_P;save();updTix&&updTix()})){sfx('coin');toast('✨ 招牌亮起來了！');closeModal()}else{g.coins+=NEON_P;save()}}
    else if(showDo(hid,{op:'neon',t,c:col})){sfx('tap');closeModal()}}}
// 裝潢目錄：牆面
function wallShop(tabs){const hid=shHid(),h=house(hid),s=showNorm(h.show),g=DB.game;
  const card=(kind,id,D,pre)=>{const n=+s.wo[kind+':'+id]||0;return `<button class="si" data-wb="${kind}:${id}"><img class="pv" src="assets/show/${pre}_${id}.webp" alt="" style="aspect-ratio:1">${n?`<span class="tag">有 ${n}</span>`:D[id].nw?'<span class="tag">新</span>':''}<div class="sn">${esc(D[id].n)}</div><div class="sf">🪙${D[id].p}</div></button>`};
  openModal(`<h3>展示間牆面</h3>${tabs||''}<p class="lead" style="font-size:12px">你有 🪙${g.coins||0}・買了會先掛到空位，沒空位就收進倉庫</p>
    <div class="dcsec">✨ 霓虹招牌</div><div class="shgrid"><button class="si" id="wbneon"><div class="pv" style="aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#2a2030;border-radius:10px;container-type:inline-size"><span class="shneon" style="position:relative;transform:none;left:auto;top:auto;font-size:14px;--nc:#ff5fa2">OPEN</span></div><div class="sn">自己打字</div><div class="sf">${s.neon?'改字':'🪙'+NEON_P}</div></button></div>
    <div class="dcsec">🧱 牆面樣式</div><div class="csort wmsel">${[['','相框牆'],['s2','兩排層板']].concat(s.wm==='s3'?[['s3','三排層板']]:[]).map(([k,n])=>`<button data-wm="${k}" class="${(s.wm||'')===k?'on':''}">${n}</button>`).join('')}</div><p class="lead" style="font-size:12px;margin:0 0 6px">相框牆：中間 2 塊層板（或壁櫃）＋左右 4 個相框・兩排層板：左右各 2 塊共 4 塊（沒有相框和壁櫃）</p>
    ${dcFold('wsh','🪵 牆面層板',`<div class="dcsec">層板（每塊 5 格）</div><div class="shgrid">${WSHK().map(id=>card('sh',id,WSH,'wsh')).join('')}</div><div class="dcsec">壁櫃（取代層板）</div><div class="shgrid">${Object.keys(WCB).map(id=>card('cb',id,WCB,'wcb')).join('')}</div>`)}
    ${dcFold('wfr','📷 掛牆相框',`<div class="shgrid">${Object.keys(WFR).sort((a,b)=>(WFR[b].nw||0)-(WFR[a].nw||0)).map(id=>card('fr',id,WFR,'wfr')).join('')}</div>`)}
    <div class="row2"><button data-close>關閉</button></div>`);decoTabs();
  $('#wbneon').onclick=neonEdit;
  $('#sheet').querySelectorAll('[data-wm]').forEach(b=>b.onclick=()=>{const m=b.dataset.wm;if((s.wm||'')===m)return;if(m&&(s.wfr.some(Boolean)||s.wcb)&&!b.dataset.ok){b.dataset.ok=1;b.textContent='相框、壁櫃會收進倉庫，再按一次';return}if(showDo(hid,{op:'wmode',id:m})){sfx('tap');toast(m?`換成${m==='s3'?'三':'兩'}排層板牆了`:'換回相框牆了');wallShop(tabs)}});
  $('#sheet').querySelectorAll('[data-wb]').forEach(b=>b.onclick=()=>{const [kind,id]=b.dataset.wb.split(':'),D={sh:WSH,cb:WCB,fr:WFR}[kind],it=D[id],pre={sh:'wsh',cb:'wcb',fr:'wfr'}[kind];
    const free=wFree(s,kind,id,-1),row=kind==='sh'?Math.max(0,s.wsh.slice(0,shN(s)).indexOf('')):kind==='fr'?Math.max(0,s.wfr.indexOf('')):0;
    if(free<=0&&(g.coins||0)<it.p)return toast(`金幣不夠，要 🪙${it.p}`);
    openModal(`<div style="text-align:center"><img src="assets/show/${pre}_${id}.webp" alt="" style="width:170px"><h3>${esc(it.n)}</h3><p class="lead">${free>0?`倉庫裡有 ${free} 個・`:''}🪙${it.p}</p></div>${free>0?'<div class="row2"><button class="primary" id="wbuse">🔨 拿出來掛上去</button></div>':''}<div class="row2"><button id="wbno">← 回去</button><button class="${free>0?'':'primary'}" id="wbyes" ${(g.coins||0)>=it.p?'':'disabled'}>${free>0?'再買一個':'買！'}（🪙${it.p}）</button></div>`);
    $('#wbno').onclick=()=>wallShop(tabs);if($('#wbuse'))$('#wbuse').onclick=()=>wallPick(kind,row);
    $('#wbyes').onclick=()=>{if((g.coins||0)<it.p)return toast('金幣不夠');g.coins-=it.p;save();updTix&&updTix();
      if(showDo(hid,{op:'buyW',kind,id},()=>{g.coins+=it.p;save();updTix&&updTix()})){sfx('coin');toast(`買到了 ${it.n}！`);wallShop(tabs)}else{g.coins+=it.p;save()}}})}

