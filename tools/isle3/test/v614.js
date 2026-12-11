// v6.14 截圖（新圖示）：node tools/isle3/test/v614.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}};
  await pg.waitForTimeout(3500);await cl();await pg.evaluate(()=>renderIsland());await pg.waitForTimeout(1500);await pg.screenshot({path:out+'/a_isle.png'});
  await pg.evaluate(()=>openHome(DB.me.houseId));await pg.waitForTimeout(2000);await cl();await pg.screenshot({path:out+'/b_home.png'});
  await pg.evaluate(()=>{mailAdminSheet('bug')});await pg.waitForTimeout(800);await pg.screenshot({path:out+'/c_mail.png'});
  await pg.evaluate(()=>{closeModal();xcSheet('in')});await pg.waitForTimeout(800);await pg.screenshot({path:out+'/d_xc.png'});
  await pg.evaluate(()=>{closeModal();rankSheet()});await pg.waitForTimeout(800);await pg.screenshot({path:out+'/e_rank.png'});
  await br.close()})();
