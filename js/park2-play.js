// 毛很多｜新公園玩法（第 10 批，島主 12/20；數字照 PARK_REDESIGN.md 8.4）
// 一開始就載入（菜叔的任務在哪都能交）：公園狀態（後端 pkState）、蘑菇田＋籃子（存自己的 DB.game.pkm／pkb）、菜叔麻煩任務（DB.game.vq2）、
// 撿垃圾獎勵（DB.game.pktr）、Lily 收失物＋一週一次送禮（DB.game.pkLily）、失物招領處（全島共用，後端 pkLost）、找幸運草旅客（DB.game.pkcg）、寶箱（後端 pkChest）。
// 畫面在 js/park2.js（公園）、js/park2-dig.js（幸運草地、蘑菇林）。
const PKP=(()=>{
const H=36e5,DAY=864e5,rnd=n=>Math.floor(Math.random()*n);
const srng=s=>{let h=1779033703;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const twDay=()=>new Date(Date.now()+8*H).toISOString().slice(0,10);
const dayIdx=d=>Math.floor(Date.parse(d)/DAY),dow=d=>(new Date(Date.parse(d)).getUTCDay()+6)%7,weekOf=d=>dayIdx(d)-dow(d);
// ---------- 公園狀態（後端）：今天還剩幾片四葉草、寶箱、找幸運草旅客、失物招領處 ----------
let ST=null,STAT=0,TEST=null;
async function state(force){if(!force&&ST&&Date.now()-STAT<60e3)return view();if(ONLINE)try{ST=await api('pkState',cred());STAT=Date.now()}catch(e){}return view()}
function view(){const s=Object.assign({four:8,chest:null,cg:null,lost:[]},ST||{});if(TEST){if(TEST.chest)s.chest=TEST.chest;if(TEST.cg)s.cg=TEST.cg}const now=Date.now();if(s.chest&&now>s.chest.until)s.chest=null;if(s.cg&&now>s.cg.until)s.cg=null;return s}
// 島主測試：寶箱、找幸運草旅客馬上出現（只在這支手機、開寶箱不給錢）
function test(){TEST={chest:{id:'test',spot:rnd(6),until:Date.now()+H,open:''},cg:{id:'test'+Date.now(),until:Date.now()+H}};return view()}
// ---------- 蘑菇田：每人 10 格，採掉的每 90 分鐘長一朵 ----------
const MC=[['red','紅',16,'mu_i0'],['white','白',14,'mu_j5'],['brown','咖啡',14,'mu_i1'],['green','綠',12,'mu_j0'],['blue','藍',10,'mu_j1'],['orange','橘',10,'mu_j2'],['pink','粉',8,'mu_j3'],['purple','紫',8,'mu_i4'],['yellow','金黃',8,'mu_j4']];
const MCI=Object.fromEntries(MC.map(c=>[c[0],c])),RARE=['pink','purple','yellow'],GROW=90*60e3,SLOTS=10,ROT=3*DAY;
const muImg=c=>'assets/park2/dig/'+(c==='gold'?'mu_i3':MCI[c][3])+'.webp',muName=c=>c==='gold'?'金香菇':MCI[c][1]+'蘑菇';
function rollColor(){const miss=hardMiss().concat(qMushMiss());if(miss.length&&Math.random()<.5)return miss[rnd(miss.length)];if(Math.random()<.01)return 'gold';let r=Math.random()*100;for(const c of MC)if((r-=c[2])<0)return c[0];return 'red'}
function field(){const g=DB.game,now=Date.now();let f=g.pkm;if(!f||!Array.isArray(f.s)||f.s.length!==SLOTS)f=g.pkm={s:Array(SLOTS).fill(''),t:now-GROW*SLOTS};
  let ch=0;while(now-f.t>=GROW){const e=f.s.map((c,i)=>c?-1:i).filter(i=>i>=0);if(!e.length){f.t=now;break}f.s[e[rnd(e.length)]]=rollColor();f.t+=GROW;ch=1}if(ch)save();return f}
const nextGrow=()=>{const f=field();return f.s.every(Boolean)?0:Math.max(0,f.t+GROW-Date.now())};
// 採一朵：金香菇進背包，其他放籃子；回傳說的話
function pick(i){const f=field(),c=f.s[i];if(!c)return null;
  if(c==='gold'){f.s[i]='';bagAdd('pk_gold',1);return '金香菇！收進背包了，可以賣給菜叔'}
  const b=basket();if(rotten(b))return {no:'籃子裡的菇爛掉了，先點籃子倒掉'};
  if(f.s.every(Boolean))f.t=Date.now();f.s[i]='';if(!bTotal(b))b.at=Date.now();b.m[c]=(+b.m[c]||0)+1;save();return muName(c)+'放進籃子了'}
// ---------- 籃子：一有菇開始算 3 天，沒交整籃爛掉 ----------
function basket(){const g=DB.game;if(!g.pkb||typeof g.pkb!=='object'||!g.pkb.m)g.pkb={at:0,m:{}};return g.pkb}
const bTotal=b=>Object.values(b.m).reduce((a,n)=>a+(+n||0),0),rotten=b=>bTotal(b)>0&&Date.now()-b.at>ROT,bLeft=b=>Math.max(0,b.at+ROT-Date.now());
function bTake(c,n){const b=basket();b.m[c]=(+b.m[c]||0)-n;if(b.m[c]<=0)delete b.m[c];if(!bTotal(b))b.at=0;save()}
function bDump(){const b=basket();b.m={};b.at=0;save()}
// ---------- 菜叔麻煩任務：一週 2～3 天（全島同一天），當天有效；從 0 開始一天做得完，但要來好幾趟 ----------
function hardDay(d){const w=weekOf(d),r=srng('vq2|'+w),n=2+Math.floor(r()*2);return [0,1,2,3,4,5,6].sort(()=>r()-.5).slice(0,n).includes(dow(d))}
function hard(){const d=twDay();if(!hardDay(d))return null;const g=DB.game;if(g.vq2&&g.vq2.d===d)return g.vq2;
  const r=srng(d+'|'+((DB.me&&DB.me.id)||'')),com=MC.map(c=>c[0]).filter(c=>!RARE.includes(c)).sort(()=>r()-.5).slice(0,3+Math.floor(r()*3)),rare=r()<.7?[RARE[Math.floor(r()*3)]]:[];
  const cols=com.concat(rare),cap=c=>RARE.includes(c)?3:6;let tot=Math.min(18+Math.floor(r()*5),cols.reduce((a,c)=>a+cap(c),0));const m={};cols.forEach(c=>{m[c]=1;tot--});
  while(tot>0){const c=cols[Math.floor(r()*cols.length)];if(m[c]<cap(c)){m[c]++;tot--}}
  const ks=Object.keys(CROP);g.vq2={d,m,c:ks[Math.floor(r()*ks.length)],cn:2+Math.floor(r()*2),rw:['seed','snack','dry'][Math.floor(r()*3)],done:0};save();return g.vq2}
function hardMiss(){const q=hard();if(!q||q.done)return [];const b=basket(),f=(DB.game.pkm||{}).s||[];return Object.keys(q.m).filter(c=>(+b.m[c]||0)+f.filter(x=>x===c).length<q.m[c])}
function hardHTML(){const q=hard(),b=basket(),rt=rotten(b),c=CROP[q.c],have=bag()[c.item]||0;
  const ok=!q.done&&!rt&&have>=q.cn&&Object.keys(q.m).every(k=>(+b.m[k]||0)>=q.m[k]);
  const row=(img,n,h,need)=>`<div class="vq2r${h>=need?' ok':''}"><img src="${img}" alt=""><span>${n}</span><b>${Math.min(h,need)}／${need}</b></div>`;
  return `<div class="vqbox"><div class="vqtop"><img src="assets/shop2/npc_veg_stand.webp" alt=""><div><b>今天菜叔有麻煩的任務！</b><small>${q.done?'今天的麻煩任務完成了，謝謝你！':'只有今天有效（晚上 12 點前）・菇要去毛毛公園的蘑菇林採，放在籃子裡'}</small></div></div>
    <div class="vq2g">${Object.keys(q.m).map(k=>row(muImg(k),muName(k),+b.m[k]||0,q.m[k])).join('')}${row(itemSrc(c.item),c.n,have,q.cn)}</div>
    ${rt?'<p class="lead">籃子裡的菇爛掉了，去蘑菇林點籃子倒掉再重新採</p>':''}
    <p class="lead">交給我的話：🪙 2000 和 ${q.rw==='seed'?'一包種子':q.rw==='snack'?'一份零食':'一罐寵物乾洗噴霧'}</p><div class="row2"><button class="primary" data-vq2="1" ${ok?'':'disabled'}>交給菜叔</button></div></div>`}
function hardDo(){const q=hard();if(!q||q.done)return;const b=basket(),c=CROP[q.c];if(rotten(b)||(bag()[c.item]||0)<q.cn||Object.keys(q.m).some(k=>(+b.m[k]||0)<q.m[k]))return toast('東西還不夠喔');
  Object.keys(q.m).forEach(k=>bTake(k,q.m[k]));bagAdd(c.item,-q.cn);
  const pool=q.rw==='seed'?vqSeeds():q.rw==='snack'?Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return it.kind==='treat'&&!it.off&&!it.limited&&!it.bday&&it.price>0}):['drysp'],it=pool[rnd(pool.length)];
  bagAdd(it,1);q.done=1;grant(20,2000);toast(`菜叔：太感謝了！給你 🪙2000 和 ${ITEMS[it].name}`);vegSheet('quest')}
// 平常的小任務偶爾也要一兩朵常見的菇（有新公園的人才會）
function vqMush(seed){const r=srng(seed);if(r()>.35)return null;const c=['red','white','brown','green'][Math.floor(r()*4)];return {c,n:1+Math.floor(r()*2)}}
// ---------- 撿垃圾：丟對桶子 +2 經驗、🪙5，一天最多算 20 個 ----------
function trashPay(){const g=DB.game,d=twDay();if(!g.pktr||g.pktr.d!==d)g.pktr={d,n:0};if(g.pktr.n>=20){save();return false}g.pktr.n++;grant(2,5);return true}
// ---------- Lily 收失物 ----------
const LOST=[['雨傘'],['小熊玩偶'],['草帽'],['圍巾'],['眼鏡'],['肉球鑰匙圈'],['錢包'],['手套'],['海灘球'],['水壺'],['相機'],['書'],['花朵髮夾'],['小鴨玩具'],['貓咪零錢包'],['項圈'],
  ['手機'],['耳機'],['手錶'],['毛線帽'],['小背包'],['便當盒'],['牽繩'],['逗貓棒'],['毛孩小毛衣'],['零食罐'],['化妝包'],['筆記本'],['珍珠項鍊'],['扇子'],['運動鞋'],['紙風車']].map((x,i)=>({k:'lo_'+i,n:x[0]}));   // v9.72 加 16 樣（lo_16～31）
const lostImg=k=>'assets/park2/dig/'+k+'.webp',lostName=k=>(LOST.find(x=>x.k===k)||{n:'東西'}).n;
const THANK=['謝謝你～我先幫失主收好。','好心人你好！這個我放到失物招領處囉。','又是你！今天也謝謝你幫忙。','收到～失主一定會很開心的。'];
const GIFT_SAY=['謝謝你，好心人！{島民}上次掉的手機找回來了，他說為了感謝島上的熱心居民，買了好多貓抓板要送給大家，這個給你！','跟你說喔，{島民}的錢包上禮拜也是好心人撿到的，他開心到買了一整箱逗貓棒，說要分給每個幫忙的人～','{島民}的寶貝項圈找回來了！他說毛孩戴回去那天一直搖尾巴，送你一份禮物給你家毛孩玩。','這是{島民}留在這裡的謝禮，他說謝謝撿到他鑰匙的人，讓他那天晚上不用睡門口，你也拿一份吧！','最近大家撿到好多東西，{島民}說這座島的人真的很好，請我把這個轉送給熱心的你～','{島民}的信找回來了，那是他奶奶寫給他的。他哭著說謝謝，還準備了小禮物，送你一個！',
  '{島民}說他整理家裡，發現之前買了好多玩具都還是新的，想分享給大家，這個送你！','{島民}家的毛孩長大了，以前的小衣服小玩具都用不到，託我送給熱心的人～','{島民}抽一番賞抽到好多一樣的，說與其放著不如送給好心人，這個給你吧！','{島民}說上次多虧有人撿到他的雨傘，他那天才沒淋濕。這是他準備的謝禮，送你家毛孩！','{島民}搬家整理出一大箱寵物用品，說留在這裡給幫忙找失物的人，這個給你～','今天服務處收到{島民}寄來的包裹，裡面寫：「謝謝撿到我東西的人」，大家都有一份喔！'];
function lilyGiftPool(){const pc=new Set((typeof UC!=='undefined'?UC:[]).filter(x=>x.s==='p').map(x=>x.k));return Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return !it.off&&!it.limited&&!it.mho&&!it.hid&&!it.bday&&it.price>0&&it.price<=1500&&(it.kind==='care'||(it.kind==='toy'&&pc.has(it.cat)))})}
// 交一樣失物：送到全島的失物招領處；8% 機會、一週最多一次送禮。回傳 {say, gift}
async function lilyTake(k){if(ONLINE)try{const r=await api('pkLost',Object.assign(cred(),{k}));if(ST&&r&&r.lost)ST.lost=r.lost}catch(e){if(!/不認識的動作/.test(e&&e.message||''))toast('失物招領處連不上：'+e.message)}
  const g=DB.game,w=String(weekOf(twDay()));if(g.pkLily!==w&&Math.random()<.08){const P=lilyGiftPool();if(P.length){const it=P[rnd(P.length)],ns=(DB.players||[]).filter(p=>p.houseId&&(!DB.me||p.id!==DB.me.id)).map(p=>p.nick),who=ns.length?ns[rnd(ns.length)]:'島民';
    g.pkLily=w;bagAdd(it,1);save();return {say:GIFT_SAY[rnd(GIFT_SAY.length)].replace(/\{島民\}/g,who),gift:it}}}
  return {say:THANK[rnd(THANK.length)]}}
