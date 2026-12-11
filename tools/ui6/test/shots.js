// v6.00 新素材截圖：node tools/ui6/test/shots.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{S.houses.h1.slot=202}});
  await pg.waitForTimeout(2500);const cl=()=>pg.evaluate(()=>{try{closeModal()}catch(e){}});await cl();await pg.waitForTimeout(300);await cl();
  await pg.evaluate(()=>{MHZ='wdeco';decoShop('mh')});await pg.waitForTimeout(1500);
  console.log('wdeco',await pg.evaluate(()=>MH.subKeys('wdeco').length),await pg.evaluate(()=>MH.price('wdx_01')));
  await pg.screenshot({path:out+'/wdeco.png'});
  await pg.evaluate(()=>document.querySelector('.mhzg').scrollIntoView({block:'end'}));await pg.evaluate(()=>{const s=document.querySelector('#sheet');s&&(s.scrollTop=1400)});await pg.waitForTimeout(800);await pg.screenshot({path:out+'/wdeco2.png'});
  await cl();await pg.evaluate(()=>{window.rollPack0=rollPack;rollPack=h=>({type:'mhf',items:['wdx_05']});DB.game.tickets=3;openPack({free:1})});await pg.waitForTimeout(1500);
  await pg.evaluate(()=>{const p=document.querySelector('#pk');p&&p.click()});await pg.waitForTimeout(1600);await pg.screenshot({path:out+'/pack1.png'});
  await br.close()})();
