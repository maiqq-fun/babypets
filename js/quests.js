// 毛很多｜旅客委託
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🙋 旅客委託（v3.31） =================
// 委託依冷卻時間補充，一部分貼在島民中心的委託板，一部分要去點旅客才會冒出來（隱藏）
// 串門子見 neighbor-quests.js。其他種類：find 找人（迷路的旅客只有自己看得到）、lost 找失物（偽裝成玩具在別人家一樓或民宿）、want 想要東西（作物／某款公仔／猜謎／一次好幾樣，有些限時）
// 找到人或東西之後，要回去找發委託的旅客才算完成。完成：金幣、好感度 +1、熱心助人 +1（DB.game.help 累積、hw 本週）
const Q_RW=[[100,15],[200,15],[300,25],[666,25],[888,10],[1000,5],[2000,5]];
const Q_LOST={watch:'手錶',wallet:'錢包',glasses:'眼鏡',keys:'鑰匙串',camera:'相機',phones:'耳機',pocketwatch:'懷錶',umbrella:'雨傘',diary:'日記本',sunglasses:'太陽眼鏡',phone:'手機',backpack:'小背包'};
const Q_LV=[3,8,15,25,40],Q_BOARD_MAX=3,Q_HID_MAX=2,Q_HID_P=.25,Q_ALL_MAX=5,Q_HID_GAP=15*60000;
// v3.56：連續做了 8～12 則以後，旅客們休息 2～4 小時（不貼新委託、點旅客也不冒），存在 DB.game.qc={sr,th,until}
function qCool(){const g=DB.game;let c=g.qc;if(!c||typeof c!=='object')c=g.qc={sr:0,th:8+Math.floor(Math.random()*5),until:0};return +c.until>Date.now()?+c.until:0}
let QCAT=null;const Q_CAT=new Proxy({},{get:(o,k)=>{if(!QCAT)QCAT=Object.fromEntries(TOY_CATS.filter(([c])=>!['all','new'].includes(c)).map(([c,n])=>[c,n]));return QCAT[k]}});   // TOY_CATS 在後面才定義，用到時再算
const qPick=a=>a[Math.floor(Math.random()*a.length)];
function qPcPick(){const L=Object.keys(ITEMS).filter(k=>/^qpc_/.test(k)),g=DB.game,got=new Set(Array.isArray(g.pcs)?g.pcs:[]),b=bag(),h=myHouse&&myHouse();let hf=[];try{hf=h?houseFigs(h):[]}catch(e){}L.forEach(k=>{if(b[k]>0||hf.includes(k))got.add(k)});const N=L.filter(k=>!got.has(k)),id=qPick(N.length?N:L);got.add(id);g.pcs=[...got];return id}
function qRw(){let r=Math.random()*100;for(const [v,p] of Q_RW){if((r-=p)<0)return v}return 666}
function wkTW(t){const d=new Date((t||Date.now())+8*HOUR),dow=(d.getUTCDay()+6)%7;return new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-dow)).toISOString().slice(0,10)}
function qD(){const g=DB.game,d=todayTW();if(!g.qd||typeof g.qd!=='object'||g.qd.d!==d){const tot=8+Math.floor(Math.random()*8),nb=Math.round(tot*(.4+Math.random()*.2));g.qd={d,tot,nb,mb:0,mh:0,done:0,L:[]};save()}
  const q=g.qd,ok=i=>{const g=GUESTS[i];return g&&g.r&&!g.off},old=x=>!ok(x.g)||x.t==='fight'||(x.t==='find'&&!ok(x.tg))||qUnavailable(x)||(x.t==='run'&&(x.to||[]).some(o=>!ok(o.i)));q.L=(q.L||[]).filter(x=>!(x.until&&+x.until<Date.now())&&!old(x));return q}   // v4.77：舊旅客的委託拿掉（舊旅客藏起來了）
// 地點：別人家的一樓、有民宿的家的民宿、公園（自己家不會）
function qPlaces(){const me=myHouse(),L=[];DB.houses.filter(h=>!isSpecialH(h)&&(!me||h.id!==me.id)).forEach(h=>{L.push({hid:h.id,fl:1});if(hasF2(h))L.push({hid:h.id,fl:2})});const pk=DB.houses.find(isParkH);if(pk)L.push({hid:pk.id,fl:1});return L}
function qLoc(){const P=qPlaces();if(!P.length)return null;const p=qPick(P);return Object.assign({},p,{x:.15+Math.random()*.7,y:.2+Math.random()*.65})}
function qBuyable(kind,max){if(kind==='toy'&&max)max*=4;return Object.entries(ITEMS).filter(([id,x])=>x.kind===kind&&!x.limited&&!x.off&&!x.bday&&x.price>0&&(!max||x.price<=max))}
function qWant(){const r=Math.random(),q={t:'want'};
  if(r<.25){const c=qPick(['c_tomato','c_pumpkin','c_apple']),n=1+Math.floor(Math.random()*3);q.mode='crop';q.need=[[c,n]];q.rw=Math.round((ITEMS[c].price||80)*1.5*n)}
  else if(r<.45){const F=Object.keys(ITEMS).filter(id=>ITEMS[id].kind==='fig'&&ITEMS[id].bb);if(!F.length)return qWant();const id=qPick(F);q.mode='fig';q.need=[[id,1]];q.rw=1000}
  else if(r<.75){const T=qBuyable('toy');for(let k=0;k<30;k++){const [id,x]=qPick(T),cat=x.cat||'toy',ch=[...String(x.name)].filter(c=>/[一-鿿]/.test(c)&&!'的小大一'.includes(c));if(!ch.length||!Q_CAT[cat])continue;const c=qPick(ch),n=T.filter(([,y])=>(y.cat||'toy')===cat&&y.name.includes(c)).length;if(n<1||n>10)continue;q.mode='riddle';q.cat=cat;q.ch=c;q.rw=0;break}if(!q.mode)return qWant()}
  else{const T=qBuyable('toy',150).concat(qBuyable('treat')),n=2+Math.floor(Math.random()*2),need=[];while(need.length<n){const [id]=qPick(T);if(!need.some(x=>x[0]===id))need.push([id,1])}q.mode='multi';q.need=need;q.rw=Math.round(need.reduce((s,[id,k])=>s+(ITEMS[id].price||30)*k,0)*1.5)}
  if(Math.random()<.3){q.until=Date.now()+(2+Math.floor(Math.random()*4))*HOUR;if(q.rw)q.rw=Math.round(q.rw*1.3)}
  return q}
const qBusy=()=>{const S=new Set();qD().L.forEach(q=>{S.add(q.g);if(q.t==='find')S.add(q.tg);if(q.t==='run')(q.to||[]).forEach(o=>S.add(o.i))});return S};
// 跑腿還要去找的人（頭上也冒驚嘆號、不在島上時先去公園等）
function qTgOf(q){if(q.t==='run'&&q.st===0)return (q.to||[]).filter(o=>!(q.d||[]).includes(o.i)).map(o=>o.i);return []}
function qTgWhere(q){return qTgOf(q).map(i=>`<em class="qwh">${esc(qG(i).n)}現在在：${esc(qWhere(i))}</em>`).join('')}
function qRun(others){const L=others.slice(),n=L.length>1&&Math.random()<.35?2:1,to=[];while(to.length<n&&L.length)to.push({i:L.splice(Math.floor(Math.random()*L.length),1)[0].i});
  let rw=qRw();if(Math.random()<.4){const T=qBuyable('toy',150).concat(qBuyable('treat'));if(T.length){const [id]=qPick(T);to[0].buy=id;rw+=Math.round((ITEMS[id].price||50)*1.5)}}
  return {t:'run',to,d:[],rw}}
