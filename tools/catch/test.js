// 毛起來吃截圖＋流程測試：node tools/catch/test.js [輸出資料夾]
const h=require('../mhtest/h.js');const O=(process.argv[2]||'/tmp')+'/';const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const {br,pg}=await h({dpr:1});await h.ready(pg);pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.evaluate(()=>{closeModal&&closeModal();grant(0,3000);catchGame()});await pg.waitForTimeout(1200);await pg.screenshot({path:O+'c_intro.png'});
  const c0=await pg.evaluate(()=>DB.game.coins);await pg.click('.aist');await pg.waitForTimeout(4300);
  ok(await pg.evaluate(()=>document.querySelector('.ctov')._ct.run),'倒數完開始');ok(c0-await pg.evaluate(()=>DB.game.coins)===100,'扣 🪙100');
  // 自動接：毛孩跟著最下面的零食走、躲便便（不一定躲得掉，先開護盾）
  await pg.evaluate(()=>{const C=document.querySelector('.ctov')._ct;C.lives=3;C.act('litter',true)});
  const st=await pg.$('.ctst');const b=await st.boundingBox();
  for(let i=0;i<40;i++){await pg.mouse.move(b.x+b.width*(.2+.6*Math.abs(Math.sin(i/5))),b.y+b.height*.8,{steps:2});await pg.waitForTimeout(150)}
  await pg.screenshot({path:O+'c_play.png'});const s1=await pg.evaluate(()=>document.querySelector('.ctov')._ct.score);ok(s1>0,'接到零食有分數 '+s1);
  await pg.evaluate(()=>{const C=document.querySelector('.ctov')._ct;C.act('magnet',false);C.act('star',false)});await pg.waitForTimeout(1500);await pg.screenshot({path:O+'c_skill.png'});
  await pg.evaluate(()=>document.querySelector('.ctov')._ct.lose());await pg.waitForTimeout(2500);await pg.screenshot({path:O+'c_end.png'});
  ok(await pg.evaluate(()=>!!document.querySelector('.mlprzw')),'結束跳獎品');ok(await pg.evaluate(()=>/毛起來吃/.test(document.querySelector('#sheet').textContent)),'獎品視窗');
  await pg.evaluate(()=>closeModal());await pg.waitForTimeout(500);ok(await pg.evaluate(()=>/本週/.test(document.querySelector('.ctov .aiex').textContent)),'分數送到小島、顯示本週排名');
  await pg.screenshot({path:O+'c_res.png'});await br.close()})();
