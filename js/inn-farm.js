// 毛很多｜民宿、民宿牆面、農田
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🛏️ 民宿 =================
const GUESTS=[{img:'assets/guest/guest_bunny.webp',n:'珍奶學長'},{img:'assets/guest/guest_cat.webp',n:'珍珠美鳳'},{img:'assets/guest/guest_duck.webp',n:'泳圈仔阿彬'},{img:'assets/guest/guest_bear.webp',n:'秀英阿嬤'}];   // v2.22：素材換過了，名字跟著換
const GUEST_SAY=['這裡好舒服～','玩具好多喔！','我還想再住一晚','老闆，早餐幾點？','這間民宿五顆星 ⭐','帶了紀念品給你～','窗外的風景好棒'];
const comfortOf=h=>window.MH&&MH.on(h)?MH.comfortN(h,0):Math.min(TOY2_MAX,(h.toys2||[]).length)*2;
const rentRate=h=>comfortOf(h)/2*(h&&h._alt==='f3'?.5:1);   // v3.10：民宿 2 房租一半   // 每小時的租金（v2.22：舒適度÷2，擺滿一小時 20、存滿 12 小時 240）
function rentNow(h){const inn=h.inn&&typeof h.inn==='object'?h.inn:{at:Date.now()},hrs=Math.min(INN_CAP_H,Math.max(0,(Date.now()-(+inn.at||Date.now()))/HOUR));return Math.floor(hrs*rentRate(h))}
const guestN=c=>c>=28?3:c>=14?2:c>=4?1:0;
// Room switches, direct home navigation and scene replacement all detach the root.
function sceneInterval(root,fn,ms){
  const timer=setInterval(fn,ms);
  const observer=new MutationObserver(()=>{
    if(root.isConnected)return;
    clearInterval(timer);
    observer.disconnect();
  });
  observer.observe(document.body,{childList:true});
}
let F2=null;const F2K=()=>F2&&F2.b?':3':':2';
function openFloor2(hid,b){const h=houseRaw(hid);if(!hasF2(h)||(b&&!+h.inn2))return;sfx&&sfx('tap');ALTV=b?{hid,k:'f3'}:null;
  const v=sceneOpen('f2v',esc(h.name),'🛏️ '+esc(innName(h,b)),roomImg((b?h.room3:h.room2)||'basic1'),'<img class="mic" src="assets/icon/down.webp?v=622" alt="">一樓');F2={hid,placing:null,b:!!b};roomNav('f2v',hid,b?'f3':'f2');
  const st=v.querySelector('.cstage');st.onclick=e=>f2Click(e);renderF2();let f2n=0;sceneInterval(v,()=>{if(!document.hidden)f2Wander(st);if(++f2n%4==0)updRent()},900)}
// 民宿散步：跟公園同一套走法，但每隻休息時間到了就走（不會一開始定格）
function f2Floor(){const h=F2&&house(F2.hid),G=roomGrid(h&&h.room2||'basic1');return {x0:Math.max(G.t[0],G.b[0])+45,x1:Math.min(G.t[1],G.b[1])-45,y0:G.y0+35,y1:1200}}
function f2Wander(st){const FL=f2Floor();st.querySelectorAll('.gnpc').forEach(el=>{if(el._cry||el._arg||el._busy||Date.now()<(el._rest||0))return;
  const ang=Math.random()*Math.PI*2,dist=90+Math.random()*150,tx=clamp(el._x+Math.cos(ang)*dist,FL.x0+40,FL.x1-40),ty=clamp(el._y+Math.sin(ang)*dist*.6,FL.y0+30,FL.y1-20);
  const d=Math.hypot(tx-el._x,ty-el._y);if(d<40){el._rest=Date.now()+300;return}const dur=d/60;el._busy=1;el.style.zIndex=Math.round(Math.max(el._y,ty));el.classList.toggle('flip',tx<el._x);el.classList.add('walking');
  el.style.transition=`left ${dur}s linear,top ${dur}s linear`;Object.assign(el.style,hp(tx,ty));el._x=tx;el._y=ty;if(el._key)GPOS[el._key]={x:tx,y:ty};
  setTimeout(()=>{el._busy=0;el._rest=Date.now()+1500+Math.random()*3500;el.classList.remove('walking');el.style.zIndex=Math.round(ty)},dur*1000)})}
function renderF2(){const v=$('#f2v');if(!v||!F2)return;const h=house(F2.hid),st=v.querySelector('.cstage'),fam=isFamily(h.id);
  st.querySelector('.cbg').src=roomImg(h.room2||'basic1');st.querySelectorAll('.toy,.walker,.rentjar,.f2hint,.ggrid,.f2board,.f2x,.f2w,.xtree,.xtgrid').forEach(x=>x.remove());st.classList.toggle('placing',!!F2.placing);f2Wall(st,h,fam);
  const shOK=i=>{if(!hasShow(h)||i>=f2Spots(h.room2||'basic1').length)return false;return String(showNorm(h.show).f2.w[i]||'').startsWith('sh:')};   // 層板不見了（例如小偷還回來時）的玩具就畫在地上
  (h.toys2||[]).filter(t=>t.w==null||!shOK(+t.w)).forEach(t=>{const it=ITEMS[t.item]||{},el=document.createElement('button');el.className='toy'+(t.flip?' flip':'')+(it.an?' an-'+it.an:'')+(it.flat?' flat':'');el.innerHTML=itemIcon(t.item,'toyi');
    if(it.sz)el.style.setProperty('--sz',it.sz);Object.assign(el.style,hp(t.x,t.y),{zIndex:it.flat?1:Math.round(t.y)-300});
    el.onclick=e=>{e.stopPropagation();if(F2.placing)return toast('這裡有東西了，換個地方');const pl=toyPlay(el,t.item);if(fam)f2ToyMenu(t);else if(!pl){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}};st.appendChild(el)});
  xtDraw(st,houseRaw(h.id)||h,F2.b?3:2);
  const c=comfortOf(h),gn=guestN(c),k=Math.floor(Date.now()/HOUR);
  // 旅客和寵物：記住位置，進來不久就開始各自散步（錯開出發）
  const f2w=(el,key)=>{el.classList.add('gnpc');el._key=key;el._rest=Date.now()+300+Math.random()*2500;return el};
  if(!F2.b){const FL=f2Floor();camHang(st,h,2);thiefDraw(st,h,2,FL);scamDraw(st,h,2,FL);questDraw(st,h,2,FL);
    (DB.drops||[]).filter(d=>d.houseId===h.id&&(+d.fl||1)===2&&!PICKED.has(d.id)).forEach(d=>{const x=FL.x0+(+d.x)*(FL.x1-FL.x0),y=FL.y0+(+d.y)*(FL.y1-FL.y0),el=document.createElement('button');   // v2.22：民宿的錢袋
      el.className='gift coin f2x'+(d.gold?' gold':'');el.innerHTML=`<span class="ii toyi"><img src="assets/ui/money_bag.webp" alt="" onerror="this.onerror=null;this.src='assets/icon/coin.webp'"></span>`;el.setAttribute('aria-label',d.gold?'金色福袋':'錢袋');
      Object.assign(el.style,hp(x,y),{zIndex:2560+Math.round(y/10)});el.onclick=e=>{e.stopPropagation();pickCoin(Object.assign({},d,{x,y,_st:st}),el)};st.appendChild(el)})}
  (guestPlan().inn[F2.b?h.id+'#3':h.id]||[]).filter(g=>!scamHide(g)&&!qHideT(g)).forEach((g,i)=>{const key=(F2.b?'f3:':'f2:')+h.id+':'+g.i,P0=GPOS[key]||(GPOS[key]={x:200+i*220,y:1000+(i%2)*80});{const w=walker(st,g.img,P0.x,P0.y,250*(g.sc||1),'',el=>guestTalk(g,'inn',el));qMark(w,g.i);f2w(w,key);if(!F2.placing&&!st.querySelector('[data-tears]'))qCryOn(w,g)}});
  if(F2.placing)f2Grid(st,h);qInnEncounter(st);   // v9.68：吵架在擺東西時也要接著綁（不開新的）
  (F2.b?[]:petsOf(h.id).filter(up2)).forEach((p,i)=>{const key='f2p:'+h.id+':'+(p.id||p.name),P0=GPOS[key]||(GPOS[key]={x:300+i*160,y:1080});f2w(walker(st,petBody(p),P0.x,P0.y,200,p.name,el=>{if(DB.me&&qD().L.some(q=>q.t==='feed'&&!q.st&&q.hid===h.id&&q.pid===p.id))return treatPicker({id:p.id,x:el._x||P0.x,y:el._y||P0.y},p);sayOn(el,['民宿好好玩！','這裡是我的秘密基地','旅客好多喔～',`${p.name} 在民宿玩～`][Math.floor(Math.random()*4)]);if(DB.me&&Math.random()<.5)earn('pat');qAction('visit',h.id,p.id)()},wearHTML(p)),key)});
  if(!gn&&!(h.toys2||[]).length){const tip=document.createElement('div');tip.className='f2hint';tip.textContent=fam?'民宿空空的，擺些玩具家具，旅客就會來住了':'民宿還在佈置中';st.appendChild(tip)}
  const j=document.createElement('button');j.className='rentjar noic';j.id='rentjar';st.appendChild(j);j.onclick=e=>{e.stopPropagation();fam?collectRent():innInfo()};updRent();
  const f2cb=v.querySelector('.cbtns');if(F2.placing){if(!f2cb.style.minHeight)f2cb.style.minHeight=f2cb.offsetHeight+'px';f2cb.innerHTML='<button class="act" id="f2x">✕ 取消擺放</button>';$('#f2x').onclick=()=>{F2.placing=null;renderF2()};return}
  f2cb.style.minHeight='';v.querySelector('.cbtns').innerHTML=fam?`<button class="act" id="f2toy"><span class="ii ic"><img src="assets/item/z4_01.webp" alt=""></span>佈置</button><button class="act" id="f2bg">🎨 背景</button><button class="act" id="f2rent"><img class="mic" src="assets/icon/rent.webp?v=622" alt="">收租</button><div class="cbpair"><button class="act" id="f2info"><img class="mic" src="assets/icon/comfort.webp?v=622" alt="">${c}</button><button class="act cbrn" id="f2rn" aria-label="改名字">✏️</button></div>`
    :`<button class="act" id="f2info"><img class="mic" src="assets/icon/comfort.webp?v=622" alt="">舒適度 ${c}</button>`;
  if($('#f2toy'))$('#f2toy').onclick=f2Placer;if($('#f2bg'))$('#f2bg').onclick=f2Bg;if($('#f2rent'))$('#f2rent').onclick=collectRent;if($('#f2rn'))$('#f2rn').onclick=()=>roomRename(h.id,F2.b?'f3':'f2');$('#f2info').onclick=innInfo}
