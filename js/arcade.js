// 毛很多｜玩個毛：大廳、珠珠台、娃娃機、推金幣、彈珠台、打地鼠
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🎪 玩個毛（v2.09）=================
// v2.42：票券拿掉了。娃娃機 🪙30、打地鼠 🪙10、彈珠台 🪙30 直接付金幣；只有推金幣用代幣（1 枚 = 🪙10）；打地鼠每週前三名有獎金
const TOK_P=[[1,10],[10,100],[30,270]];
// 直接付金幣（娃娃機、打地鼠、彈珠台）
function arcCoin(n){const g=DB.game;if((g.coins||0)<n){toast(`金幣不夠，要 🪙${n}`);return false}g.coins-=n;save();updTix&&updTix();return true}
function arcG(){const g=DB.game;if(!g.arc||typeof g.arc!=='object')g.arc={tok:0,tkt:0};const a=g.arc;a.tok=+a.tok||0;a.tkt=+a.tkt||0;a.paid=a.paid==null?a.tok*10:Math.max(0,+a.paid||0);if(!a.tok)a.paid=0;delete a.pn;return a}
// v2.68：代幣記著實際花了多少金幣買的（30 枚包一枚只要 🪙9；推金幣推出來的代幣是免費的），推金幣的「賺」照實際花的錢算

const tokIcon='<img class="mic" src="assets/arcade/token.webp?v=3" alt="" style="width:1.3em;height:1.3em;vertical-align:-.3em">';
// 娃娃機裡的公仔：上架系列的普通款

function openArcade(){if(!needMe())return;sfx&&sfx('tap');{const a=arcG();if(a.tkt>0){const n=a.tkt;a.tkt=0;grant(0,n);save();updTix&&updTix();setTimeout(()=>toast(`🎟️ 票券取消了，你的 ${n} 張票券換成 🪙${n}`),500)}arcTokBack()}const v=sceneOpen('arcv','玩個毛','🎪 遊樂場','assets/arcade/arcade_room2.webp','<img class="mic" src="assets/icon/island.webp?v=622" alt="">小島');ARCED=null;renderArcade()}
// v8.15：玩個毛機台（島主可以「佈置」：拖曳移動、放大縮小，存 roompos arcm_<代號>＝[x,y,寬,0]，不用改後端）
const ARCM=[['catch','arc_catch',424,876,148,'毛起來吃',()=>catchGame()],['pinball','arc_pinball',198,876,148,'彈珠台',()=>pinballGame()],['dance','arc_dance',650,876,158,'舞池尋寶',()=>danceOpen()],['tidy','tidy_machine',158,1196,156,'整貨王',()=>tmGame()],['mole','arc_mole',424,1199,166,'打地鼠',()=>moleGame()],['pusher','arc_pusher',690,1196,138,'推金幣',()=>pusherGame()]];
let ARCED=null;
function arcmPos(m){if(ARCED&&ARCED.p[m[0]])return ARCED.p[m[0]];const o=(DB.roompos||{})['arcm_'+m[0]],b=o&&o.board;return b&&b.length>=3?{x:b[0],y:b[1],w:b[2]}:{x:m[2],y:m[3],w:m[4]}}
function arcEdOn(){if(!adminPw())return toast('只有島主可以佈置');ARCED={p:{},sel:null,ch:{}};FDE={pl:'arcade',list:facLayList('arcade'),sel:null,ch:0};ARCM.forEach(m=>{ARCED.p[m[0]]=Object.assign({},arcmPos(m))});renderArcade();toast('拖曳機台移動，選起來後可以放大縮小')}
function arcEdDrag(el,k,st){el.onpointerdown=e=>{e.preventDefault();e.stopPropagation();ARCED.sel=k;if(FDE)FDE.sel=null;st.querySelectorAll('.arcm,.fdeco').forEach(x=>x.classList.toggle('sel',x===el));facBot(st.closest('.centerv'),'arcade');
  const r=st.getBoundingClientRect(),p=ARCED.p[k],x0=p.x,y0=p.y,sx=e.clientX,sy=e.clientY;el.setPointerCapture&&el.setPointerCapture(e.pointerId);
  el.onpointermove=ev=>{p.x=Math.round(clamp(x0+(ev.clientX-sx)/r.width*RW,40,RW-40));p.y=Math.round(clamp(y0+(ev.clientY-sy)/r.height*RH,300,RH));Object.assign(el.style,hp(p.x,p.y),{zIndex:Math.round(p.y)});if(Math.abs(ev.clientX-sx)+Math.abs(ev.clientY-sy)>3)ARCED.ch[k]=ARCED.ch[k]||1};
  el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null}}}
// v8.15：今日挑戰：每天指定一個遊戲，一局達到目標就送一隻盲盒公仔（系統選，先挑還沒有的）。前端自己記 DB.game.ac
const ACH=[['pin','彈珠台','pinball',2200,'分'],['catch','毛起來吃','catch',3000,'分'],['king','舞池尋寶','dance',20,'個'],['tidy','整貨王','tidy',5500,'分'],['mole','打地鼠','mole',22,'分'],['push','推金幣','pusher',100,'金幣']];   // v8.16：島主說太簡單，目標調高
function acGet(){const g=DB.game,d=vqDay();let a=g.ac;if(!a||a.d!==d)a=g.ac={d,i:Math.floor(Math.random()*ACH.length),b:null,done:0,f:''};if(!a.f){a.f=acFig();save()}return a}   // f＝今天的公仔（一開始就選好、亮出來）；v8.19：當天可以一直挑戰，一天只送一隻
function acFig(){const L=[],mh=myHouse(),H=mh?new Set(houseFigs(mh)):new Set();bbAll().filter(S=>!S.off).forEach(S=>S.f.forEach((_,i)=>{if((S.h||[]).includes(i)||(S.x||[]).includes(i))return;const id=bbId(S.id,i);if(ITEMS[id])L.push([id,bbMine(S.id,i)])}));if(!L.length)return '';
  const P=[L.filter(x=>!x[1]&&!H.has(x[0])),L.filter(x=>!x[1]),L].find(x=>x.length);return P[Math.floor(Math.random()*P.length)][0]}
const acGoal=c=>c[0]==='push'?`一局賺 <b>${c[3]} 金幣</b>以上`:`一局 <b>${c[3].toLocaleString()} ${c[4]}</b>以上`;
function acBan(k){if(!k||!DB.game)return '';const a=acGet(),c=ACH[a.i];return !a.done&&c[0]===k?`<div class="aich"><img src="${itemSrc(a.f)}" alt=""><span>今日挑戰：${acGoal(c)}</span></div>`:''}
function acHook(mode,sc){if(!DB.game||!isFinite(sc))return;const a=acGet(),c=ACH[a.i];if(!c||c[0]!==mode||a.done)return;a.b=a.b==null?sc:Math.max(a.b,sc);const nm=(ITEMS[a.f]||{}).name||'公仔';
  if(sc>=c[3]){a.done=1;if(a.f){bagAdd(a.f,1);const g=DB.game;g.bf=(Array.isArray(g.bf)?g.bf:[]).filter(x=>x!==a.f).concat(a.f)}save();setTimeout(()=>{sfx('fanfare');toast(`🎯 挑戰成功！「${nm}」放進背包了`,5000)},1800)}
  else save()}
function acBody(){const a=acGet(),c=ACH[a.i],f=ITEMS[a.f]||{};
  return `<div class="vqbox acbox"><div class="acfig"><img src="${itemSrc(a.f)}" alt="" onerror="imgRetry(this)"><b>${esc(f.name||'公仔')}</b></div>
  <div class="acgl"><b class="t">${c[1]}</b>　${acGoal(c)}</div>
  ${a.done?'<p class="lead">✅ 挑戰成功，明天換新公仔</p>':`<p class="lead">${a.b!=null?`今天最好 ${(+a.b).toLocaleString()} ${c[4]}，再試一次`:'挑戰次數不限，一天送一隻'}</p><div class="row2"><button class="primary" id="acgo">開始挑戰</button></div>`}</div>`}
function renderArcade(){const v=$('#arcv');if(!v)return;const st=v.querySelector('.cstage'),a=arcG();st.querySelectorAll('.arcm,.arcdoor').forEach(x=>x.remove());
  const put=(img,x,y,w,lbl,fn)=>{const el=document.createElement('button');el.className='arcm';el.innerHTML=`<img src="assets/arcade/${img}.webp" alt="">${lbl?`<span class="lbl">${lbl}</span>`:''}`;Object.assign(el.style,hp(x,y),{width:(w/RW*100)+'%',zIndex:Math.round(y)});el.onclick=e=>{e.stopPropagation();fn()};st.appendChild(el)};
  // v6.96：島主新大廳 arcade_room2＋新機台 arc_*（tools/arcade/cut.py）；練舞室的門撤掉，後排右邊先放「捕魚機」（準備中）
  ARCM.forEach(m=>{const p=arcmPos(m);put(m[1],p.x,p.y,p.w,`<img class="mic" src="assets/arcade/arcic_${m[0]}.webp" alt="">${m[5]}`,m[6]);const el=st.lastElementChild;el.dataset.k=m[0];if(ARCED){el.classList.add('ed');el.classList.toggle('sel',ARCED.sel===m[0]);el.onclick=e=>e.stopPropagation();arcEdDrag(el,m[0],st)}});
  // v8.16：右側 排行榜（A）、今日挑戰（C）、徵才（D）；下面 遛遛、佈置（只有島主）＋等級金幣
  const ct=facUI(v,'arcade',[['kA','arcrk','<img class="mic" src="assets/arcade/arcic_rank.webp" alt="">排行榜',()=>arcRankSheet()],['kC','arcch','📜 今日挑戰',acSheet]]);
  {const jb=ct.querySelector('.jobbtn');if(jb)jb.innerHTML=jb.innerHTML.replace('📇','<img class="mic noic" src="assets/icon/me.webp?v=622" alt="">')}}
