// 玩個毛大廳截圖：node tools/arcade/shot.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);pg.on('pageerror',e=>console.log('ERR',e.message));
  const cl=()=>pg.evaluate(()=>{closeModal&&closeModal();const m=document.querySelector('#mhv');if(m)m.style.display='none';const d=document.querySelector('#dirtpop');if(d)d.remove()});await cl();
  await pg.evaluate(()=>openArcade());await pg.waitForTimeout(2000);await cl();await pg.screenshot({path:OUT+'/arc.png'});
  await br.close()})();