function updRent(){const j=$('#rentjar');if(!j||!F2)return;const h=house(F2.hid),n=rentNow(h),full=n>=Math.floor(INN_CAP_H*rentRate(h))&&n>0;
  j.innerHTML=`<img src="assets/icon/rent.webp?v=622" alt=""><b><img class="rjc" src="assets/icon/coin.webp?v=622" alt="">${n}</b>${full?'<small>存滿了！</small>':''}`;j.classList.toggle('full',full)}
function innInfo(){const h=house(F2.hid),c=comfortOf(h);openModal(`<div style="text-align:center"><img src="assets/icon/inn.webp?v=622" alt="" style="width:90px"><h3>🛏️ ${esc(h.name)}・${esc(innName(h,F2.b))}</h3>
  <p class="lead">舒適度 <b>${c}</b>（民宿每擺一個玩具 +2，層板上的也算，最多 ${TOY2_MAX*2}）<br>現在有 ${guestN(c)} 位旅客・每小時租金 🪙${rentRate(h).toFixed(1)}</p>
  <p class="lead" style="font-size:13px">租金會存在存錢筒，最多存 ${INN_CAP_H} 小時，家人回來按「收租」就能拿到<br>舒適度 4 以上有 1 位旅客、14 以上 2 位、28 以上 3 位${F2.b?'<br>第二間民宿的房租是第一間的一半':''}</p></div><div class="row2">${isFamily(h.id)?'<button id="innrn">✏️ 改名字</button>':''}<button data-close class="primary">好</button></div>`);if($('#innrn'))$('#innrn').onclick=()=>roomRename(h.id,F2.b?'f3':'f2')}
// v3.10：民宿、展示間改名字（存在 h.rn，空白＝預設名字）
function roomRename(hid,k){const h=houseRaw(hid),cur=(h.rn&&h.rn[k])||'',def={f2:'民宿',f3:'民宿2',sh:'展示間',sh2:'展示間2',sh3:'展示間3'}[k];
  openModal(`<h3>✏️ 改名字</h3><p class="lead">最多 8 個字，例如：客房、書房、艾里的收藏<br>空白＝用「${def}」</p><div class="field"><input id="rnin" maxlength="8" value="${esc(cur)}" placeholder="${def}"></div><div class="row2"><button data-close>取消</button><button class="primary" id="rnok">好</button></div>`);
  $('#rnok').onclick=async e=>{const v=$('#rnin').value.trim().slice(0,8);e.currentTarget.disabled=true;try{await call('updateHouse',Object.assign(cred(),{patch:{rn:{[k]:v}}}));const hh=houseRaw(hid);hh.rn=Object.assign({},hh.rn||{});if(v)hh.rn[k]=v;else delete hh.rn[k];closeModal();toast('改好了');
    const t=document.querySelector((k[0]==='f'?'#f2v':'#shv')+' .ctitle small');if(t)t.textContent=(k[0]==='f'?'🛏️ ':'🗄️ ')+(v||def)}catch(x){toast(x.message);const b=$('#rnok');if(b)b.disabled=false}}}
// v3.99：收租先在畫面上給錢（不用等小島回覆），小島算出來的數字不一樣再補差額；很忙自動重送；真的失敗才收回
let RENTING=0;
async function collectRent(){const h=house(F2.hid);if(!isFamily(h.id))return innInfo();if(RENTING)return;const est=rentNow(h);if(est<=0)return toast(comfortOf(h)?'存錢筒還是空的，晚點再來收':'民宿還沒有玩具，旅客不會來住喔');
  RENTING=1;const hid=h.id,old=h.inn&&typeof h.inn==='object'?Object.assign({},h.inn):h.inn,t0=Date.now();h.inn={at:t0,last:est};
  const j=$('#rentjar'),b=j?j.getBoundingClientRect():null;grant(0,est,b?{x:b.left+b.width/2,y:b.top}:null);toast(`💰 收到 ${est} 金幣租金！`);updRent();
  const fix=d=>{if(!d)return;const g=DB.game;g.coins=Math.max(0,(g.coins||0)+d);save();updTix()},back=m=>{fix(-est);const x=house(hid);if(x)x.inn=old;updRent();if(m)toast(m)};
  try{let r,k=0;for(;;){try{r=await call('innCollect',Object.assign(cred(),{houseId:hid}));break}catch(e){if(/很忙/.test(e.message)&&k++<3){await new Promise(z=>setTimeout(z,2500*k));continue}throw e}}
    const c=+r.coins||0;fix(c-est);const x=house(hid);if(x)x.inn={at:Date.now(),last:c}}
  catch(e){if(FARM_NET(e)){try{await sync(true)}catch(_){}const x=house(hid),at=x&&x.inn?+x.inn.at||0:0;if(at<t0-60000)back('網路不穩，租金沒收到，等一下再按一次')}else back(e.message)}
  finally{RENTING=0;updRent()}}
function f2Bg(){const h=house(F2.hid);openModal(`<h3>🎨 民宿的背景</h3><p class="lead">從你家收集到的房間裡選一個</p><div class="field">${roomPicker('f2rm',h.room2||'basic1',h.id,2)}</div><div class="row2"><button data-close>取消</button><button class="primary" id="f2rok">換上</button></div>`);
  let room=h.room2||'basic1';bindRoom('f2rm',v=>room=v);
  $('#f2rok').onclick=async()=>{try{await call('updateHouse',Object.assign(cred(),{patch:{room2:room}}));h.room2=room;closeModal();renderF2();toast('換好了 🎨');f2WallFit(h)}catch(e){toast(e.message)}}}
function f2Placer(){const h=house(F2.hid),L=bagList('toy');if((h.toys2||[]).length>=TOY2_MAX)return toast(`民宿最多放 ${TOY2_MAX} 個玩具`);
  openModal(`<h3>🧸 佈置民宿</h3><p class="lead">每擺一個玩具，舒適度 +2，旅客會越來越多</p>${L.length?`<div class="shopgrid">${L.map(([id,n])=>`<button class="si pick" data-p="${id}">${mkBtn(id)}${itemIcon(id,'big')}<div class="sn">${ITEMS[id].name}</div><div class="sf">× ${n}</div></button>`).join('')}</div>`:'<div class="locked">背包裡沒有玩具</div>'}
    <div class="row2" style="margin-top:12px"><button data-close>取消</button><button id="goshop2">🏪 去商店</button></div>`);
  $('#goshop2').onclick=()=>shopSheet('toy');$('#sheet').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{closeModal();F2.placing={item:b.dataset.p};renderF2();toast(gSpan(b.dataset.p)===2?'點格子放下（這個比較大，會占 2 格）':'點格子放下（紅色有東西、灰色不能放）')})}