function arcBuy(){const g=DB.game,a=arcG();openModal(`<h3>${tokIcon} 買代幣</h3><p class="lead">你有 🪙${g.coins||0}・代幣 ${a.tok} 枚<br>代幣只有<b>推金幣</b>用（1 枚 = 🪙10）<br>打地鼠、彈珠台直接付金幣</p>
  <div class="xcpl">${TOK_P.map(([n,c],i)=>`<button data-tk="${i}">${tokIcon} 代幣 ×${n}<small style="color:var(--soft)">　🪙${c}${n*10>c?`（省 ${n*10-c}）`:''}</small></button>`).join('')}</div><div class="row2"><button data-close>關閉</button></div>`);
  $('#sheet').querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{const [n,c]=TOK_P[+b.dataset.tk];if((g.coins||0)<c)return toast(`金幣不夠，要 🪙${c}`);g.coins-=c;a.tok+=n;a.paid+=c;save();updTix&&updTix();sfx('coin');toast(`買了 ${n} 枚代幣！`);renderArcade();document.querySelectorAll('.arcov .atk').forEach(e=>e.textContent=a.tok);if(document.querySelector('.arcov'))closeModal();else arcBuy()})}
// v6.95：推金幣改成直接用金幣玩，代幣取消：手上的代幣一枚換 🪙10
function arcTokBack(){const a=arcG();if(a.tok>0){const n=a.tok,c=n*10;a.tok=0;a.paid=0;grant(0,c);save();updTix&&updTix();setTimeout(()=>toast(`代幣取消了，你的 ${n} 枚代幣換成 🪙${c}`),600)}}

// v8.21 胖圓字：popT＝網頁上的字（白字長胖＋圓圓彩色外框 --cs），popC＝畫布上的字；popLoad 先把會用到的字載好（畫布要先載才畫得出來）
const popT=t=>`<i class="pop" data-t="${t}">${t}</i>`,POPF='"MH Pop","Huninn",sans-serif';
function popC(c,t,x,y,fs,col,fill){c.font=`700 ${fs}px ${POPF}`;c.lineJoin=c.lineCap='round';c.strokeStyle=col;c.lineWidth=fs*.36;c.strokeText(t,x,y);c.strokeStyle=c.fillStyle=fill||'#fff';c.lineWidth=fs*.06;c.strokeText(t,x,y);c.fillText(t,x,y)}
let POPL=0;function popLoad(){if(POPL)return;POPL=1;try{document.fonts.load('700 30px "MH Pop"','0123456789,.:+−-×/COMBOMAO・！…分秒倍暫停中繼續開始準備彩虹星零食雨磁鐵金紅色愛心不怕便擋一次喘口氣加速囉錢袋寶箱數率剩下連擊每隻跑掉了好痛差點搖大獎洞珠子去左右發射地鼠冒出來就打會小刺蝟要說明結算檯面投枚這局花拿回賺賠音效樂關封板格玩法比賽時間').catch(()=>{POPL=0})}catch(e){}}
function arcOv(title,a){const ov=document.createElement('div');ov.className='arcov';popLoad();{const m=/arcic_(\w+)/.exec(title);if(m)ov.dataset.bgm=m[1]}const A=arcG();
  ov.innerHTML=`<div class="ah"><button class="x"><img src="assets/icon/back.webp" alt="">離開</button><b>${title}</b><button class="aav sndb" aria-label="音效"></button><button class="aav musb" aria-label="音樂"></button><span class="apill">🪙 <b class="acn">${(DB.game.coins||0).toLocaleString()}</b>${a&&a.tok?`<img style="margin-left:6px" src="assets/arcade/token.webp?v=3" alt=""><b class="atk">${A.tok}</b><button class="abuy noic">＋ 買</button>`:''}</span></div>`;
  document.body.appendChild(ov);arcAV(ov);ov.querySelector('.x').onclick=()=>{ov.remove();renderArcade()};if(ov.querySelector('.abuy'))ov.querySelector('.abuy').onclick=arcBuy;const upd=()=>{ov.querySelector('.acn').textContent=(DB.game.coins||0).toLocaleString();const t=ov.querySelector('.atk');if(t)t.textContent=arcG().tok};return {ov,upd}}

// v7.03：每個遊戲上面都有音效、音樂開關（.aav，跟小島上排同一組設定）
function arcAV(ov){ov.querySelectorAll('.aav.sndb').forEach(b=>b.onclick=e=>{e.stopPropagation();sndOn=!sndOn;avSave('snd',sndOn);updSndBtns();ov.querySelectorAll('.tmsn').forEach(x=>x._r&&x._r());if(sndOn)sfx('tap')});
  ov.querySelectorAll('.aav.musb').forEach(b=>b.onclick=e=>{e.stopPropagation();musOn=!musOn;bgmUnlocked=true;avSave('mus',musOn);updMusBtns();ov.querySelectorAll('.tmmu').forEach(x=>x._r&&x._r())});updSndBtns();updMusBtns()}
// ================= 🎯 珠珠台（v2.93）：珠珠一路撞釘子往下掉，掉進洞吐珠珠；可以選倍數；珠珠 1 顆 = 🪙1，隨時換回金幣 =================
// 珠珠台物理核心（遊戲和模擬共用）

// 一顆珠：power 0..1 → 從頂部哪裡落下；回傳 {k,pay}


   // 模擬過：瞄最好的地方長期拿回約 97%



// ---------- 🧸 娃娃機 ----------
// ================= v2.36 玩個毛：娃娃機、推金幣改成真的物理（自己操作、自己瞄準）=================
// 共用：畫布機台（邏輯大小 W×H，依螢幕縮放；圖片先載好）
function arcCanvas(ov,W,H,cls){const box=document.createElement('div');box.className='arccv '+(cls||'');box.style.setProperty('--a',W/H);
  const cv=document.createElement('canvas');const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;box.appendChild(cv);ov.appendChild(box);
  const ctx=cv.getContext('2d');ctx.scale(dpr,dpr);const toXY=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}};return {box,cv,ctx,toXY}}
const arcImg={};function arcLoad(src){if(!arcImg[src]){const i=new Image();i.src=src;arcImg[src]=i}return arcImg[src]}

function arcFloat(box,txt,big){const d=document.createElement('div');d.className='pshwin'+(big?' big':'');d.innerHTML=popT(txt);box.appendChild(d);setTimeout(()=>d.remove(),1100)}

// ---------- 🧸 娃娃機：按住 ◀ ▶ 移動爪子，對準了按「夾！」；抓越準越牢，掉進左邊洞口才算 ----------



// ---------- 🪙 推金幣：點檯面任何位置投下代幣，推板會一直推，從前緣掉下來的是你的、從兩邊掉下去就沒了 ----------
const PSX={W:360,H:520,L:34,R:326,front:470,pt:60,pl:120,pmin:88,pmax:150,r:15};
// v6.91：立體畫面。S＝[圖, 寬倍數, 錨點（圖由上往下幾成＝放在物理位置）]
const PSX2={W:360,H:538,FB:[44.5,25.5,74.5],FF:[71,10.5,89.5],SLOT:41,SL:[28,72],RAIL:26,S:{c:['coin',1.25,.42],t:['token',1.25,.42],t5:['chip5',1.25,.42],t10:['chip10',1.25,.42],t20:['chip10',1.25,.42],stk:['stack',.85,.83],big:['stack',1.1,.83],bag:['bag',1.15,.86]}};
// 保留舊存檔的籌碼種類與半徑。顯示用圖統一由 PSX2.S 指定。
const PSK={c:{r:15},t:{r:16},t5:{r:17},t10:{r:18},t20:{r:19},bag:{r:28},stk:{r:21},big:{r:24}};
// v2.36：籌碼多了紅色 ×10、金色 ×20（拿藍綠籌碼的圖重新上色）；機率調過，平均回收還是約 9 成
function pushKind(){const r=Math.random();return r<.0045?'big':r<.0165?'stk':'c'}   // v6.95：代幣取消：代幣→金幣 🪙10、藍籌碼(5 枚)→一疊 🪙50、紅籌碼(10 枚)→一大疊 🪙100，平均回收不變
const PUSH_COST=10,PKOLD={t:'c',t5:'stk',t10:'big',t20:'big'};   // v2.64：一疊金幣 🪙50（從藍籌碼分出來，平均回收不變）   // v2.42：拿掉金色 ×20，紅色 ×10 變多一點，平均回收不變
// 紅色 ×10、金色 ×20 籌碼：用畫的（賭場籌碼的樣子：邊緣白色色塊、中間圓圈寫數字）