function qRunGive(q,g,el){const o=q.to.find(o=>o.i===g.i),A=qG(q.g);
  if(o.buy){if((bag()[o.buy]||0)<1){sayOn(el,`聽說${A.n}有東西要給我？`);toast(`要先買「${ITEMS[o.buy].name}」再拿給「${g.n}」`);return}bagAdd(o.buy,-1)}
  q.d=(q.d||[]).concat(g.i);const done=q.to.every(o=>q.d.includes(o.i));if(done)q.st=1;save();sfx('ssr');
  sayOn(el,qPick([`${A.n}還記得這件事啊……替我謝謝他。`,`這是${A.n}送的？改天我請他喝杯咖啡。`,`讓${A.n}破費了，真不好意思。`]));
  toast(done?`都送到了，回去跟「${A.n}」說一聲吧`:`已經交到「${g.n}」手上了，還有一份要送`)}
// v5.00：失物也可以是商店裡任何小東西（q.sid），不會跟那一家已經有的一樣；豪宅的藏在家裡合理的地方（mansion.js lostDraw）
const qLName=q=>q.sid?((ITEMS[q.sid]||{}).name||'東西'):Q_LOST[q.it]||'東西',qLImg=q=>q.sid?((ITEMS[q.sid]||{}).img||`assets/item/${q.sid}.webp`):`assets/quest/q_${q.it}.webp`;
const Q_LOST_NO=/^(xm_|wa_|wfr_|cab_|bw|ac_|fan_|pend|sc2|nb_|door|wn_|st_|w3_|f2_|lt_|rug|mr_|qpc|qcert|qfig|bb\d)/,Q_LOST_CAT=['sofa','table','bed','store','rug','pbed','bowl','bath','xmas'];
function qLostItem(hid){const h=houseRaw(hid)||house(hid)||{},have=new Set();['toys','toys2','toys3'].forEach(k=>(h[k]||[]).forEach(t=>have.add(t.item)));['mi0','mi1','mi2'].forEach(k=>(h[k]||[]).forEach(t=>{have.add(t.k);(t.cf||[]).forEach(x=>have.add(x))}));
  const L=Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return it.kind==='toy'&&it.price>0&&!it.off&&!it.limited&&!it.honor&&!it.mho&&!it.flat&&!it.wdeco&&(+it.sz||1)<=1.15&&!Q_LOST_CAT.includes(it.cat)&&!Q_LOST_NO.test(id)&&!have.has(id)});
  const mine=new Set(((DB.game.qd||{}).L||[]).map(x=>x.sid));const N=L.filter(id=>!mine.has(id));return qPick(N.length?N:L)}
function qLostPick(){const L=((DB.game.qd||{}).L||[]).filter(x=>x.t==='lost').map(x=>x.it),K=Object.keys(Q_LOST),N=K.filter(k=>!L.includes(k));return qPick(N.length?N:K)}   // v4.36：手上已經在找的失物不會再抽到同一件
function qFriends(gi,others){
  const circle=guestCircle(qG(gi));
  const pals=others.filter(g=>circle&&guestCircle(g)===circle);
  return pals.length&&Math.random()<.75?pals:others;
}
// ---------- v9.82 結合公園的委託（島主 12/21；q.pk）：mush 要蘑菇林的菇（放籃子）、pklo 去 Lily 的失物招領找東西、four 要四葉幸運草 ----------
function qPark(){const L=qD().L,has=k=>L.some(q=>q.pk===k),K=[];if(!has('mush'))K.push('mush','mush','mush');if(!has('lo'))K.push('lo','lo','lo');if(!has('four'))K.push('four');if(!K.length)return null;const k=qPick(K);
  if(k==='lo')return {t:'pklo',pk:'lo',k:qPick(PKP.LOST).k,rw:qRw(),...(Math.random()<.3?{cor:1}:{})};   // cor：v9.95 有三成藏在公園角落（能翻的地方，park2.js corSpot），其他在服務處
  if(k==='four')return {t:'want',pk:'four',mode:'four',need:[['pk_four',1]],rw:3000};
  const C=['red','white','brown','green','blue','orange'].sort(()=>Math.random()-.5).slice(0,1+Math.floor(Math.random()*2)),m={};let n=0;C.forEach(c=>{m[c]=1+Math.floor(Math.random()*2);n+=m[c]});
  return {t:'want',pk:'mush',mode:'mush',m,rw:qRw()+n*50}}
const qToday=()=>DB.me&&DB.game&&DB.game.qd&&DB.game.qd.d===todayTW()?qD().L:[],qLostL=()=>qToday().filter(q=>q.t==='pklo'&&!q.st),qCorL=()=>qLostL().filter(q=>q.cor),qMushL=()=>qToday().filter(q=>q.mode==='mush');
const qMushTxt=q=>Object.keys(q.m).map(c=>q.m[c]+' 朵'+PKP.muName(c)).join('、');
function qMushMiss(){const b=PKP.basket(),f=(DB.game.pkm||{}).s||[];return [].concat(...qMushL().map(q=>Object.keys(q.m).filter(c=>(+b.m[c]||0)+f.filter(x=>x===c).length<q.m[c])))}   // 蘑菇田長菇時會補委託缺的顏色
function qParkText(q){if(q.t==='pklo'){const n=PKP.lostName(q.k);return q.st?qReport(q):qLine(q,`上次去毛毛公園玩，回來才發現${n}不見了。可以幫我找找嗎？`,`我的${n}不見了……最後一次看到是在毛毛公園，可以幫我找找嗎？`,`在公園野餐完，${n}就不見了！可以幫我找找嗎？`)}
  if(q.mode==='four')return qLine(q,'聽說找到四葉幸運草，願望就會實現。可以幫我去毛毛公園的幸運草地找 1 片嗎？','我想把四葉幸運草做成書籤送給朋友，在公園找了好久都沒找到……你可以幫我找 1 片嗎？','明天有一件很重要的事，好想帶一片四葉幸運草在身上。可以幫我找嗎？');
  return qLine(q,'晚上想煮蘑菇濃湯，','想做蘑菇披薩請大家吃，','毛毛公園蘑菇林的菇好香，一直忘不了……')+`可以幫我採 ${qMushTxt(q)}嗎？`}
