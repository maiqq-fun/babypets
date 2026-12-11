// 裝潢面板「房屋結構」截圖：一樓客廳、換到二樓、往下滑時上面的格局圖要固定
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {br,pg}=await H({dpr:2});await H.ready(pg);
console.log('擺設',await H.btn(pg,'button','擺設'));await pg.waitForTimeout(900);
console.log('裝潢',await H.btn(pg,'button','裝潢'));await pg.waitForTimeout(1200);
await H.btn(pg,'#mhTabs button','房屋結構');await pg.waitForTimeout(600);await pg.screenshot({path:o+'/d1.png'});
await pg.evaluate(()=>{document.querySelector('.rmfl [data-fl="1"]').click()});await pg.waitForTimeout(1200);await pg.screenshot({path:o+'/d2.png'});
await pg.evaluate(()=>{document.getElementById('mhSB').scrollTop=400});await pg.waitForTimeout(400);await pg.screenshot({path:o+'/d3.png'});
await br.close()})();