function pusherGame(){const {ov,upd}=arcOv('<img class="mic" src="assets/arcade/arcic_pusher.webp" alt="">推金幣');arcTokBack();const {box,cv,ctx,toXY}=arcCanvas(ov,PSX2.W,PSX2.H,'psh psh2');const X=PSX;
  const toP=e=>{const q=toXY(e),f=Math.max(0,Math.min(1,(q.y/PSX2.H*100-PSX2.FB[0])/(PSX2.FF[0]-PSX2.FB[0]))),l=PSX2.FB[1]+(PSX2.FF[1]-PSX2.FB[1])*f,r=PSX2.FB[2]+(PSX2.FF[2]-PSX2.FB[2])*f;return {x:X.L+(q.x/PSX2.W*100-l)/(r-l)*(X.R-X.L)}};
  const msg=document.createElement('div');msg.className='arcmsg';msg.className='arcmsg pshmsg';const PC=k=>'assets/psh/'+k+'.webp?v=691',PLG=ghG([[PC('coin'),'金幣','🪙10','o'],[PC('stack'),'一疊金幣','🪙50','o'],[PC('stack'),'一大疊金幣','🪙100','o'],[PC('bag'),'錢袋','🪙60～500','o']],2);msg.innerHTML=`點檯面投一枚 🪙${PUSH_COST}`+'<button class="pshlb">獎品說明</button><button class="pshlb pshend">結算</button>';ov.appendChild(msg);msg.querySelector('.pshlb').onclick=()=>ghOpen('推金幣・獎品說明',PLG);   // v6.93：獎品說明收進按鈕，機台放大
  const sum=document.createElement('div');sum.className='pshsum';ov.appendChild(sum);let got={c:0,t:0,n:0,s:0};const updSum=()=>{if(!got.n&&!got.c&&!got.t){sum.textContent='';return}const net=got.c-got.s;sum.innerHTML=`<span>這局花了<b>🪙${got.s}</b><small>投了 ${got.n} 枚</small></span><span>拿回<b>🪙${got.c}</b><small>推下來的</small></span><span class="${net>=0?'up':'dn'}">${net>=0?'賺了':'賠了'}<b>🪙${Math.abs(net)}</b><small>　</small></span>`};
  arcLoad('assets/icon/coin.webp?v=622');['machine','pusher','coin','stack','token','chip5','chip10','bag','coin_up','spark'].forEach(k=>arcLoad('assets/psh/'+k+'.webp?v=691'));
  // 檯面上的東西會記住（下次打開還在，不會每次都是滿的）
  const a=arcG();let cs=Array.isArray(a.psh)&&a.psh.length?a.psh.map(o=>({x:+o.x,y:+o.y,k:PKOLD[o.k]||(PSK[o.k]?o.k:'c')})):[];
  if(!cs.length){for(let i=0;i<46;i++)cs.push({x:X.L+X.r+Math.random()*(X.R-X.L-2*X.r),y:X.pmax+30+Math.random()*(X.front-X.pmax-60),k:pushKind()});if(Math.random()<.5)cs.push({x:180,y:X.pmax+60,k:'bag'})}
  const fx=[],lb=[];const lab=(x,txt,coin,big)=>lb.push({x:Math.max(X.L+40,Math.min(X.R-40,x)),txt,coin,big,t:0,off:Math.min(4,lb.filter(l=>!l.done&&l.t<.6).length)*30});let py=X.pmin,pdir=1,aim=null,tLast=performance.now(),dropT=0;
  const persist=()=>{a.psh=cs.filter(c=>!c.out).map(c=>({x:Math.round(c.x),y:Math.round(c.y),k:c.k}));save()};
  const R=c=>PSK[c.k].r;
  function step(){const pv=pdir*.55;py+=pv;if(py>X.pmax){py=X.pmax;pdir=-1}if(py<X.pmin){py=X.pmin;pdir=1}
    for(const c of cs){if(c.out)continue;const r=R(c);if(c.y-r<py)c.y=py+r}   // 推板推
    // 後面的推前面：一排一排往前傳（只往前、往兩邊）。長期回收約 98%，但三成的人玩 50 枚會賺，運氣好一次賺好幾百
    const L=cs.filter(c=>!c.out).sort((a,b)=>a.y-b.y);
    for(let it=0;it<3;it++)for(let i=0;i<L.length;i++){const p=L[i];for(let j=i+1;j<L.length;j++){const q=L[j],m=R(p)+R(q)-1,dy=q.y-p.y;if(dy>m)break;const dx=q.x-p.x;if(Math.abs(dx)>m)continue;
      const d=Math.hypot(dx,dy)||.01;if(d<m){const o=m-d,nx=dx/d,ny=dy/d;q.x+=nx*o*.3;q.y+=Math.max(0,ny)*o;p.x-=nx*o*.026}}}
    for(const c of L){const r=R(c);if(c.y-r*.2>X.front){c.out='win';award(c)}else if(c.x<X.L-r*.2||c.x>X.R+r*.2){c.out='lost';award(c)}}
    if(cs.length>140)cs=cs.filter(c=>!c.out)}
  function award(c){if(c.out!=='win'){fx.push({x:c.x,y:c.y,k:c.k,t:0,lost:1});return}fx.push({x:c.x,y:c.y,k:c.k,t:0});const A=arcG();
    if(c.k==='c'){grant(0,10);got.c+=10;sfx('coin');lab(c.x,'+10',1)}else if(c.k==='stk'){grant(0,50);got.c+=50;sfx('bonus');lab(c.x,'+50',1,1)}else if(c.k==='big'){grant(0,100);got.c+=100;sfx('bonus');lab(c.x,'+100',1,1);bbSpark(box,14,['✨','💰'])}
    else if(c.k==='bag'){const v=Math.random()<.15?300+Math.floor(Math.random()*5)*50:60+Math.floor(Math.random()*10)*10;grant(0,v);got.c+=v;sfx('fanfare');lab(c.x,'+'+v,1,1);arcFloat(box,`錢袋 +${v}！`,1);bbSpark(box,22,['💰','✨','🎉']);if(ONLINE)feedPush(`🪙 ${DB.me.nick} 在玩個毛的推金幣推出錢袋，拿到 🪙${v}！`)}
    updSum();upd();clearTimeout(award.t);award.t=setTimeout(persist,800)}
  function drop(x){if(!arcCoin(PUSH_COST))return;got.n++;got.s+=PUSH_COST;updSum();upd();sfx&&sfx('tap');x=Math.max(X.L+X.r,Math.min(X.R-X.r,x));
    const k=Math.random()<.03&&!cs.some(c=>c.k==='bag'&&!c.out)?'bag':pushKind();fx.push({x,y:X.pt,k,t:0,drop:1,to:py+R({k})+2,cb:()=>cs.push({x,y:py+R({k})+2,k})});clearTimeout(award.t);award.t=setTimeout(persist,1500)}
  // v6.94：一場＝按「開始遊戲」到「結算」（或離開），這場賺的（拿回的金幣−投代幣花的錢）加進本週排行（後端 danceScore mode 'push'，累加）
  let play=false,sent=true;const send=async quiet=>{if(sent)return null;sent=true;const net=got.c-got.s;if(!got.n)return null;try{return await call('danceScore',Object.assign(cred(),{mode:'push',score:net}),true)}catch(e){if(!quiet)toast('排行榜沒送到：'+(e.message||'網路有點慢'));return null}};
  const IN=arcIntro(ov,{name:'推金幣',ic:'assets/psh/machine.webp?v=691',cost:`投一枚 🪙${PUSH_COST}`,how:['點檯面投金幣，一枚 <b class="o">🪙'+PUSH_COST+'</b>','推板會把<b class="o">金幣、錢袋</b>往前推','掉進洞口的<b class="g">全部是你的</b>','按<b>結算</b>，看這場賺了多少','排行比<b class="t">這一週總共</b>賺多少'],ac:'push',prize:'本週賺最多的前三名 🪙1000／750／500',
    start:()=>{got={c:0,t:0,n:0,s:0};updSum();play=true;sent=false;IN.hide()},rank:()=>gRank('push','推金幣','金幣','本週一共賺多少'),more:'獎品說明',moreFn:()=>msg.querySelector('.pshlb').click()});IN.show();
  msg.querySelector('.pshend').onclick=async()=>{if(!play)return;play=false;sfx&&sfx('tap');const net=got.c-got.s,ex=got.n?`這局花了 🪙${got.s}・拿回 🪙${got.c}・${net>=0?'賺了':'賠了'} <b>🪙${Math.abs(net)}</b>`:'這局還沒投金幣';IN.show(ex);const r=await send();if(r&&r.sum)IN.show(ex+`<br>這週一共${+r.best>=0?'賺':'賠'} <b>🪙${Math.abs(+r.best).toLocaleString()}</b>・第 <b>${r.rank}</b> 名`)};
  ov.querySelector('.x').addEventListener('click',()=>{if(play)send(1)});
  cv.addEventListener('pointerdown',e=>{if(!play)return;const p=toP(e);aim=p.x;const n=Date.now();if(n-dropT<180)return;dropT=n;drop(p.x)});
  cv.addEventListener('pointermove',e=>{aim=toP(e).x});
  // v6.91：立體機台（島主 GPT 新圖，tools/pusher/cut.py → assets/psh/）。物理照舊在平面座標（PSX），畫的時候投影到斜角檯面：
  // FB／FF＝檯面後緣／前緣（machine.webp 的 %：上下、左、右），SLOT＝推板出來的洞上緣，RAIL＝投幣軌道
  const MW=PSX2.W,MH=PSX2.H,FB=PSX2.FB,FF=PSX2.FF,KK=(FF[2]-FF[1])/(FB[2]-FB[1]);
  const proj=(x,y)=>{const t=Math.max(-.4,Math.min(1.6,(y-X.pt)/(X.front-X.pt))),f=t*KK/(1+t*(KK-1)),l=FB[1]+(FF[1]-FB[1])*f,r=FB[2]+(FF[2]-FB[2])*f,w=(r-l)/100*MW;return {x:l/100*MW+(x-X.L)/(X.R-X.L)*w,y:(FB[0]+(FF[0]-FB[0])*f)/100*MH,s:w/(X.R-X.L)}};
  const IMG=k=>arcLoad('assets/psh/'+k+'.webp?v=691'),ok=im=>im.complete&&im.naturalWidth;
  function dr(k,x,y,sc,al,up){const S=PSX2.S[k]||PSX2.S.c,im=IMG(up?'coin_up':S[0]),P=proj(x,y);if(!ok(im))return;const r=PSK[k]?PSK[k].r:15,w=2*r*P.s*S[1]*(sc||1),h=w*im.naturalHeight/im.naturalWidth;
    c0.globalAlpha=al==null?1:al;if(!up&&al==null){c0.fillStyle='rgba(110,40,70,.2)';c0.beginPath();c0.ellipse(P.x+1,P.y+r*P.s*.35,r*P.s*1.05,r*P.s*.5,0,0,7);c0.fill()}c0.drawImage(im,P.x-w/2,P.y-h*S[2],w,h);c0.globalAlpha=1}
  const c0=ctx;let bgC=null;   // 機台圖先縮好存起來（每一格直接貼，手機比較不燙）
  function draw(){const c=ctx;c.clearRect(0,0,MW,MH);const bg=IMG('machine');if(ok(bg)){if(!bgC){bgC=document.createElement('canvas');bgC.width=MW*2;bgC.height=MH*2;bgC.getContext('2d').drawImage(bg,0,0,MW*2,MH*2)}c.drawImage(bgC,0,0,MW,MH)}else{c.fillStyle='#ffd6e4';c.fillRect(0,0,MW,MH)}
    // 推板：從後面的洞滑出來（只畫在洞口＋檯面裡）
    const pu=IMG('pusher');if(ok(pu)){c.save();c.beginPath();const pt=(a,b)=>c.lineTo(a/100*MW,b/100*MH);c.moveTo(PSX2.SL[0]/100*MW,PSX2.SLOT/100*MH);pt(PSX2.SL[1],PSX2.SLOT);pt(FB[2],FB[0]);pt(FF[2],FF[0]);pt(FF[1],FF[0]);pt(FB[1],FB[0]);c.closePath();c.clip();
      const A=proj(X.L,py),B=proj(X.R,py),pw=(B.x-A.x)*1.04,ph=pw*pu.naturalHeight/pu.naturalWidth;c.fillStyle='rgba(90,30,60,.16)';c.fillRect(A.x,A.y-1,B.x-A.x,4*A.s);c.drawImage(pu,(A.x+B.x)/2-pw/2,A.y-ph*.96,pw,ph);c.restore()}
    cs.filter(c=>!c.out).sort((a,b)=>a.y-b.y).forEach(o=>dr(o.k,o.x,o.y));
    for(const f of fx){f.t+=DT;if(f.drop){const k=Math.min(1,f.t/.35),P=proj(f.x,f.to),y0=PSX2.RAIL/100*MH,yy=y0+(P.y-y0)*k*k,im=IMG('coin_up');
        if(ok(im)){const w=34*P.s*(1.15-.15*k),h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,P.x-w/2,yy-h,w,h)}if(k>=1){f.done=1;f.cb()}}
      else{const k=Math.min(1,f.t/.5);dr(f.k,f.x+(f.lost?(f.x<180?-1:1)*k*24:0),f.y+k*(f.lost?10:70),1-k*.4,1-k);if(!f.lost&&f.t<.45){const im=IMG('spark'),P=proj(f.x,X.front);if(ok(im)&&['big','stk','bag'].includes(f.k)){const w=60*(.6+k);c.globalAlpha=1-k;c.drawImage(im,P.x-w/2,P.y-w*.8,w,w*im.naturalHeight/im.naturalWidth);c.globalAlpha=1}}if(k>=1)f.done=1}}
    for(let i=fx.length-1;i>=0;i--)if(fx[i].done)fx.splice(i,1);
    {const ci=arcLoad('assets/icon/coin.webp?v=622');for(const l of lb){l.t+=DT;const k=Math.min(1,l.t/(l.big?1.8:1.1)),y=MH*.79-l.off-k*(l.big?70:40),fs=l.big?28:18,lx=Math.max(50,Math.min(MW-50,proj(l.x,X.front).x));c.globalAlpha=k>.7?(1-k)/.3:1;c.font=`700 ${fs}px ${POPF}`;c.textAlign='left';c.textBaseline='middle';const tw=c.measureText(l.txt).width,iw=l.coin?fs*1.1:0,x0=lx-(tw+iw)/2;
      if(l.coin&&ci.complete&&ci.naturalWidth)c.drawImage(ci,x0+c.measureText('+').width-1,y-iw/2,iw,iw);const draw2=(s,xx)=>popC(c,s,xx,y,fs,l.big?'#e8962a':'#e0609a');if(l.coin){draw2('+',x0);draw2(l.txt.slice(1),x0+c.measureText('+').width+iw)}else draw2(l.txt,x0);c.globalAlpha=1;if(k>=1)l.done=1}
      for(let i=lb.length-1;i>=0;i--)if(lb[i].done)lb.splice(i,1);c.textAlign='center';c.textBaseline='alphabetic'}
    if(aim!=null){const A=proj(aim,X.pt);c.strokeStyle='rgba(255,90,140,.6)';c.setLineDash([4,6]);c.lineWidth=2;c.beginPath();c.moveTo(A.x,PSX2.RAIL/100*MH+8);c.lineTo(A.x,A.y);c.stroke();c.setLineDash([])}
    }
  function loop(t){if(!document.body.contains(ov)){persist();return}if(t-tLast<30){requestAnimationFrame(loop);return}   // v3.95：每秒最多畫 30 次（推板速度不變）
    const n=Math.min(6,Math.round((t-tLast)/16.7)||1);DT=Math.min(.1,(t-tLast)/1000);tLast=t;for(let i=0;i<n;i++)step();draw();requestAnimationFrame(loop)}
  requestAnimationFrame(loop)}
