// v6.27：豪宅點「家人／今天來過」打開名單、毛二街出清圖示
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H();await H.ready(pg);
  await pg.evaluate(()=>{const d=document.querySelector('#dirtpop');if(d)d.remove();try{closeModal()}catch(e){}});await pg.waitForTimeout(500);await pg.click('#mhFam');await pg.waitForTimeout(600);
  console.log('mhFam 打開：',await pg.evaluate(()=>{const m=document.querySelector('#modal');return !!m&&getComputedStyle(m).display!=='none'&&/家人/.test(m.textContent)}));
  await pg.screenshot({path:out+'/fam.png'});
  await pg.evaluate(()=>{closeModal();document.querySelector('#back').click()});await pg.waitForTimeout(1500);await pg.evaluate(()=>openHome(SHOP_ID));await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(400);
  await pg.screenshot({path:out+'/shop2.png'});
  console.log('除濕機：',await pg.evaluate(()=>ITEMS.z5_46.name+' '+ITEMS.z5_46.cat));
  await br.close()})();