function f2ToyMenu(t){if((ITEMS[t.item]||{}).xtm&&!f2ToyMenu._x)return xtMemoView(t.item,()=>{f2ToyMenu._x=1;try{f2ToyMenu(t)}finally{f2ToyMenu._x=0}});const h=house(F2.hid);openModal(`<h3>${itemIcon(t.item)} ${esc((ITEMS[t.item]||{}).name||'玩具')}</h3>
  <div class="row2"><button id="tmv2">↔️ 移動</button><button id="tfl2">🔁 翻面</button></div><div class="row2"><button id="tbk2">🎒 收回背包</button><button data-close>取消</button></div>`);
  $('#tmv2').onclick=()=>{closeModal();F2.placing={toy:t};renderF2();toast('點格子，放到新的位置')};
  $('#tfl2').onclick=()=>{t.flip=!t.flip;closeModal();renderF2();const K=h.id+F2K();toyPend(K).mv[t.id]={x:t.x,y:t.y,flip:t.flip};if(String(t.id).startsWith('tmp'))return;toyCall('moveToy',Object.assign(cred(),{toyId:t.id,x:t.x,y:t.y,flip:t.flip,floor:2}),K).catch(e=>toyMoveFail(K,t.id,renderF2,e))};
  $('#tbk2').onclick=()=>{h.toys2=(h.toys2||[]).filter(x=>x!==t);bagAdd(t.item,1);closeModal();renderF2();toast('收回背包了');
    {const K=h.id+F2K();toyPend(K).rm[t.id]=1;toyCall('removeToy',Object.assign(cred(),{toyId:t.id,floor:2}),K).catch(e=>toyRmFail(h.id,K,t,()=>bagAdd(t.item,-1),renderF2,e))}}}
// ---------- v2.75：民宿牆面（只掛層板，層板上放玩具） ----------
const f2pc=(v,k)=>v/(k?RH:RW)*100+'%';
function f2ShelfGeo(R,k){const S=WSH[k],rw=R[2]-R[0],rh=R[3]-R[1],w=Math.min(rw,Math.max(rh*S.a,rw*.9)),hh=w/S.a,x0=(R[0]+R[2])/2-w/2,top=R[3]-hh;return {w,hh,x0,top,line:top+hh*S.y/100,cw:w*.76/5}}
function f2Wall(st,h,fam){const sp=f2Spots(h.room2||'basic1');if(!sp.length)return;
  const add=(el,R,z,fn)=>{el.classList.add('f2w');Object.assign(el.style,{left:f2pc(R[0]),top:f2pc(R[1],1),width:f2pc(R[2]),zIndex:z});if(R[3]!=null)el.style.height=f2pc(R[3],1);if(fn)el.onclick=e=>{e.stopPropagation();if(F2.placing)return;fn()};st.appendChild(el);return el};
  const ghost=(R,txt,fn)=>{if(!fam)return;const g=document.createElement('button');g.className='shwghost';g.innerHTML=txt;g.style.transform='none';add(g,[R[0]+6,R[1]+6,R[2]-R[0]-12,R[3]-R[1]-12],4,fn)};
  if(!hasShow(h)){sp.forEach(R=>ghost(R,'＋ 層板',()=>toast('層板跟展示間共用，要先蓋展示間才買得到喔')));return}
  const s=showNorm(h.show);
  sp.forEach((R,i)=>{const v=s.f2.w[i],id=v.split(':')[1];if(!v)return ghost(R,'＋ 層板',()=>f2WallPick(i));
    const g=f2ShelfGeo(R,id),el=document.createElement('button');el.className='shw';el.innerHTML=`<img class="wimg" src="assets/show/wsh_${id}.webp" alt="">`;add(el,[g.x0,g.top,g.w],5,()=>fam?f2ShelfMenu(i):toast(WSH[id].n));
    const J=wshJ(id),sp=g.w*J.g/5,st0=g.x0+g.w*((1-J.g)/2+J.x);(h.toys2||[]).filter(t=>t.w===i).forEach(t=>{const c=Math.max(0,Math.min(4,+t.c||0)),tw=g.cw*J.s,th=tw*1.2,el2=document.createElement('span');el2.className='shwit';el2.innerHTML=`<img src="${itemSrc(t.item)}" alt="">`;add(el2,[st0+sp*c+sp/2-tw/2,g.line-th+2,tw,th],6)})})}
const f2ShBusy=(h,i)=>(h.toys2||[]).some(t=>t.w===i);
// 選要掛哪一款層板（跟展示間共用倉庫）
function f2WallPick(i){const h=house(F2.hid);if(!h||!hasShow(h))return;const s=showNorm(h.show),cur=s.f2.w[i];
  const shRow=id=>[0,1,2,3,4,5].find(r=>r<shN(s)&&s.wsh[r]===id&&!s.it[shIt(r)].some(Boolean));   // v2.80：掛在展示間、上面沒東西的層板可以直接拿過來
  const a=Object.keys(WSH).filter(id=>(+s.wo['sh:'+id]||0)>0).map(id=>{const f=wFree(s,'sh',id,-1,i),on=cur==='sh:'+id,mv=f<=0&&!on&&shRow(id)!=null;return `<button class="si${on?' on':''}" data-w="${id}" ${f<=0&&!on&&!mv?'disabled':''}><img class="pv" src="assets/show/wsh_${id}.webp" alt="" style="aspect-ratio:1"><div class="sn">${esc(WSH[id].n)}</div><div class="sf">${on?'掛著':f>0?'倉庫 '+f:mv?'在展示間，點了搬過來':'都掛出去了'}</div></button>`}).join('');
  openModal(`<h3>${cur?'換成哪一款層板？':'掛哪一款層板？'}</h3><p class="lead" style="font-size:12px">每個層板可以放 5 個玩具（算在民宿 ${TOY2_MAX} 個裡）・跟展示間共用倉庫</p>
    <div class="shgrid">${a||'<div class="locked" style="grid-column:1/-1">倉庫裡沒有層板，去裝潢目錄買一個吧</div>'}</div>
    <div class="row2">${cur?'<button id="f2wput">收起來</button>':''}<button id="f2wbuy">🛒 買層板</button><button data-close>關閉</button></div>`);
  $('#f2wbuy').onclick=()=>f2ShelfShop(i);if($('#f2wput'))$('#f2wput').onclick=()=>{if(f2ShBusy(h,i))return toast('層板上還有玩具，先收回背包');if(showDo(h.id,{op:'f2W',row:i,id:''}))closeModal()};
  $('#sheet').querySelectorAll('[data-w]').forEach(x=>x.onclick=async()=>{const id=x.dataset.w;if(wFree(s,'sh',id,-1,i)<=0&&cur!=='sh:'+id){const r=shRow(id);if(r==null)return;closeModal();
      try{const ed=q=>call('showEdit',Object.assign(cred(),{houseId:h.id},q),true);await ed({op:'setW',kind:'sh',row:r,id:''});const res=await ed({op:'f2W',kind:'sh',row:i,id});h.show=res.show;SHOWP[h.id]={t:Date.now(),s:clone(houseRaw(h.id).show)};renderF2();toast('從展示間搬過來了')}catch(e){toast(e.message)}return}
    if(showDo(h.id,{op:'f2W',kind:'sh',row:i,id}))closeModal()})}
