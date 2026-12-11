// 玩個毛＋毛宅裝潢截圖：node tools/isle3/test/arc.js <輸出資料夾> [normal]
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.',nm=process.argv[3]==='normal';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{S.houses.h1.slot=202;if(nm)delete S.houses.h1.mh}});
  await pg.waitForTimeout(3000);for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}await pg.screenshot({path:out+'/isle.png'});
  await pg.evaluate(()=>openArcade());await pg.waitForTimeout(1500);await pg.screenshot({path:out+'/arc.png'});
  await pg.evaluate(()=>{const b=document.querySelector('.arcm');b&&b.click()});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/arc2.png'});
  await pg.evaluate(()=>{try{closeModal()}catch(e){}document.querySelectorAll('.arcov,.arcgame').forEach(x=>x.remove());});
  for(const t of ['scene','room','cab','wall','mh']){await pg.evaluate(t=>{try{closeModal()}catch(e){}decoShop(t);document.querySelectorAll('details.dcfold').forEach(d=>d.open=true)},t);await pg.waitForTimeout(900);await pg.screenshot({path:out+'/dc_'+t+(nm?'_n':'')+'.png'})}
  await br.close()})();
