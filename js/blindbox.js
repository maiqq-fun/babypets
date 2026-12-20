// 毛很多｜盲盒店
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🎁 盲盒店（v1.95）=================
// 機率和保底在後端抽，前端只知道名字和哪幾格是隱藏版（開箱時顯示金框「?」）
const BB_PRICE=200,BB_PITY=150,BB_RN={N:'普通',R:'稀有',S:'超稀有',H:'🌟 隱藏版！'};
// 島主自己上傳的系列（DB.bbx，id 從 101 開始）和內建的放在一起
const bbAll=()=>BB_SERIES.concat((Array.isArray(DB.bbx)?DB.bbx:[]).filter(S=>S&&S.id&&Array.isArray(S.f)));
const bbSer=sid=>bbAll().find(x=>x.id===+sid);
const bbId=(sid,i)=>`bb${sid}_${String(i+1).padStart(2,'0')}`;
// v2.86：圖片偶爾沒載到（網路斷一下）會變成破圖：自動重抓兩次，還是不行就先藏起來，不顯示破圖
function imgRetry(im){const n=+(im.dataset.rt||0);if(n>=2){im.style.visibility='hidden';return}im.dataset.rt=n+1;const u=im.src.replace(/([?&])rt=\d+/,'').replace(/[?&]$/,'');setTimeout(()=>{im.src=u+(u.includes('?')?'&':'?')+'rt='+(n+1)},600*(n+1))}
// v9.55 修邊與重畫的公仔沿用原尺寸，依系列和單品更新快取。
const BB_ART_955_SERIES=new Set([8,18,25,29,33,35,36,38,39,40,41,42,45,46,47,48]);
const BB_ART_955_ITEMS=new Set([
  "1_01","1_02","1_03","1_04","1_05","1_06","1_07","1_08",
  "1_09","2_01","2_02","2_03","2_04","2_05","2_06","2_07",
  "2_08","2_09","3_01","3_03","3_04","3_06","3_10","4_02",
  "4_06","4_08","5_01","5_03","5_05","5_06","9_03","9_04",
  "9_09","9_10","10_01","10_04","10_05","10_08","10_10","11_01",
  "11_02","11_03","11_05","11_07","11_08","11_09","11_10","12_01",
  "12_02","12_04","12_06","12_07","12_08","13_01","13_02","13_03",
  "13_04","13_05","13_06","13_07","13_08","13_10","14_01","14_02",
  "14_03","14_04","14_05","14_06","14_09","14_10","15_01","15_02",
  "15_03","15_04","15_06","15_07","15_08","15_10","16_02","16_04",
  "16_05","16_06","16_07","16_08","16_09","16_10","17_02","17_03",
  "17_04","17_05","17_07","17_08","17_09","17_10","19_01","19_02",
  "19_03","19_04","19_07","20_01","20_04","20_05","20_06","20_07",
  "20_10","21_01","21_02","21_03","21_04","21_05","21_06","21_07",
  "21_08","21_09","22_10","23_01","23_02","23_03","23_04","23_06",
  "23_08","23_09","23_10","27_06","28_02","28_04","28_05","28_10",
  "30_01","30_02","30_03","30_04","30_05","30_06","30_07","30_08",
  "31_02","31_03","31_04","31_05","31_07","31_08","31_09","31_10",
  "32_01","32_02","32_03","32_04","32_05","32_06","32_07","32_08",
  "32_10","44_01","44_02","44_03","44_05","44_07","44_08","44_10",

]);
function bbArtVersion(sid,i){
  if(BB_ART_955_SERIES.has(sid)||BB_ART_955_ITEMS.has(bbId(sid,i).slice(2)))return "?v=955";
  if([7,34,37,43].includes(sid) || (sid===15&&i===4) || (sid===30&&i>=8) ||
     (sid===31&&(i===0||i===5)) || (sid===32&&i===8) || (sid===44&&[3,5,8].includes(i))) return '?v=954';
  if((sid===46&&(i===3||i===4))||(sid===45&&i>=1&&i<=3)) return '?v=3';
  return sid>=29&&sid<=48?'?v=2':'';
}
const bbImg=(sid,i)=>{const S=bbSer(sid);return S&&Array.isArray(S.img)&&S.img[i]?S.img[i]:`assets/bb/${bbId(sid,i).slice(2)}.webp${bbArtVersion(+sid,i)}`};
const bbBox=sid=>{const S=bbSer(sid);return S&&S.box?S.box:`assets/bb/${sid}_box.webp?v=8`};   // v6.46：3、4、5、7、9 盒子重做，?v=7 讓手機重抓
function bbRegister(){bbAll().filter(S=>!S.off).forEach(S=>S.f.forEach((n,i)=>{if((S.x||[]).includes(i))return;ITEMS[bbId(S.id,i)]={name:n,emo:'🎁',kind:'fig',price:0,img:bbImg(S.id,i),bb:S.id}}))}
bbRegister();
const bbOn=()=>bbAll().filter(S=>!S.off).sort((a,b)=>b.id-a.id);   // v2.33：新的系列排前面
const bbIdx=S=>S.f.map((n,i)=>i).filter(i=>!(S.x||[]).includes(i));
function bbData(){const b=DB.bb&&typeof DB.bb==='object'?DB.bb:(DB.bb={});b.p=b.p||{};b.d=b.d||{};return b}
// v2.34：收集紀錄＝後端紀錄＋背包、展示櫃裡有的公仔（後端紀錄不見時也算得回來）
// v6.71：展示間裡的（可能是家人抽的）不算自己的收集，只看抽取紀錄＋背包
const bbDex=sid=>{const d=bbData().d[sid],out=Array.isArray(d)?d.slice():[],S=bbSer(sid),n=S?S.f.length:10,b=bag();
  for(let i=0;i<n;i++){const id=bbId(sid,i);if(!(+out[i]>0)&&(b[id]||0)>0)out[i]=1}return out};