// v2.76：民宿自己的層板商店（只有層板）。買了直接掛到點的那一排（展示間的「買了先掛空位」會先收回來）
function f2ShelfShop(i){const h=house(F2.hid);if(!h||!hasShow(h))return toast('層板跟展示間共用，要先蓋展示間才買得到喔');const s=showNorm(h.show),g=DB.game;
  openModal(`<h3>🛒 買層板</h3><p class="lead" style="font-size:12px">你有 🪙${g.coins||0}・民宿只能掛層板，買了直接掛到這一排；也可以掛在展示間（倉庫共用）</p>
    <div class="shgrid">${WSHK().map(id=>{const n=+s.wo['sh:'+id]||0,f=wFree(s,'sh',id,-1,i);return `<button class="si" data-sb="${id}"><img class="pv" src="assets/show/wsh_${id}.webp" alt="" style="aspect-ratio:1">${n?`<span class="tag">有 ${n}</span>`:WSH[id].nw?'<span class="tag">新</span>':''}<div class="sn">${esc(WSH[id].n)}</div><div class="sf">${f>0?'倉庫 '+f:'🪙'+WSH[id].p}</div></button>`}).join('')}</div>
    <div class="row2"><button id="f2sbk">← 回去</button><button data-close>關閉</button></div>`);
  $('#f2sbk').onclick=()=>f2WallPick(i);
  $('#sheet').querySelectorAll('[data-sb]').forEach(b=>b.onclick=()=>{const id=b.dataset.sb,it=WSH[id],f=wFree(showNorm(h.show),'sh',id,-1,i);
    openModal(`<div style="text-align:center"><img src="assets/show/wsh_${id}.webp" alt="" style="width:170px"><h3>${esc(it.n)}</h3><p class="lead">${f>0?`倉庫裡有 ${f} 個・`:''}🪙${it.p}</p></div>${f>0?'<div class="row2"><button class="primary" id="sbuse">拿出來掛上去</button></div>':''}<div class="row2"><button id="sbno">← 回去</button><button class="${f>0?'':'primary'}" id="sbyes" ${(g.coins||0)>=it.p?'':'disabled'}>${f>0?'再買一個':'買！'}（🪙${it.p}）</button></div>`);
    $('#sbno').onclick=()=>f2ShelfShop(i);if($('#sbuse'))$('#sbuse').onclick=()=>{if(showDo(h.id,{op:'f2W',kind:'sh',row:i,id}))closeModal()};
    $('#sbyes').onclick=async e=>{const bt=e.currentTarget;if((g.coins||0)<it.p)return toast('金幣不夠');bt.disabled=true;g.coins-=it.p;save();updTix&&updTix();
      const ed=req=>call('showEdit',Object.assign(cred(),{houseId:h.id},req),true);
      let bought=false;try{const before=showNorm(clone(h.show));let r=await ed({op:'buyW',kind:'sh',id});bought=true;
        const ns=showNorm(clone(r.show)),hung=[0,1,2,3,4,5].find(k=>!before.wsh[k]&&ns.wsh[k]===id);   // 展示間有空排會自動掛上去 → 收回來
        if(hung!=null)r=await ed({op:'setW',kind:'sh',row:hung,id:''});
        if(!showNorm(clone(r.show)).f2.w[i])r=await ed({op:'f2W',kind:'sh',row:i,id});
        h.show=r.show;SHOWP[h.id]={t:Date.now(),s:clone(houseRaw(h.id).show)};sfx('coin');closeModal();renderF2();toast(`買到了 ${it.n}，掛上去了！`)}
      catch(x){if(!bought){g.coins+=it.p;save();updTix&&updTix()}bt.disabled=false;toast(bought?'買到了，但沒掛上去：'+x.message:x.message)}}})}
// 層板：5 格放玩具
function f2ShelfMenu(i){const h=house(F2.hid),s=showNorm(h.show),id=s.f2.w[i].split(':')[1],T=(h.toys2||[]).filter(t=>t.w===i),at=c=>T.find(t=>(+t.c||0)===c);
  openModal(`<h3>${esc((WSH[id]||{}).n||'層板')}</h3><p class="lead" style="font-size:12px">點空格放玩具，點玩具收回背包・民宿（地上＋層板）最多 ${TOY2_MAX} 個，現在 ${(h.toys2||[]).length} 個</p>
    <div class="shgrid" style="grid-template-columns:repeat(5,1fr)">${[0,1,2,3,4].map(c=>{const t=at(c);return `<button class="si" data-c="${c}">${t?itemIcon(t.item,'big'):'<div class="sn" style="font-size:26px">＋</div>'}<div class="sf">${t?esc((ITEMS[t.item]||{}).name||''):'空格'}</div></button>`}).join('')}</div>
    <div class="row2"><button id="f2shsw">換別的</button><button id="f2shput">收起來</button><button data-close class="primary">關閉</button></div>`);
  $('#f2shsw').onclick=()=>f2WallPick(i);$('#f2shput').onclick=()=>{if(T.length)return toast('層板上還有玩具，先收回背包');if(showDo(h.id,{op:'f2W',row:i,id:''}))closeModal()};
  $('#sheet').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=+b.dataset.c,t=at(c);
    if(t){h.toys2=(h.toys2||[]).filter(x=>x!==t);bagAdd(t.item,1);renderF2();f2ShelfMenu(i);toast('收回背包了');{const K=h.id+F2K();toyPend(K).rm[t.id]=1;toyCall('removeToy',Object.assign(cred(),{toyId:t.id,floor:2}),K).catch(e=>toyRmFail(h.id,K,t,()=>bagAdd(t.item,-1),renderF2,e))}return}
    if((h.toys2||[]).length>=TOY2_MAX)return toast(`民宿最多放 ${TOY2_MAX} 個玩具`);const L=bagList('toy');
    openModal(`<h3>放哪一個玩具？</h3>${L.length?`<div class="shopgrid">${L.map(([iid,n])=>`<button class="si pick" data-p="${iid}">${itemIcon(iid,'big')}<div class="sn">${ITEMS[iid].name}</div><div class="sf">× ${n}</div></button>`).join('')}</div>`:'<div class="locked">背包裡沒有玩具</div>'}<div class="row2"><button id="f2shbk">← 回層板</button></div>`);
    $('#f2shbk').onclick=()=>f2ShelfMenu(i);
    $('#sheet').querySelectorAll('[data-p]').forEach(pb=>pb.onclick=()=>{const item=pb.dataset.p,R=f2Spots(h.room2||'basic1')[i]||[0,0,0,0],tmp={id:'tmp'+uid(),item,w:i,c,x:Math.round((R[0]+R[2])/2),y:Math.round(R[3])};
      bagAdd(item,-1);(h.toys2=h.toys2||[]).push(tmp);renderF2();f2ShelfMenu(i);sfx&&sfx('pat');
      const tp2=toyPend(h.id+F2K());tp2.add.push(tmp);call('placeToy',Object.assign(cred(),{item,x:tmp.x,y:tmp.y,floor:2,w:i,c}),true).then(t=>f2Placed(tmp,t,h.id+F2K())).catch((K=>er=>toyFail(h.id,K,tmp,()=>bagAdd(item,1),renderF2,er))(h.id+F2K()))})})}
// 換背景：新背景放不下的層板收回倉庫（層板上的玩具收回背包）
async function f2WallFit(h){if(!hasShow(h))return;const n=f2Spots(h.room2||'basic1').length,s=showNorm(h.show);let moved=0;
  for(let i=n;i<F2_N;i++){if(!s.f2.w[i])continue;const T=(h.toys2||[]).filter(t=>t.w===i);
    let ok=true;const K=h.id+F2K();for(const t of T){try{await toyCall('removeToy',Object.assign(cred(),{toyId:t.id,floor:2}),K);h.toys2=(h.toys2||[]).filter(x=>x.id!==t.id);bagAdd(t.item,1)}catch(e){ok=false}}
    if(!ok){toast('小島太忙，有些層板上的玩具沒收回來，等一下再換一次背景');continue}
    showDo(h.id,{op:'f2W',row:i,id:''});moved++}
  if(moved)toast('新背景掛不下的層板收回倉庫了（層板上的玩具收回背包）')}
// 民宿的家具網格：用民宿背景房間的地板算（跟一樓一樣 7×5，大家具占 2 格）
function f2G(h,fn){const o=GRID;GRID=roomGrid(h.room2||'basic1');try{return fn()}finally{GRID=o}}
function f2Occ(h,except){const o=new Set();(h.toys2||[]).forEach(t=>{if(t===except||t.w!=null)return;gCells(t).forEach(([r,c])=>o.add(r+','+c))});return xtOccAdd(houseRaw(h.id)||h,o,F2&&F2.b?3:2)}
function f2Grid(st,h){f2G(h,()=>{const occ=f2Occ(h,F2.placing.toy),blk=gBlocked();let p='';for(let r=0;r<GR;r++)for(let c=0;c<GC;c++)p+=`<polygon points="${gPoly(r,c,1)}" class="${blk.has(r+','+c)?'blk':occ.has(r+','+c)?'occ':''}"/>`;
  const g=document.createElement('div');g.className='ggrid';g.style.zIndex=2900;g.innerHTML=`<svg viewBox="0 0 ${RW} ${RH}" preserveAspectRatio="none">${p}<polygon id="gfl2" points="" class="bad"/></svg>`;st.appendChild(g)})}
