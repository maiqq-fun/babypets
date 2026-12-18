// Read-only view of existing pet.pf / pfT data. No points are awarded here.
function pfBoard(){
  const pairs=pfPairs(),homeId=DB.me.houseId;
  const mine=plPets().filter(p=>homeId&&p.houseId===homeId);
  const byFamily=x=>homeId&&(x.a.houseId===homeId||x.b.houseId===homeId);
  const petName=p=>esc(p.name),houseName=p=>esc(house(p.houseId)?.name||'');
  const pageSize=4;
  openModal(`<div class="friends">
    <h3><img class="plti" src="assets/mh/emo_hearts.webp" alt="">毛孩朋友圈</h3>
    ${PL_TABS('pf')}
    <select aria-label="查看誰的朋友" id="pfWho">
      ${mine.length?'<option value="mine">我家的毛孩</option>':''}
      ${mine.map((p,i)=>`<option value="${i}">${petName(p)}</option>`).join('')}
      <option value="all">全島毛孩</option>
    </select>
    <div id="pfList"></div>
    <small>在豪宅一起玩或去別人家遛遛，滿 ${PF_FR} 次成為好朋友。每對每天最多加 5 次。</small>
  </div>`);
  plTabBind();
  const who=$('#pfWho'),list=$('#pfList');
  let filter="";
  function show(page){
    const key=who.value,focus=mine[Number(key)];
    const matched=pairs.filter(x=>key==='all'||(key==='mine'?byFamily(x):x.a.id===focus?.id||x.b.id===focus?.id));
    const friends=matched.filter(x=>x.n>=PF_FR).length;
    const rows=matched.filter(x=>!filter||(x.n>=PF_FR)===(filter==='friends'));
    rows.sort((x,y)=>Number(x.n>=PF_FR)-Number(y.n>=PF_FR)||(x.n<PF_FR?y.n-x.n:y.t-x.t)||y.n-x.n);
    const pages=Math.ceil(rows.length/pageSize);
    list.innerHTML=`<div class="pfCounts"><button data-kind="friends" aria-pressed="${filter==='friends'}" ${friends?'':'disabled'}>好朋友 ${friends} 對</button>
      <button data-kind="growing" aria-pressed="${filter==='growing'}" ${matched.length>friends?'':'disabled'}>培養中 ${matched.length-friends} 對</button></div>`+
      (rows.length?rows.slice(page*pageSize,(page+1)*pageSize).map(({a,b,n,t})=>{
        if(focus?b.id===focus.id:key==='mine'&&a.houseId!==homeId)[a,b]=[b,a];
        const good=n>=PF_FR;
        return `<div class="pfPair">
          <div class="pfFaces">${plImg(a)}${plImg(b)}</div>
          <div class="pfNames"><b>${petName(a)}、${petName(b)}</b>
            <small>${houseName(a)}${a.houseId===b.houseId?'':' · '+houseName(b)}</small></div>
          <div class="pfScore"><b>${good?'好朋友':'差 '+(PF_FR-n)+' 次'}</b><small>一起玩 ${n} 次</small></div>
          ${good?(t?`<small class="pfDate">${pfAgo(t)}</small>`:''):`<progress max="${PF_FR}" value="${n}" aria-label="好友進度"></progress>`}
        </div>`
      }).join(''):'<p class="hint">還沒有一起玩的紀錄，帶毛孩去串門子吧！</p>')+
      (pages>1?`<div class="pfPages"><button ${page?'':'disabled'}>上一頁</button>${page+1} / ${pages}<button ${page+1>=pages?'disabled':''}>下一頁</button></div>`:'');
    list.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{
      filter=filter===b.dataset.kind?'':b.dataset.kind;
      show(0);
    });
    list.querySelectorAll('.pfPages button').forEach((b,i)=>b.onclick=()=>show(page+(i?1:-1)));
  }
  who.onchange=()=>{filter="";show(0)};
  show(0);
}
