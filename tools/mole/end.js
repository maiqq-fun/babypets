// 打地鼠：開始畫面＋玩完的獎品截圖：node tools/mole/end.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);
  await pg.evaluate(()=>{const R=Math.random;let n=0;Math.random=()=>{n++;return n===1?.2:R()};window._R=R});
  await pg.evaluate(()=>{closeModal&&closeModal();arcG().mlr2=1;moleGame()});await pg.waitForTimeout(1000);
  await pg.screenshot({path:OUT+'/mole_idle.png'});
  const c0=await pg.evaluate(()=>DB.game.coins);
  await pg.evaluate(()=>{MOLE.sec=2;Math.random=_R;molePrize=(o=>s=>o(32))(molePrize);document.querySelector('.arcov .arcbig').click()});await pg.waitForTimeout(4300);
  console.log('coins',c0,'->',await pg.evaluate(()=>DB.game.coins));
  await pg.screenshot({path:OUT+'/mole_end.png'});await br.close()})();