// v2.67：自己的（抽過的紀錄、自己背包）vs 只有家人有（家裡展示櫃、家人背包）
const bbMine=(sid,i)=>{const d=bbData().d[sid];return (Array.isArray(d)&&+d[i]>0)||(bag()[bbId(sid,i)]||0)>0||!!(DB.game&&Array.isArray(DB.game.bf)&&DB.game.bf.includes(bbId(sid,i)))};   // v8.18：bf＝今日挑戰拿到的（擺出去了也算有）
let BBFC={t:0,s:null};
function bbFamSet(){const now=Date.now();if(BBFC.s&&now-BBFC.t<1500)return BBFC.s;const h=myHouse(),S=new Set();if(h){houseFigs(h).forEach(x=>S.add(x));(DB.players||[]).forEach(p=>{if(p.houseId===h.id&&p.id!==(DB.me&&DB.me.id))(p.figs||[]).forEach(x=>S.add(x))})}BBFC={t:now,s:S};return S}
const bbFam=(sid,i)=>bbFamSet().has(bbId(sid,i));
function bbShop(){if(!needMe())return;const v=document.createElement('div');v.className='bbv';v.id='bbv';document.body.appendChild(v);bbShopRender()}
function bbShopRender(){const v=$('#bbv');if(!v)return;const g=DB.game;
  v.innerHTML=`<div class="bbh"><b>🎁 MAIMINE 盲盒店<small>一盒 🪙${BB_PRICE}・每個系列 ${BB_PITY} 盒內必出隱藏版</small><small class="bblg"><i class="on"></i>你的<i class="fam"></i>只有家人有（含展示間）</small></b><span class="bbc">🪙 ${(g.coins||0).toLocaleString()}</span><button class="x">關閉</button></div>
  <div class="bbl">${bbOn().map(S=>{const n=bbIdx(S).filter(i=>bbMine(S.id,i)).length;return `<div class="bbcard" style="background:${S.c}"><img class="bx" src="${bbBox(S.id)}" alt=""><div class="inf">${S.en?`<span class="en">${esc(S.en)}</span>`:''}<b>${esc(S.n)}</b>
    <div class="tz">${S.t.map(i=>`<img src="${bbImg(S.id,i)}" alt="" onerror="imgRetry(this)">`).join('')}</div>
    <div class="dx">${bbIdx(S).map(i=>`<i class="${bbMine(S.id,i)?'on':bbFam(S.id,i)?'fam':''}"></i>`).join('')}<span class="mr">${n?`收集 ${n}/${bbIdx(S).length}`:`＋${bbIdx(S).length-3} 款等你發現`}</span></div></div>
    <button class="buy" data-bb="${S.id}">抽一盒<small>🪙${BB_PRICE}</small></button></div>`}).join('')}</div>`;
  v.querySelector('.x').onclick=()=>v.remove();v.querySelectorAll('[data-bb]').forEach(b=>b.onclick=()=>bbDraw(+b.dataset.bb))}