function f2Click(e){if(!F2||!F2.placing)return;const st=$('#f2v .cstage'),h=house(F2.hid),P=F2.placing,n=gSpan(P.toy?P.toy.item:P.item);let {x,y}=stageXY(st,e),spot=null,bad='';
  f2G(h,()=>{const G=gG();if(y<G.y0-10){bad='要放在地板上喔';return}y=clamp(y,G.y0+2,G.y1-2);let {r,c}=gCell(x,y);if(n===2&&c>GC-2)c=GC-2;
    const fl=()=>{const q=$('#gfl2');if(q){q.setAttribute('points',gPoly(r,c,n));q.classList.remove('on');void q.getBoundingClientRect();q.classList.add('on')}};
    if([0,1].slice(0,n).some(i=>gBlocked().has(r+','+(c+i)))){bad='這裡被房間的家具擋住了，換一格吧';fl();return}
    if([0,1].slice(0,n).some(i=>f2Occ(h,P.toy).has(r+','+(c+i)))){bad='這格已經有家具了，換一格放吧';fl();return}spot=gSpot(r,c,n)});
  if(!spot)return toast(bad);({x,y}=spot);F2.placing=null;
  if(P.toy){Object.assign(P.toy,{x,y});renderF2();{const K=h.id+F2K(),id=P.toy.id;toyPend(K).mv[id]={x,y,flip:!!P.toy.flip};if(!String(id).startsWith('tmp'))toyCall('moveToy',Object.assign(cred(),{toyId:id,x,y,flip:!!P.toy.flip,floor:2}),K).catch(er=>toyMoveFail(K,id,renderF2,er))}return}
  const tmp={id:'tmp'+uid(),item:P.item,x,y};bagAdd(P.item,-1);(h.toys2=h.toys2||[]).push(tmp);renderF2();toast('擺好了 🧸');
  toyPend(h.id+F2K()).add.push(tmp);call('placeToy',Object.assign(cred(),{item:P.item,x,y,floor:2}),true).then(t=>f2Placed(tmp,t,h.id+F2K())).catch((K=>er=>toyFail(h.id,K,tmp,()=>bagAdd(P.item,1),renderF2,er))(h.id+F2K()))}
// ================= 🌱 農田 =================
const PLOTS6=[[255,650],[595,650],[255,895],[595,895],[255,1140],[595,1140]],PLOTS10=[[185,640],[424,640],[663,640],[305,805],[543,805],[185,970],[424,970],[663,970],[305,1135],[543,1135]];let PLOTS=PLOTS6;
// v3.57：開到 6 格以上（看得到第 7 格）就換成小一點的 10 格排法
const plotShow=f=>Math.max(6,Math.min(FARM_MAX,f.n+1));
// v2.22：小番茄 4 小時（澆水最多快 1 小時），南瓜、金蘋果 8 小時（澆 3 次快 3 小時）
const FARM_GROW={tomato:4,pumpkin:8,apple:8,blueberry:6,corn:6,swpot:5,watermelon:8,banana:10},FARM_WM={tomato:1,pumpkin:3,apple:3,blueberry:2,corn:2,swpot:2,watermelon:3,banana:3},cropGrow=c=>FARM_GROW[c.c]||FARM_GROW_H,cropWMax=c=>FARM_WM[c.c]||FARM_WMAX;
const FERT_MAX=2;   // v3.31：一批作物最多施肥 2 次，每次快 1 小時（後端 FERT_MAX_）
const ripeAt=c=>+c.at+(cropGrow(c)-Math.min(cropWMax(c),(c.w||[]).length)-Math.min(FERT_MAX,(c.f||[]).length))*HOUR;
const lastW=c=>{const w=c.w||[];if(!w.length)return 0;const x=w[w.length-1];return +(x&&x.t||x)||0};
function farmOf(h){const f=h.farm&&typeof h.farm==='object'?h.farm:{n:FARM_N0,p:[]};f.n=+f.n||FARM_N0;f.p=Array.isArray(f.p)?f.p:[];while(f.p.length<FARM_MAX)f.p.push(null);h.farm=f;return f}
const fmLeft=ms=>{const m=Math.max(0,Math.ceil(ms/60000)),h=Math.floor(m/60);return h?`${h} 小時 ${m%60} 分`:`${m} 分`};
let FM=null;
// v3.21：同一個家的房間一鍵切換（一樓、農田、民宿、民宿2、展示間、展示間2，照右邊按鈕的順序）。左上＝上一間、右上＝下一間，名字用改過的
function roomSeq(hid){const h=houseRaw(hid);if(!h)return [];const L=[{k:'home',n:'一樓'}];if(hasFarm(h))L.push({k:'farm',n:'農田'});
  if(hasF2(h))L.push({k:'f2',n:innName(h)});if(hasF2(h)&&+h.inn2)L.push({k:'f3',n:innName(h,1)});
  if(hasShow(h)){L.push({k:'sh',n:showName(h)});if(h.show&&h.show.b)L.push({k:'sh2',n:showName(h,1)});if(h.show&&h.show.c)L.push({k:'sh3',n:showName(h,2)})}return L}
function roomGo(hid,k){xtTipOff();document.querySelectorAll('.centerv.scene').forEach(x=>x.remove());ALTV=null;
  if(k==='home'){if(home&&!$('#home').classList.contains('hidden'))openHome(home.id,true);else openHome(hid);return}
  if(k==='farm')openFarm(hid);else if(k==='f2')openFloor2(hid);else if(k==='f3')openFloor2(hid,1);else if(k==='sh')openShow(hid);else if(k==='sh2')openShow(hid,1);else if(k==='sh3')openShow(hid,2)}
function roomNav(id,hid,k){const v=$('#'+id);if(!v)return;const L=roomSeq(hid),i=L.findIndex(x=>x.k===k);if(i<0)return;const pv=L[i-1],nx=L[i+1],hd=v.querySelector('.chead');
  if(pv.k!=='home'){const hb=document.createElement('button');hb.className='pill rhome';hb.setAttribute('aria-label','回一樓');hb.innerHTML='<img src="assets/icon/home.webp?v=622" alt="">';hb.onclick=()=>{sfx&&sfx('tap');roomGo(hid,'home')};hd.insertBefore(hb,hd.firstChild)}   // v3.22：一鍵回一樓
  const b=hd.querySelector('[data-back]');b.classList.add('rnav');b.innerHTML=`<span class="noic">‹</span><span class="rnt">${esc(pv.n)}</span>`;b.onclick=()=>{sfx&&sfx('tap');roomGo(hid,pv.k)};
  const pad=hd.querySelector('.cpad');if(nx){const r=document.createElement('button');r.className='pill rnav rnr';r.innerHTML=`<span class="rnt">${esc(nx.n)}</span><span class="noic">›</span>`;r.onclick=()=>{sfx&&sfx('tap');roomGo(hid,nx.k)};pad.replaceWith(r)}}
function openFarm(hid){const h=house(hid);if(!hasFarm(h))return;sfx&&sfx('tap');
  const v=sceneOpen('farmv',esc(h.name),'🌱 農田・番茄 4 小時、其他 8 小時','assets/room/room_farm.webp','← 回家');FM={hid};renderFarm();roomNav('farmv',hid,'farm');
  sceneInterval(v,renderFarm,30000)}
