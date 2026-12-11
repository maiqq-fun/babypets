// v6.12 截圖：node tools/isle3/test/v612.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740},pre:S=>{S.houses.h1.slot=202;S.players.p1.game.coins=12704}});
  const cl=async()=>{for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}};
  await pg.waitForTimeout(3500);await cl();await pg.evaluate(()=>{window.XMS_FORCE=1;renderIsland()});await pg.waitForTimeout(1500);await pg.screenshot({path:out+'/a_isle.png'});
  await pg.evaluate(()=>openCenter());await pg.waitForTimeout(2000);await cl();
  await pg.evaluate(()=>{const s=document.querySelector('#cstage .staff');s&&s.click()});await pg.waitForTimeout(700);await pg.screenshot({path:out+'/b_center.png'});
  await pg.evaluate(()=>centerExpand());await pg.waitForTimeout(800);await pg.screenshot({path:out+'/c_exp.png'});
  await pg.evaluate(()=>{closeModal();decoForm()});await pg.waitForTimeout(800);await pg.screenshot({path:out+'/d_deco.png',fullPage:false});
  await pg.evaluate(()=>{const m=document.querySelector('#sheet');m&&(m.scrollTop=2000);const c=document.querySelector('.modal');c&&(c.scrollTop=2000)});await pg.waitForTimeout(300);await pg.screenshot({path:out+'/e_deco2.png'});
  await pg.evaluate(()=>{closeModal();introCards('help')});await pg.waitForTimeout(800);
  for(const k of [3,8]){await pg.evaluate(k=>{const T=document.querySelector('#itrack');T.scrollLeft=T.clientWidth*k},k);await pg.waitForTimeout(700);await pg.screenshot({path:out+'/f_intro'+k+'.png'})}
  await br.close()})();