// 失物招領處（Lily 的「看失物招領」）：大格櫃背景＋櫃子裡的東西；v9.72 同一種疊在一格寫 ×N（最新交來的種類放最上面）
// 有旅客在找東西（lc＝{k,who,done}）：上面寫「幫誰找什麼」，點到那一樣就還給他（後端 pkClaim 把一個從全島櫃子拿掉）
// 櫃子 4×5 格（背景圖 1080×1920 的座標）：每格中間 x、層板 y
const LCX=[183,424,659,895],LCY=[705,932,1148,1364,1586],LC_DAY=3;
function lcLeft(){const g=DB.game,d=twDay();if(!g.pklc||g.pklc.d!==d)g.pklc={d,n:0};return LC_DAY-g.pklc.n}
function lostGroups(lost){const G=[];(lost||[]).forEach(x=>{let o=G.find(y=>y.k===x.k);if(!o){o={k:x.k,n:[]};G.push(o)}if(o.n.indexOf(x.n)<0)o.n.push(x.n);o.c=(o.c||0)+1});return G.slice(0,20)}
async function claim(k){if(TEST||!ONLINE){if(ST)ST.lost=(ST.lost||[]).filter((x,i,a)=>i!==a.map(y=>y.k).lastIndexOf(k));return {ok:1}}
  try{const r=await api('pkClaim',Object.assign(cred(),{k}));if(ST&&r&&r.lost)ST.lost=r.lost;return {ok:1}}catch(e){return {no:/不認識的動作/.test(e&&e.message||'')?'失物招領處還在整理，晚點再來':e.message}}}