function renderFarm(){const v=$('#farmv');if(!v||!FM)return;const h=house(FM.hid),f=farmOf(h),st=v.querySelector('.cstage'),fam=isFamily(h.id),now=sNow();
  st.querySelectorAll('.plot,.plab').forEach(x=>x.remove());
  const ns=plotShow(f);PLOTS=ns>6?PLOTS10:PLOTS6;st.classList.toggle('f10',ns>6);
  PLOTS.slice(0,ns).forEach(([x,y],i)=>{const el=document.createElement('button');el.className='plot noic';const c=f.p[i],lock=i>=f.n;let crop='',lab='';
    if(lock)lab=fam&&i===f.n?`🔒 加開 <img class="pcoin" src="assets/icon/coin.webp?v=622" alt="">${plotCost(f.n)}`:'🔒';
    else if(!c)lab=fam?'＋ 種東西':'空地';
    else{const ra=ripeAt(c),ripe=now>=ra,prog=1-(ra-now)/(cropGrow(c)*HOUR),stg=ripe?3:prog<.35?1:2;crop=`<img class="crop c${stg}" src="assets/farm/crop_${c.c}_${stg}.webp" alt="">`;
      const wn=(c.w||[]).length,can=!ripe&&wn<cropWMax(c)&&now-lastW(c)>=HOUR;lab=ripe?(fam?'✨ 可以收成！':'✨ 成熟了'):`${fmLeft(ra-now)}${can?(wn?`<small>💧可再澆 ${wn}/${cropWMax(c)}</small>`:'<small>💧可澆水</small>'):wn>=cropWMax(c)?'<small>💧滿了</small>':''}`}
    const wet=c&&now-lastW(c)<HOUR;
    el.innerHTML=`<img class="soil" src="assets/farm/plot_${lock?'lock':wet?'wet':'dry'}.webp" alt="">${crop}`;
    Object.assign(el.style,hp(x,y),{zIndex:y});el.onclick=e=>{e.stopPropagation();plotTap(i)};st.appendChild(el);
    const lb=document.createElement('span');lb.className='plab'+(c&&now>=ripeAt(c)?' ripe':'');lb.innerHTML=lab;Object.assign(lb.style,hp(x,y-64),{zIndex:3000});lb.onclick=e=>{e.stopPropagation();plotTap(i)};st.appendChild(lb)});
  const wq=farmWaterable(f,now).length,rq=farmRipe(f,now).length,bd=n=>n?`<b class="fmn">${n}</b>`:'',wb=`<button class="act fm3${wq?'':' dim'}" id="fmall"><img class="mic" src="assets/icon/water.webp?v=622" alt="">一鍵澆水${bd(wq)}</button>`;
  const cb=v.querySelector('.cbtns');cb.classList.toggle('fm6',fam);
  cb.innerHTML=fam?`<button class="act" id="fmseed">🌱 買種子</button><button class="act" id="fmsell"><img class="mic" src="assets/icon/harvest.webp?v=622" alt="">作物拿去賣</button>${wb}<button class="act fm3${rq?'':' dim'}" id="fmrip"><img class="mic" src="assets/icon/harvest.webp?v=622" alt="">一鍵收成${bd(rq)}</button><button class="act fm3" id="fmlog"><img class="mic" src="assets/icon/book.webp?v=622" alt="">農田紀錄</button>`
    :`${wb}<button class="act" id="fmsell"><img class="mic" src="assets/icon/harvest.webp?v=622" alt="">怎麼玩</button>`;
  if(fam){$('#fmseed').onclick=()=>vegSheet('seed');$('#fmlog').onclick=()=>farmLog(h);$('#fmrip').onclick=()=>farmHarvestAll()}
  $('#fmall').onclick=()=>farmWaterAll();
  $('#fmsell').onclick=()=>fam?(house(SHOP_ID)?tradeSheet('sell','crop'):toast('毛二街還沒開')):farmHelp()}
// v2.80：誰在什麼時候種、澆、收（後端 v71 開始記）
function farmLog(h){const L=(farmOf(h).log||[]).slice().reverse(),A={plant:'種了',water:'澆水',harvest:'收成了'};
  openModal(`<h3>農田紀錄</h3>${L.length?`<div class="xcpl">${L.map(x=>`<div class="frow"><span>第 ${(+x.i||0)+1} 格・${esc(x.by||'')} ${A[x.a]||x.a}${x.c&&CROP[x.c]?' '+CROP[x.c].n:''}</span><span class="ago">${ago(+x.t)}</span></div>`).join('')}</div>`:'<div class="locked">還沒有紀錄（小島更新之後開始記）</div>'}
  <p class="lead" style="font-size:12px">最近 30 筆，家人和朋友幫忙澆水都會記下來</p><div class="row2"><button data-close class="primary">好</button></div>`)}
function farmHelp(){openModal(`<h3>🌱 農田怎麼玩</h3><p class="lead">種子跟毛二街的菜叔買，按農田的「買種子」就可以。小番茄 4 小時成熟（澆 1 次水快 1 小時）；南瓜、金蘋果 8 小時成熟，每澆一次水快 1 小時，最多澆 3 次。每次澆水要隔 1 小時（朋友也可以幫忙澆）。<br>🍅 小番茄 +50・🎃 南瓜 +70・🍎 金蘋果 +60（還有機會多一個錢袋）<br>收成的作物可以拿去毛二街全價賣掉，或換成零食（打 8 折）。金蘋果有機會多長出一個錢袋！</p>
  <table class="ftab"><tr><th>作物</th><th>種子</th><th>賣價</th></tr><tr><td>🍅 小番茄</td><td>🪙30</td><td>🪙80</td></tr><tr><td>🎃 南瓜</td><td>🪙50</td><td>🪙120</td></tr><tr><td>🍎 金蘋果</td><td>🪙90</td><td>🪙150（可能有錢袋）</td></tr></table>
  <div class="row2"><button data-close class="primary">好</button></div>`)}
// v3.31：🌱 施肥（背包有肥料時，點長大中的作物會問要澆水還是施肥）
function fertAsk(i){const h=house(FM.hid),f=farmOf(h),c=f.p[i];if(!c)return;const n=bag().fert||0,fn=(c.f||[]).length,wn=(c.w||[]).length;
  openModal(`<div style="text-align:center"><img src="assets/quest/q_fert_pour.webp" alt="" style="width:120px"><h3>要做什麼？</h3><p class="lead">${CROP[c.c].n}・還要 ${fmLeft(ripeAt(c)-sNow())}<br>這批已經施肥 ${fn}/${FERT_MAX} 次・背包有肥料 ${n} 包</p></div>
    <div class="row2"><button id="fwa" ${wn>=cropWMax(c)?'disabled':''}>💧 澆水</button><button class="primary" id="ffe">🌱 施肥（快 1 小時）</button></div><div class="row2"><button data-close>取消</button></div>`);
  $('#fwa').onclick=()=>{closeModal();plotTap.water=1;plotTap(i)};
  $('#ffe').onclick=async()=>{closeModal();const old=JSON.parse(JSON.stringify(c)),P=PLOTS[i]||PLOTS10[i]||[0,0],fk=h.id+':'+i,my=farmSeq(fk);c.f=(c.f||[]).concat({t:sNow(),by:DB.me.id});bagAdd('fert',-1);farmPend(h.id,i,c);sfx('sweep');renderFarm();farmFx('fert',i);
    scenePop($('#farmv .cstage'),'<img src="assets/quest/q_fert_sprout.webp" alt="" style="width:64px"> 快 1 小時！',P[0],P[1]-200);
    try{const r=await farmQ(fk,()=>call('farmFert',Object.assign(cred(),{houseId:h.id,i}),true));if(FSEQ[fk]===my)farmDone(h.id,i,r)}
    catch(e){if(FARM_NET(e)){const c2=await farmTruth(h.id,i);if(!c2||(c2.f||[]).length<=(old.f||[]).length)bagAdd('fert',1);return}farmDone(h.id,i,old);farmOf(house(h.id)).p[i]=old;bagAdd('fert',1);renderFarm();toast(e.message)}}}
