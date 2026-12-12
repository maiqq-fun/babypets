// 後端 v113：r3 是文字 "0"（試算表讀回來的樣子）也要互換，不能把選好的家丟到別處
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{S.houses.h1.slot=200;S.houses.h2.slot=201;
  for(let i=2;i<16;i++){const id='q'+i;S.houses[id]=Object.assign(JSON.parse(JSON.stringify(S.houses.h2)),{id,name:'家'+i,slot:200+i,pw:'x'+id,r3:'0'})}S.houses.h1.r3='0';S.houses.h2.r3='0';}});
  await pg.waitForTimeout(3000);
  const r=await pg.evaluate(async()=>{localStorage.setItem('mhd_admin','x');const o={};try{o.a=await adminCall('adminMoveHouse',{houseId:'h1',slot:205})}catch(e){o.ae=e.message}await sync(true);o.s=['h1','q5'].map(id=>id+':'+house(id).slot).join(' ');return o});
  console.log(JSON.stringify(r));
  await pg.evaluate(()=>{try{closeModal()}catch(e){}adminSheet()});await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{const b=document.querySelector('[data-imain="h1"]');b.scrollIntoView();b.click()});await pg.waitForTimeout(1200);
  await pg.screenshot({path:out+'/swap.png'});await br.close()})();
