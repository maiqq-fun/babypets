// v6.11 截圖：node tools/isle3/test/v611.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740},pre:S=>{S.houses.h1.slot=202;S.players.p1.game.lv=61;S.players.p1.game.coins=12684}});
  await pg.waitForTimeout(3500);for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
  await pg.screenshot({path:out+'/v_isle.png'});
  await pg.evaluate(()=>openHome('h1'));await pg.waitForTimeout(3000);for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
  await pg.screenshot({path:out+'/v_mh.png'});
  await pg.evaluate(()=>{document.querySelector('#mhMT').click();document.querySelector('#mhHT').click()});await pg.waitForTimeout(500);await pg.screenshot({path:out+'/v_mh_fold.png'});
  await pg.evaluate(()=>{document.querySelector('#mhMT').click();document.querySelector('#mhHT').click()});
  await pg.evaluate(()=>{try{MH.close&&MH.close()}catch(e){}document.querySelector('#mhv')&&document.querySelector('#mhv').remove();openArcade()});await pg.waitForTimeout(2000);await pg.screenshot({path:out+'/v_arc.png'});
  await pg.evaluate(()=>{localStorage.setItem('x','1');const A=arcG();A.mlr=1;moleGame()});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/v_mole.png'});
  await br.close()})();
