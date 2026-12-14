// v6.94 截圖：每個遊戲的開頭（模糊畫面＋浮窗）：整貨王、打地鼠、推幣機（＋結算後）
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);
  const cl=()=>pg.evaluate(()=>{closeModal&&closeModal();const m=document.querySelector('#mhv');if(m)m.style.display='none'});await cl();
  pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.evaluate(()=>{grant(0,5000);openArcade()});await pg.waitForTimeout(1500);await cl();await pg.screenshot({path:OUT+'/w_arc.png'});
  await pg.evaluate(()=>{document.querySelectorAll('.arcm').forEach(b=>{if(b.textContent.includes('整貨王'))b.click()})});await pg.waitForTimeout(1200);await pg.screenshot({path:OUT+'/w_tidy.png'});
  await pg.evaluate(()=>document.querySelector('.arcov .x').click());
  await pg.evaluate(()=>moleGame());await pg.waitForTimeout(1200);await cl();await pg.screenshot({path:OUT+'/w_mole.png'});
  await pg.evaluate(()=>{MOLE.sec=2;document.querySelector('.aist').click()});await pg.waitForTimeout(3500);await cl();await pg.waitForTimeout(800);await pg.screenshot({path:OUT+'/w_mole2.png'});
  await pg.evaluate(()=>document.querySelector('.arcov .x').click());
  await pg.evaluate(()=>{const A=arcG();A.tok=50;A.psh=null;pusherGame()});await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/w_psh.png'});
  await pg.evaluate(()=>document.querySelector('.aist').click());await pg.waitForTimeout(300);
  const cv=await pg.$('.arccv canvas');const b=await cv.boundingBox();for(let i=0;i<12;i++){await pg.mouse.click(b.x+b.width*(.3+.04*i),b.y+b.height*.5);await pg.waitForTimeout(250)}
  await pg.waitForTimeout(4000);await pg.screenshot({path:OUT+'/w_psh2.png'});
  await pg.evaluate(()=>document.querySelector('.pshend').click());await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/w_psh3.png'});
  await pg.evaluate(()=>document.querySelector('.airk').click());await pg.waitForTimeout(1200);await pg.screenshot({path:OUT+'/w_pshrk.png'});
  await br.close()})();