let bbBusy=false;
async function bbDraw(sid){const S=bbSer(sid),g=DB.game;if(!S||S.off||bbBusy)return;
  if((g.coins||0)<BB_PRICE)return toast(`金幣不夠，要 🪙${BB_PRICE}`);
  bbBusy=true;g.coins-=BB_PRICE;save();updTix&&updTix();bbShopRender();sfx&&sfx('coin');
  const own=S.f.map((x,i)=>bbMine(sid,i)),fam=S.f.map((x,i)=>!own[i]&&bbFam(sid,i));let res=null,err=null;
  const pr=call('bbDraw',{playerId:DB.me.id,sid},true).then(r=>res=r).catch(e=>err=e);
  const ov=document.createElement('div');ov.className='bbov';ov.innerHTML=`<div class="rays"></div><div class="ot">${S.en?esc(S.en)+'・':''}${esc(S.n)}</div><div class="stg"><img class="big shake" src="${bbBox(sid)}" alt=""><div class="tap">👆 點畫面任何地方打開</div></div><div class="grid"></div><div class="pity"></div><div class="bts"><button class="s">🗄️ 收進背包</button><button class="p">再抽一盒 🪙${BB_PRICE}</button></div>`;
  document.body.appendChild(ov);const W=ms=>new Promise(r=>setTimeout(r,ms));
  let tapped=false;ov.onclick=()=>{if(tapped)return;tapped=true;const tp=ov.querySelector('.tap');if(tp)tp.textContent='打開中…';const bg=ov.querySelector('.big');if(bg)bg.classList.add('fast')};const t0=Date.now();
  while(!tapped&&Date.now()-t0<8000)await W(80);await pr;
  if(err||!res||res.i==null){ov.remove();g.coins+=BB_PRICE;save();updTix&&updTix();bbShopRender();bbBusy=false;return toast((err&&err.message)||'盲盒店有點忙，錢退給你了，再試一次')}
  const fid=bbId(sid,res.i);bagAdd(fid,1);const b=bbData();b.p[sid]=res.pity;const d=bbDex(sid).slice();while(d.length<10)d.push(0);d[res.i]=(+d[res.i]||0)+1;b.d[sid]=d;save();
  const big=ov.querySelector('.big');big.classList.remove('shake');big.classList.add('pop');const tp=ov.querySelector('.tap');if(tp)tp.remove();
  await W(380);let fl=document.createElement('div');fl.className='bbflash go';document.body.appendChild(fl);setTimeout(()=>fl.remove(),600);ov.querySelector('.stg').innerHTML='';
  const IX=bbIdx(S),G=ov.querySelector('.grid');G.innerHTML=IX.map(i=>`<div class="slot${S.h.includes(i)?' hid':''}${own[i]?' own':fam[i]?' fam':''}"><img src="${bbImg(sid,i)}" alt=""></div>`).join('');
  const slots=[...G.querySelectorAll('.slot')],pos=Math.max(0,IX.indexOf(res.i));await W(450);
  let delay=55;const steps=2*slots.length+pos;for(let k=0;k<=steps;k++){slots.forEach(x=>x.classList.remove('cur'));slots[k%slots.length].classList.add('cur');await W(delay);if(k>steps-8)delay*=1.28}
  slots.forEach(x=>x.classList.remove('cur'));const H=res.r==='H';ov.classList.add(H?'gold':'reveal');slots[pos].classList.add('got');
  bbSpark(slots[pos],H?18:8,H?['✨','🌟','💛']:['✨','⭐']);sfx&&sfx(H?'levelup':'coin');await W(450);
  ov.querySelector('.stg').innerHTML=`<div class="hero"><img src="${bbImg(sid,res.i)}" alt=""><span class="bdg ${res.r}">${BB_RN[res.r]||''}</span><span class="hn">${esc(S.f[res.i])}${own[res.i]?'<small style="font-size:12px;opacity:.7"> （重複）</small>':' <small style="font-size:12px;color:#ffe9a6">NEW!</small>'}</span></div>`;
  await W(30);ov.querySelector('.hero').classList.add('on');if(H){await W(300);bbSpark(ov.querySelector('.stg'),26,['✨','🌟','💛','🎉'])}
  ov.querySelector('.pity').textContent=res.complete?`🏆 ${S.n} 全系列集滿了！`:H?`保底重新計算 0/${BB_PITY}`:`這個系列已經 ${res.pity} 盒沒出隱藏版・保底還差 ${BB_PITY-res.pity} 盒`;
  if(res.complete){grant(0,res.bonus||1000);toast(`🏆 集滿全系列，獎勵 🪙${res.bonus||1000}！`)}
  if(ONLINE&&H)feedPush(`🌟 ${DB.me.nick} 抽到了隱藏版「${S.f[res.i]}」！`);
  await W(400);const bt=ov.querySelector('.bts');bt.classList.add('on');bbBusy=false;
  bt.querySelector('.s').onclick=()=>{ov.remove();bbShopRender()};bt.querySelector('.p').onclick=()=>{ov.remove();bbShopRender();bbDraw(sid)}}