// v9.82 旅客委託「去失物招領找東西」（quests.js t:'pklo'）：櫃子裡多放一個只有自己看得到的，點了就拿到（不動全島櫃子）
async function lostView(lc){const s=await state(true),G=lostGroups(s.lost),QL=qLostL();
  QL.forEach(q=>{const o=lc&&!lc.got&&lc.k===q.k?null:G.find(x=>x.k===q.k&&!x.q);if(o)return o.c++;if(G.length>=20)G.pop();G.splice(Math.floor(srng(q.id)()*(G.length+1)),0,{k:q.k,n:[],c:1,q:1})});
  const v=document.createElement('div');v.id='pklost';v.className='noic';
  const ln=(lc&&!lc.got?[`<div data-l="lc">幫${esc(lc.who)}找<b>${esc(lostName(lc.k))}</b>，找到點一下就還給他</div>`]:[]).concat(QL.map(q=>`<div data-l="${q.id}">幫${esc(qG(q.g).n)}找<b>${esc(lostName(q.k))}</b>（委託），找到點一下帶走</div>`)),top=ln.length?`<div class="plq">${ln.join('')}</div>`:'';
  v.innerHTML=`<div class="pls">${G.map((x,i)=>`<div class="plo" data-i="${i}" style="left:${LCX[i%4]/10.8}%;top:${LCY[Math.floor(i/4)]/19.2}%"><img src="${lostImg(x.k)}" alt="${esc(lostName(x.k))}">${x.c>1?`<b>×${x.c}</b>`:''}</div>`).join('')}</div><div class="plbar"><button class="pb" data-x="1">回公園</button><b>失物招領處</b><span></span></div>${top}${G.length?'':'<p class="ple">現在沒有失物，大家都很小心～</p>'}`;
  document.body.appendChild(v);const S=v.querySelector('.pls'),fit=()=>{const k=Math.max(innerWidth/1080,innerHeight/1920);Object.assign(S.style,{width:1080*k+'px',height:1920*k+'px',left:(innerWidth-1080*k)/2+'px',top:(innerHeight-1920*k)/2+'px'})};fit();addEventListener('resize',fit);
  const offL=l=>{v.querySelector(`.plq [data-l="${l}"]`)?.remove();const p=v.querySelector('.plq');if(p&&!p.children.length)p.remove()},less=(e,x)=>{x.c--;if(x.c<=0)return e.remove();const b=e.querySelector('b');if(b){if(x.c>1)b.textContent='×'+x.c;else b.remove()}};
  let busy=0;S.querySelectorAll('.plo').forEach(e=>e.onclick=async()=>{const x=G[+e.dataset.i],nm=lostName(x.k),lcHit=lc&&!lc.got&&x.k===lc.k&&!x.q,tq=!lcHit&&qLostL().find(q=>q.k===x.k);
    if(tq){tq.st=1;tq.report='我在失物招領處找到'+nm+'了！';save();qQuick();offL(tq.id);less(e,x);if(typeof sfx==='function')sfx('ssr');return toast('找到'+nm+'了！回去還給「'+qG(tq.g).n+'」吧')}
    if(!lc||lc.got||x.k!==lc.k)return toast(nm+(x.c>1?' ×'+x.c:'')+'：'+x.n.slice(0,3).join('、')+(x.n.length>3?' 等人':'')+' 撿到的');
    if(busy)return;if(lcLeft()<=0)return toast('今天已經幫 '+LC_DAY+' 位旅客找回東西了，明天再來');busy=1;const r=await claim(x.k);busy=0;
    if(!r.ok)return toast(r.no||'沒拿到，再試一次');lc.got=1;DB.game.pklc.n++;save();if(typeof sfx==='function')sfx('coin');
    const c=100+rnd(101);grant(10,c);offL('lc');less(e,x);
    toast('找到了！把'+nm+'還給'+lc.who+'（🪙'+c+'）');if(lc.done)lc.done(c)});
  v.querySelector('[data-x]').onclick=()=>{removeEventListener('resize',fit);v.remove()}}
