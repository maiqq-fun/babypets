// 信件截圖：node tools/isle3/test/letter.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<8;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(400)}};
  await pg.waitForTimeout(3500);await pg.evaluate(()=>{window.sync=()=>Promise.resolve();openHome(DB.me.houseId)});await pg.waitForTimeout(2000);await cl();
  await pg.evaluate(()=>{const t=Date.now();DB.letters=[{id:'L1',from:'島主',title:'歡迎來到毛很多島！',body:'親愛的島民你好：\n\n謝謝你搬來毛很多島，這裡的毛孩都很期待認識你。\n有任何問題、建議或想許願的新玩具，都可以寫信給我喔！\n\n祝你和毛孩每天都開開心心 🐾',at:t,read:false,coins:300},{id:'L2',from:'島主',title:'聖誕活動開始了',body:'來公園看看大聖誕樹吧！',at:t-86400e3,read:true}]});
  await cl();await pg.evaluate(()=>{const b=document.getElementById('bell');if(b)b.click()});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/list0.png'});await cl();await pg.evaluate(()=>openLetter('L1'));await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/letter.png'});
  await cl();await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/bell/.test(x.id)||x.id==='bell');if(b)b.click()});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/list.png'});
  await br.close()})();
