// v6.23 截圖：自己家右下「去小島」、別人家「回我家」、豪宅擺設上一步 icon
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<8;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(400)}};
  await pg.waitForTimeout(3500);await pg.evaluate(()=>{window.sync=()=>Promise.resolve();openHome(DB.me.houseId)});await pg.waitForTimeout(2500);await cl();
  await pg.screenshot({path:out+'/own.png'});
  const other=await pg.evaluate(()=>{const h=DB.houses.find(x=>x.id!==DB.me.houseId&&x.slot!=null);if(h){openHome(h.id);return h.id}});await pg.waitForTimeout(2500);await cl();
  await pg.screenshot({path:out+'/other.png'});
  await pg.evaluate(()=>openHome(DB.me.houseId));await pg.waitForTimeout(2500);await cl();
  await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/擺設/.test(x.textContent));if(b)b.click()});await pg.waitForTimeout(1500);
  await pg.evaluate(()=>{const s=document.querySelector('#mhv .it');if(s)s.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))});await pg.screenshot({path:out+'/edit.png'});
  await pg.evaluate(()=>{$('#gohome').click()});await pg.waitForTimeout(2000);await pg.screenshot({path:out+'/after.png'});
  await br.close()})();
