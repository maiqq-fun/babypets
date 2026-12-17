// 裝潢面板地板分頁＋花紋大小：node tools/floorfix/deco.js <輸出資料夾>（一樓前三格打通，按「小」「大」各截一張，檢查有存進 ws）
const H=require('../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{const r=S.houses.h1.mh.r[0];[0,1,2].forEach(i=>{r[i].f='f2_67';r[i].wl=i===2?1:0})}});
 await pg.waitForTimeout(3000);await pg.evaluate(()=>{window.sync=()=>Promise.resolve();openHome(DB.me.houseId)});await pg.waitForTimeout(4500);
 for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
 await pg.evaluate(()=>document.getElementById('giftbtn').click());await pg.waitForTimeout(800);await pg.evaluate(()=>document.querySelector('#mhRoom').click());await pg.waitForTimeout(800);
 await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(400);await pg.evaluate(()=>document.querySelector('#mhTabs [data-t=f]').click());await pg.waitForTimeout(1500);
 await pg.screenshot({path:out+'/deco_std.png'});
 for(const v of ['0.6','1.2']){await pg.evaluate(v=>document.querySelector(`#mhSB [data-fs="${v}"]`).click(),v);await pg.waitForTimeout(2000);await pg.screenshot({path:out+'/deco_'+v+'.png'})}
 console.log(await pg.evaluate(()=>JSON.stringify(MH._M().F[0].r.map(c=>c.ws||1))));
 await br.close()})();
