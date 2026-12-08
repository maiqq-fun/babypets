const H=require('./h.js');(async()=>{const {br,pg}=await H();await H.ready(pg);
await pg.click('#mhFlr');await pg.waitForTimeout(800);await pg.click('#giftbtn');await pg.waitForTimeout(500);
await H.btn(pg,'button','加東西');await pg.waitForTimeout(800);
const cnt=()=>pg.evaluate(()=>MH.cur.F[1].it.length);
const info=async l=>console.log(l,await cnt(),'tried',await pg.evaluate(()=>MH.cur.F.flatMap(F=>F.it.filter(t=>t.np)).length),'undo',await pg.evaluate(()=>!document.querySelector('#mhUndo').classList.contains('dis')));
await info('start');
const card=()=>pg.locator('#mhSB [data-k]').first();
await card().click();await pg.waitForTimeout(300);await info('tap1');
await pg.screenshot({path:'e3.png'});
await card().locator('.pp').click();await pg.waitForTimeout(300);await info('plus');
await card().click();await pg.waitForTimeout(300);await info('tap again (remove last)');
await card().click();await pg.waitForTimeout(300);await info('tap again (remove)');
// swipe
const k0=await pg.evaluate(()=>document.querySelector('#mhTabs .msub .on').textContent);
const box=await pg.locator('#mhSB').boundingBox();
await pg.evaluate(([x,y])=>{const sb=document.querySelector('#mhSB');const T=(t,x)=>new Touch({identifier:1,target:sb,clientX:x,clientY:y});sb.dispatchEvent(new TouchEvent('touchstart',{touches:[T(1,x)],changedTouches:[T(1,x)],bubbles:true}));sb.dispatchEvent(new TouchEvent('touchend',{touches:[],changedTouches:[T(1,x-150)],bubbles:true}))},[box.x+300,box.y+100]);
await pg.waitForTimeout(300);
console.log('swipe',k0,'->',await pg.evaluate(()=>document.querySelector('#mhTabs .msub .on').textContent));
// undo
await pg.click('#mhUndo');await pg.waitForTimeout(300);await info('undo1');
await pg.click('#mhUndo');await pg.waitForTimeout(300);await info('undo2');
await pg.click('#mhUndo');await pg.waitForTimeout(300);await info('undo3');
await pg.click('#mhUndo');await pg.waitForTimeout(300);await info('undo4');
// bag tab figures
await H.btn(pg,'#mhTabs button','背包');await pg.waitForTimeout(500);await pg.locator('#mhSB').evaluate(e=>e.scrollTop=9999);await pg.waitForTimeout(200);
await pg.screenshot({path:'e4.png'});
await br.close()})();
