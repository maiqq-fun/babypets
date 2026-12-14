// v6.93 截圖：大廳（整理毛毛櫃機台）、整理毛毛櫃開頭／玩的時候、推幣機
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);
  const cl=()=>pg.evaluate(()=>{closeModal&&closeModal()});await cl();
  await pg.evaluate(()=>openArcade());await pg.waitForTimeout(1500);await cl();await pg.screenshot({path:OUT+'/v_arc.png'});
  await pg.evaluate(()=>{document.querySelectorAll('.arcm').forEach(b=>{if(b.textContent.includes('整理'))b.click()})});await pg.waitForTimeout(1200);await pg.screenshot({path:OUT+'/v_tmhome.png'});
  await pg.evaluate(()=>document.querySelector('.tmst1').click());await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/v_tmplay.png'});
  await pg.evaluate(()=>document.querySelector('.tmpa').click());await pg.waitForTimeout(600);await pg.screenshot({path:OUT+'/v_tmpause.png'});
  await pg.evaluate(()=>{document.querySelector('.tmhm').click()});await pg.waitForTimeout(500);await pg.evaluate(()=>document.querySelector('.arcov .x').click());
  await pg.evaluate(()=>{const A=arcG();A.tok=50;A.psh=null;pusherGame()});await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/v_psh.png'});
  await pg.evaluate(()=>document.querySelector('.pshlb').click());await pg.waitForTimeout(500);await pg.screenshot({path:OUT+'/v_pshlg.png'});
  await br.close()})();
