// v9.97：Lily 選單開著時框裡的東西變了，不會把垃圾交出去；櫃子裡混進的垃圾（can）不顯示
// 用法：node tools/mhtest/lost997.js
const H=require('./h.js');(async()=>{const {br,pg,B}=await H({dpr:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a);let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
const api=o=>JSON.parse(JSON.stringify(B.__api(JSON.stringify(o)))),keys=()=>api({action:'pkState',playerId:'p1'}).data.lost.map(x=>x.k);
['lo_5','can','lo_20'].forEach(k=>api({action:'pkLost',playerId:'p2',k}));
await H.ready(pg);await E(()=>{DB.game.pkbag=[['lo_1','lost'],['can','rec']];parkOpen()});await W(3000);
const menu=()=>E(()=>document.querySelector('#pk2 .pk2o.office').click()),give=()=>E(()=>{const b=[...document.querySelectorAll('#pk2 .pk2m button')].find(b=>/交給/.test(b.textContent));if(!b)return null;window.GB=b;b.click();return 1});
await menu();await W(200);ok(await give()===1,'有失物：選單有「交給 Lily」');await W(500);
await E(()=>GB.onclick(new Event('click')));await W(500);   // 舊選單再按一次：框裡只剩鋁罐
ok(keys().filter(k=>k==='can').length===1&&keys().includes('lo_1'),'失物交出去了、鋁罐沒有被交出去 '+keys());
ok(await E(()=>JSON.stringify(DB.game.pkbag))==='[["can","rec"]]','鋁罐還在框裡');
await E(()=>PKP.lostView(null));await W(1200);
const im=await E(()=>[...document.querySelectorAll('#pklost .plo img')].map(i=>[i.alt,i.naturalWidth]));
ok(im.length===3&&im.every(x=>x[1]>0&&x[0]!=='東西'),'櫃子每格都有圖 '+JSON.stringify(im));
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join('|'));await br.close();process.exit(bad?1:0)})();