function qParkStep(q){const a=qG(q.g).n;if(q.st===1||qRdy(q))return `回去找「${a}」交給他`;return q.t==='pklo'?'可能在毛毛公園的角落，或是公園服務處':q.mode==='four'?'去毛毛公園的幸運草地找四葉幸運草':'去毛毛公園的蘑菇林採：'+Object.keys(q.m).map(c=>`${PKP.muName(c)} ${Math.min(+PKP.basket().m[c]||0,q.m[c])}／${q.m[c]}`).join('、')}
const qParkBtn=q=>q.pk&&!q.st&&!qRdy(q)&&!(window.PK2&&PK2.on())?'<div class="row2"><button id="qPkGo">去毛毛公園</button></div>':'';
function qParkGo(){const b=$('#qPkGo');if(b)b.onclick=()=>{closeModal();{const a=$('#arcv .chead button');if(a)a.click()}if($('#centerv'))closeCenter();if(home&&!home.fac)$('#back').click();parkOpen()}}
function qNew(src,gi){
  const pk=Math.random()<.25?qPark():null;if(pk)return qStamp(pk,src,gi);
  const t=Math.random(),bz=qBusy(),others=RG.filter(x=>x.i!==gi&&!bz.has(x.i));
  let q=t<.45?qNeighbor(t<.15?'feed':t<.30?'walk':t<.40?'visit':'gift'):null;
  if(!q){
    if(t>=.45&&t<.50&&others.length)q=qRun(qFriends(gi,others));
    else if(t>=.95)q=qWant();
    else{
      const loc=qLoc();if(!loc)return null;
      if(t>=.50&&t<.70&&others.length){
        const meet=qPick(qHomes().filter(h=>h.id!==loc.hid));
        q={t:'find',loc,meet:meet?.id,tg:qPick(qFriends(gi,others)).i,rw:qRw()};
      }else{
        const sid=Math.random()<.7&&qLostItem(loc.hid);
        q={t:'lost',loc,rw:qRw(),...(sid?{sid}:{it:qLostPick()})};
      }
    }
  }
  return qStamp(q,src,gi)}
function qStamp(q,src,gi){return Object.assign(q,{scene:Math.floor(Math.random()*3),id:'q'+Date.now().toString(36)+Math.floor(Math.random()*1e4),g:gi,src,st:0,at:Date.now()})}
// 委託板補貨：板子上同時最多 3 張，貼完當天的份就沒了
// v3.54：不設每天總數。板子最多 3 張，有一張做完（或放棄、過期）就排一個 45～90 分鐘後補上的時間（D.bq）；空位沒有排時間的（新的一天）馬上補
function qFill(){const D=qD(),now=Date.now();let ch=false;const ids=D.L.filter(x=>x.src==='b').map(x=>x.id);D.bq=(Array.isArray(D.bq)?D.bq:[]).filter(t=>+t>now);(D.bids||[]).forEach(id=>{if(!ids.includes(id)){D.bq.push(now+(45+Math.random()*45)*60000);ch=true}});
  while(!qCool()&&D.L.filter(x=>x.src==='b').length+D.bq.length<Q_BOARD_MAX){const used=qBusy(),G=RG.filter(x=>!used.has(x.i)),q=qNew('b',qPick(G.length?G:RG).i);if(!q)break;D.L.push(q);D.mb++;ch=true}const nb=D.L.filter(x=>x.src==='b').map(x=>x.id);if((D.bids||[]).join()!==nb.join()){D.bids=nb;ch=true}D.bq=D.bq.slice(0,Q_BOARD_MAX);if(ch)save();return D}
const qG=gi=>GUESTS[gi]||GUESTS[0];
function qText(q){
  if(q.cry)return qComfortText(q);
  if(q.pk)return qParkText(q);
  if(q.hid)return qNeighborText(q);
  if(q.t==='find'){
    const dest=q.meet&&house(q.meet),B=qG(q.tg).n;
    const plan=dest?'去「'+dest.name+'」':'去串門子';
    return q.st===1?qReport(q):qLine(q,`我跟${B}約好${plan}，他好像走丟了。可以幫我找他嗎？`,`說好跟${B}一起${plan}拍合照，結果他跑錯地方了。幫我找他好嗎？`,`我帶了兩份點心，約${B}一起${plan}。他還沒到，能幫我找找嗎？`);
  }
  if(q.t==='lost'){
    const h=house(q.loc.hid),host=(DB.players||[]).find(p=>p.houseId===q.loc.hid&&p.nick);
    const where=h&&!isParkH(h)?`上次去「${h.name}」${+q.loc.fl===2?'住了一晚':'玩'}`:'剛才散步回來';
    const item='「'+qLName(q)+'」';
    return qLine(q,`${where}，才發現${host?host.nick+'送我的':'我的'}${item}忘了拿。能幫我找找嗎？`,`${where}，忙著跟毛孩拍照，忘了帶走${item}。能幫我拿回來嗎？`,`${where}，收拾背包時把${item}放在旁邊，結果沒收進去……能幫我找嗎？`);
  }
  if(q.t==='run'){const [b,c]=q.to;
    return qLine(q,'','上次借了傘，想回個禮。','想給朋友一個小驚喜。')+`幫我${b.buy?'去商店買「'+ITEMS[b.buy].name+'」送給':'把這份禮物交給'}${qG(b.i).n}好嗎？${c?'還有一份給'+qG(c.i).n+'。':''}`;}
  if(q.mode==='riddle')return `我在找一個「${Q_CAT[q.cat]}」類的東西，名字裡有「${q.ch}」這個字。之前在朋友家看過，一直忘不了……你猜得到是哪個嗎？`;
  if(q.mode==='crop')return `好久沒吃到現採的${ITEMS[q.need[0][0]].name}了，以前在老家常常吃。可以分我 ${q.need[0][1]} 個嗎？`;
  if(q.mode==='fig')return `我在收集「${ITEMS[q.need[0][0]].name}」這款公仔，就差這一隻了。如果你剛好有，我很願意用謝禮跟你換。`;
  return `週末要請以前的同事來家裡吃飯，好多年沒見了，想好好準備一下。還差${q.need.map(([id,n])=>`「${ITEMS[id].name}」`).join('、')}，可以幫我湊齊嗎？`}
function qPic(q){if(q.t==='pklo')return PKP.lostImg(q.k);if(q.mode==='mush')return PKP.muImg(Object.keys(q.m)[0]);if(q.hid)return q.item&&ITEMS[q.item]?(ITEMS[q.item].img||'assets/item/'+q.item+'.webp'):pet(q.pid)?petHead(pet(q.pid)):qG(q.g).img;if(q.t==='find')return qG(q.tg).img;if(q.t==='run'){const b=q.to[0];return b.buy&&!(q.d||[]).includes(b.i)?(ITEMS[b.buy].img||`assets/item/${b.buy}.webp`):'assets/ui/gift_box.webp'}if(q.t==='lost')return qLImg(q);if(q.mode==='riddle')return 'assets/quest/q_diary.webp';const it=ITEMS[q.need[0][0]]||{};return it.img||`assets/item/${q.need[0][0]}.webp`}
function qState(q){if(q.pk)return qParkStep(q);if(q.mode==='doll'&&!q.bought)return '去毛毛商店買一隻'+ITEMS[q.need[0][0]].name;if(q.hid)return q.st===1?'回去找「'+qG(q.g).n+'」':qNeighborStep(q);if(q.t==='want')return `去找${qG(q.g).n}交給他`;
  if(q.t==='run')return q.st===1?`都送到了，回去找「${qG(q.g).n}」`:'還要送給：'+q.to.filter(o=>!(q.d||[]).includes(o.i)).map(o=>`「${qG(o.i).n}」`+(o.buy?`（先買「${ITEMS[o.buy].name}」）`:'')).join('、');if(q.st===1)return `找到了，回去找「${qG(q.g).n}」`;return q.t==='find'?'還沒找到':'還沒找到'}