// 比賽本週排行（後端跟練舞室共用 danceTop，mode 'tidy'）
// v6.94：每個遊戲的開頭都一樣＝遊戲畫面模糊＋中間一張卡（名字、玩法、開始遊戲、本週排行）。o={name,ic,how:[]或函式,prize,cost,start,rank,more,moreFn}
// v7.02：開始前 3-2-1 倒數（sfx_go 的嗶聲在 0／1／2／3 秒）；倒數中離開遊戲＝退錢
// v7.03：數字跟著音效的時鐘走（音效檔還沒準備好就先等一下，最多 0.8 秒），手機卡卡的也不會對不上
function sfxAt(n){if(!sndOn||!actx||!SBUF[n]||actx.state!=='running')return null;try{const s=actx.createBufferSource(),g=actx.createGain(),t=actx.currentTime+.06;s.buffer=SBUF[n];g.gain.value=SVOL[n]||.6;s.connect(g).connect(actx.destination);s.start(t);return t}catch(e){return null}}
function arcCount(ov,cb,refund){const c=document.createElement('div');c.className='arccd';ov.appendChild(c);let shown=null,fired=false,t0=null,p0=0;const w0=performance.now();
  if(actx&&actx.state!=='running')try{actx.resume()}catch(e){}if(actx&&!SBUF.go&&SRAW.go)decodeOne('go');
  const el=()=>t0!=null?actx.currentTime-t0:(performance.now()-p0)/1000;
  const fr=()=>{if(!c.isConnected||!document.body.contains(ov)){if(!fired&&refund){grant(0,refund);save();updTix&&updTix()}return}
    if(t0==null&&!p0){if(sndOn&&performance.now()-w0<800&&!(actx&&SBUF.go&&actx.state==='running'))return requestAnimationFrame(fr);t0=sfxAt('go');if(t0==null)p0=performance.now()}
    const e=el(),n=e<0?3:3-Math.floor(e);
    // 卡頓跨過「開始」的 0.6 秒時仍須開局。已離場的退款由上方處理。
    if(e>=3.6){c.remove();if(!fired){fired=true;cb()}return}
    const k=n>0?n:0;
    if(k!==shown){shown=k;c.innerHTML=`<b class="${k?'':'gogo'}">${k||'開始！'}</b>`;if(!k&&!fired){fired=true;cb()}}requestAnimationFrame(fr)};
  c.innerHTML='<b>3</b>';shown=3;requestAnimationFrame(fr)}
// 最後 5 秒每秒滴一聲
function arcTk(o,left){const s=Math.ceil(left);if(s<=5&&s>0&&s!==o.tk){o.tk=s;sfx('tick')}}
// v8.18：遊戲說明的格子。ghG＝一格一格（[圖,名字,分數,class]），ghR＝一條一條（[圖,名字,說明]）
const ghG=(L,n)=>`<div class="ghg${n===2?' n2':''}">${L.map(x=>`<span><img src="${x[0]}" alt="">${x[1]}<b class="${x[3]||''}">${x[2]}</b></span>`).join('')}</div>`,ghR=L=>`<div class="ghr">${L.map(x=>`<div><img src="${x[0]}" alt=""><em>${x[1]}</em><u>${x[2]}</u></div>`).join('')}</div>`;
const ghOpen=(t,h)=>openModal(`<h3>${t}</h3>${h}<div class="row2" style="margin-top:14px"><button data-close class="primary">知道了</button></div>`);
function arcIntro(ov,o){const el=document.createElement('div');el.className='aint';el.hidden=true;ov.appendChild(el);
  const show=ex=>{const how=typeof o.how==='function'?o.how():o.how;
    el.innerHTML=`<div class="aicard"><div class="aih"><img src="${o.ic}" alt=""><h2>${o.name}</h2></div>${ex?`<div class="aiex">${ex}</div>`:''}<ul class="tmrule aihow">${how.map(t=>`<li>${t}</li>`).join('')}</ul>${acBan(o.ac)}${o.prize?`<p class="aipz">${o.prize}</p>`:''}
      <div class="aibtns"><button class="arcbig aist">開始遊戲${o.cost?`<small>${o.cost}</small>`:''}</button><button class="arcbig mlrk airk"><span><img class="mic" src="assets/icon/rank.webp?v=622" alt="">本週排行</span><small>前三名有獎金</small></button></div>${o.more?`<button class="mlrl aimore">${o.more}</button>`:''}</div>`;
    el.querySelector('.aist').onclick=()=>{sfx&&o.start()};el.querySelector('.airk').onclick=()=>{sfx&&o.rank()};if(o.more)el.querySelector('.aimore').onclick=()=>o.moreFn();el.hidden=false};
  return {show,hide:()=>{el.hidden=true},el}}
