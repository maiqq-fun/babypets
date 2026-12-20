// 毛很多｜舞池尋寶（dance/index.html 的 iframe 介面 danceAPI）
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🪩 v3.70 練舞室（dance/index.html 用 iframe 開，透過 window.danceAPI 跟遊戲溝通）=================
const DANCE_TIX=100,DANCE_WIN_N=5,DANCE_KING_OK=15;let DANCE_ON=false;
window.DANCE_KING_OK=DANCE_KING_OK;
window.danceAPI={coins:()=>(DB.game&&DB.game.coins)||0,sfx:n=>{try{sfx(n)}catch(e){}},nick:()=>(DB.me&&DB.me.nick)||'',mus:()=>!!musOn,
  ticket(){const g=DB.game;if(!g)return '請先登入';if((g.coins||0)<DANCE_TIX)return `金幣不夠，一局要 ${DANCE_TIX}`;g.coins-=DANCE_TIX;save();try{updHud&&updHud();updTix&&updTix()}catch(e){}return true},
  pets(){const hr=Math.floor(Date.now()/HOUR);return (DB.pets||[]).filter(p=>!outAt(p.id)).sort((a,b)=>hash01(hr+'dc'+a.id)-hash01(hr+'dc'+b.id)).slice(0,8).map(p=>{const h=house(p.houseId);let img='';try{img=new URL(petBody(p),location.href).href}catch(e){}return {n:(h?h.name+'的 ':'')+p.name,img}}).filter(x=>x.img)},
  submit:async(mode,score)=>{DCEX=`這局 <b>${score}</b> 分`;const r=await call('danceScore',Object.assign(cred(),{mode,score}));if(r&&r.best)DCEX+=`<br>${r.newBest?'本週新紀錄！':'本週最高'} <b>${r.best}</b> 分・第 <b>${r.rank}</b> 名`;return r},
  lobby(){const v=$('#dancev');if(!v||!v._in)return;v.classList.remove('play');if(v._upd)v._upd();if(v._in.el.hidden)v._in.show(DCEX)},playing(){const v=$('#dancev');if(!v||!v._in)return;v._in.hide();v.classList.add('play');DCEX=''},setMus(on){musOn=!!on;avSave('mus',musOn);updMusBtns()},
  top:mode=>call('danceTop',Object.assign(cred(),{mode})),
  win(ok){const g=DB.game;if(!g)return null;const d=g.dw=g.dw||{n:0,tot:0};if(!ok)return {n:d.n,need:DANCE_WIN_N};d.n++;d.tot=(d.tot||0)+1;let prize=null;
    if(d.n>=DANCE_WIN_N){d.n=0;const b=bag(),L=RG.filter(x=>!(b['qfig_'+x.i]>0)),G=(L.length?L:RG)[Math.floor(Math.random()*(L.length||RG.length))],id='qfig_'+G.i;bagAdd(id,1);let img='';try{img=new URL(ITEMS[id].img,location.href).href}catch(e){}prize={name:ITEMS[id].name,img}}
    save();return {n:d.n,need:DANCE_WIN_N,prize}},
  close(){danceClose()},
  ck(s){try{localStorage.setItem('mhd_dck',JSON.stringify({s,at:Date.now(),me:DB.me&&DB.me.id}))}catch(e){}},ckClear(){try{localStorage.removeItem('mhd_dck')}catch(e){}}};
// v9.60（島主 12/20：舞池玩到快結束閃退、分數沒存）：玩的時候把分數記在手機；萬一被 iPhone 關掉，下次打開遊戲自動補送分數（只補一次）
function danceResume(){let c=null;try{c=JSON.parse(localStorage.getItem('mhd_dck')||'null')}catch(e){}if(!c)return;if(!DB.synced||!DB.me)return setTimeout(danceResume,3000);
  danceAPI.ckClear();if(c.me!==DB.me.id||!(c.s>0)||Date.now()-c.at>6*HOUR)return;
  call('danceScore',Object.assign(cred(),{mode:'king',score:c.s})).then(r=>{const w=danceAPI.win(c.s>=DANCE_KING_OK);toast(`上次舞池尋寶中斷了，找到的 ${c.s} 個已經幫你記上排行${r&&r.rank?`（本週第 ${r.rank} 名）`:''}${w&&w.prize?`，還送你「${w.prize.name}」`:''}`)}).catch(()=>{})}
setTimeout(danceResume,4000);
let DCEX='';
function danceOpen(){if(!needMe())return;if($('#dancev'))return;DANCE_ON=true;try{if(window.I5&&I5.on())I5.close()}catch(e){}document.body.classList.add('dcon');DCEX='';try{bgm.pause()}catch(e){}sfx&&sfx('tap');
  const {ov:v,upd}=arcOv('<img class="mic" src="assets/arcade/arcic_dance.webp" alt="">舞池尋寶');v.id='dancev';v._upd=upd;v.insertAdjacentHTML('afterbegin',`<iframe src="dance/index.html?v=${APP_VER}" title="舞池尋寶" allow="autoplay"></iframe>`);
  const L=()=>{try{return v.querySelector('iframe').contentWindow.__L}catch(e){return null}};v.querySelector('.x').onclick=danceClose;v.querySelector('.ah .musb').addEventListener('click',()=>{const g=L();if(g)g.mus(musOn)});
  v._in=arcIntro(v,{name:'舞池尋寶',ic:'assets/arcade/arc_dance.webp',cost:`一局 🪙${DANCE_TIX}`,ac:'king',how:['上面一次 <b>5 個</b>，找到就換下一個','<b class="t">3 分鐘</b>裡面，找到<b class="g">越多越好</b>，找到 1 個 1 分','找滿 <b class="g">160 個</b>就結束，剩下 1 秒再加 1 分','找到<b class="o">時鐘、鬧鐘</b>，時間 <b class="g">+10 秒</b>','<b class="r">點錯</b>的話，要等一下才能再點','時間到，沒找到的會亮出來'],prize:'比這週找到最多・前三名 🪙1000／750／500',
    start:()=>{const g=L();if(!g)return toast('舞池還在準備，等一下喔');if((DB.game.coins||0)<DANCE_TIX)return toast(`金幣不夠，要 🪙${DANCE_TIX}`);g.start()},rank:()=>gRank('king','舞池尋寶','分')});v._in.show()}
function danceClose(){const v=$('#dancev');if(v)v.remove();danceAPI.ckClear();DANCE_ON=false;document.body.classList.remove('dcon');setTimeout(()=>{try{i5Sync()}catch(e){}},400);try{renderArcade()}catch(e){}try{updHud&&updHud()}catch(e){}bgmSync()}

