// 新公園：貓跳上跳下貓跳台、點貓跳台叫貓、飛盤、撿垃圾丟桶子：node tools/mhtest/park2cat.js <輸出資料夾>
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {br,pg}=await H({dpr:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('response',r=>{if(r.status()>=400&&/assets|js\//.test(r.url()))errs.push('缺 '+r.url())});
await pg.evaluate(()=>localStorage.setItem('mhd_admin','x'));await pg.waitForTimeout(1500);
for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
const id=await pg.evaluate(()=>DB.houses.find(h=>isParkH(h)).id);await pg.evaluate(id=>openHome(id),id);await pg.waitForTimeout(2500);
for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
await pg.evaluate(()=>{const h=myHouse();[['t1','小黃','狗'],['t3','橘子','貓'],['t4','灰灰','貓'],['t5','小花','貓'],['t6','雪球','貓']].forEach(([id,name,species])=>DB.pets.push({id,houseId:h.id,name,species}));
  localStorage.setItem('mhd_pk2p',JSON.stringify(['t1','t3','t4','t5','t6']));document.querySelector('#pk2b').click()});await pg.waitForTimeout(3000);
const go=async(sel,dy)=>pg.evaluate(([s,dy])=>{const e=document.querySelector(s),v=document.querySelector('#pk2 .pk2v'),r=e.getBoundingClientRect();v.scrollLeft+=r.left+r.width/2-v.clientWidth/2;v.scrollTop+=r.top-v.clientHeight/2+(dy||0)},[sel,dy]);
const st=()=>pg.evaluate(()=>[...document.querySelectorAll('#pk2 .pk2pet')].map(e=>(e.parentElement.classList.contains('pk2in')?'台':'地')+e.querySelector('img').src.split('/').pop()).join(' '));
await go('#pk2 .pk2o.tower',-40);await pg.waitForTimeout(500);console.log('開始',await st());await pg.screenshot({path:o+'/c1.png'});
for(let k=0;k<5;k++){await pg.waitForTimeout(5000);console.log(k,await st())}
await pg.evaluate(()=>document.querySelector('#pk2 .pk2o.tower').click());await pg.waitForTimeout(1200);await pg.screenshot({path:o+'/c2.png'});
await pg.waitForTimeout(5000);console.log('叫貓後',await st());await pg.screenshot({path:o+'/c3.png'});
await go('#pk2 .pk2o.z6_69',0);await pg.evaluate(()=>document.querySelector('#pk2 .pk2o.z6_69').click());await pg.waitForTimeout(500);await pg.screenshot({path:o+'/c4.png'});
// 撿垃圾
const n=await pg.evaluate(()=>{const t=[...document.querySelectorAll('#pk2 .pk2o.bottle,#pk2 .pk2o.peel,#pk2 .pk2o.can')];t.slice(0,3).forEach(e=>e.click());return t.length});await pg.waitForTimeout(600);
console.log('垃圾',n,'框',await pg.evaluate(()=>[...document.querySelectorAll('#pk2 .pk2bag img')].map(i=>i.alt).join(',')));
await go('#pk2 .pk2o.recycle',100);await pg.waitForTimeout(400);await pg.screenshot({path:o+'/c5.png'});
// 拖第一個到回收桶
const r=await pg.evaluate(()=>{const a=document.querySelector('#pk2 .pk2bag button').getBoundingClientRect(),b=document.querySelector('#pk2 .pk2o.recycle').getBoundingClientRect(),c=document.querySelector('#pk2 .pk2o.trash').getBoundingClientRect();return [a.x+a.width/2,a.y+a.height/2,b.x+b.width/2,b.y+b.height/2,c.x+c.width/2,c.y+c.height/2]});
await pg.mouse.move(r[0],r[1]);await pg.mouse.down();await pg.mouse.move(r[0]+30,r[1]-30,{steps:4});await pg.mouse.move(r[2],r[3],{steps:8});await pg.screenshot({path:o+'/c6.png'});await pg.mouse.up();await pg.waitForTimeout(400);
console.log('丟後',await pg.evaluate(()=>[...document.querySelectorAll('#pk2 .pk2bag img')].map(i=>i.alt).join(',')+' | '+[...document.querySelectorAll('#pk2 .say')].map(s=>s.textContent).join('/')));await pg.screenshot({path:o+'/c7.png'});
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