// 玩個毛各遊戲的本週排行（後端 danceTop：tidy 整貨王、push 推金幣）
let gRkBusy=0;async function gRank(mode,name,unit,lbl){if(gRkBusy)return;gRkBusy=1;const T=name+'・本週排行';openModal(`<h3>${T}</h3><div class="locked">排行榜讀取中…</div><div class="row2"><button data-close>關閉</button></div>`);let r;
  try{r=await call('danceTop',Object.assign(cred(),{mode}),true)}catch(e){gRkBusy=0;return openModal(`<h3>${T}</h3><div class="locked">讀不到排行榜：${esc(e.message||'網路有點慢')}<br>等一下再試試</div><div class="row2"><button data-close>關閉</button><button class="primary" id="rkre">再試一次</button></div>`),$('#rkre').onclick=()=>gRank(mode,name,unit,lbl)}gRkBusy=0;const Lr=r&&r.top||[];
  openModal(`<h3>${T}</h3><p class="lead" style="font-size:12px">${lbl?lbl+'・':''}每週一凌晨 0 點結算<br>前三名 🪙1000／750／500</p><div class="arcrank">${Lr.map((x,i)=>`<div><b>${['🥇','🥈','🥉'][i]||i+1}</b><span>${esc(x.nick)}</span><i>${(+x.v).toLocaleString()} ${unit}</i></div>`).join('')||'<div class="locked">這週還沒有人上榜</div>'}</div>
    ${r&&r.last?`<p class="lead" style="font-size:12px">上週冠軍：${esc(r.last.nick)}（${(+r.last.v).toLocaleString()} ${unit}）</p>`:''}<div class="row2"><button data-close class="primary">好</button></div>`)}
const tmRank=()=>gRank('tidy','整貨王','分');
/* v6.99：玩個毛下排「排行榜」總覽（後端 arcRanks）：本週／全部 × 總排行＋每個遊戲前 10 名。總排行＝每個遊戲名次換點數（1 名 10、2 名 8、3 名 6、4 名起每名少 1、最少 1）加起來 */
const ARK={w:'wk',k:'tot',d:null,at:0};
async function arcRankSheet(){const T='玩個毛排行榜',HD=`<div style="text-align:center"><img src="assets/arcade/arc_dance.webp" alt="" style="width:96px"><h3>${T}</h3></div>`,tb=()=>document.querySelectorAll('#sheet [data-at]').forEach(b=>b.onclick=()=>{ARK.tab=b.dataset.at;arcRankSheet()});
  if(0){openModal(HD+acBody()+'<div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>');tb();const g=$('#acgo');if(g)g.onclick=()=>{closeModal();const c=ACH[acGet().i],m=ARCM.find(x=>x[0]===c[2]);if(m)m[6]()};return}
  if(!ARK.d||Date.now()-ARK.at>30000){openModal(HD+`<div class="locked">排行榜讀取中…</div><div class="row2"><button data-close>關閉</button></div>`);
    try{ARK.d=await call('arcRanks',cred(),true);ARK.at=Date.now()}catch(e){return openModal(`<h3>${T}</h3><div class="locked">讀不到排行榜：${esc(e.message||'網路有點慢')}<br>等一下再試試</div><div class="row2"><button data-close>關閉</button><button class="primary" id="rkre">再試一次</button></div>`),$('#rkre').onclick=arcRankSheet}}
  const D=ARK.d,w=ARK.w,G=D.games||[],g=ARK.k==='tot'?null:G.find(x=>x.k===ARK.k)||null,L=g?g[w]||[]:(D.tot||{})[w]||[],me=g?g[w+'Me']:(D.tot||{})[w+'Me'],u=g?g.u:'點';
  const tabs=[['tot','總排行']].concat(G.map(x=>[x.k,x.n]));
  const note=g?(w==='wk'?`每週一凌晨 0 點結算・第 1 名 🪙1000　第 2 名 🪙750　第 3 名 🪙500${g.k==='push'?'<br>比的是這週一共賺多少金幣':''}`:(g.k==='push'?'從開始記錄到現在，一共賺了多少金幣':'從開始記錄到現在，每個人最高的一局')):`每個遊戲的名次換成點數加起來：第 1 名 10 點、第 2 名 8 點、第 3 名 6 點，第 4 名起每名少 1 點（最少 1 點）<br>${w==='wk'?'照這週的排名算':'照全部紀錄的排名算'}・會玩很多種遊戲的人比較有利`;
  openModal(HD+`<div class="arks">${[['wk','本週'],['all','全部']].map(([k,n])=>`<button data-w="${k}" class="${k===w?'on':''}">${n}</button>`).join('')}</div>
    <div class="arkg">${tabs.map(([k,n])=>`<button data-k="${k}" class="${k===ARK.k?'on':''}">${n}</button>`).join('')}</div>
    <div class="arcrank">${L.map((x,i)=>`<div class="${x.me?'me':''}"><b>${['🥇','🥈','🥉'][i]||i+1}</b><span>${esc(x.nick)}</span><i>${(+x.v).toLocaleString()} ${u}</i></div>`).join('')||`<div class="locked">${w==='wk'?'這週':'目前'}還沒有人上榜</div>`}</div>
    <p class="arkme">${me?`我：第 <b>${me.r}</b> 名・${(+me.v).toLocaleString()} ${u}`:'我還沒有上榜'}</p>
    ${g&&w==='wk'&&g.last?`<p class="lead" style="font-size:12px">上週冠軍：${esc(g.last.nick)}（${(+g.last.v).toLocaleString()} ${u}）</p>`:''}<p class="lead arknote">${note}</p><div class="row2"><button data-close class="primary">好</button></div>`);
  tb();document.querySelectorAll('#sheet .arks button').forEach(b=>b.onclick=()=>{ARK.w=b.dataset.w;arcRankSheet()});
  document.querySelectorAll('#sheet .arkg button').forEach(b=>b.onclick=()=>{ARK.k=b.dataset.k;arcRankSheet()})}
// ---------- 🎯 彈珠台（v2.42）：一局 🪙30、90 秒，珠子掉了會補但倍率歸零；100 分 = 🪙1，大獎洞 +1000 ----------
const PB={cost:100,mode:'pin',max:600,PZ:[1500,4000],sec:90,W:360,H:600,R:6,G:.16,SUB:6,MAXV:15,LANE:324,
  spr:{bg:[720,1200],bump:[197,200],bumpon:[200,197],ball:[197,197],flipL:[426,118],flipR:[426,118],lamp:[163,165],lampon:[176,172],tgt:[91,200],tgton:[104,200],plunger:[132,200],star:[173,165]}};
