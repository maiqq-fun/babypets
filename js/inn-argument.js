// 毛很多｜民宿旅客吵架（v9.68，島主 12/21 定；企劃 docs/inn-argument/README.md）
// 直接在民宿現場演：沒點＝兩人面對面生氣小跳、沒聲音 → 點其中一人＝四句快速對話＋碎念 → 亂碼小聲吵＋下面跳小選單
// 送布丁＝先呆臉（worry）再燦笑（trouble）；悄悄離開＝只收選單，兩人繼續小聲吵，直到真的離開這間民宿
// 一間民宿只有一組（IA）；重畫民宿時照旅客編號重新綁上；離開、切背景、人物不見都會停聲音和計時器
const IA_PRICE=30,IA_XP=15;
const IA_TALK=['01_01_A','01_02_B','01_03_A','04_04_B'],IA_LOOP=['03_01_A','03_02_B','03_03_A','03_04_B','03_05_A','03_06_B'];
const IA_GIB=['#%&@！','＊@？！','&＄#＊！'],IA_VOL=.6,IA_LOW=.12;   // 亂碼吵架＝對話音量的 20%
const IA_BUF={},IA_RAW={},IA_LD={};let IA=null;
// 每日限制、餘額、當事人沒在忙：跟改版前一樣（qPeace 一天一次、機率 18%）
function qArgument(a,b){
  if(!DB.me||!myHouse()||DB.game.qPeace===todayTW()||Math.random()>=.18)return null;
  const busy=qBusy();
  if(busy.has(a.i)||busy.has(b.i))return null;
  const lines=qPick([
    ['你昨晚打呼打到床都在震！','我哪有打呼！','我錄了，要聽嗎？','你沒傳群組吧？！'],
    ['你怎麼把我的位子坐走了？','你把包包擺了兩張椅子耶！','那你也不用坐在我的包包上吧！','我以為那是坐墊啊！'],
    ['你說只吃一口的！','我真的只咬了一口啊！','可是我的可頌只剩一角！','那一口……比較大嘛！'],
    ['昨天半夜誰還在唱歌？','我在哄毛孩睡覺啊。','牠睡了，整間民宿都醒了！','那你也跟著打拍子啊！']
  ]);
  return {a,b,lines,day:todayTW(),who:DB.me.id};
}
// ---- 聲音：用到才下載、只留一個在播，換句先淡出 ----
function iaFetch(n){if(IA_BUF[n]||IA_RAW[n]||IA_LD[n])return;IA_LD[n]=1;fetch(`assets/sfx/murmur/${n}.mp3`).then(r=>r.ok?r.arrayBuffer():null).then(b=>{IA_LD[n]=0;if(b){IA_RAW[n]=b;iaDecode(n)}}).catch(()=>{IA_LD[n]=0})}
function iaDecode(n){if(!actx||IA_BUF[n]||!IA_RAW[n])return;const b=IA_RAW[n];delete IA_RAW[n];try{actx.decodeAudioData(b,d=>{IA_BUF[n]=d},()=>{})}catch(e){}}
function iaHush(){const o=IA&&IA.snd;if(!o)return;IA.snd=null;try{const t=actx.currentTime;o.g.gain.cancelScheduledValues(t);o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+.06);o.s.stop(t+.08)}catch(e){try{o.s.stop()}catch(x){}}}
function iaPlay(n,vol){
  iaHush();
  if(!IA||!sndOn||document.hidden||!actx)return;
  if(!IA_BUF[n]){iaDecode(n);iaFetch(n);return}
  if(actx.state!=='running'){try{actx.resume()}catch(e){}return}
  try{const s=actx.createBufferSource(),g=actx.createGain();s.buffer=IA_BUF[n];g.gain.value=vol;s.connect(g).connect(actx.destination);s.start();const o={s,g};IA.snd=o;s.onended=()=>{try{s.disconnect();g.disconnect()}catch(e){}if(IA&&IA.snd===o)IA.snd=null}}catch(e){}
}
// ---- 畫面 ----
function iaSay(el,t){
  if(!IA)return;IA.els.forEach(x=>x&&x.querySelectorAll('.qasay').forEach(b=>b.remove()));
  if(!el||!el.isConnected||t==null)return;
  const b=document.createElement('div');b.className='say qasay';b.textContent=t;el.appendChild(b);
  const r=b.getBoundingClientRect(),m=6;let dx=0;   // 泡泡不要超出螢幕左右
  if(r.left<m)dx=m-r.left;else if(r.right>innerWidth-m)dx=innerWidth-m-r.right;
  if(dx)b.style.transform=`translateX(calc(-50% + ${Math.round(dx)}px))`;
}
function iaLook(el,i){
  const g=i?IA.b:IA.a,img=el.querySelector(':scope>img');if(!img)return;
  const f=IA.face||'angry';img.src=f==='stand'?el._iaSrc:npcSrc(g.r,f);
  el.classList.toggle('qarg',IA.ph!=='peace');el.classList.toggle('qb',!!i);
  el.classList.toggle('flip',IA.ph==='peace'?false:!!i);   // 面對面：右邊那位翻過來
  let mad=el.querySelector('.qamad');
  if(IA.ph!=='peace'&&!mad){mad=document.createElement('img');mad.className='qamad';mad.src='assets/mh/emo_mad.webp';mad.alt='';el.appendChild(mad)}
  if(IA.ph==='peace'&&mad)mad.remove();
}
function iaBindEl(el,i){
  el._arg=1;el._rest=Infinity;el._iaTap=el._iaTap||el.onclick;el._iaSrc=el._iaSrc||el.querySelector(':scope>img')?.getAttribute('src');
  el.onclick=e=>{e.stopPropagation();iaTap(el)};IA.els[i]=el;iaLook(el,i);
}
function iaUnbind(el){
  if(!el)return;el.querySelectorAll('.qasay,.qamad,.qapud').forEach(x=>x.remove());el.classList.remove('qarg','qb','flip');
  const img=el.querySelector(':scope>img');if(img&&el._iaSrc)img.src=el._iaSrc;if(el._iaTap)el.onclick=el._iaTap;
  el._arg=0;el._rest=Date.now()+600;delete el._iaTap;delete el._iaSrc;
}
// renderF2 每次重畫都會叫：已經有吵架就重新綁到新畫的兩人身上，沒有才擲骰（擺東西時不開新的）
function qInnEncounter(st){
  const v=st.closest('.centerv'),guests=[...st.querySelectorAll('.gnpc')].filter(e=>e._gi!=null);
  if(IA&&IA.v===v){
    const ea=guests.find(e=>e._gi===IA.a.i),eb=guests.find(e=>e._gi===IA.b.i);
    if(!ea||!eb||!iaValid())return iaEnd();
    iaBindEl(ea,0);iaBindEl(eb,1);iaShow();return;
  }
  if(IA)iaEnd();
  if(F2.placing||guests.length<2||guests.some(el=>el._cry))return;
  const [a,b]=guests,pair=qArgument(qG(a._gi),qG(b._gi));
  if(!pair)return;
  IA=Object.assign(pair,{v,st,els:[],ph:'idle',i:0,t:0,snd:null,menu:false,paid:false});
  const FL=f2Floor(),cx=(FL.x0+FL.x1)/2,cy=(FL.y0+FL.y1)/2;
  [a,b].forEach((el,i)=>{el._x=cx+(i?110:-110);el._y=cy;el.style.transition='none';Object.assign(el.style,hp(el._x,cy),{zIndex:Math.round(cy)});if(el._key)GPOS[el._key]={x:el._x,y:cy};iaBindEl(el,i)});
  IA_TALK.forEach(iaFetch);   // 只先抓四句對話（約 90KB），亂碼碎念點了才抓
  iaWatch.observe(document.body,{childList:true});
}
function iaValid(){return !!(IA&&IA.v.isConnected&&DB.me?.id===IA.who&&IA.day===todayTW()&&DB.game.qPeace!==IA.day)}
function iaLive(){return IA&&IA.els.length===2&&IA.els.every(e=>e&&e.isConnected)}
function iaTap(el){
  if(!IA)return;
  if(IA.ph==='peace')return;
  if(!iaValid()||qBusy().has(IA.a.i)||qBusy().has(IA.b.i)){const tap=el._iaTap;iaEnd();return tap&&tap({stopPropagation(){}})}
  if(IA.ph==='idle'){IA.ph='talk';IA.i=0;IA_LOOP.forEach(iaFetch);iaStep();return}
  if(IA.ph==='gib'&&!IA.menu){IA.menu=true;iaMenu()}   // 悄悄離開後再點，選單再出來（不會自己跳）
}
// 一次只排一個計時器（IA.t）：說話 1.4 秒一句，亂碼 0.72 秒換人
function iaStep(){
  clearTimeout(IA.t);IA.t=0;
  if(!iaValid()||!iaLive())return iaEnd();
  if(document.hidden)return;
  if(IA.ph==='talk'){
    if(IA.i>=4){IA.ph='gib';IA.i=0;IA.menu=true;iaMenu();return iaStep()}
    const k=IA.i%2;iaSay(IA.els[k],IA.lines[IA.i]);iaPlay(IA_TALK[IA.i],IA_VOL);IA.i++;IA.t=setTimeout(iaStep,1400);return;
  }
  if(IA.ph==='gib'){
    const k=IA.i%2;iaSay(IA.els[k],IA_GIB[IA.i%3]);iaPlay(IA_LOOP[IA.i%6],IA_LOW);IA.i++;IA.t=setTimeout(iaStep,720);
  }
}
function iaShow(){if(IA&&IA.menu&&IA.ph==='gib'&&!IA.v.querySelector('.qamenu'))iaMenu()}
function iaMenu(){
  if(!IA)return;IA.v.querySelectorAll('.qamenu').forEach(x=>x.remove());
  const ok=DB.game.coins>=IA_PRICE,m=document.createElement('div');m.className='qamenu';
  m.innerHTML=`<div class="qaq">該怎麼辦？該勸架嗎？</div>
    <button class="primary qapb" data-qa="pud" ${ok?'':'disabled'}><img src="assets/item/pudding.webp" alt=""><span><b>請你們吃布丁</b><small>吃甜點會心情好喲！</small></span><em>${IA_PRICE} 金幣・經驗 +${IA_XP}</em></button>
    ${ok?'':'<div class="qano">金幣不夠買布丁……</div>'}
    <button class="qalb" data-qa="leave">算了好尷尬⋯ 悄悄離開</button>`;
  m.onclick=e=>{e.stopPropagation();const b=e.target.closest('[data-qa]');if(!b||b.disabled)return;if(b.dataset.qa==='leave')iaLeave();else iaPudding()};
  IA.v.appendChild(m);
}
function iaLeave(){if(!IA)return;IA.menu=false;IA.v.querySelectorAll('.qamenu').forEach(x=>x.remove())}
function iaPudding(){
  if(!IA||IA.paid||IA.ph!=='gib')return;   // 連點只結算一次
  if(!iaValid()||!iaLive())return iaEnd();
  if(!(DB.game.coins>=IA_PRICE))return iaMenu();   // 餘額不足：按鈕變灰，還是可以悄悄離開
  IA.paid=true;DB.game.qPeace=IA.day;DB.game.coins-=IA_PRICE;
  grant(IA_XP,0);save();updHud();
  clearTimeout(IA.t);iaHush();IA.v.querySelectorAll('.qamenu').forEach(x=>x.remove());IA.menu=false;
  const P=IA;P.ph='peace';P.face='worry';
  P.els.forEach((el,i)=>{iaSay(el,null);iaLook(el,i);const p=document.createElement('img');p.className='qapud';p.src='assets/item/pudding.webp';p.alt='';el.appendChild(p)});
  P.t=setTimeout(()=>{   // 呆 0.8 秒 → 看到布丁笑開
    if(IA!==P||!iaLive())return;
    P.face='trouble';P.els.forEach((el,i)=>{iaLook(el,i);el.classList.remove('qhop');void el.offsetWidth;el.classList.add('qhop');
      const hrt=document.createElement('img');hrt.className='qaheart';hrt.src='assets/mh/emo_hearts.webp';hrt.alt='';el.appendChild(hrt)});
    iaSay(P.els[0],'對不起，我剛才太大聲了。');
    P.t=setTimeout(()=>{if(IA!==P||!iaLive())return;iaSay(P.els[1],'我也有錯，一起吃吧！');
      P.t=setTimeout(()=>{if(IA===P)iaEnd()},1800)},1300);
  },800);
}
function iaEnd(){
  const P=IA;if(!P)return;IA=null;clearTimeout(P.t);
  const o=P.snd;P.snd=null;if(o)try{o.s.stop()}catch(e){}
  iaWatch.disconnect();
  P.v.querySelectorAll('.qamenu').forEach(x=>x.remove());
  P.els.forEach(el=>{if(el){el.classList.remove('qhop');el.querySelectorAll('.qaheart').forEach(x=>x.remove());iaUnbind(el)}});
}
// 真的離開民宿（畫面被拿掉）就收掉；切到背景停聲音，回來只接著演還有效的
const iaWatch=new MutationObserver(()=>{if(IA&&!IA.v.isConnected)iaEnd()});
document.addEventListener('visibilitychange',()=>{
  if(!IA)return;
  if(document.hidden){clearTimeout(IA.t);IA.t=0;iaHush();return}
  if(!iaValid()||!iaLive())return iaEnd();
  if(IA.ph==='talk'||IA.ph==='gib')iaStep();
  else if(IA.ph==='peace')iaEnd();
});
// 豪宅訪客聊天變吵架（mansion.js gChatStart）還是用原本的視窗；島主還沒決定要不要也改成現場演
function qListen(pair,finish){
  const {a,b,lines,day,who}=pair;
  const valid=()=>DB.me?.id===who&&day===todayTW()&&DB.game.qPeace!==day&&!pair.done;
  if(!valid()||qBusy().has(a.i)||qBusy().has(b.i)){finish();return false}
  openModal(`<h3 class="mh3">好像吵起來了……</h3>
    ${lines.map((s,i)=>{const g=i%2?b:a;return `<div class="qcard"><img class="qnpc" src="${npcSrc(g.r,'angry')}" alt=""><div class="mqbub"><b>${esc(g.n)}</b><br>${esc(s)}</div></div>`}).join('')}
    <p class="lead">甜點會讓人心情好，吃個布丁，不要吵了！</p>
    <div class="row2"><button class="primary" id="qPudding" ${DB.game.coins>=IA_PRICE?'':'disabled'}>請兩人吃布丁 🪙${IA_PRICE}（經驗 +${IA_XP}）</button></div>
    <div class="row2"><button data-close id="qLeave">氣氛好尷尬，我還是先走好了</button></div>`);
  $('#qLeave').onclick=()=>{pair.done=true;finish()};
  $('#qPudding').onclick=()=>{
    if(!valid()||!(DB.game.coins>=IA_PRICE))return;
    pair.done=true;DB.game.qPeace=day;DB.game.coins-=IA_PRICE;finish();
    grant(IA_XP,0);save();updHud();
    openModal(`<h3 class="mh3">一人一個，和好啦！</h3><p class="lead">${esc(a.n)}：對不起，我剛才太大聲了。<br>${esc(b.n)}：我也有錯。來，焦糖多的給你。</p><div class="row2"><button data-close>一起吃吧！</button></div>`);
  };
  return true;
}