const qLeft=q=>q.until?Math.max(0,+q.until-Date.now()):0;
// v3.34：委託人頭上的驚嘆號（只有已經接到的委託；隱藏委託被觸發之後才會有）、委託人現在在哪
function qRdy(q){if(q.t==='want'){if(q.mode==='mush')return PKP.bHas(q.m);if(q.mode==='riddle'||q.mode==='doll'&&!q.bought)return false;const b=(DB.game&&DB.game.bag)||{};return (q.need||[]).every(([id,n])=>(b[id]||0)>=n)}return q.st===1}
setInterval(()=>{if(document.hidden)return;document.querySelectorAll('.walker,.mguest').forEach(el=>{if(el._gi!=null)qMark(el,el._gi)});qQuick()},1500);
// v3.36：小島右上、家裡下排的委託板快捷按鈕（不用每次回島民中心）；數字＝進行中的委託，綠色＝有可以交差的
function qQuick(){const ok=!!(DB.me&&myHouse()&&DB.game),L=ok&&DB.game.qd&&DB.game.qd.d===todayTW()?qD().L:[],r=L.some(qRdy);
  {const bA=$('#bagA');if(bA)bA.style.display=ok?'':'none'}
  [['#qbI','#qbIn'],['#qbH','#qbHn'],['.fqb','.fqb .badge']].forEach(([b,n])=>{const B=$(b),N=$(n);if(!B)return;B.style.display=ok?'':'none';N.textContent=L.length||'';N.style.display=L.length?'':'none';N.classList.toggle('qok',r)})}
function qMark(el,gi){if(el)el._gi=gi;if(!el||!DB.me||!DB.game||!DB.game.qd||DB.game.qd.d!==todayTW())return;const L=qD().L.filter(q=>q.g===gi),T=qD().L.some(q=>qTgOf(q).includes(gi)),c=L.length||T?'qmark noic'+(L.some(qRdy)?' rdy':''):'',o=el.querySelector('.qmark');if(o&&o.className===c)return;if(o)o.remove();if(!c)return;
  const m=document.createElement('span');m.className=c;m.textContent='!';el.appendChild(m)}
// 這位旅客身上有沒有委託的事（發委託的、要找的、要收禮的）
const qBiz=gi=>qToday().some(q=>q.g===gi||q.t==='find'&&!q.st&&q.tg===gi||qTgOf(q).includes(gi));
function qHideT(g){if(!DB.game||!DB.game.qd||DB.game.qd.d!==todayTW())return false;const L=qD().L;return L.some(q=>q.t==='find'&&q.st===0&&q.tg===g.i)&&!L.some(q=>q.g===g.i)}
function qGiverFirst(L){if(!DB.game||!DB.game.qd||DB.game.qd.d!==todayTW())return L;const S=new Set(qD().L.map(q=>q.g));return L.filter(g=>S.has(g.i)).concat(L.filter(g=>!S.has(g.i)))}
function qWhere(gi){const P=guestPlan();for(const k in P.inn){if((P.inn[k]||[]).some(g=>g.i===gi)){const id=k.replace('#3',''),h=house(id);if(h)return `${h.name}的${innName(h,k.endsWith('#3')?1:0)}`}}
  for(const k in P.visit){if(P.visit[k]&&P.visit[k].i===gi){const h=house(k);if(h)return `${h.name}（${flName(h,1)}）`}}return '毛毛公園'}
// ---------- 畫面上：迷路的旅客、偽裝成玩具的失物（只有自己看得到） ----------
function questDraw(st,h,fl,FL){if(!DB.me||!DB.game||!DB.game.qd||DB.game.qd.d!==todayTW())return;
  const XH=houseRaw(h.id)||h,XG=(typeof xtHere==='function'&&xtHere(XH,fl===2&&F2&&F2.b?3:fl))?xtG(XH,fl===2&&F2&&F2.b?3:fl,()=>xtGeo(XH)):null;
  const isMH=!!(window.MH&&MH.on(XH));qD().L.filter(q=>q.st===0&&q.loc&&q.loc.hid===h.id&&(+q.loc.fl||1)===fl&&!(isMH&&q.t==='lost')).forEach(q=>{let x=FL.x0+q.loc.x*(FL.x1-FL.x0);const y=FL.y0+q.loc.y*(FL.y1-FL.y0);
    if(XG&&y>XG.yb-XG.h&&y<XG.yb+60&&Math.abs(x-XG.cx)<XG.w/2+50){const L=XG.cx-XG.w/2-60,R=XG.cx+XG.w/2+60;x=(L>FL.x0+20&&(x<XG.cx||R>FL.x1-20))?L:Math.min(R,FL.x1-20)}
    if(q.t==='find'){const g=qG(q.tg),el=walker(st,g.img,x,y,(fl===2?250:220)*(g.sc||1),'',()=>qFound(q,el));el.classList.add('f2x','qnpc');setTimeout(()=>{if(el.isConnected)sayOn(el,qPick(['這裡是……哪一戶人家？','手機沒訊號，地圖也開不了','剛剛好像走錯路了','我在等人，好像約錯地方了']))},900)}
    else{const el=document.createElement('button');el.className='toy f2x qlost';el.innerHTML=`<span class="ii toyi"><img src="${qLImg(q)}" alt=""></span>`;el.setAttribute('aria-label','玩具');el.style.setProperty('--sz',.8);
      Object.assign(el.style,hp(x,y),{zIndex:Math.round(y)+2});el.onclick=e=>{e.stopPropagation();qFound(q,el)};st.appendChild(el)}})}
function qFound(q,el){if(!needMe())return;const D=qD(),x=D.L.find(y=>y.id===q.id);if(!x||x.st!==0)return;x.st=1;save();sfx('ssr');
  if(q.t==='find'){sayOn(el,qWaiting(q));setTimeout(()=>{el.classList.add('qbye');setTimeout(()=>el.remove(),600)},1400);toast(`找到「${qG(q.tg).n}」了，回去跟「${qG(q.g).n}」說一聲吧`)}
  else{el.remove();openModal(`<div style="text-align:center"><img src="${qLImg(q)}" alt="" style="width:110px"><h3>咦？這不是這家的東西……</h3><p class="lead">是「${esc(qG(q.g).n)}」忘在這裡的${esc(qLName(q))}<br>拿去還給他吧</p></div><div class="row2"><button data-close class="primary">收好了</button></div>`)}}
// 發委託的旅客：找到人／東西了，但他今天剛好不在島上任何地方 → 先去公園等（才找得到）
function questParkExtra(){if(!DB.game||!DB.game.qd||DB.game.qd.d!==todayTW())return [];const P=guestPlan(),here=new Set([].concat(...Object.values(P.inn),Object.values(P.visit),P.park).map(g=>g.i));
  return [...new Set([].concat(...qD().L.map(q=>[q.g].concat(qTgOf(q)))))].filter(i=>!here.has(i)).map(qG)}