function pinballGame(){const g=DB.game;const {ov,upd}=arcOv('<img class="mic" src="assets/arcade/arcic_pinball.webp" alt="">彈珠台');ov.classList.add('pbov');const P=PB,W=P.W,H=P.H,R=P.R,SUB=P.SUB,LANE=P.LANE;
  const IM={};Object.keys(P.spr).forEach(k=>IM[k]=arcLoad(`assets/arcade/pb_${k}.webp`));
  ov.insertAdjacentHTML('beforeend',`<div class="pbhud"><span>分數 <b class="pbsc">0</b></span><span>倍率 <b class="pbmu">×1</b></span></div>`);
  const {box,cv,ctx}=arcCanvas(ov,W,H,'pbcab');
  box.insertAdjacentHTML('beforeend',`<div class="pbover"><img class="pbsign" src="assets/arcade/pb_sign.webp" alt=""><ul class="pbrules"><li>按住<b>發射</b>拉彈簧，放開射出</li><li>按<b>左、右</b>拍擋板</li><li>打亮 <b>M・A・O</b>，倍率 +1（最多 ×3）</li><li>掉進<b>大獎洞</b> +1000 分</li><li>每局 <b>90 秒</b>，珠子掉了會補，倍率歸零</li></ul></div>`);
  ov.insertAdjacentHTML('beforeend',`<div class="pbbtns"><button class="pbl" aria-label="左擋板">◀ 左</button><button class="pbr" aria-label="右擋板">右 ▶</button><button class="pbp" aria-label="發射">發射</button></div>`);
  const q=s=>ov.querySelector(s),over=q('.pbover'),bl=q('.pbl'),br=q('.pbr'),bp=q('.pbp');
  // 台面
  const walls=[],seg=(a,b,c,d,o)=>walls.push(Object.assign({x1:a,y1:b,x2:c,y2:d,e:.45},o||{}));
  const arc=[[22,441],[22,156],[24,122],[37,74],[74,46],[111,34],[180,32],[248,33],[297,56],[326,85],[337,122],[337,600]];
  for(let i=0;i<arc.length-1;i++)seg(...arc[i],...arc[i+1]);
  seg(22,441,22,600);seg(310,541,310,182);seg(324,541,324,182);seg(310,182,324,182);
  seg(22,362,37,383);seg(310,368,299,383);seg(22,464,35,470);seg(35,470,81,502);seg(310,464,301,470);seg(301,470,253,502);
  const slings=[{x1:37,y1:383,x2:89,y2:459,nx:.83,ny:-.56},{x1:299,y1:383,x2:243,y2:460,nx:-.81,ny:-.59}];
  slings.forEach(s=>{seg(s.x1,s.y1,s.x2,s.y2,{e:.3,kick:5.5,sling:s});seg(s.x1,s.y1,s.x1,462);seg(s.x1,462,s.x2,s.y2)});
  [[117,56,117,111],[167,49,167,108],[216,56,216,111]].forEach(p=>seg(p[0],p[1],p[2],p[3],{e:.3}));
  const lanes=[{x:92,y:100,t:'M'},{x:141,y:96,t:'A'},{x:191,y:96,t:'O'},{x:241,y:100,t:''}],lit=[0,0,0];
  const bumps=[{x:118,y:205,r:20},{x:212,y:205,r:20},{x:165,y:268,r:20},{x:63,y:139,r:16,art:1},{x:96,y:335,r:15},{x:236,y:330,r:13,star:1},{x:271,y:129,r:15,art:1}].map(b=>Object.assign(b,{fl:0}));
  const can={x:280,y:248,r:13,hold:0,lip:0},tgt={fl:0};seg(44,290,44,330,{e:.5,target:1});
  const FL=[{px:88,py:512,len:78,a0:.52,a1:-.42,dir:1,a:.52,w:0,on:0},{px:246,py:512,len:78,a0:Math.PI-.52,a1:Math.PI+.42,dir:-1,a:Math.PI-.52,w:0,on:0}];
  let TKp={},ball=null,score=0,tLeft=P.sec,tLast=0,mult=1,plunge=0,plHold=false,running=false,paid=false,msgs=[];
  const hud=()=>{q('.pbsc').textContent=score.toLocaleString();q('.pbmu').textContent='×'+mult};
  const add=(n,x,y,t)=>{score+=n*mult;hud();msgs.push({x,y,t:t||('+'+n*mult),k:0})};
  const newBall=()=>{ball={x:330.5,y:528,vx:0,vy:0,lane:true}};
  over.hidden=true;
  const IN=arcIntro(ov,{name:'彈珠台',ic:'assets/arcade/arc_pinball.webp',cost:`一局 🪙${P.cost}`,how:['按住<b>發射</b>拉彈簧，放開射出','按<b class="t">左、右</b>拍擋板，別讓珠子掉','打亮 <b class="o">M・A・O</b>，分數最多 <b class="g">×3</b>','掉進<b class="o">大獎洞</b>，直接 <b class="g">+1000 分</b>','只有<b class="r">一顆珠子</b>，掉下去就結束','<b class="g">分數越高</b>，獎品越多'],ac:'pin',prize:'比這週最高分・前三名 🪙1000／750／500',start,rank:()=>gRank(P.mode,'彈珠台','分')});IN.show();
  function start(){if(!arcCoin(P.cost))return;upd();IN.hide();score=0;mult=1;tLeft=P.sec;lit.fill(0);hud();arcCount(ov,()=>{paid=true;TKp={};
    score=0;mult=1;tLeft=P.max;tLast=performance.now();lit.fill(0);hud();newBall();running=true},P.cost)}
  function finish(){if(!paid)return;paid=false;running=false;ball=null;upd();
    if(ONLINE&&score>=6000)feedPush(`🎯 ${DB.me.nick} 在玩個毛的彈珠台打出 ${score.toLocaleString()} 分！`);
    const t=score>=P.PZ[1]?2:score>=P.PZ[0]?1:0,pz=pbPrize(t);arcPrizeShow('彈珠台',score.toLocaleString(),pz,t<1?P.PZ[0].toLocaleString()+' 分以上送兩樣':t<2?P.PZ[1].toLocaleString()+' 分以上送三樣':'');
    if(!document.body.contains(ov))return;
    const ex=`這局 <b>${score.toLocaleString()}</b> 分`;IN.show(ex);const sc0=score;
    call('danceScore',Object.assign(cred(),{mode:P.mode,score:sc0}),true).then(r=>{if(r&&r.best!=null&&r.newBest)sfx('fanfare');if(r&&r.best!=null&&!IN.el.hidden)IN.show(ex+`<br>${r.newBest?'本週新紀錄！':'本週最高'} <b>${(+r.best).toLocaleString()}</b> 分・第 <b>${r.rank}</b> 名`)}).catch(()=>{})}
  ov.querySelector('.x').addEventListener('click',()=>{if(paid)finish()});   // 中途離開：照目前分數入帳
  // 碰撞
  function hitSeg(w,b){const dx=w.x2-w.x1,dy=w.y2-w.y1,L2=dx*dx+dy*dy;let t=((b.x-w.x1)*dx+(b.y-w.y1)*dy)/L2;t=Math.max(0,Math.min(1,t));
    const cx=w.x1+dx*t,cy=w.y1+dy*t,ox=b.x-cx,oy=b.y-cy,d=Math.hypot(ox,oy);if(d>=R||d===0)return;
    const nx=ox/d,ny=oy/d;b.x=cx+nx*R;b.y=cy+ny*R;const vn=b.vx*nx+b.vy*ny;if(vn<0){b.vx-=(1+w.e)*vn*nx;b.vy-=(1+w.e)*vn*ny}
    if(w.kick&&vn<-.8){b.vx+=w.sling.nx*w.kick;b.vy+=w.sling.ny*w.kick;add(10,b.x,b.y-14)}
    if(w.target&&vn<-1&&!tgt.fl){tgt.fl=40;add(250,70,290)}}
  function hitFlip(f,b){const ex=f.px+Math.cos(f.a)*f.len,ey=f.py+Math.sin(f.a)*f.len,dx=ex-f.px,dy=ey-f.py,L2=dx*dx+dy*dy;
    let t=((b.x-f.px)*dx+(b.y-f.py)*dy)/L2;t=Math.max(0,Math.min(1,t));const rad=9-4*t,cx=f.px+dx*t,cy=f.py+dy*t,ox=b.x-cx,oy=b.y-cy,d=Math.hypot(ox,oy);
    if(d>=R+rad||d===0)return;const nx=ox/d,ny=oy/d;b.x=cx+nx*(R+rad);b.y=cy+ny*(R+rad);
    const rx=cx-f.px,ry=cy-f.py,fvx=-f.w*ry*SUB,fvy=f.w*rx*SUB,rvx=b.vx-fvx,rvy=b.vy-fvy,vn=rvx*nx+rvy*ny;if(vn<0){b.vx-=1.3*vn*nx;b.vy-=1.3*vn*ny}}
  function step(){
    FL.forEach(f=>{const prev=f.a;if(f.on){f.a+=(f.dir>0?-1:1)*.33/SUB;if(f.dir>0?f.a<f.a1:f.a>f.a1)f.a=f.a1}else{f.a+=(f.dir>0?1:-1)*.16/SUB;if(f.dir>0?f.a>f.a0:f.a<f.a0)f.a=f.a0}f.w=f.a-prev});
    const b=ball;if(!b)return;
    if(can.hold>0){can.hold--;if(can.hold===0){b.x=can.x-20;b.y=can.y+20;b.vx=-1.5-Math.random()*3.5;b.vy=.5+Math.random()*4}return}
    if(!b.lane&&Math.hypot(b.vx,b.vy)<.25){b.still=(b.still||0)+1;if(b.still>(b.y>470&&b.x>60&&b.x<272?240:120)*SUB){b.still=0;b.vx=(b.x<166?1:-1)*2.2;b.vy=-3;msgs.push({x:b.x,y:b.y-20,t:'搖一搖！',k:0})}}else b.still=0;
    b.vy+=P.G/SUB;const v=Math.hypot(b.vx,b.vy);if(v>P.MAXV){b.vx*=P.MAXV/v;b.vy*=P.MAXV/v}
    b.x+=b.vx/SUB;b.y+=b.vy/SUB;if(b.lane&&b.x<LANE-2)b.lane=false;
    if(b.x>LANE&&b.y>528){b.y=528;b.vy=0;b.vx=0;b.lane=true}
    walls.forEach(w=>hitSeg(w,b));FL.forEach(f=>hitFlip(f,b));
    bumps.forEach(m=>{const dx=b.x-m.x,dy=b.y-m.y,d=Math.hypot(dx,dy);if(d<m.r+R){const nx=dx/d,ny=dy/d;b.x=m.x+nx*(m.r+R);b.y=m.y+ny*(m.r+R);const vn=b.vx*nx+b.vy*ny;b.vx+=nx*(-vn+6.2);b.vy+=ny*(-vn+6.2);m.fl=12;add(60,m.x,m.y-26)}});
    lanes.forEach((l,i)=>{if(l.cd)l.cd--;if(Math.hypot(b.x-l.x,b.y-l.y)<14&&b.vy>0&&!l.cd){l.cd=30*SUB;if(i<3&&!lit[i]){lit[i]=1;add(100,l.x,l.y+20,l.t+'！')}if(lit.every(Boolean)){lit.fill(0);mult=Math.min(3,mult+1);hud();sfx('power');add(500,166,150,'M・A・O！倍率 ×'+mult)}}});
    {const hx=can.x-b.x,hy=can.y-b.y,hd=Math.hypot(hx,hy),sp=Math.hypot(b.vx,b.vy);if(hd<20&&hd>.5){b.vx+=hx/hd*.03;b.vy+=hy/hd*.03}
      if(hd<11&&sp>=8&&!can.lip){can.lip=1;b.vx*=.75;b.vy*=.75;const a=(Math.random()-.5)*1.2,c=Math.cos(a),s=Math.sin(a),vx=b.vx;b.vx=vx*c-b.vy*s;b.vy=vx*s+b.vy*c;msgs.push({x:can.x,y:can.y-26,t:'差一點！',k:0})}if(can.lip&&hd>20)can.lip=0;
      if(hd<can.r&&sp<8){can.hold=60*SUB;b.x=can.x;b.y=can.y;b.vx=b.vy=0;score+=1000;hud();sfx&&sfx('bonus');msgs.push({x:can.x-20,y:can.y-30,t:'+1000 大獎洞！',k:0})}}
    if(b.y>H+20){ball=null;msgs.push({x:166,y:470,t:'珠子掉下去了…',k:0});if(running){running=false;sfx('over');setTimeout(finish,900)}}}
  // 畫面
  const ok=k=>IM[k]&&IM[k].complete&&IM[k].naturalWidth,spr=(k,x,y,w,h)=>{if(ok(k))ctx.drawImage(IM[k],x,y,w,h)},sprC=(k,cx,cy,w)=>{const h=w*P.spr[k][1]/P.spr[k][0];spr(k,cx-w/2,cy-h/2,w,h)};
  function draw(){const c=ctx;c.clearRect(0,0,W,H);if(ok('bg'))c.drawImage(IM.bg,0,0,W,H);else{c.fillStyle='#ffd1e1';c.fillRect(0,0,W,H)}
    c.textAlign='center';c.textBaseline='middle';
    lanes.slice(0,3).forEach((l,i)=>{sprC(lit[i]?'lampon':'lamp',l.x,l.y-8,lit[i]?30:26);c.fillStyle=lit[i]?'#7a3b10':'#fff';c.font=`700 14px ${POPF}`;c.fillText(l.t,l.x,l.y-7)});
    spr(tgt.fl?'tgton':'tgt',38,288,12,44);if(tgt.fl)tgt.fl--;
    bumps.forEach(m=>{if(m.star){sprC('star',m.x,m.y,m.r*2+(m.fl?14:8));if(m.fl)m.fl--;return}if(m.art){if(m.fl){c.globalAlpha=m.fl/14;c.fillStyle='#fff6c8';c.beginPath();c.arc(m.x,m.y,m.r+6,0,7);c.fill();c.globalAlpha=1;m.fl--}return}sprC(m.fl?'bumpon':'bump',m.x,m.y,m.r*2+(m.fl?10:6));if(m.fl)m.fl--});
    FL.forEach((f,i)=>{const dw=95.6,dh=26.5,ox=12.6,oy=14.1;c.save();c.translate(f.px,f.py);if(i===0){c.rotate(f.a);spr('flipL',-ox,-oy,dw,dh)}else{c.rotate(f.a-Math.PI);spr('flipR',-(dw-ox),-oy,dw,dh)}c.restore()});
    spr('plunger',LANE+1,528+plunge*18,14,24);
    const b=ball;if(b&&!(can.hold>0))spr('ball',b.x-R-1,b.y-R-1,R*2+2,R*2+2);
    msgs.forEach(m=>{m.k++;c.globalAlpha=Math.max(0,1-m.k/50);popC(c,m.t,Math.max(m.t.length*9,Math.min(W-m.t.length*9,m.x)),m.y-m.k*.6,/獎洞|倍率/.test(m.t)?21:17,/獎洞|倍率/.test(m.t)?'#e8962a':'#e0609a');c.globalAlpha=1});msgs=msgs.filter(m=>m.k<50)}
  // 操作
  const setF=(i,on)=>{FL[i].on=on;(i?br:bl).classList.toggle('on',!!on)};
  const plDown=()=>{if(!running)return;plHold=true;bp.classList.add('on')};
  const plUp=()=>{if(!plHold)return;plHold=false;bp.classList.remove('on');if(ball&&ball.lane&&ball.y>=523)ball.vy=-(6+plunge*9.5);plunge=0};
  const hold=(el,dn,up)=>{el.addEventListener('pointerdown',e=>{e.preventDefault();dn()});['pointerup','pointerleave','pointercancel'].forEach(t=>el.addEventListener(t,up))};
  hold(bl,()=>setF(0,1),()=>setF(0,0));hold(br,()=>setF(1,1),()=>setF(1,0));hold(bp,plDown,plUp);
  cv.addEventListener('pointerdown',e=>{if(!running)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;if(ball&&ball.lane&&x>.85)return plDown();setF(x<.5?0:1,1)});
  cv.addEventListener('pointerup',()=>{setF(0,0);setF(1,0);plUp()});cv.addEventListener('pointercancel',()=>{setF(0,0);setF(1,0)});
  const KL=['ArrowLeft','z','Z'],KR=['ArrowRight','/','m','M'],KP=[' ','ArrowDown'];
  const kd=e=>{if(e.repeat)return;if(KL.includes(e.key))setF(0,1);if(KR.includes(e.key))setF(1,1);if(KP.includes(e.key)){e.preventDefault();plDown()}},ku=e=>{if(KL.includes(e.key))setF(0,0);if(KR.includes(e.key))setF(1,0);if(KP.includes(e.key))plUp()};
  document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
  function loop(){if(!document.body.contains(ov)){document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);return}
    if(running){const now=performance.now();tLeft-=Math.min(.1,(now-tLast)/1000);tLast=now;if(tLeft<=0){tLeft=0;running=false;ball=null;sfx('over');setTimeout(finish,900)}}   // v7.02：一顆珠子掉下去就結束；tLeft＝最長 P.max 秒（防卡住）
    if(running){for(let i=0;i<SUB;i++)step();if(plHold)plunge=Math.min(1,plunge+.02)}draw();requestAnimationFrame(loop)}
  hud();requestAnimationFrame(loop)}