// ---------- 找幸運草的旅客：要 1 片（v9.62 島主），玩家自己選 🪙3600 或一件 3000 以上的家具（隨機 3 件挑 1） ----------
function cgGuest(cg){if(typeof RG==='undefined'||!RG.length||!cg)return null;const r=srng('cg|'+cg.id);return RG[Math.floor(r()*RG.length)]}
function cgFurn(){const mh=typeof isMH==='function'&&isMH(myHouse()),L=Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return it.kind==='toy'&&+it.price>=3000&&!it.off&&!it.limited&&!it.hid&&!it.bday&&(mh||!it.mho)&&it.cat});return L.sort(()=>Math.random()-.5).slice(0,3)}
function cgTalk(cg){const g=cgGuest(cg);if(!g)return;const G=DB.game,n=bag().pk_four||0;
  if(G.pkcg===cg.id)return openModal(`<div style="text-align:center"><img src="${g.img}" alt="" style="width:90px"><h3>${esc(g.n)}</h3><p class="lead">謝謝你的四葉草，我一定會幸福的！</p></div><div class="row2"><button data-close>關閉</button></div>`);
  if(n<1)return openModal(`<div style="text-align:center"><img src="${g.img}" alt="" style="width:90px"><h3>${esc(g.n)}</h3><p class="lead">我在找四葉幸運草…聽說這座公園的幸運草地有！<br>可以給我 1 片嗎？我會好好謝謝你的。</p><p class="lead">你有 ${n} 片四葉幸運草</p></div><div class="row2"><button data-close>好，我去找找</button></div>`);
  const F=cgFurn();openModal(`<div style="text-align:center"><img src="${g.img}" alt="" style="width:90px"><h3>${esc(g.n)}</h3><p class="lead">哇！你有 ${n} 片四葉幸運草！可以給我 1 片嗎？<br>謝禮你選一個：</p></div>
    <div class="shopgrid"><button class="si" data-cg="coin"><span class="ii big"><img src="assets/icon/coin.webp" alt="" onerror="this.remove()"></span><div class="sn">🪙 3600</div></button>${F.map(id=>`<button class="si" data-cg="${id}">${itemIcon(id,'big')}<div class="sn">${esc(ITEMS[id].name)}</div></button>`).join('')}</div><div class="row2"><button data-close>先不要</button></div>`);
  $('#sheet').querySelectorAll('[data-cg]').forEach(b=>b.onclick=()=>{if(DB.game.pkcg===cg.id||(bag().pk_four||0)<1)return;bagAdd('pk_four',-1);DB.game.pkcg=cg.id;const k=b.dataset.cg;
    if(k==='coin'){grant(10,3600);toast(g.n+'：謝謝你！這是 🪙3600')}else{bagAdd(k,1);grant(10,0);toast(g.n+'：謝謝你！'+ITEMS[k].name+'送你，放進背包了')}save();closeModal()})}