// ---------- 點旅客：交委託／冒出隱藏委託 ----------
function questTalk(g,where,el){if(!DB.me||!myHouse())return false;const D=qD(),mine=D.L.filter(q=>q.g===g.i);
  const lt=D.L.find(q=>q.t==='find'&&q.st===0&&q.tg===g.i);if(lt){lt.st=1;save();sfx('ssr');sayOn(el,qWaiting(lt));toast(`找到「${g.n}」了，回去跟「${qG(lt.g).n}」說一聲吧`);return true}
  const rq=D.L.find(q=>q.t==='run'&&q.st===0&&qTgOf(q).includes(g.i));if(rq){qRunGive(rq,g,el);return true}
  const ready=mine.find(q=>q.st===1);if(ready){qDone(ready,el);return true}
  // v9.88（島主：同一個人兩個委託）：做好的先交；都還沒好就一張一張看
  const show=i=>{const q=mine[i];q.t==='want'?qGive(q,el):qCard(q);if(mine.length<2)return;const R=[...$('#sheet').querySelectorAll('.row2')].pop();if(!R)return;const d=document.createElement('div');d.className='row2';d.innerHTML=`<button id="qNx">看他的另一個委託（${i+1}／${mine.length}）</button>`;R.before(d);d.firstElementChild.onclick=()=>show((i+1)%mine.length)};
  if(mine.length){sfx('tap');show(Math.max(0,mine.findIndex(qRdy)));return true}   // v9.81：島主 12/21：點有委託的旅客先跳出委託卡（有劇情），不直接冒提示
  if(!qCool()&&D.L.filter(q=>q.src==='h').length<Q_HID_MAX&&D.L.length<Q_ALL_MAX&&Date.now()-(+D.ht||0)>Q_HID_GAP&&Math.random()<Q_HID_P&&!qBusy().has(g.i)){const q=qNew('h',g.i);if(!q)return false;D.L.push(q);D.mh++;D.ht=Date.now();save();sfx('tap');qCard(q,true);return true}
  return false}
function qCard(q,fresh){const A=qG(q.g),lf=qLeft(q);openModal(`<div class="qcard"><img class="qnpc" src="${A.img}" alt=""><div class="mqbub">${esc(qText(q))}</div></div>
  <div class="qwant"><img src="${qPic(q)}" alt="">${q.t==='want'&&q.need&&q.need.length>1?q.need.slice(1).map(([id])=>`<img src="${ITEMS[id].img||`assets/item/${id}.webp`}" alt="">`).join(''):q.mode==='mush'?Object.keys(q.m).slice(1).map(c=>`<img src="${PKP.muImg(c)}" alt="">`).join(''):''}</div>
  ${lf?`<p class="lead qtime">⏰ ${Math.ceil(lf/HOUR)} 小時內要喔！</p>`:''}<p class="lead" style="text-align:center">${fresh?`「${esc(A.n)}」的委託收進委託板了`:esc(qState(q))}</p>${q.st===0?`<p class="lead" style="text-align:center">${qTgWhere(q)}</p>`:''}
  ${q.mode==='doll'&&!qRdy(q)?`<div class="row2"><button id="qDoll">毛毛商店・買${esc(ITEMS[q.need[0][0]].name)} 🪙${uPrice(q.need[0][0])}</button></div>`:''}
  ${!q.st&&q.item&&!bag()[q.item]?'<div class="row2"><button id="qShop">去毛毛商店買零食</button></div>':''}
  ${qParkBtn(q)}
  ${!fresh&&q.st===0&&(q.loc||q.pk||q.t==='run'||q.hid||q.cry)?`<div class="row2">${q.loc?'<button id="qhint">🔍 給我一點提示</button>':''}<button id="qquit">放棄這個委託</button></div>`:''}
  <div class="row2"><button data-close class="primary">${fresh?'交給我吧！':'好'}</button></div>`);
  if($('#qDoll'))$('#qDoll').onclick=()=>{
    if(!qD().L.includes(q)||qRdy(q))return closeModal();
    const id=q.need[0][0];if(uSell(id,false)&&uBuy(id))qCard(q);
  };
  qParkGo();if($('#qShop'))$('#qShop').onclick=()=>shopSheet('treat');
  // v3.45：找人／找失物卡關時可以問大概在哪一家（v3.47 起不用等 1 小時）；也可以放棄
  const hb=$('#qhint');if(hb)hb.onclick=()=>{let h=house(q.loc.hid);if(!h){q.loc=qLoc();save();h=q.loc&&house(q.loc.hid)}if(!h)return toast('想不起來掉在哪了……');
    const where=isParkH(h)?'毛毛公園':window.MH&&MH.on(houseRaw(h.id)||h)?(q.loc.sn?`「${h.name}」的${q.loc.sn}`:q.t==='find'?`「${h.name}」的${flName(h,+q.loc.fl===2?2:1)}`:`「${h.name}」家裡`):`「${h.name}」的${flName(h,+q.loc.fl===2?2:1)}`;
    $('#sheet').querySelector('.mqbub').textContent=q.t==='find'?`我記得他最後是在 ${where} 附近……`:`我記得好像是忘在 ${where}${q.loc.sp?'，'+q.loc.sp:''}……`};
  qQuit(q)}
function qQuit(q){const A=qG(q.g),qb=$('#qquit');if(qb)qb.onclick=()=>{const S=$('#sheet');if(S.querySelector('.cfm'))return;const d=document.createElement('div');d.className='cfm';
    d.innerHTML=`<div class="cfmbox"><b>要放棄「${esc(A.n)}」的委託嗎？</b><p>放棄不會扣東西，也不會拿到謝禮</p><div class="row2"><button id="cfk">再找找看</button><button class="primary" id="cfx">放棄</button></div></div>`;S.appendChild(d);
    d.querySelector('#cfk').onclick=()=>d.remove();d.querySelector('#cfx').onclick=()=>{const D=qD();D.L=D.L.filter(x=>x.id!==q.id);save();closeModal();toast('已經放棄這個委託了')}}}