// ---------- 🔨 打地鼠 ----------
// v6.91：打地鼠改版（島主 GPT 新機台＋新地鼠＋刺蝟，tools/mole/cut.py → assets/mole/）。洞＝[中心左右,中心上下,寬,高]（machine.webp 的 %）
const MOLE={a:760/1076,disp:[49.5,31.5,43,6],holes:[[26.1,42.7,16.2,5.7],[49.9,42.7,16.4,5.8],[73.7,42.6,16.3,5.8],[25.3,52.9,17.1,6],[50,53,17,6.1],[74.6,53,17,6.1],[24.4,64,18,6.8],[50.1,64.1,17.8,6.9],[75.5,64,17.9,6.8]],sec:30,cost:100,
  K:{m1:{up:'m1_up',hit:'m1_hit',run:'m1_laugh'},m2:{up:'m2_up'},m3:{up:'m3_up'},gold:{up:'gold_up'},hog:{up:'hog_up',hit:'hog_hit',run:'hog_mad'}}};
const mlImg=k=>'assets/mole/'+k+'.webp?v=691';
// v6.91：玩完送獎品（前端放進背包）：0～14 分零食 1 個；15～29 分零食 2 個或 40% 小玩具（≤🪙80）；30 分以上小玩具（≤🪙150）＋零食 1 個
/* v6.99：玩個毛每局獎品共用（tier 0＝零食 1、1＝零食 2 或 40% 小玩具≤80、2＝小玩具≤150＋零食），放進背包 */
function arcPrize(tier){const T=qBuyable('treat'),Y=m=>qBuyable('toy',m).filter(([id,x])=>(x.sz||1)<=1&&!x.mho&&!x.honor&&x.cat!=='xmas'),one=L=>L[Math.floor(Math.random()*L.length)][0];
  const out=[];if(tier>=2){out.push(one(Y(150)),one(T))}else if(tier>=1){if(Math.random()<.4)out.push(one(Y(80)));else out.push(one(T),one(T))}else out.push(one(T));
  out.forEach(id=>bagAdd(id,1));save();return out}
function arcPrizeShow(name,sc,pz,hint){setTimeout(()=>openModal(`<div class="mlprzw"><h3>${name}獎品</h3><p class="lead">得分 <b>${sc}</b>，送你：</p><div class="mlprz">${pz.map(id=>`<i>${itemIcon(id,'big')}<em>${esc(ITEMS[id].name)}</em></i>`).join('')}</div><p class="lead" style="font-size:12px">放進背包了${hint?'・'+hint:''}</p></div><div class="row2"><button data-close class="primary">好耶</button></div>`),500)}
// v7.02 彈珠台獎品：零食、種子、乾洗噴霧（等級 0＝一樣、1＝兩樣、2＝三樣含噴霧）
function pbPrize(t){const one=L=>L[Math.floor(Math.random()*L.length)][0],S=()=>one(qBuyable('treat')),D=()=>one(qBuyable('seed')),R=[S,D,()=>DRY_ID];
  const out=t>=2?[DRY_ID,S(),D()]:t>=1?[S(),Math.random()<.5?DRY_ID:D()]:[(Math.random()<.6?S:D)()];out.forEach(id=>bagAdd(id,1));save();return out}
