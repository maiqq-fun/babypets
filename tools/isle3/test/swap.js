// 後端 v109：島主換房子可以跟選好的家互換。node tools/isle3/test/swap.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{S.houses.h1.slot=200;S.houses.h2.slot=201;
  for(let i=2;i<17;i++){const id='q'+i;S.houses[id]=Object.assign(JSON.parse(JSON.stringify(S.houses.h2)),{id,name:'家'+i,slot:200+i,pw:'x'+id})}}});
  await pg.waitForTimeout(3000);
  const r=await pg.evaluate(async()=>{localStorage.setItem('mhd_admin','x');const o={};try{o.a=await adminCall('adminMoveHouse',{houseId:'h1',slot:205})}catch(e){o.ae=e.message}await sync(true);o.s=['h1','q5'].map(id=>id+':'+house(id).slot).join(' ');return o});
  console.log(JSON.stringify(r));
  await pg.evaluate(()=>{try{closeModal()}catch(e){}adminSheet()});await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{const b=document.querySelector('[data-imain="h1"]');b.scrollIntoView();b.click()});await pg.waitForTimeout(1200);
  await pg.screenshot({path:out+'/swap.png'});await br.close()})();