async function plotTap(i){if(!needMe())return;window.FXI=i;const h=house(FM.hid),f=farmOf(h),fam=isFamily(h.id),c=f.p[i],now=sNow();
  if(i>=f.n){if(!fam)return toast('這格還沒開放');if(i>f.n)return toast('先開前面那一格');const g=DB.game,cost=plotCost(f.n);
    return openModal(`<div style="text-align:center"><img src="assets/farm/plot_lock.webp" alt="" style="width:110px"><h3>加開一格田？</h3><p class="lead">花 🪙${plotCost(f.n)} 多開一格（最多 ${FARM_MAX} 格）<br>我的金幣：🪙${g.coins||0}</p></div><div class="row2"><button data-close>取消</button><button class="primary" id="pbuy" ${(g.coins||0)>=cost?'':'disabled'}>🪙 ${cost} 開墾</button></div>`)||($('#pbuy').onclick=async()=>{
      try{const r=await call('farmBuyPlot',Object.assign(cred(),{houseId:h.id}));g.coins-=cost;save();sfx('coin');updTix&&updTix();f.n=r.n;closeModal();renderFarm();toast('開墾好了 🌱')}catch(e){toast(e.message)}})}
  if(!c){if(!fam)return toast('這格還沒種東西');return seedPick(i)}
  if(now>=ripeAt(c)){if(!fam)return toast('成熟了！等主人來收成');
    // v1.82：先在畫面上收成（不用等小島），小島回來再補錢袋；失敗就放回去
    const old=c,P=PLOTS[i]||PLOTS10[i]||[0,0],st=$('#farmv .cstage'),fk=h.id+':'+i,my=farmSeq(fk);f.p[i]=null;farmPend(h.id,i,null);bagAdd(CROP[old.c].item,1);sfx('gift');renderFarm();farmFx('harvest',i);scenePop(st,`${itemIcon(CROP[old.c].item)} +1`,P[0],P[1]-200);
    try{const r=await farmQ(fk,()=>call('farmHarvest',Object.assign(cred(),{houseId:h.id,i}),true));if(FSEQ[fk]===my)farmDone(h.id,i,null);
      if(r.bag){grant(0,r.bag);setTimeout(()=>{scenePop(st,`<img src="assets/icon/moneyburst.webp?v=622" alt="" style="width:60px"> +${r.bag}`,P[0],P[1]-280);toast(`💰 金蘋果樹上還掛著一個錢袋：${r.bag} 金幣！`)},300)}
      else toast(`收成了 ${CROP[old.c].n}！放進背包了`)}catch(e){const BZ=x=>FARM_NET(x)||/很忙/.test(String(x&&x.message||''));if(BZ(e)){
        // v3.44：小島很忙／太慢時，第一次的收成可能還在小島排隊 → 不要馬上把作物放回去，等一下再送一次（已經收掉的話小島會說「空的」＝成功）
        for(let k=0;k<3;k++){await new Promise(r=>setTimeout(r,2500+k*2500));try{const r2=await call('farmHarvest',Object.assign(cred(),{houseId:h.id,i}),true);farmDone(h.id,i,null);if(r2&&r2.bag)grant(0,r2.bag);toast(`收成了 ${CROP[old.c].n}！放進背包了`);return}catch(e2){if(/空的/.test(e2.message)){farmDone(h.id,i,null);toast(`收成了 ${CROP[old.c].n}！放進背包了`);return}if(!BZ(e2)){e=e2;break}}}
        if(BZ(e)){const c2=await farmTruth(h.id,i);if(c2)bagAdd(CROP[old.c].item,-1);toast(c2?'小島太忙了，沒收成到，等一下再點一次':`收成了 ${CROP[old.c].n}！放進背包了`);return}}
      if(!/空的/.test(e.message)){farmDone(h.id,i,old);farmOf(house(h.id)).p[i]=old;bagAdd(CROP[old.c].item,-1);renderFarm()}else farmDone(h.id,i,null);toast(e.message)}return}
  if(fam&&(bag().fert||0)>0&&(c.f||[]).length<FERT_MAX&&!plotTap.water)return fertAsk(i);plotTap.water=0;
  const wn=(c.w||[]).length;if(wn>=cropWMax(c))return toast(`這格已經澆滿 ${cropWMax(c)} 次了，還要 ${fmLeft(ripeAt(c)-now)}`);
  if(now-lastW(c)<HOUR)return toast(`剛剛才澆過，${fmLeft(HOUR-(now-lastW(c)))}後可以再澆`);
  // v1.82：先在畫面上澆水，小島在背後確認；失敗才退回
  const old=JSON.parse(JSON.stringify(c)),P=PLOTS[i]||PLOTS10[i]||[0,0],fk=h.id+':'+i,my=farmSeq(fk);c.w=(c.w||[]).concat({t:now,by:DB.me.id});farmPend(h.id,i,c);sfx('sweep');renderFarm();farmFx('water',i);scenePop($('#farmv .cstage'),'<img src="assets/icon/water.webp?v=622" alt="" style="width:56px"> 快 1 小時！',P[0],P[1]-200);
  try{const r=await farmQ(fk,()=>call('farmWater',{playerId:DB.me.id,houseId:h.id,i},true));if(FSEQ[fk]===my){farmDone(h.id,i,r);farmOf(house(h.id)).p[i]=r}if(!fam)earn('water');renderFarm();
    if(!fam&&ONLINE&&Date.now()-FWA>30000)feedPush(`${DB.me.nick} 幫「${h.name}」的田澆水 💧`)}catch(e){
    if(/很忙/.test(String(e&&e.message||''))){for(let k=0;k<3;k++){await new Promise(r=>setTimeout(r,2500+k*2500));if(FSEQ[fk]!==my)return;try{const r2=await farmQ(fk,()=>call('farmWater',{playerId:DB.me.id,houseId:h.id,i},true));farmDone(h.id,i,r2);farmOf(house(h.id)).p[i]=r2;renderFarm();return}catch(e2){if(/剛剛才澆過|澆滿/.test(e2.message)){const o=FARMP[h.id];if(o)delete o[i];sync(true);return}e=e2;if(!/很忙/.test(e2.message))break}}}
    if(FARM_NET(e)){const c2=await farmTruth(h.id,i);toast(c2&&(c2.w||[]).length>(old.w||[]).length?'澆好了 💧':'網路太慢，沒澆到，再點一次');return}if(FSEQ[fk]===my){await farmTruth(h.id,i)}toast(e.message)}}
function farmWaterable(f,now){const o=[];for(let i=0;i<f.n;i++){const c=f.p[i];if(c&&now<ripeAt(c)&&(c.w||[]).length<cropWMax(c)&&now-lastW(c)>=HOUR)o.push(i)}return o}
async function farmWaterAll(){if(!needMe()||!FM)return;const h=house(FM.hid),f=farmOf(h),L=farmWaterable(f,sNow()),fam=isFamily(h.id);
  if(!L.length){const any=f.p.slice(0,f.n).some(c=>c&&sNow()<ripeAt(c));return toast(any?'現在沒有可以澆的田（每格每小時澆一次，或已經澆滿了）':'田裡沒有長大中的作物')}
  FWA=Date.now();for(const i of L){if(!FM||FM.hid!==h.id)break;plotTap.water=1;plotTap(i);await new Promise(r=>setTimeout(r,350))}
  toast(`澆好 ${L.length} 格 💧`);if(!fam&&ONLINE)feedPush(`${DB.me.nick} 幫「${h.name}」的田澆水 💧`)}
let FWA=0;
function farmRipe(f,now){const o=[];for(let i=0;i<f.n;i++){const c=f.p[i];if(c&&now>=ripeAt(c))o.push(i)}return o}
async function farmHarvestAll(){if(!needMe()||!FM)return;const h=house(FM.hid),f=farmOf(h),L=farmRipe(f,sNow());if(!isFamily(h.id))return;
  if(!L.length)return toast('還沒有成熟的作物');const cnt={};L.forEach(i=>{const k=f.p[i].c;cnt[k]=(cnt[k]||0)+1});
  for(const i of L){if(!FM||FM.hid!==h.id)break;plotTap(i);await new Promise(r=>setTimeout(r,350))}
  setTimeout(()=>toast('收成了 '+Object.entries(cnt).map(([k,n])=>`${CROP[k].n}×${n}`).join('、')+'，放進背包了'),400)}
function seedPick(i){const g=DB.game;
  openModal(`<h3>🌱 要種什麼？</h3><div class="shopgrid seedg">${Object.entries(CROP).map(([k,c])=>{const s=ITEMS[c.seed],n=bag()[c.seed]||0;return `<div class="si">${itemIcon(c.seed,'big')}<div class="sn">${c.n}</div><div class="sf">賣 🪙${ITEMS[c.item].price}${k==='apple'?'・可能有錢袋':''}</div>
    ${n?`<button data-pl="${k}">種下（有 ${n}）</button>`:`<button data-pb="${k}" ${(g.coins||0)>=s.price?'':'disabled'}>🪙${s.price} 買來種</button>`}</div>`}).join('')}</div>
    <div class="hint">小番茄 4 小時、南瓜和金蘋果 8 小時成熟，澆水可以更快</div><div class="row2"><button data-close>取消</button></div>`);
  // v1.82：先種下去（畫面馬上看到），小島在背後確認；失敗才把種子還你
  const plant=async k=>{const h=house(FM.hid),f=farmOf(h);if(f.p[i])return;const fk=h.id+':'+i,my=farmSeq(fk);f.p[i]={c:k,at:Date.now(),w:[]};farmPend(h.id,i,f.p[i]);bagAdd(CROP[k].seed,-1);closeModal();sfx('pat');renderFarm();farmFx('plant',i);toast(`種下${CROP[k].n}了 🌱`);
    try{const r=await farmQ(fk,()=>call('farmPlant',Object.assign(cred(),{houseId:h.id,i,c:k}),true));if(FSEQ[fk]===my){farmDone(h.id,i,r);farmOf(house(h.id)).p[i]=r;renderFarm()}}catch(e){if(FARM_NET(e)){const c2=await farmTruth(h.id,i);if(!c2)bagAdd(CROP[k].seed,1);toast(c2?`種下${CROP[k].n}了 🌱`:'網路太慢，沒種到，種子還給你了');return}if(!/已經種/.test(e.message)){farmDone(h.id,i,null);farmOf(house(h.id)).p[i]=null;bagAdd(CROP[k].seed,1);renderFarm()}else{const o=FARMP[h.id];if(o)delete o[i];sync(true)}toast(e.message)}};
  $('#sheet').querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>plant(b.dataset.pl));
  $('#sheet').querySelectorAll('[data-pb]').forEach(b=>b.onclick=()=>{const s=ITEMS[CROP[b.dataset.pb].seed];if((g.coins||0)<s.price)return;g.coins-=s.price;sfx('coin');bagAdd(CROP[b.dataset.pb].seed,1);updTix&&updTix();plant(b.dataset.pb)})}