function molePrize(sc){return arcPrize(sc>=30?2:sc>=15?1:0)}
function moleGame(){const {ov,upd}=arcOv('<img class="mic" src="assets/arcade/arcic_mole.webp" alt="">打地鼠');const M=document.createElement('div');M.className='arcmach mlm ml2';M.style.setProperty('--a',MOLE.a);M.innerHTML=`<img class="bg" src="${mlImg('machine')}" alt="">`;ov.appendChild(M);
  ['m1_up','m1_hit','m1_laugh','m2_up','m3_up','gold_up','hog_up','hog_hit','hog_mad','ham_swing','ham_hit','pow','dizzy','dust'].forEach(k=>{const i=new Image();i.src=mlImg(k)});
  const [dx,dy,dw,dh]=MOLE.disp,disp=document.createElement('div');disp.className='disp';Object.assign(disp.style,{left:dx+'%',top:dy+'%',width:dw+'%',height:dh+'%'});disp.textContent='0';M.appendChild(disp);
  const bar=document.createElement('div');bar.className='mlbar';bar.innerHTML='<i></i>';ov.appendChild(bar);
  const msg=document.createElement('div');msg.className='arcmsg';msg.innerHTML=`地鼠冒出來就打！連續打中會加倍<br><small>金色地鼠 +3・小刺蝟不要打（−2）</small>`;ov.appendChild(msg);
  const IN=arcIntro(ov,{name:'打地鼠',ic:mlImg('machine'),cost:`一局 🪙${MOLE.cost}`,how:['地鼠冒出來就打，打中 <b class="g">+1</b>','連續打中 5 隻以上，每隻 <b class="g">+2</b>','<b class="o">金色地鼠</b>跑很快，打中 <b class="g">+3</b>','<b class="r">小刺蝟</b>不要打，打到 <b class="r">−2</b>',`一局 <b class="t">${MOLE.sec} 秒</b>，每局都有獎品`],ac:'mole',prize:'比這週最高分・前三名 🪙1000／750／500',
    start:()=>go(),rank:arcRank,more:'獎品說明',moreFn:moleRules});IN.show();
  const ham=document.createElement('img');ham.className='mlham';ham.alt='';M.appendChild(ham);let hamT=0;
  // 每個洞：.mlh 是點擊範圍；.mlw 只露出洞口以上＋洞的下半圈（地鼠從洞裡冒出來），.mole 在裡面上下
  const H=MOLE.holes.map(([x,y,w0,h0],i)=>{const w=w0*1.16,h=h0*1.22;const b=document.createElement('button');b.className='hole mlh';const up=w*2.2,ht=h+up;
    Object.assign(b.style,{left:(x-w/2-3)+'%',top:(y-h/2-up*.8)+'%',width:(w+6)+'%',height:(h+up*.8+2)+'%',zIndex:10+i,transform:'none'});
    const hp=h/2/ht*100;b.innerHTML=`<div class="mlw" style="left:${3/(w+6)*100}%;width:${w/(w+6)*100}%;bottom:${2/(h+up*.8+2)*100}%;height:${ht/(h+up*.8+2)*100}%;-webkit-mask-size:100% ${100-hp}%,100% ${hp*2}%;mask-size:100% ${100-hp}%,100% ${hp*2}%"><span class="mole"><img alt=""></span></div>`;
    M.appendChild(b);return {b,im:b.querySelector('img'),up:false,k:'m1',t:0,hit:false,x,y,w:w0,h:h0,top:y+h0*.6-w0*.62}});   // top＝冒出來時頭頂（machine 的 %）
  let score=0,combo=0,on=false,end=0,timer=0,tick=0;const show=()=>{disp.textContent=String(Math.max(0,score))};
  const at=(e,h,t)=>{Object.assign(e.style,{left:h.x+'%',top:t+'%'});M.appendChild(e)};
  const fx=(h,txt,col,big)=>{const f=document.createElement('span');f.className='hit'+(big?' big':'')+(col?' '+col:'');f.innerHTML=popT(txt);at(f,h,h.top-7);setTimeout(()=>f.remove(),700)};
  const pic=(h,src,cls)=>{const e=document.createElement('img');e.className=cls;e.src=mlImg(src);e.alt='';e.style.width=h.w*(cls==='mldu'?.8:1)+'%';at(e,h,cls==='mldu'?h.y-h.h*.3:cls==='mldz'?h.top+1:h.top+4);setTimeout(()=>e.remove(),cls==='mldz'?900:550)};
  const hide=(h,ms)=>{setTimeout(()=>{h.up=false;h.b.classList.remove('up','bonk','gold','hog')},ms||0)};
  const pop=()=>{if(!on)return;const el=MOLE.sec*1000-(end-Date.now()),k=Math.min(1,el/(MOLE.sec*1000));const free=H.filter(h=>!h.up);
    const many=k>.5&&Math.random()<.35?2:1;for(let q=0;q<many&&free.length;q++){const h=free.splice(Math.floor(Math.random()*free.length),1)[0],r=Math.random();
      h.k=r<.15?'hog':r<.23?'gold':['m1','m1','m2','m3'][Math.floor(Math.random()*4)];h.hit=false;h.im.src=mlImg(MOLE.K[h.k].up);
      h.b.classList.remove('bonk');h.b.classList.toggle('gold',h.k==='gold');h.b.classList.toggle('hog',h.k==='hog');h.up=true;h.b.classList.add('up');
      const life=(h.k==='gold'?1000:1500)-650*k;clearTimeout(h.t);h.t=setTimeout(()=>{if(!h.up||h.hit)return;
        if(h.k==='hog'){hide(h);return}combo=0;const R=MOLE.K[h.k].run;if(R){h.im.src=mlImg(R)}fx(h,'跑掉了','ms');pic(h,'dust','mldu');hide(h,R?380:0)},life)}
    timer=setTimeout(pop,900-380*k)};
  const swing=h=>{ham.style.left=h.x+'%';ham.style.top=(h.up&&!h.hit?h.top+4:h.y)+'%';
    ham.src=mlImg('ham_swing');ham.className='mlham on';clearTimeout(hamT);hamT=setTimeout(()=>{ham.src=mlImg('ham_hit');ham.className='mlham on dn';hamT=setTimeout(()=>ham.className='mlham',260)},70)};
  // 點哪一隻：先看手指在不在冒出來的地鼠身上（重疊時前排優先），沒有就算最近的洞（打空）
  const pick=e=>{const r=M.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*100,py=(e.clientY-r.top)/r.height*100;
    const on1=H.filter(h=>h.up&&!h.hit&&Math.abs(px-h.x)<h.w*.62&&py>h.top-2&&py<h.y+h.h*.9).sort((a,b)=>b.y-a.y)[0];if(on1)return on1;
    return H.map(h=>[h,Math.hypot(px-h.x,(py-h.y)*1.4)]).sort((a,b)=>a[1]-b[1])[0][0]};
  M.addEventListener('pointerdown',e=>{if(!on||!e.target.closest('.mlh'))return;e.preventDefault();const h=pick(e);swing(h);
    if(!h.up||h.hit){combo=0;h.b.classList.remove('miss');void h.b.offsetWidth;h.b.classList.add('miss');return}
    h.hit=true;clearTimeout(h.t);const K=MOLE.K[h.k];if(K.hit)h.im.src=mlImg(K.hit);h.b.classList.add('bonk');
    if(h.k==='hog'){score-=2;combo=0;fx(h,'−2 好痛！','bd',true);sfx&&sfx('poo');M.classList.remove('shake');void M.offsetWidth;M.classList.add('shake');setTimeout(()=>{if(h.hit&&h.up)h.im.src=mlImg('hog_mad')},300);hide(h,650)}
    else{combo++;const add=h.k==='gold'?3:combo>=5?2:1;score+=add;fx(h,'+'+add,h.k==='gold'?'gd':'',add>1);pic(h,'pow','mlpow');pic(h,'dizzy','mldz');
      sfx&&sfx(h.k==='gold'?'bonus':combo>=5&&combo%5===0?'combo2':'pop');if(navigator.vibrate)try{navigator.vibrate(25)}catch(x){}hide(h,420)}
    show()});
  const go=()=>{if(on)return;if(!arcCoin(MOLE.cost))return;IN.hide();upd();score=0;combo=0;show();on=true;msg.textContent='準備……';arcCount(ov,go2,MOLE.cost)};
  const go2=()=>{const TK={};end=Date.now()+MOLE.sec*1000;msg.textContent='開始！';setTimeout(pop,400);

    tick=setInterval(()=>{const left=Math.max(0,end-Date.now());bar.querySelector('i').style.width=(left/(MOLE.sec*1000)*100)+'%';msg.textContent=combo>=5?`🔥 連擊 ${combo}！每隻 +2`:`剩下 ${Math.ceil(left/1000)} 秒・連擊 ${combo}`;arcTk(TK,left/1000);if(left<=0){clearInterval(tick);finish()}},150)};
  const finish=async()=>{on=false;clearTimeout(timer);H.forEach(h=>{clearTimeout(h.t);hide(h)});const sc=Math.max(0,score);upd();sfx('over');
    const pz=molePrize(sc);msg.innerHTML=`時間到！得分 <b>${sc}</b>`;arcPrizeShow('打地鼠',sc,pz,sc<15?'15 分以上可能拿到小玩具':sc<30?'30 分以上一定有小玩具':'');IN.show(`這局得分 <b>${sc}</b>`);
    try{const r=await call('arcadeScore',Object.assign(cred(),{score:sc}),true);if(r&&r.best){if(r.newBest)sfx('fanfare');IN.show(`這局得分 <b>${sc}</b><br>${r.newBest?'本週新紀錄！':'本週最高'} <b>${r.best}</b> 分・第 <b>${r.rank}</b> 名`)}}catch(e){}};
  ov.querySelector('.x').addEventListener('click',()=>{on=false;clearTimeout(timer);clearInterval(tick)})}
