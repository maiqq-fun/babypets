// v6.08：島主下架背景。node tools/isle3/test/bgoff.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{S.houses.h1.slot=202}});
  await pg.waitForTimeout(3000);for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
  await pg.evaluate(()=>{localStorage.setItem('mhd_admin','x');bgOrg('scene')});await pg.waitForTimeout(1000);
  const id=await pg.evaluate(()=>{const b=document.querySelector('[data-bg]');b.click();return b.dataset.bg});await pg.waitForTimeout(400);
  await pg.evaluate(()=>{document.querySelectorAll('[data-bg]')[2].click()});await pg.waitForTimeout(400);
  await pg.screenshot({path:out+'/bg1.png'});
  await pg.evaluate(()=>document.querySelector('#bgsv').click());await pg.waitForTimeout(1500);
  console.log(id,'off?',await pg.evaluate(id=>bgOff(id),id),'inShop?',await pg.evaluate(id=>sceneList().some(c=>c.id===id),id));
  await pg.evaluate(()=>bgOrg('f2'));await pg.waitForTimeout(600);await pg.screenshot({path:out+'/bg2.png'});
  await br.close()})();
