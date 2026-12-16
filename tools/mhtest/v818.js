// v8.18 測試：遊戲開始頁每條說明不跳行、今日挑戰一天一次、combo、舞池尋寶開始頁、店面 NPC 毛孩。node tools/mhtest/v818.js <截圖資料夾> [手機寬]
const H=require('./h.js'),OUT=process.argv[2]||'/tmp',VW=+process.argv[3]||393;let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'OK  ':'BAD ',n,x===undefined?'':JSON.stringify(x))};
(async()=>{const errs=[],{B,br,pg}=await H({dpr:2,vp:{width:VW,height:793}});pg.on('pageerror',e=>errs.push(e.message));
const E=(f,a)=>pg.evaluate(f,a),W=t=>pg.waitForTimeout(t),shot=n=>pg.screenshot({path:`${OUT}/${n}_${VW}.png`}),cl=()=>E(()=>{try{closeModal()}catch(e){}document.querySelectorAll('#dirtpop').forEach(x=>x.remove())});
const lines=sel=>E(sel=>[...document.querySelectorAll(sel)].filter(e=>e.offsetWidth).map(e=>{const r=document.createRange();r.selectNodeContents(e);const T=[...r.getClientRects()].filter(q=>q.width>1&&q.height>8).map(q=>q.top+q.height/2).sort((a,b)=>a-b);let n=0,l=-99;T.forEach(t=>{if(t-l>9)n++;l=t});return [n,e.textContent,e.scrollWidth>e.clientWidth+1]}).filter(x=>x[0]>1||x[2]),sel);
try{await H.ready(pg);await E(()=>{localStorage.setItem('mhd_admin','x');localStorage.setItem('mhd_ft','0');window.dailyLogin=()=>{};window.dirtPop=()=>{};DB.game.coins=9000});await cl();
await E(()=>document.querySelector('#back').click());await W(400);await E(()=>openArcade());await W(900);await cl();
const G={pin:'pinballGame()',tidy:'ARCM.find(m=>m[0]==="tidy")[6]()',push:'pusherGame()',mole:'ARCM.find(m=>m[0]==="mole")[6]()',catch:'catchGame()',king:'danceOpen()'};
for(const k in G){await E(c=>{(0,eval)(c)},G[k]);await W(k==='king'?3500:900);let L=await lines('.aihow li,.aipz,.aih h2,.arcov .ah b');ok(k+' 開始頁沒有跳行',!L.length,L);await shot('g_'+k);
 if(await E(()=>{const b=document.querySelector('.aimore');if(b){b.click();return 1}})){await W(500);L=await lines('#sheet .ghg span b,#sheet .ghr u,#sheet .ghr em,#sheet h3');ok(k+' 說明沒有跳行',!L.length,L);await shot('h_'+k);await cl()}
 if(k==='king'){await E(()=>document.querySelector('#dancev .aist').click());await W(5200);ok('舞池開始後上面那排收起來',await E(()=>{const v=document.querySelector('#dancev'),s=v.querySelector('iframe').contentWindow.__S();return v.classList.contains('play')&&s.S.started&&v.querySelector('.aint').hidden}));await shot('g_king_play');
  await E(()=>{const q=document.querySelector('#dancev iframe').contentWindow.__S().S;q.score=3;q.t0-=1e6});await W(4500);await shot('g_king_end');await E(()=>document.querySelector('#dancev iframe').contentDocument.querySelector('#tolobby').click());await W(700);ok('回大廳＝同一個開始頁',await E(()=>!document.querySelector('#dancev .aint').hidden&&/找到/.test(document.querySelector('#dancev .aiex').textContent)));await shot('g_king_back');
  await E(()=>document.querySelector('#dancev .x').click());await W(500);ok('離開回玩個毛',await E(()=>!document.querySelector('#dancev')&&!!document.querySelector('#arcv')))}
 else await E(()=>{const x=document.querySelector('.arcov .x,.tmov .x');if(x)x.click()});await W(400);await cl()}
// 今日挑戰
await E(()=>{DB.game.ac=null;const a=acGet();a.i=1;save();acSheet()});await W(700);await shot('ac0');const f=await E(()=>DB.game.ac.f);ok('挑戰公仔先亮出來，而且是沒有的',await E(f=>!!f&&!(bag()[f]>0)&&document.querySelector('#sheet .acfig img').src.includes(itemSrc(f).split('?')[0]),f),f);
await E(()=>{acHook('catch',99999)});ok('沒按開始挑戰不算',await E(()=>!DB.game.ac.done&&DB.game.ac.tr===0));
await E(()=>document.querySelector('#acgo').click());await W(900);ok('開始頁寫著今日挑戰',await E(()=>!!document.querySelector('.aich')));await shot('ac1');
await E(()=>acHook('catch',10));ok('沒達標機會就用掉',await E(()=>DB.game.ac.tr===2&&!DB.game.ac.done));await E(()=>acHook('catch',99999));ok('用掉後再高分也不算',await E(()=>!DB.game.ac.done));
await E(()=>acSheet());await W(400);await shot('ac2');await cl();
await E(()=>{DB.game.ac.tr=1;acHook('catch',99999)});ok('達標拿到公仔、盲盒區變彩色（擺出去也算）',await E(f=>{const b=bag()[f]>0;delete DB.game.bag[f];const m=/^bb0*(\d+)_0*(\d+)$/.exec(f);let c=false;bbAll().forEach(S=>S.f.forEach((_,i)=>{if(bbId(S.id,i)===f)c=bbMine(S.id,i)}));return b&&c&&DB.game.ac.done===1},f));await E(()=>acSheet());await W(300);await shot('ac3');await cl();
// combo
await E(()=>{document.querySelectorAll('.arcov').forEach(x=>x.querySelector('.x').click());catchGame();document.querySelector('.aist').click()});await W(5200);await E(()=>{const c=document.querySelector('.ctcb');c.hidden=false;c.innerHTML='<small>COMBO</small>12';c.className='ctcb c1 pp'});await E(()=>document.fonts.load('700 60px "MH Round"','0123COMBO')).catch(()=>{});await W(900);console.log('字體',await E(()=>[...document.fonts].filter(f=>f.family.includes('MH Round')&&f.status==='loaded').length));await shot('combo');await E(()=>document.querySelector('.arcov .x').click());
// 店面 NPC 毛孩
await E(()=>document.querySelector('#arcv [data-back]').click());await W(400);
for(const pl of ['shop','center']){await E(pl=>pl==='shop'?openShop2():openCenter(),pl);await W(1200);await cl();await E(()=>document.querySelector('#facnpc').click());await W(400);await E(()=>document.querySelector('#npAdd').click());await W(200);await E(()=>document.querySelector('#npAdd').click());await W(400);await shot('npc_'+pl);const L=await lines('#sheet h3,#sheet .lead,#sheet .act');ok(pl+' NPC 設定沒有跳行',!L.length,L);
 await E(()=>document.querySelector('#npSave').click());await W(1500);ok(pl+' 毛孩出現、存到後端',await E(()=>home.pets.filter(r=>NPET[r.id]&&r.el.isConnected).length)===2&&(B.STORE.meta.npc||{})['f_'+pl].p.length===2,B.STORE.meta.npc);
 await E(()=>sync(true));await W(900);ok(pl+' 同步後還在',await E(()=>home.pets.filter(r=>NPET[r.id]).length)===2);await E(()=>home.pets[0].el.click());await W(200);ok(pl+' 摸了有反應',await E(()=>home.pets[0].state==='happy'));await W(2500);await shot('npcin_'+pl);
 const a=await E(()=>home.pets.map(r=>r.x));let s=0,mv=0;while(!mv&&s++<30){await W(1000);mv=await E(a=>home.pets.some((r,i)=>Math.abs(r.x-a[i])>15),a)}ok(pl+' 會走動',mv);
 ok(pl+' 兩隻會互動',await E(async()=>{const w=t=>new Promise(r=>setTimeout(r,t));let hit=0;const o=window.hSocial;for(let i=0;i<40&&!hit;i++){home.pets.forEach(r=>{r.soc=0;r.until=0});await w(500);hit=home.pets.some(r=>r.soc>Date.now())}return hit}));
 await E(()=>{const r=facFeed()});await W(700);const t=await E(()=>document.querySelector('#toast').textContent);ok(pl+' 可以餵飯',/餵|飽/.test(t),t);await E(()=>document.querySelector('#centerv [data-back],#cback').click());await W(500)}
// NPC 豪宅設定還能用
const hid=await E(()=>{const s=typeof npcHouse==='function'&&npcHouse(216);return s&&s.id});await E(h=>npcAdmin(h),hid);await W(400);await shot('npc_home');ok('NPC 豪宅設定照舊',await E(()=>!!document.querySelector('#npSave')&&!document.querySelector('#npStaff')));
ok('沒有程式錯誤',!errs.length,errs)}catch(e){bad++;console.log('ERR',e.message)}
console.log(bad?bad+' 項沒過':'全部通過');await br.close();process.exit(0)})()
