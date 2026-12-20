// 幸運草地、蘑菇林小畫面：打開、撥開草叢落葉、看藏的東西露出幾個：node tools/mhtest/park2dig.js <輸出資料夾>
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {br,pg}=await H({dpr:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('response',r=>{if(r.status()>=400&&/assets|js\//.test(r.url()))errs.push('缺 '+r.url())});
await pg.evaluate(()=>localStorage.setItem('mhd_admin','x'));await pg.waitForTimeout(1500);
for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
const id=await pg.evaluate(()=>DB.houses.find(h=>isParkH(h)).id);await pg.evaluate(id=>openHome(id),id);await pg.waitForTimeout(2500);
for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
await pg.evaluate(()=>document.querySelector('#pk2b').click());await pg.waitForTimeout(2500);
for(const [k,sel] of [['clover','.pk2o.clover_tr'],['mush','.pk2o.mush']]){
  await pg.evaluate(s=>document.querySelector('#pk2 '+s).click(),sel);await pg.waitForTimeout(1500);await pg.screenshot({path:o+'/d_'+k+'1.png'});
  // 撥開藏東西的那幾叢
  const pts=await pg.evaluate(()=>[...document.querySelectorAll('#pk2d .dit')].map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
  for(const [x,y] of pts){for(let n=0;n<6;n++){const t=await pg.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&e.className},[x,y]);if(t!=='dcv')break;await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x+40,y+10,{steps:3});await pg.mouse.up();await pg.waitForTimeout(420)}}
  console.log(await pg.evaluate(()=>{const e=document.elementFromPoint(40,60);return e.tagName+'.'+e.className+' '+(e.src||'').split('/').pop()+' '+e.parentElement.className}));console.log('露出',await pg.evaluate(p=>p.filter(([x,y])=>{const e=document.elementFromPoint(x,y);return e&&e.className==='dit'}).length+'/'+p.length,pts));await pg.mouse.click(pts[0][0],pts[0][1]);await pg.waitForTimeout(250);await pg.screenshot({path:o+'/d_'+k+'2.png'});
  await pg.evaluate(()=>document.querySelector('#pk2d [data-a="x"]').click());await pg.waitForTimeout(300)}
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
