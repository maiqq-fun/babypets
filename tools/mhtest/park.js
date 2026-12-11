// 公園畫面截圖（看下排有沒有跑出畫面）
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {br,pg}=await H({dpr:1});await pg.waitForTimeout(2000);
for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
const id=await pg.evaluate(()=>{const h=DB.houses.find(h=>isParkH(h));return h&&h.id});console.log('park',id);
await pg.evaluate(id=>openHome(id),id);await pg.waitForTimeout(2500);for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
console.log(await pg.evaluate(()=>{const r=e=>{const b=document.querySelector(e);if(!b)return e+' none';const q=b.getBoundingClientRect();return e+' '+Math.round(q.top)+'-'+Math.round(q.bottom)};return [innerHeight,r('#homewrap'),r('#home'),r('#homewrap .hrow'),r('.hud')]}));
await pg.screenshot({path:o+'/park.png'});await br.close()})();
