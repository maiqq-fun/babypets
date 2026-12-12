// v6.38：NPC 家的便便、錢袋、餵飯、摸摸、叫醒、遛遛（前端模擬，存在 DB.game.nps）
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg,B}=await H({dpr:1,pre:S=>{S.houses.h1.slot=200;S.houses.h1.r3=0;S.houses.h2.slot=203;S.houses.h2.r3=0}});
  await H.ready(pg);
  await pg.evaluate(async()=>{localStorage.setItem('mhd_admin','x');await adminCall('adminMoveHouse',{houseId:'h2',out:1});await sync(true)});
  const slots=await pg.evaluate(()=>[...npcSlots(new Set(DB.houses.map(h=>+h.slot)))]);
  const hid='npc'+slots[0];
  const info=await pg.evaluate(hid=>{const h=houseRaw(hid);return {poops:h.poops.length,drops:npcDrops(h).length,pets:h.pets.map(p=>p.name+'/'+p.trait+'/'+fullness(p)+'/'+(sleepState(p)?'zz':'awake'))}},hid);
  await pg.evaluate(hid=>openHome(hid),hid);await pg.waitForTimeout(3500);await pg.evaluate(()=>{try{closeModal()}catch(e){}});
  await pg.screenshot({path:out+'/c1_home.png'});
  const btn=await pg.evaluate(()=>['#feed','#sweep','#walkbtn','#giftbtn','#addnote'].map(s=>{const e=document.querySelector(s);return s+':'+(e&&getComputedStyle(e).display!=='none')}));
  const c0=await pg.evaluate(()=>DB.game.coins);
  // 撿錢袋
  const picked=await pg.evaluate(async()=>{const b=document.querySelector('#mhv .gift.coin');if(!b)return 'none';b.click();await new Promise(r=>setTimeout(r,800));return 'ok'});
  const c1=await pg.evaluate(()=>DB.game.coins);
  // 清便便（按打掃）
  await pg.evaluate(()=>document.querySelector('#sweep').click());await pg.waitForTimeout(1800);
  const p2=await pg.evaluate(hid=>houseRaw(hid).poops.length,hid);
  // 餵飯
  await pg.evaluate(()=>document.querySelector('#feed').click());await pg.waitForTimeout(1500);await pg.evaluate(()=>{try{closeModal()}catch(e){}});
  const fed=await pg.evaluate(hid=>houseRaw(hid).pets.map(p=>fullness(p)),hid);
  // 叫醒＋摸摸
  const wk=await pg.evaluate(async hid=>{const p=houseRaw(hid).pets[0];await call('wakePet',{playerId:DB.me.id,petId:p.id});return !sleepState(p)},hid);
  await pg.evaluate(()=>{const e=document.querySelector('#mhv .mpet');if(e)e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));if(e)e.click()});await pg.waitForTimeout(700);
  await pg.screenshot({path:out+'/c2_pat.png'});
  // 遛遛：帶自己的毛孩過來
  await pg.evaluate(()=>{document.querySelectorAll('.mpmenu').forEach(m=>m.remove());document.querySelector('#walkbtn').click()});await pg.waitForTimeout(600);
  await pg.screenshot({path:out+'/c3_walk.png'});
  await pg.evaluate(()=>document.querySelector('#sheet [data-w]').click());await pg.waitForTimeout(2500);
  await pg.screenshot({path:out+'/c4_walked.png'});
  const g=await pg.evaluate(hid=>({gs:guestsOf(hid).length,nps:JSON.stringify(DB.game.nps).length}),hid);
  await pg.evaluate(()=>save());await pg.waitForTimeout(2500);
  // 重新整理後還記得
  await pg.reload();await H.ready(pg);
  const after=await pg.evaluate(hid=>{const h=houseRaw(hid);return {poops:h.poops.length,drops:npcDrops(h).length,full:h.pets.map(p=>fullness(p)),gs:guestsOf(hid).length}},hid);
  console.log(JSON.stringify({hid,info,btn,picked,coins:[c0,c1],p2,fed,wk,g,after}));await br.close()})();