// ---------- 寶箱：有鑰匙才開得了，先開先拿 ----------
async function chestOpen(c){if(!c)return {no:'寶箱不見了'};if(c.open)return {no:'寶箱已經被 '+c.open+' 打開了'};if(!(bag().pk_key>0))return {no:'寶箱鎖住了…要在幸運草地翻到鑰匙才打得開'};
  if(c.id==='test'){TEST.chest=Object.assign({},c,{open:'你（測試）'});return {amt:0,test:1}}
  let r;try{r=await api('pkChest',Object.assign(cred(),{id:c.id}))}catch(e){STAT=0;return {no:e.message}}
  bagAdd('pk_key',-1);grant(30,r.amt);if(ST&&ST.chest)ST.chest.open=DB.me.nick;return {amt:r.amt}}
// 四葉草：全島一天 8 片（後端搶）
async function four(){if(TEST||!ONLINE){bagAdd('pk_four',1);return {ok:1}}try{const r=await api('pkFour',cred());if(ST)ST.four=r.left;bagAdd('pk_four',1);return {ok:1}}catch(e){if(ST)ST.four=0;return {no:e.message}}}
return {bHas:m=>{const b=basket();return !rotten(b)&&Object.keys(m).every(c=>(+b.m[c]||0)>=m[c])},state,view,test,srng,twDay,hardDay,MC,muImg,muName,field,nextGrow,pick,basket,bTotal,rotten,bLeft,bTake,bDump,hard,hardHTML,hardDo,vqMush,trashPay,LOST,lostImg,lostName,lilyTake,lostView,lcLeft,cgGuest,cgTalk,chestOpen,four}})();
