// v9.80：改家庭鑰匙碼按儲存要有反應。用法：node tools/mhtest/keysheet.js
const H=require('./h.js');
(async()=>{const {br,pg}=await H();const errs=[];pg.on('pageerror',e=>errs.push(e.message));await H.ready(pg);
await pg.evaluate(()=>keySheet());await pg.fill('#nk','ab12');await pg.click('#nkok');await pg.waitForTimeout(300);
console.log('短的：',await pg.textContent('#nkerr'));
await pg.fill('#nk','mao8k3');console.log('輸入後：',await pg.inputValue('#nk'));await pg.click('#nkok');await pg.waitForTimeout(1500);
console.log('視窗還在？',!!(await pg.$('#nk')),'新碼：',await pg.evaluate(()=>myHouse().key),'錯誤：',errs);
await br.close()})();
