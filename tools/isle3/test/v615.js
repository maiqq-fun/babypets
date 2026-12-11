// v6.15 截圖（按鈕對比色、上排圖示縮小）：node tools/isle3/test/v615.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}};
  await pg.waitForTimeout(3500);await cl();await pg.evaluate(()=>{const b=document.getElementById('hglater');b&&b.click();renderIsland()});await pg.waitForTimeout(1500);await cl();await pg.evaluate(()=>document.querySelectorAll('.modal,#sheet,#modal,.ov').forEach(e=>{if(e.offsetParent)e.style.display='none'}));await pg.screenshot({path:out+'/a_isle.png'});
  await pg.evaluate(()=>openHome(DB.me.houseId));await pg.waitForTimeout(2000);await cl();await pg.screenshot({path:out+'/b_home.png'});
  await br.close()})();
