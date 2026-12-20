// 只記 ID，屋名和毛孩名在開板時再讀。完成後保留回報文字。
function qHomes(){
  return DB.houses.filter(h=>h.id!==DB.me.houseId&&!isSpecialH(h)&&!isNpcId(h.id));
}
function qUnavailable(q){
  if(!q.hid||q.st)return false;
  if(!houseRaw(q.hid)||q.item&&!ITEMS[q.item])return true;
  if(q.t==='gift')return false;
  return pet(q.pid)?.houseId!==(q.t==='walk'?DB.me.houseId:q.hid)||
    (q.t==='walk'&&pet(q.friend)?.houseId!==q.hid);
}
function qNeighbor(t){
  const open=qD().L.filter(x=>x.hid&&!x.st);
  if(open.some(x=>x.t===t))return null;
  const homes=qHomes();
  if(t==='gift'){
    const h=qPick(homes.filter(h=>(h.gifts||[]).length<8));
    if(!h)return null;
    const item=qPick(['fish','cookie','cheese'].filter(k=>ITEMS[k]&&!ITEMS[k].off&&(bag()[k]||uPrice(k)<=DB.game.coins)));
    return item?{t,hid:h.id,item,rw:qRw()+uPrice(item)}:null;
  }
  const ids=new Set(homes.filter(h=>t!=='walk'||guestsOf(h.id).length<GUEST_MAX).map(h=>h.id));
  const p=qPick(DB.pets.filter(p=>ids.has(p.houseId)&&!open.some(x=>x.pid===p.id||x.friend===p.id)
    &&(t!=='feed'||treatsToday(p)<TREAT_MAX)&&!sleepState(p)&&!outAt(p.id)));
  if(!p)return null;
  const q={t,hid:p.houseId,pid:p.id,rw:qRw()};
  if(t==='walk'){
    const mine=qPick(petsOf(DB.me.houseId).filter(x=>!outAt(x.id)));
    if(!mine)return null;
    q.friend=p.id;q.pid=mine.id;
  }else if(t==='feed'){
    const food=qBuyable('treat',30).filter(([id,x])=>!x.mho&&uPrice(id)<=DB.game.coins);
    const fav=food.filter(([,x])=>x.fav?.includes(p.species));
    if(!food.length)return null;
    q.item=qPick(fav.length?fav:food)[0];q.rw+=uPrice(q.item);
  }
  return q;
}
function qNeighborText(q){
  if(q.st)return qReport(q);
  const h=house(q.hid).name,n=pet(q.pid)?.name,it=ITEMS[q.item]?.name;
  if(q.t==='feed')return `上次去「${h}」，${n}一直跟著我。幫我去毛毛商店買一份${it}餵牠好嗎？我付錢！`;
  if(q.t==='walk')return `我等等要去「${h}」找${pet(q.friend).name}玩，可以帶${n}去遛遛，讓牠們先玩嗎？`;
  if(q.t==='visit')return `上次去「${h}」，${n}睡得好熟。今天能替我去摸摸牠嗎？`;
  return `上次去「${h}」玩，大家好照顧我。能幫我送一份${it}到他們家嗎？我會補給你。`;
}
function qNeighborStep(q){
  const h=house(q.hid).name,n=pet(q.pid)?.name,it=ITEMS[q.item]?.name;
  if(q.t==='feed')return !q.bought||!bag()[q.item]?`毛毛商店 → 零食 → 買${it}（🪙${uPrice(q.item)}）`:`去「${h}」餵${n}吃${it}`;
  if(q.t==='walk')return `去「${h}」用遛遛帶${n}出門`;
  if(q.t==='visit')return `去「${h}」摸摸${n}`;
  return `到「${h}」用送禮送出${it}`;
}
function qWaiting(q){
  return `走錯了！跟${qG(q.g).n}說，我在「${house(q.loc.hid)?.name||'這裡'}」等他。`;
}
function qReport(q){
  if(q.report)return q.report;
  if(q.t==='find')return `找到${qG(q.tg).n}了，他說在「${house(q.loc.hid)?.name||'原地'}」等你！`;
  return '';
}
function qAnswer(q){
  switch(q.t){
    case 'walk':return '好的！我這就過去，一定提醒牠早點回家！';
    case 'find':return '難怪我等不到人！我這就去找他。';
    case 'feed':return '吃光啦？下次我再帶一份去！';
    case 'visit':return '那我就放心了，下次換我去陪牠。';
    case 'gift':case 'run':return '謝謝你幫我送到！';
    case 'lost':return `就是這個${qLName(q)}！謝謝你幫我找回來。`;
    default:return '就是這個，謝謝你。';
  }
}
function qPurchase(id){
  if(!DB.me||DB.game?.qd?.d!==todayTW())return;
  const q=qD().L.find(x=>x.t==='feed'&&!x.st&&x.item===id);
  if(q){q.bought=true;save();toast(qNeighborStep(q))}
}
// 操作當下鎖定委託，網路成功後只更新同一張，避免遲來的回應誤解新任務。
function qAction(t,hid,pid,item){
  const none=()=>{};
  if(!DB.me||DB.game?.qd?.d!==todayTW())return none;
  const who=DB.me.id,q=qD().L.find(x=>x.t===t&&!x.st&&x.hid===hid&&x.pid===pid&&x.item===item);
  if(!q||t==='feed'&&!q.bought)return none;
  const n=pet(pid)?.name,h=house(hid).name;
  const report=t==='walk'?`${n}已經先去「${h}」找${pet(q.friend).name}玩了。你再去找牠們，記得提醒${n}早點回家喔！`:
    t==='feed'?`${n}把${ITEMS[item].name}吃光了！`:t==='visit'?`摸到${n}了，牠好開心！`:`我把${ITEMS[item].name}送到「${h}」了！`;
  return ()=>{
    if(DB.me?.id!==who||DB.game?.qd?.d!==todayTW())return;
    const x=qD().L.find(x=>x.id===q.id);
    if(!x||x.st)return;
    x.st=1;x.report=report;
    if(t==='walk'){
      const day=dsAdd(todayTW(),1);
      if((jobsD().roster||[]).some(c=>c.petId===pid&&dsDiff(day,c.from)>=0&&dsDiff(day,c.from)<c.len)){
        x.report+='明天還要上班呢。';
        DB.game.qOutings=(DB.game.qOutings||[]).filter(o=>o.day>=todayTW()&&!(o.day===day&&o.pid===pid)).concat({pid,day});
      }
    }
    save();qQuick();toast(`完成了！回去找${qG(x.g).n}吧。`);
  };
}
function qAfterWalk(x){
  return DB.game.qOutings?.some(o=>o.pid===x.petId&&o.day===x.day);
}

