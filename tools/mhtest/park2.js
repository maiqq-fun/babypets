// 新公園（島主試做版）截圖：node tools/mhtest/park2.js <輸出資料夾>
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {br,pg}=await H({dpr:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('response',r=>{if(r.status()>=400&&/assets|js\//.test(r.url()))errs.push('缺 '+r.url())});
await pg.evaluate(()=>localStorage.setItem('mhd_admin','x'));await pg.waitForTimeout(1500);
for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
const id=await pg.evaluate(()=>DB.houses.find(h=>isParkH(h)).id);await pg.evaluate(id=>openHome(id),id);await pg.waitForTimeout(2500);
for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
await pg.screenshot({path:o+'/p0.png'});await pg.evaluate(()=>{try{closeModal()}catch(e){}document.querySelector('#pk2b').click()});await pg.waitForTimeout(2500);await pg.screenshot({path:o+'/p1.png'});
await pg.evaluate(()=>{const s=document.querySelector('#pk2 .pk2v');s.scrollLeft=0});await pg.waitForTimeout(500);await pg.screenshot({path:o+'/p2.png'});
await pg.evaluate(()=>{const s=document.querySelector('#pk2 .pk2v');s.scrollLeft=9999});await pg.waitForTimeout(500);await pg.screenshot({path:o+'/p3.png'});
await pg.evaluate(()=>{document.querySelector('#pk2 [data-a="ed"]').click();document.querySelector('#pk2 [data-a="add"]').click()});await pg.waitForTimeout(800);await pg.screenshot({path:o+'/p4.png'});
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