// 想要東西：從背包挑（猜謎的要猜對；其他的要湊齊）
function qGive(q,el){const A=qG(q.g),b=bag();if(q.mode==='doll'&&!qRdy(q))return qCard(q);
  if(q.mode==='riddle'){const L=Object.entries(b).filter(([id,n])=>n>0&&ITEMS[id]&&ITEMS[id].kind==='toy');
    openModal(`<div class="qcard"><img class="qnpc" src="${A.img}" alt=""><div class="mqbub">${esc(qText(q))}</div></div>
      ${L.length?`<p class="lead">從背包挑一個給他：</p><div class="shopgrid">${L.map(([id,n])=>`<button class="si pick" data-qg="${id}">${itemIcon(id,'big')}<div class="sn">${esc(ITEMS[id].name)}</div><div class="sf">×${n}</div></button>`).join('')}</div>`:'<div class="locked">背包裡沒有玩具，去商店買或把家裡的收回背包</div>'}
      <div class="row2"><button data-close>再想想</button></div>`);
    $('#sheet').querySelectorAll('[data-qg]').forEach(x=>x.onclick=()=>{const id=x.dataset.qg,it=ITEMS[id];if((it.cat||'toy')!==q.cat||!it.name.includes(q.ch)){closeModal();sayOn(el,qPick(['不是這個……','嗯，好像不太對','我記得不是長這樣']));sfx('tap');return}
      bagAdd(id,-1);q.rw=Math.max(100,Math.round((it.price||60)*1.5)*(q.until?1.3:1));closeModal();qDone(q,el)});return}
  const ok=qRdy(q),mu=q.mode==='mush'?PKP.basket():null,rt=mu&&PKP.rotten(mu);
  openModal(`<div class="qcard"><img class="qnpc" src="${A.img}" alt=""><div class="mqbub">${esc(qText(q))}</div></div>
    <div class="plist">${mu?Object.keys(q.m).map(c=>`<div class="frow"><span><img src="${PKP.muImg(c)}" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:middle"> ${PKP.muName(c)} × ${q.m[c]}</span><b>${!rt&&(+mu.m[c]||0)>=q.m[c]?'✓':`籃子 ${rt?0:+mu.m[c]||0}`}</b></div>`).join(''):q.need.map(([id,n])=>`<div class="frow"><span>${itemIcon(id)} ${esc(ITEMS[id].name)} × ${n}</span><b>${(b[id]||0)>=n?'✓':`背包 ${b[id]||0}`}</b></div>`).join('')}</div>
    ${qLeft(q)?`<p class="lead qtime">⏰ 還剩 ${Math.ceil(qLeft(q)/HOUR)} 小時</p>`:''}
    ${rt?'<p class="lead">籃子裡的菇爛掉了，去蘑菇林點籃子倒掉再重新採</p>':''}${ok?'':qParkBtn(q)}
    ${q.pk?`<div class="row2"><button id="qquit">放棄這個委託</button></div>`:''}<div class="row2"><button data-close>再等等</button><button class="primary" id="qgv" ${ok?'':'disabled'}>交給他</button></div>`);
  qParkGo();qQuit(q);if(ok)$('#qgv').onclick=()=>{if(!qD().L.includes(q)||!qRdy(q))return closeModal();if(q.mode==='mush')Object.keys(q.m).forEach(c=>PKP.bTake(c,q.m[c]));else q.need.forEach(([id,n])=>bagAdd(id,-n));closeModal();qDone(q,el)}}
function qDone(q,el){const D=qD(),g=DB.game;if(!D.L.includes(q))return;D.L=D.L.filter(x=>x.id!==q.id);D.done=(D.done||0)+1;qCool();g.qc.sr=(+g.qc.sr||0)+1;if(g.qc.sr>=(+g.qc.th||10)){g.qc={sr:0,th:8+Math.floor(Math.random()*5),until:Date.now()+(2+Math.random()*2)*HOUR}}
  g.help=(+g.help||0)+1;const wk=wkTW();if(!g.hw||g.hw.wk!==wk)g.hw={wk,n:0,pwk:g.hw&&g.hw.wk||'',pn:g.hw&&+g.hw.n||0};g.hw.n++;
  g.gf=g.gf&&typeof g.gf==='object'?g.gf:{};g.gf[q.g]=(+g.gf[q.g]||0)+1;const lv=Q_LV.filter(t=>g.gf[q.g]>=t).length;g.gfl=g.gfl&&typeof g.gfl==='object'?g.gfl:{};
  const up=lv>(+g.gfl[q.g]||0)?lv:0;if(up)g.gfl[q.g]=lv;
  const rw=+q.rw||100,r=el&&el.getBoundingClientRect?el.getBoundingClientRect():null;grant(10,rw,r?{x:r.left+r.width/2,y:r.top}:null);qFill();save();
  if(el)sayOn(el,qPick(['真的幫了大忙，謝謝。','謝謝你，改天請你吃飯。','還好有你在。']));
  const A=qG(q.g),gift=up?qGift(q.g,up):'',dry=!up&&Math.random()<.2?(bagAdd(DRY_ID,1),`<div class="qgift">${itemIcon(DRY_ID,'big')}<p>「${esc(A.n)}」還多送你 1 罐${esc(ITEMS[DRY_ID].name)}<br><small>放進背包了</small></p></div>`):'';
  const report=qReport(q),answer=qAnswer(q);
  setTimeout(()=>{openModal(`${report?`<p class="lead">我：「${esc(report)}」</p>`:''}
    <div class="qcard"><img class="qnpc" src="${A.img}" alt=""><div class="mqbub">${esc(answer)}</div></div>
    <p class="lead" style="text-align:center">謝禮 🪙${rw}・${esc(A.n)}的好感 💗 ${qHearts(q.g)}</p>${gift}${dry}
    <div class="row2">${D.L.some(x=>x.g===q.g&&qRdy(x))?'<button class="primary" id="qMore">收下謝禮，再交下一個</button>':'<button data-close class="primary">收下謝禮</button>'}</div>`);
    const b=$('#qMore');if(b)b.onclick=()=>{closeModal();questTalk(A,'',el)}},500)}
function qHearts(gi){const n=+((DB.game.gf||{})[gi])||0,lv=Q_LV.filter(t=>n>=t).length;return '♥'.repeat(lv)+(lv<5?'<span class="qh0">'+'♡'.repeat(5-lv)+'</span>':'')}
// 好感升級的謝禮：1 明信片、2 小禮物、3 感謝狀、4 🪙1000、5 旅客公仔
function qGift(gi,lv){const A=qG(gi);let id='',txt='';
  if(lv===1){id=qPcPick();txt='寄給你一張旅行明信片'}
  else if(lv===2){if(Math.random()<.5){bagAdd(DRY_ID,3);return `<div class="qgift"><b>💗 好感升到 ${lv} 級！</b>${itemIcon(DRY_ID,'big')}<p>「${esc(A.n)}」送你 3 罐${esc(ITEMS[DRY_ID].name)}<br><small>放進背包了，毛孩髒髒的時候可以用</small></p></div>`}const T=qBuyable('toy',150);id=qPick(T)[0];txt='送你一個小禮物'}
  else if(lv===3){id='qcert_'+gi;txt='頒給你一張感謝狀'}
  else if(lv===4){grant(0,1000);return `<div class="qgift"><b>💗 好感升到 ${lv} 級！</b><p>「${esc(A.n)}」偷偷塞給你一個紅包：🪙1000</p></div>`}
  else{id='qfig_'+gi;txt='送你一個自己的公仔！'}
  bagAdd(id,1);return `<div class="qgift"><b>💗 好感升到 ${lv} 級！</b>${itemIcon(id,'big')}<p>「${esc(A.n)}」${txt}：${esc((ITEMS[id]||{}).name||'')}<br><small>放進背包了，可以擺進展示間</small></p></div>`}
// ---------- 委託板 ----------
function questBoard(){if(!needMe())return;const D=qFill(),B=D.L.filter(q=>q.src==='b'),H=D.L.filter(q=>q.src==='h'),g=DB.game;
  const card=q=>`<button class="qrow" data-q="${q.id}"><img class="qa" src="${qG(q.g).img}" alt=""><span><b>${esc(qG(q.g).n)}</b><small>${esc(qText(q))}</small><i class="${q.st===1?'ok':''}">${esc(qState(q))}${qLeft(q)?`・⏰ 剩 ${Math.ceil(qLeft(q)/HOUR)} 小時`:''}</i><em class="qwh">${esc(qG(q.g).n)}現在在：${esc(qWhere(q.g))}</em>${qTgWhere(q)}</span><img class="qp" src="${qPic(q)}" alt=""></button>`;
  openModal(`<h3 class="mh3">📋 委託板</h3><p class="lead" style="text-align:center">順路幫個忙，完成後回去找委託人領謝禮。</p>
    ${B.length?B.map(card).join(''):'<div class="locked">板子上的委託都做完了～<br>去島上逛逛、跟旅客聊聊，說不定還有人需要幫忙</div>'}
    ${qCool()?`<p class="qnext">旅客們都跑去休息了，大約 ${Math.max(1,Math.ceil((qCool()-Date.now())/HOUR))} 小時後才會再貼新委託</p>`:(D.bq||[]).length?`<p class="qnext">下一張委託大約 ${Math.max(1,Math.ceil((Math.min(...D.bq)-Date.now())/60000))} 分鐘後貼上來</p>`:''}
    ${H.length?`<div class="dcsec">🙋 旅客私下拜託你的</div>${H.map(card).join('')}`:''}
    <div class="qfoot"><span>今天完成 <b>${D.done||0}</b> 件</span><span>熱心好厝邊累積 <b>${+g.help||0}</b> 件</span></div>
    <div class="row2"><button id="qbook">📖 旅客圖鑑</button><button data-close>關閉</button></div>`);
  $('#sheet').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const q=qD().L.find(x=>x.id===b.dataset.q);if(q)qCard(q)});$('#qbook').onclick=guestBook}
function guestBook(){const gf=DB.game.gf||{},n=Object.keys(gf).filter(k=>+gf[k]>0).length;
  const sec=(t,L)=>`<h4 class="gbh">${t}</h4><div class="gbook">${L.map(g=>{const c=+gf[g.i]||0;return `<div role="button" tabindex="0" data-profile="${g.i}" class="gb${c?'':' no'}"><img src="${g.img}" alt=""><b>${esc(g.n)}</b><small>${qHearts(g.i)}</small><small>${c?`幫過 ${c} 次`:'還不熟'}</small></div>`}).join('')}</div>`;
  openModal(`<h3 class="mh3">📖 旅客圖鑑</h3><p class="lead" style="text-align:center">幫過 ${RG.filter(g=>+gf[g.i]>0).length} / ${RG.length} 位・點頭像看個性和朋友圈</p>
    ${sec('🏡 旅客（住民宿、來家裡玩）',RG)}
    <div class="row2"><button id="gbb">← 委託板</button><button data-close>關閉</button></div>`);$('#gbb').onclick=questBoard;
  $('#sheet').querySelectorAll('[data-profile]').forEach(b=>{
    b.onclick=()=>guestProfile(qG(+b.dataset.profile));
    b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}};
  })}
// ---------- 謝禮、獎盃 ----------
Object.assign(ITEMS,{qpc_fireworks:{name:'煙火港灣明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_fireworks.webp',cat:'deco',honor:1,sz:.9},qpc_maple:{name:'楓葉山谷明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_maple.webp',cat:'deco',honor:1,sz:.9},qpc_lavender:{name:'薰衣草花田明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_lavender.webp',cat:'deco',honor:1,sz:.9},qpc_balloon:{name:'熱氣球峽谷明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_balloon.webp',cat:'deco',honor:1,sz:.9},qpc_nightmkt:{name:'燈籠夜市明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_nightmkt.webp',cat:'deco',honor:1,sz:.9},qpc_oasis:{name:'沙漠綠洲明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_oasis.webp',cat:'deco',honor:1,sz:.9},qpc_aurora:{name:'極光小屋明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_aurora.webp',cat:'deco',honor:1,sz:.9},qpc_windmill:{name:'鬱金香風車明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_windmill.webp',cat:'deco',honor:1,sz:.9},qpc_coral:{name:'珊瑚海底明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_coral.webp',cat:'deco',honor:1,sz:.9},qpc_paris:{name:'巴黎鐵塔明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_paris.webp',cat:'deco',honor:1,sz:.9},qpc_santorini:{name:'希臘藍頂明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_santorini.webp',cat:'deco',honor:1,sz:.9},qpc_london:{name:'倫敦大笨鐘明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_london.webp',cat:'deco',honor:1,sz:.9},qpc_pyramid:{name:'埃及金字塔明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_pyramid.webp',cat:'deco',honor:1,sz:.9},qpc_fuji:{name:'富士山櫻花明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_fuji.webp',cat:'deco',honor:1,sz:.9},qpc_venice:{name:'威尼斯水都明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_venice.webp',cat:'deco',honor:1,sz:.9},qpc_machu:{name:'天空之城明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_machu.webp',cat:'deco',honor:1,sz:.9},qpc_beach:{name:'海灘明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_beach.webp',cat:'deco',honor:1,sz:.9},qpc_snow:{name:'雪山明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_snow.webp',cat:'deco',honor:1,sz:.9},qpc_sakura:{name:'櫻花明信片',emo:'',kind:'toy',price:0,limited:1,img:'assets/quest/q_pc_sakura.webp',cat:'deco',honor:1,sz:.9},
  fert:{name:'肥料',emo:'',kind:'seed',price:50,img:'assets/quest/q_fert.webp'}});
GUESTS.forEach(g=>{ITEMS['qcert_'+g.i]={name:`${g.n}的感謝狀`,emo:'',kind:'toy',price:0,limited:1,img:['assets/quest/q_cert_wood.webp','assets/quest/q_cert_gold.webp','assets/quest/q_cert_pink.webp'][g.i%3],cat:'deco',honor:1,sz:.95};
  ITEMS['qfig_'+g.i]={name:`${g.n}公仔`,emo:'',kind:'toy',price:0,limited:1,img:g.img,cat:'deco',honor:1,sz:1}});
// 感謝狀上寫字（用畫布畫好存成圖）。v8.50：原本一開遊戲就幫全部 134 位畫（手機卡 1 秒多），改成第一次用到那張才畫
GUESTS.forEach(g=>{const it=ITEMS['qcert_'+g.i],src=it.img;let cur=src,go=0;Object.defineProperty(it,'img',{configurable:true,enumerable:true,get(){if(!go){go=1;const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);
  const W=c.width,H=c.height;x.textAlign='center';x.fillStyle='#fff';x.font=`900 ${Math.round(H*.1)}px sans-serif`;x.font=`900 ${Math.round(H*.075)}px sans-serif`;x.fillText('感謝狀',W/2,H*.405);x.fillStyle='#6b4226';x.font=`800 ${Math.round(H*.085)}px sans-serif`;x.fillText('熱心好厝邊',W/2,H*.58);x.font=`600 ${Math.round(H*.06)}px sans-serif`;x.fillText(g.n,W/2,H*.68);
  cur=c.toDataURL('image/webp',.9)}catch(e){}};im.src=src}return cur},set(v){cur=v;go=1}})});
// 熱心助人獎盃：每週一款造型（tro_tNN），金銀銅；id＝tw＋週一日期 yymmdd＋g/s/b（後端 troId_ 一樣）
const TRO_N=13,TRO_BASE='2026-11-23';
for(let w=-2;w<156;w++){const d=new Date(Date.parse(TRO_BASE+'T00:00:00Z')+w*7*86400e3),ymd=d.toISOString().slice(2,10).replace(/-/g,''),k=String(((w%TRO_N)+TRO_N)%TRO_N).padStart(2,'0');
  ['g','s','b'].forEach((c,i)=>{ITEMS['tw'+ymd+c]={name:`熱心好厝邊${['金','銀','銅'][i]}獎盃（${d.getUTCMonth()+1}/${d.getUTCDate()} 那週）`,emo:'',kind:'toy',price:0,limited:1,img:`assets/tro/tro_t${k}${c}.webp`,cat:'deco',honor:1,sz:1}})}
// 在房間地板上放旅客（一般家：來晃的那 1 隻；公園的旅客在 js/park2.js）
function renderGuestsOnFloor(f,h){const P=guestPlan(),L=(P.visit[h.id]?[P.visit[h.id]]:[]).filter(g=>!scamHide(g)&&!qHideT(g)),where='visit';
  // 位置：隨機挑點，但離其他旅客越遠越好（不會排成一排或擠在一起）
  const taken=L.slice(0,6).map(g=>GPOS[h.id+':'+g.i]).filter(Boolean);
  L.slice(0,6).forEach((g,i)=>{const key=h.id+':'+g.i;let P0=GPOS[key];
    if(!P0){let best=null,bd=-1;for(let t=0;t<24;t++){const q={x:FLOOR.x0+50+hash01(key+'x'+t)*(FLOOR.x1-FLOOR.x0-100),y:FLOOR.y0+50+hash01(key+'y'+t)*(FLOOR.y1-FLOOR.y0-80)};
        const d=taken.length?Math.min(...taken.map(o=>Math.hypot((o.x-q.x)*.8,o.y-q.y))):1;if(d>bd){bd=d;best=q}}P0=GPOS[key]=best;taken.push(best)}
    const el=walker(f,g.img,P0.x,P0.y,220*(g.sc||1),'',e=>guestTalk(g,where,e));qMark(el,g.i);el.classList.add('gnpc');el._key=key;el._rest=Date.now()+300+Math.random()*2500;qCryOn(el,g)})}
const GPOS={};
// v7.76：新島民偶爾走去摸醒著的毛孩（毛孩停下來咪咪眼，島民蹲下 rNN_pet2 左右摸）
function gPetH(el){const g=el._gi!=null?GUESTS[el._gi]:null,n=Date.now();if(!g||!g.r||!home||placing||n-(el._gp||0)<40000||Math.random()>.3)return false;
  const L=(home.pets||[]).filter(r=>hFree(r)&&n-(r.gpT||0)>45000&&Math.hypot(r.x-el._x,r.y-el._y)<520);if(!L.length)return false;el._gp=n;
  const r=L[Math.floor(Math.random()*L.length)],side=el._x<r.x?-1:1,tx=clamp(r.x+side*120*petScale(r.y),FLOOR.x0+30,FLOOR.x1-30),ty=clamp(r.y+2,FLOOR.y0+20,FLOOR.y1-10),d=Math.hypot(tx-el._x,ty-el._y),dur=Math.max(.3,d/55);
  hLock(r,dur*1000+5200);r.gpT=n;el._busy=1;el.style.zIndex=Math.round(Math.max(el._y,ty));el.classList.toggle('flip',tx<el._x);if(d>20)el.classList.add('walking');
  el.style.transition=`left ${dur}s linear,top ${dur}s linear`;Object.assign(el.style,hp(tx,ty));el._x=tx;el._y=ty;if(el._key)GPOS[el._key]={x:tx,y:ty};
  setTimeout(()=>{el.classList.remove('walking');el.style.zIndex=Math.round(ty+1);const im=el.querySelector(':scope>img');
    if(!home||!r.el||r.sleep||!el.isConnected){el._busy=0;el._rest=Date.now()+2000;return}
    setTimeout(()=>{el.classList.toggle('flip',side>0);r.facing=side;if(im)im.src=npcSrc(g.r,'pet2');el.classList.add('gpet');r.pz={k:'pet',u:performance.now()+4500};r.until=performance.now()+4600;hfz(r,'love');fx('💗',r.x,hTop(r));try{sfxPet(pet(r.id))}catch(e){}setTimeout(()=>{if(home&&r.el)fx('💗',r.x+20,hTop(r))},2200);
      setTimeout(()=>{el.classList.remove('gpet');if(im)im.src=g.img;el._busy=0;el._rest=Date.now()+2000+Math.random()*3000;r.soc=0;r.until=performance.now()+300},4500)},250)},dur*1000);return true}
// 旅客散步：每次只走附近一小段、慢慢走，走完會停一陣子
function guestWander(f){f.querySelectorAll('.gnpc').forEach(el=>{if(el._cry||el._busy||Date.now()<(el._rest||0))return;if(gPetH(el))return;
  const ang=Math.random()*Math.PI*2,dist=80+Math.random()*140,tx=clamp(el._x+Math.cos(ang)*dist,FLOOR.x0+40,FLOOR.x1-40),ty=clamp(el._y+Math.sin(ang)*dist*.6,FLOOR.y0+30,FLOOR.y1-20);
  const d=Math.hypot(tx-el._x,ty-el._y);if(d<40){el._rest=Date.now()+300;return}const dur=d/55;el._busy=1;el.style.zIndex=Math.round(Math.max(el._y,ty));el.classList.toggle('flip',tx<el._x);el.classList.add('walking');
  el.style.transition=`left ${dur}s linear,top ${dur}s linear`;Object.assign(el.style,hp(tx,ty));el._x=tx;el._y=ty;if(el._key)GPOS[el._key]={x:tx,y:ty};
  setTimeout(()=>{el._busy=0;el._rest=Date.now()+2000+Math.random()*4000;el.classList.remove('walking');el.style.zIndex=Math.round(ty)},dur*1000)})}
setInterval(()=>{const f=$('#floor');if(!f||!home||$('#home').classList.contains('hidden')||document.hidden)return;if(f.querySelector('.gnpc'))guestWander(f)},900);
// v4.96：新島民走路時換 4 張走路圖（每秒 6 張；一樓、民宿都一樣），停下來換回站姿
const RWPRE=new Set();
function resWalkTick(){document.querySelectorAll('.walker').forEach(el=>{const g=el._gi!=null?GUESTS[el._gi]:null;if(!g||!g.r)return;const im=el.querySelector(':scope>img');if(!im)return;
  if(!RWPRE.has(g.r)){RWPRE.add(g.r);for(let i=1;i<5;i++)new Image().src=npcSrc(g.r,'walk'+i)}
  if(el.classList.contains('walking')){if(el._h0==null){el._h0=el.style.height;el.style.height=`calc(${el._h0} * ${g.hw||1})`;el.classList.add('rwk')}el._wf=((el._wf||0)%4)+1;const u=npcSrc(g.r,'walk'+el._wf);if(im.getAttribute('src')!==u)im.src=u}
  else if(el._h0!=null){el.style.height=el._h0;el._h0=null;el.classList.remove('rwk');im.src=g.img}})}
setInterval(()=>{if(!document.hidden&&performance.now()-(FGT.h||0)>400)resWalkTick()},150);   // 家裡由 tick 一起換（對齊節拍），其他地方才用這個
