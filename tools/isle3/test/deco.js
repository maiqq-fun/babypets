// 裝潢店截圖：node tools/isle3/test/deco.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{S.houses.h1.slot=202}});
  await pg.waitForTimeout(2500);const cl=()=>pg.evaluate(()=>{try{closeModal()}catch(e){}});await cl();await pg.waitForTimeout(300);await cl();
  await pg.evaluate(()=>{mode='day';renderIsland();document.querySelectorAll('.h3.fac')[4].click()});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/deco_scene.png'});
  await pg.evaluate(()=>document.querySelector('[data-sc="ocean"]').click());await pg.waitForTimeout(400);await pg.evaluate(()=>document.querySelector('#scyes').click());await pg.waitForTimeout(1200);
  await pg.screenshot({path:out+'/deco_bought.png'});console.log('owned ocean',await pg.evaluate(()=>owned('h1').has('ocean')),'coins',await pg.evaluate(()=>DB.game.coins));
  await pg.evaluate(()=>decoShop('mh'));await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/deco_mh.png'});
  const t=await pg.evaluate(()=>{const h=myHouse(),r={};for(let i=0;i<300;i++){DB.game.pity=0;const x=rollPack(h);r[x.type]=(r[x.type]||0)+1}return r});console.log('pack(mansion)',JSON.stringify(t));
  const t2=await pg.evaluate(()=>{const h=Object.assign({},myHouse(),{mh:null}),r={};for(let i=0;i<300;i++){DB.game.pity=0;const x=rollPack(h);r[x.type]=(r[x.type]||0)+1}return r});console.log('pack(normal)',JSON.stringify(t2));
  await pg.evaluate(()=>{DB.game.tickets=3;closeModal();openPack({free:1})});await pg.waitForTimeout(300);
  await br.close()})();
