// 牆壁／護牆板／天花板大小：node tools/wbhd/wall.js <輸出資料夾>（一樓前三格打通；壁紙、護牆板、天花板各按一個大小截圖，印出存的 wz bz cz）
const H=require('../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{const r=S.houses.h1.mh.r[0];[0,1,2].forEach(i=>{r[i].w='w3_14';r[i].wb='w3_14b';r[i].c='c_beam';r[i].wl=i===2?1:0})}});
 await pg.waitForTimeout(3000);await pg.evaluate(()=>{window.sync=()=>Promise.resolve();openHome(DB.me.houseId)});await pg.waitForTimeout(4500);
 for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
 await pg.evaluate(()=>document.getElementById('giftbtn').click());await pg.waitForTimeout(800);await pg.evaluate(()=>document.querySelector('#mhRoom').click());await pg.waitForTimeout(800);
 await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(400);
 const tab=async(t,v,nm)=>{await pg.evaluate(t=>document.querySelector(`#mhTabs [data-t=${t}]`).click(),t);await pg.waitForTimeout(900);if(v)await pg.evaluate(v=>document.querySelector(`#mhSB [data-fs="${v}"]`).click(),v);await pg.waitForTimeout(2200);await pg.screenshot({path:out+'/'+nm+'.png'})};
 await tab('w',null,'w_std');await tab('w','0.6','w_06');await tab('wb','1.2','wb_12');await tab('c','1.2','c_12');
 console.log(await pg.evaluate(()=>JSON.stringify(MH._M().F[0].r.slice(0,4).map(c=>[c.wz,c.bz,c.cz]))));await br.close()})();