// 偶遇不占委託欄，也不妨礙找人。只有請客會消耗金幣，每人每天限一次獎勵。
function qArgument(a,b){
  if(!DB.me||!myHouse()||DB.game.qPeace===todayTW()||Math.random()>=.18)return null;
  const busy=qBusy();
  if(busy.has(a.i)||busy.has(b.i))return null;
  const lines=qPick([
    ['你怎麼把我的位子坐走了？','你把包包擺了兩張椅子耶！','那你也不用坐在我的包包上吧！'],
    ['你說只吃一口的！','我真的只咬了一口啊！','可是我的可頌只剩一角！'],
    ['昨天半夜誰還在唱歌？','我在哄毛孩睡覺啊。','牠睡了，整間民宿都醒了！']
  ]);
  return {a,b,lines,day:todayTW(),who:DB.me.id};
}
function qListen(pair,finish){
  const {a,b,lines,day,who}=pair;
  const valid=()=>DB.me?.id===who&&day===todayTW()&&DB.game.qPeace!==day&&!pair.done;
  if(!valid()||qBusy().has(a.i)||qBusy().has(b.i)){finish();return false}
  const price=30;
  openModal(`<h3 class="mh3">好像吵起來了……</h3>
    ${lines.map((s,i)=>{const g=i===1?b:a;return `<div class="qcard"><img class="qnpc" src="${npcSrc(g.r,'angry')}" alt=""><div class="mqbub"><b>${esc(g.n)}</b><br>${esc(s)}</div></div>`}).join('')}
    <p class="lead">甜點會讓人心情好，吃個布丁，不要吵了！</p>
    <div class="row2"><button class="primary" id="qPudding" ${DB.game.coins>=price?'':'disabled'}>請兩人吃布丁 🪙${price}（經驗 +15）</button></div>
    <div class="row2"><button data-close id="qLeave">氣氛好尷尬，我還是先走好了</button></div>`);
  $('#qLeave').onclick=()=>{pair.done=true;finish()};
  $('#qPudding').onclick=()=>{
    if(!valid()||!(DB.game.coins>=price))return;
    pair.done=true;DB.game.qPeace=day;DB.game.coins-=price;finish();
    grant(15,0);save();updHud();
    openModal(`<h3 class="mh3">一人一個，和好啦！</h3><p class="lead">${esc(a.n)}：對不起，我剛才太大聲了。<br>${esc(b.n)}：我也有錯。來，焦糖多的給你。</p><div class="row2"><button data-close>一起吃吧！</button></div>`);
  };
  return true;
}
function qInnEncounter(st){
  const guests=[...st.querySelectorAll('.gnpc')].filter(e=>e._gi!=null);
  if(guests.length<2)return;
  const [a,b]=guests,pair=qArgument(qG(a._gi),qG(b._gi));
  if(!pair)return;
  const floor=f2Floor(),cx=(floor.x0+floor.x1)/2,cy=(floor.y0+floor.y1)/2;
  const reset=guests.slice(0,2).map((el,i)=>{
    const tap=el.onclick,img=el.querySelector('img'),src=img.src;
    el._x=cx+(i?110:-110);el._y=cy;el._rest=Infinity;
    Object.assign(el.style,hp(el._x,cy),{zIndex:Math.round(cy)});
    img.src=npcSrc(qG(el._gi).r,'angry');
    const badge=document.createElement('span');badge.className='snm';badge.textContent='💢';el.appendChild(badge);
    el.onclick=e=>{e.stopPropagation();if(!qListen(pair,finish))tap(e)};
    return ()=>{el.onclick=tap;el._rest=0;img.src=src;badge.remove()};
  });
  function finish(){reset.forEach(f=>f())}
}
