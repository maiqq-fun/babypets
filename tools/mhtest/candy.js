// 示意圖：把按鈕換成低飽和糖果麻糬（不改遊戲，只截圖）
const H=require('./h.js'),fs=require('fs');(async()=>{const {br,pg}=await H({dpr:2});await H.ready(pg);
await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(800);
await pg.screenshot({path:process.argv[3]+'/before.png'});
await pg.addStyleTag({content:fs.readFileSync(process.argv[2],'utf8')});await pg.waitForTimeout(500);
await pg.screenshot({path:process.argv[3]+'/after.png'});
await pg.evaluate(()=>{const p=document.querySelector('#mhv .mpet');p&&p.click()});await pg.waitForTimeout(600);
await pg.screenshot({path:process.argv[3]+'/menu.png'});
await br.close()})();
