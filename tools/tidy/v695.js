// v6.95 截圖：推幣機直接用金幣（舊代幣換回金幣、獎品說明、玩的時候的統計）
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);pg.on('pageerror',e=>console.log('ERR',e.message));
  const cl=()=>pg.evaluate(()=>{closeModal&&closeModal();const m=document.querySelector('#mhv');if(m)m.style.display='none'});await cl();
  await pg.evaluate(()=>{const A=arcG();A.tok=37;A.paid=333;A.psh=[{x:150,y:330,k:'bag'},{x:230,y:400,k:'t10'},{x:100,y:420,k:'t5'},{x:260,y:300,k:'t'}];grant(0,2000);openArcade()});await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/x_arc.png'});await cl();
  console.log(await pg.evaluate(()=>JSON.stringify({tok:arcG().tok,coins:DB.game.coins})));
  await pg.evaluate(()=>pusherGame());await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/x_intro.png'});
  await pg.evaluate(()=>document.querySelector('.aimore').click());await pg.waitForTimeout(600);await pg.screenshot({path:OUT+'/x_lg.png'});await pg.evaluate(()=>closeModal());
  await pg.evaluate(()=>document.querySelector('.aist').click());await pg.waitForTimeout(300);
  const cv=await pg.$('.arccv canvas');const b=await cv.boundingBox();for(let i=0;i<15;i++){await pg.mouse.click(b.x+b.width*(.3+.03*i),b.y+b.height*.5);await pg.waitForTimeout(300)}
  await pg.waitForTimeout(5000);await pg.screenshot({path:OUT+'/x_play.png'});
  await pg.evaluate(()=>document.querySelector('.pshend').click());await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/x_end.png'});
  await br.close()})();
