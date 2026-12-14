// 推幣機截圖：node tools/pusher/shot.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);
  await pg.evaluate(()=>{closeModal&&closeModal();const A=arcG();A.tok=50;A.psh=null;pusherGame()});await pg.waitForTimeout(1500);
  await pg.screenshot({path:OUT+'/psh_1.png'});
  const b=await pg.$('.psh2 canvas');const bb=await b.boundingBox();
  for(let i=0;i<6;i++){await pg.mouse.click(bb.x+bb.width*(.35+i*.06),bb.y+bb.height*.5);await pg.waitForTimeout(250)}
  await pg.waitForTimeout(150);await pg.screenshot({path:OUT+'/psh_2.png'});
  await pg.waitForTimeout(6000);await pg.screenshot({path:OUT+'/psh_3.png'});
  await br.close()})();
