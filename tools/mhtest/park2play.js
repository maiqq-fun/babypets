// 新公園：放毛孩、貓跳台、玩具、魚：node tools/mhtest/park2play.js <輸出資料夾>
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {br,pg}=await H({dpr:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('response',r=>{if(r.status()>=400&&/assets|js\//.test(r.url()))errs.push('缺 '+r.url())});
await pg.evaluate(()=>localStorage.setItem('mhd_admin','x'));await pg.waitForTimeout(1500);
for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
const info=await pg.evaluate(()=>{const h=myHouse();return h&&DB.pets.filter(p=>p.houseId===h.id).map(p=>p.name+':'+p.species)});console.log('我家',info);
const id=await pg.evaluate(()=>DB.houses.find(h=>isParkH(h)).id);await pg.evaluate(id=>openHome(id),id);await pg.waitForTimeout(2500);
for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
await pg.evaluate(()=>document.querySelector('#pk2b').click());await pg.waitForTimeout(2500);
await pg.evaluate(()=>{const h=myHouse();[['t1','小黃','狗'],['t2','小黑','狗'],['t3','橘子','貓'],['t4','灰灰','貓']].forEach(([id,name,species])=>DB.pets.push({id,houseId:h.id,name,species}));localStorage.removeItem('mhd_pk2p');document.querySelector('#pk2 [data-a="pets"]').click()});await pg.waitForTimeout(800);
await pg.evaluate(()=>document.querySelectorAll('#pk2 .pk2pp button[data-id]').forEach(b=>b.click()));await pg.screenshot({path:o+'/q1.png'});
await pg.evaluate(()=>document.querySelector('#pk2 .pk2pp [data-ok]').click());await pg.waitForTimeout(2500);
const go=async(sel,dy)=>pg.evaluate(([s,dy])=>{const e=document.querySelector(s),v=document.querySelector('#pk2 .pk2v'),r=e.getBoundingClientRect();v.scrollLeft+=r.left+r.width/2-v.clientWidth/2;v.scrollTop+=r.top-v.clientHeight/2+(dy||0)},[sel,dy]);
await go('#pk2 .pk2o.tower',-60);await pg.waitForTimeout(1500);await pg.screenshot({path:o+'/q2.png'});
await go('#pk2 .pk2o.z6_67',0);await pg.evaluate(()=>document.querySelector('#pk2 .pk2o.z6_67').click());await pg.waitForTimeout(700);await pg.screenshot({path:o+'/q3.png'});
await pg.waitForTimeout(3000);await pg.screenshot({path:o+'/q4.png'});
await pg.evaluate(()=>document.querySelector('#pk2 .pk2o.z6_69')&&document.querySelector('#pk2 .pk2o.z6_69').click());await pg.waitForTimeout(3500);await pg.screenshot({path:o+'/q5.png'});
console.log(await pg.evaluate(()=>[...document.querySelectorAll('#pk2 .pk2pet,#pk2 .cat')].map(e=>e.className+' '+e.style.left+' '+e.style.top+' '+e.querySelector('img').src.split('/').slice(-2).join('/'))));
await pg.evaluate(()=>{const b=document.querySelectorAll('#pk2 .pk2zm button, #pk2 [data-a="zo"]');});await go('#pk2 .pk2o.koi',0);const f1=await pg.evaluate(()=>[...document.querySelectorAll('#pk2 .pk2o.koi,#pk2 .pk2o.koi2')].map(e=>e.style.left+' '+e.style.top+' '+e.querySelector('.swm').style.transform));
await pg.waitForTimeout(9000);await pg.screenshot({path:o+'/q6.png'});const f2=await pg.evaluate(()=>[...document.querySelectorAll('#pk2 .pk2o.koi,#pk2 .pk2o.koi2')].map(e=>e.style.left+' '+e.style.top+' '+e.querySelector('.swm').style.transform));
console.log(f1.slice(0,3),f2.slice(0,3));
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