function bbSpark(el,n,emo){const r=el.getBoundingClientRect();for(let k=0;k<n;k++){const s=document.createElement('div');s.className='bbspark';s.textContent=emo[k%emo.length];
  s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+r.height/2)+'px';const a=Math.random()*6.28,d=60+Math.random()*120;s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),1200)}}

// v9.23：島主後台看盲盒公仔（v9.28 下架的不顯示）；sid＝只看那一個系列
function bbCatalog(sid){const L=bbAll().filter(S=>!S.off).slice().sort((a,b)=>b.id-a.id),S=sid?bbSer(sid):null;
  if(S){openModal(`<h3>🎁 ${esc(S.n)}</h3><p class="lead">第 ${S.id} 系列・${S.f.length} 隻${(S.h||[]).length?'・金框＝隱藏版':''}</p>
    <div class="bbcat">${S.f.map((n,i)=>`<div class="bbc${(S.h||[]).includes(i)?' h':''}${(S.x||[]).includes(i)?' x':''}"><img src="${bbImg(S.id,i)}" alt="" loading="lazy" onerror="imgRetry(this)"><span>${esc(n)}</span>${(S.h||[]).includes(i)?'<em>隱藏版</em>':(S.x||[]).includes(i)?'<em>沒放進盒子</em>':''}</div>`).join('')}</div>
    <div class="row2"><button id="bbcb">← 全部系列</button><button data-close>關閉</button></div>`);$('#bbcb').onclick=()=>bbCatalog();return}
  openModal(`<h3>🎁 盲盒公仔型錄</h3><p class="lead">全部 ${L.length} 個系列，點進去看每一隻</p>
    <div class="bbcat ser">${L.map(S=>`<button class="bbc" data-sid="${S.id}"><img src="${bbBox(S.id)}" alt="" loading="lazy" onerror="imgRetry(this)"><span>${esc(S.n)}</span><em>${S.f.length} 隻</em></button>`).join('')}</div>
    <div class="row2"><button data-close>關閉</button></div>`);
  document.querySelectorAll('.bbcat [data-sid]').forEach(b=>b.onclick=()=>bbCatalog(+b.dataset.sid))}
