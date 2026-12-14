// 玩個毛排行榜總覽＋彈珠台／整貨王開頭截圖：node tools/arcade/rank.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2,pre:S=>{const wk=null,dm={id:'dance',s:{pin:{p1:3200,p2:5100},tidy:{p2:8800,p1:6100},king:{p1:41},push:{p1:120,p2:-40},catch:{}},a:{pin:{p1:9000,p2:5100},tidy:{p2:8800,p1:6100},king:{p1:55,p2:47},push:{p1:960,p2:300}},last:{pin:{nick:'小花',v:7000}}};S.meta.dance=dm;S.meta.arcade={id:'arcade',s:{p1:28,p2:33},a:{p1:41,p2:33}}}});
  await h.ready(pg);pg.on('pageerror',e=>console.log('ERR',e.message));
  const cl=()=>pg.evaluate(()=>{closeModal&&closeModal();const m=document.querySelector('#mhv');if(m)m.style.display='none';const d=document.querySelector('#dirtpop');if(d)d.remove()});await cl();
  await pg.evaluate(()=>openArcade());await pg.waitForTimeout(2000);await cl();await pg.screenshot({path:OUT+'/r_lobby.png'});
  await pg.evaluate(()=>document.querySelector('.arcrkb').click());await pg.waitForTimeout(1200);await pg.screenshot({path:OUT+'/r_tot.png'});
  await pg.evaluate(()=>document.querySelector('#sheet .arkg [data-k=pin]').click());await pg.waitForTimeout(500);await pg.screenshot({path:OUT+'/r_pin.png'});
  await pg.evaluate(()=>document.querySelector('#sheet .arks [data-w=all]').click());await pg.waitForTimeout(500);await pg.screenshot({path:OUT+'/r_pinall.png'});
  await cl();await pg.evaluate(()=>pinballGame());await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/r_pinintro.png'});
  await br.close()})();