// 毛二街：作物全價賣掉，或換零食（零食打 8 折，剩下的零頭換成金幣）
function cropSellBody(){const L=bagList('crop');return (L.length?`<div class="shopgrid">${L.map(([id,n])=>`<div class="si">${itemIcon(id,'big')}<div class="sn">${esc(ITEMS[id].name)}</div><div class="sf">× ${n}</div><button data-cs="${id}">賣 🪙 ${ITEMS[id].price}</button><button data-cx="${id}" class="cx">🍪 換零食</button></div>`).join('')}</div>`:'<div class="locked">還沒有作物，去農田種一些吧</div>')
  +'<div class="hint">作物照全價收購・換零食時零食打 8 折，剩下的零頭換成金幣</div>'}
function cropBind(S){S.querySelectorAll('[data-cs]').forEach(b=>b.onclick=()=>{const id=b.dataset.cs,it=ITEMS[id];if(!(bag()[id]>0))return;bagAdd(id,-1);grant(0,it.price);sfx('coin');toast(`賣掉 ${it.name}，拿到 ${it.price} 金幣`);tradeSheet('sell','crop')});
  S.querySelectorAll('[data-cx]').forEach(b=>b.onclick=()=>cropSwap(b.dataset.cx))}
function cropSwap(id){const it=ITEMS[id],T=Object.entries(ITEMS).filter(([k,x])=>x.kind==='treat'&&!x.bday&&!x.limited&&!x.off&&x.price>0);
  openModal(`<h3>🍪 用 ${esc(it.name)} 換零食</h3><p class="lead">一個${esc(it.name)}值 🪙${it.price}，零食打 8 折</p><div class="shopgrid">${T.map(([k,x])=>{const p=Math.max(1,Math.round(x.price*.8)),n=Math.floor(it.price/p),r=it.price-n*p;
    return `<button class="si pick" data-tw="${k}">${itemIcon(k,'big')}<div class="sn">${esc(x.name)}</div><div class="sf">換 ${n} 個${r?`＋🪙${r}`:''}</div></button>`}).join('')}</div><div class="row2"><button id="cxb">← 回去</button></div>`);
  $('#cxb').onclick=()=>tradeSheet('sell','crop');
  $('#sheet').querySelectorAll('[data-tw]').forEach(b=>b.onclick=()=>{if(!(bag()[id]>0))return;const x=ITEMS[b.dataset.tw],p=Math.max(1,Math.round(x.price*.8)),n=Math.floor(it.price/p),r=it.price-n*p;
    bagAdd(id,-1);bagAdd(b.dataset.tw,n);if(r)grant(0,r);sfx('coin');toast(`換到 ${n} 個${x.name}${r?`＋${r} 金幣`:''}！`);tradeSheet('sell','crop')})}

// v6.54：菜叔的蔬果車：只收購菜、賣種子和肥料
let vegTab='seed';
// v6.60：菜叔的蔬果車（點菜叔的小選單或攤位進來）：兩個分類「買種子（含肥料）」「賣菜」；種子跟肥料同時也在毛毛商店
function vegSheet(tab){if(!needMe())return;if(tab)vegTab=tab;const coins=(DB.game&&DB.game.coins)||0;
  const body=vegTab==='seed'?`<div class="shopgrid" id="shopg">${Object.entries(ITEMS).filter(([id,it])=>it.kind==='seed'&&!it.limited&&!it.off&&!it.mho&&!it.wdeco&&!it.bday).map(([id,it])=>shopCard(id,it,coins)).join('')}</div>`:vegTab==='quest'?(PKP.hard()?PKP.hardHTML():vqBody()):cropSellBody();
  openModal(`<div style="text-align:center"><img src="assets/shop2/shop_veg.webp" alt="" style="width:100px"><h3>菜叔的蔬果車</h3><p class="lead">我的金幣：<b class="coinv">🪙 ${coins}</b>・收購的菜是原價的一半</p></div><div class="tabs3"><button data-vt="seed" class="${vegTab==='seed'?'on':''}">🌱 買種子</button><button data-vt="crop" class="${vegTab==='crop'?'on':''}"><img class="vsi" src="assets/icon/vegsell.webp" alt="">賣菜</button><button data-vt="quest" class="${vegTab==='quest'?'on':''}">📜 今日任務</button></div>${body}<div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>`);
  const S=$('#sheet');S.querySelectorAll('[data-vt]').forEach(x=>x.onclick=()=>vegSheet(x.dataset.vt));
  if(vegTab==='crop')cropBind(S);
  if(vegTab==='quest'){const qb=S.querySelector('[data-vq]');if(qb)qb.onclick=vqDo;const q2=S.querySelector('[data-vq2]');if(q2)q2.onclick=PKP.hardDo}
  const G=S.querySelector('#shopg');if(G)G.onclick=e=>{const x=e.target.closest('[data-buy]');if(!x||x.disabled)return;const it=ITEMS[x.dataset.buy];if((DB.game.coins||0)<it.price)return;DB.game.coins-=it.price;sfx('coin');bagAdd(x.dataset.buy,1);dmTick('buy');toast(`買了 ${it.emo||''}${it.name}，放進背包了`);const sm=x.parentElement.querySelector('small');if(sm)sm.textContent=`背包裡有 ${bag()[x.dataset.buy]||0}`;S.querySelectorAll('[data-buy]').forEach(y=>{const p=(ITEMS[y.dataset.buy]||{}).price||0;y.disabled=(DB.game.coins||0)<p});const cv=S.querySelector('.coinv');if(cv)cv.textContent=DB.game.coins||0;if(typeof updHud==='function')updHud()}}
// v6.85：菜叔每天一個小任務（簡單版）：要 3 個指定的菜，交給他得到金幣＋一包一般種子（前端自己算，不用改後端）
const VQ_N=3;
const vqDay=()=>new Date(Date.now()+8*3600e3).toISOString().slice(0,10);
const vqSeeds=()=>Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return it.kind==='seed'&&!it.limited&&!it.off&&!it.mho&&!it.wdeco&&!it.bday});
function vqGet(){const g=DB.game,d=vqDay();if(!g.vq||g.vq.d!==d){const ks=Object.keys(CROP),sd=vqSeeds();g.vq={d,c:ks[Math.floor(Math.random()*ks.length)],n:VQ_N,rs:sd[Math.floor(Math.random()*sd.length)],done:0};const mu=PKP.vqMush(d+'|'+Math.random());if(mu)g.vq.mu=mu;save()}return g.vq}
const vqReward=q=>({coins:ITEMS[CROP[q.c].item].price*q.n+100+(q.mu?q.mu.n*60:0),seed:q.rs});
const vqMuOk=q=>!q.mu||(!PKP.rotten(PKP.basket())&&(+PKP.basket().m[q.mu.c]||0)>=q.mu.n);   // 第 10 批：偶爾也要一兩朵菇（籃子裡的）
function vqBody(){const q=vqGet(),c=CROP[q.c],have=bag()[c.item]||0,rw=vqReward(q),ok=!q.done&&have>=q.n&&vqMuOk(q),mh=q.mu?+PKP.basket().m[q.mu.c]||0:0;
  return `<div class="vqbox"><div class="vqtop"><img src="${itemSrc(c.item)}" alt=""><div><b>菜叔今天想要 ${c.n} ×${q.n}${q.mu?` 和 ${PKP.muName(q.mu.c)} ×${q.mu.n}`:''}</b><small>${q.done?'今天的任務已經完成了，明天再來':`背包裡有 ${have} 個${q.mu?`・籃子裡有 ${mh} 朵（毛毛公園蘑菇林採）`:''}`}</small></div></div><p class="lead">交給我的話：🪙 ${rw.coins} 和一包 ${ITEMS[rw.seed].name}</p><div class="row2"><button class="primary" data-vq="1" ${ok?'':'disabled'}>交給菜叔</button></div></div>`}
function vqDo(){const q=vqGet(),c=CROP[q.c];if(q.done)return toast('今天的任務已經完成了');if((bag()[c.item]||0)<q.n)return toast(`背包裡的${c.n}不夠 ${q.n} 個`);if(!vqMuOk(q))return toast(`籃子裡的${PKP.muName(q.mu.c)}不夠 ${q.mu.n} 朵`);const rw=vqReward(q);bagAdd(c.item,-q.n);if(q.mu)PKP.bTake(q.mu.c,q.mu.n);bagAdd(rw.seed,1);DB.game.coins=(DB.game.coins||0)+rw.coins;q.done=1;save();sfx('coin');if(typeof updHud==='function')updHud();toast(`謝謝！收到 🪙${rw.coins} 和 ${ITEMS[rw.seed].name}`);vegSheet('quest')}
