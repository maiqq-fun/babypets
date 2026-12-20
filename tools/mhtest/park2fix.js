// v9.62 公園修正：被樹蓋住的垃圾撿得到、毛孩不走進貓跳台底下、多了蕭貓家勇宅家的毛孩、旅客 8～10 位：node tools/mhtest/park2fix.js
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.evaluate(()=>localStorage.setItem('mhd_admin','x'));await H.ready(pg);
await pg.evaluate(()=>{const H2=DB.houses.find(h=>h.id!=='h1'&&!h.npc&&!isParkH(h)&&h.id!==SHOP_ID);H2.name='蕭貓家';const ps=DB.pets.filter(p=>p.houseId===H2.id);if(!ps.length){const p=JSON.parse(JSON.stringify(DB.pets[0]));p.id='px1';p.name='小蕭';p.houseId=H2.id;p.species='貓';DB.pets.push(p)}});
const id=await pg.evaluate(()=>DB.houses.find(h=>isParkH(h)).id);await pg.evaluate(id=>openHome(id),id);await pg.waitForTimeout(2500);
for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
await pg.evaluate(()=>document.querySelector('#pk2b').click());await pg.waitForTimeout(2500);
await pg.evaluate(()=>document.querySelector('#pk2 [data-a="pets"]').click());await pg.waitForTimeout(400);
console.log('放毛孩名單',await pg.evaluate(()=>[...document.querySelectorAll('.pk2pp button[data-id]')].map(b=>b.textContent).join('、')));
await pg.evaluate(()=>{document.querySelectorAll('.pk2pp button[data-id]').forEach(b=>b.click());document.querySelector('.pk2pp [data-ok]').click()});await pg.waitForTimeout(1500);
console.log('旅客',await pg.evaluate(()=>document.querySelectorAll('#pk2 .pk2gst:not(.pk2dyn)').length),'毛孩',await pg.evaluate(()=>document.querySelectorAll('#pk2 .pk2pet:not(.pk2gst)').length));
// 垃圾壓在別的東西下面
const r=await pg.evaluate(()=>{const b=document.querySelector('#pk2 .pk2o.bottle,#pk2 .pk2o.can,#pk2 .pk2o.paper,#pk2 .pk2o.peel');if(!b)return null;b.scrollIntoView({block:'center',inline:'center'});const t=document.querySelector('#pk2 .pk2o.bench')||document.querySelector('#pk2 .pk2o.lamp');const rb=b.getBoundingClientRect();
  Object.assign(t.style,{left:b.style.left,top:(parseFloat(b.style.top)+1)+'%',zIndex:99999});const R=b.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2,b.className]});
if(r){const top=await pg.evaluate(([x,y])=>document.elementFromPoint(x,y).closest('.pk2o').className,r);await pg.mouse.click(r[0],r[1]);await pg.waitForTimeout(500);console.log('蓋在上面的是',top,'→ 框裡',await pg.evaluate(()=>[...document.querySelectorAll('.pk2bag img')].map(i=>i.alt).join(',')))}
// 毛孩走一分鐘，有沒有走進貓跳台底下（在跳台上一格一格跳的不算）
const bad=await pg.evaluate(async()=>{const I=document.querySelector('#pk2 .pk2i'),tw=document.querySelector('#pk2 .pk2o.tower'),W=1160,Hh=W*I.offsetHeight/I.offsetWidth;const ox=parseFloat(tw.style.left)/100*W,oy=parseFloat(tw.style.top)/100*Hh,ow=parseFloat(tw.style.width)/100*W;let n=0,s=0;
  for(let t=0;t<120;t++){await new Promise(r=>setTimeout(r,500));document.querySelectorAll('#pk2 .pk2pet:not(.pk2gst)').forEach(e=>{if(e.parentNode!==I)return;const r=e.getBoundingClientRect(),R=I.getBoundingClientRect(),x=(r.left+r.width/2-R.left)/R.width*W,y=(r.bottom-R.top)/R.height*Hh;s++;if(Math.abs(x-ox)<ow*.45&&y>oy-ow*.33&&y<oy+5&&e.style.transition!=='none')n++})}return [n,s]});
console.log('毛孩在貓跳台底下的次數 / 取樣',bad);console.log(errs.join('\n')||'0 錯誤');await br.close()})();
