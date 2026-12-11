// 小島版面（不同手機大小）：node tools/isle3/test/layout.js <輸出資料夾> [寬] [高] [old]
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.',W=+process.argv[3]||430,HH=+process.argv[4]||932,old=process.argv[5]==='old';
(async()=>{const {pg,br}=await H({dpr:1,vp:{width:W,height:HH},pre:S=>{S.houses.h1.slot=old?1:202;S.houses.h2.slot=207}});
  await pg.waitForTimeout(2500);for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
  await pg.evaluate(()=>{mode='night';renderIsland()});await pg.waitForTimeout(1500);await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300);
  await pg.evaluate(()=>{const t=document.querySelector('#ticker');t.classList.remove('hidden');t.innerHTML='<span class="unread">58</span> 小偷帶著 2 個玩具從「蕭貓」溜走了'});await pg.waitForTimeout(200);await pg.screenshot({path:`${out}/lay_${W}x${HH}${old?'_old':''}.png`});await br.close()})();
