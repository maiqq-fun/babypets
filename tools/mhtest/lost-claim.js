// v9.72 失物招領：同一種疊一格 ×N、32 種圖都在、旅客來認領（頭上？、去櫃子點那一樣還他、全島櫃子少一個、一天 3 次）
// 用法：node tools/mhtest/lost-claim.js [截圖資料夾]
const H=require('./h.js'),fs=require('fs');(async()=>{const out=process.argv[2];const {br,pg,B}=await H({dpr:out?2:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a);let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
for(let i=0;i<32;i++)ok(fs.existsSync(__dirname+'/../../assets/park2/dig/lo_'+i+'.webp'),'圖 lo_'+i);
['lo_0','lo_0','lo_0','lo_5','lo_20','lo_20','lo_31'].forEach(k=>B.__api(JSON.stringify({action:'pkLost',playerId:'p2',k})));
await H.ready(pg);
// 公園：讓旅客一定來認領
await E(()=>parkOpen());await W(3500);await E(()=>{document.querySelectorAll('#pk2 .lcm').forEach(e=>e.remove());return PK2._lc()});await W(500);
const lc=await E(()=>{const m=document.querySelector('#pk2 .pk2gst .lcm');return m?m.parentElement._q.g.n:null});ok(!!lc,'有一位旅客頭上「？」：'+lc);
await E(()=>document.querySelector('#pk2 .pk2gst .lcm').parentElement.click());await W(400);
const say=await E(()=>[...document.querySelectorAll('#pk2 .say,#pk2 .pk2say')].map(e=>e.textContent).join('|'));ok(/不見了/.test(say),'點他：說東西不見了 '+say);
// 打開 Lily 的看失物招領
await E(()=>{const o=document.querySelector('#pk2 .pk2o.office');o.click()});await W(300);
await E(()=>{const b=[...document.querySelectorAll('#pk2 .pk2m button')].find(b=>/看失物招領/.test(b.textContent));b.click()});await W(1500);
let s=await E(()=>({slots:[...document.querySelectorAll('#pklost .plo')].map(e=>[e.querySelector('img').getAttribute('src').match(/lo_\d+/)[0],e.querySelector('b')?.textContent||'']),q:document.querySelector('#pklost .plq')?.textContent}));
ok(s.slots.length===4&&s.slots.find(x=>x[0]==='lo_0')[1]==='×3'&&s.slots.find(x=>x[0]==='lo_20')[1]==='×2','同一種疊一格 '+JSON.stringify(s.slots));
ok(!/失物招領|服務處|Lily/.test(say),'旅客沒有講去哪裡找');ok(s.q==='Lily：你什麼東西遺失了呢？','Lily 只問、不講要找什麼：'+s.q);
if(out)await pg.screenshot({path:out+'/lost1.png'});
const want=await E(t=>PKP.LOST.find(x=>t.includes('我的'+x.n+'不見了')).k,say);
const c0=await E(()=>DB.game.coins);
// 先點錯的
await E(w=>{const e=[...document.querySelectorAll('#pklost .plo')].find(e=>!e.querySelector('img').src.includes(w+'.webp'));e&&e.click()},want);await W(300);
ok(await E(c=>DB.game.coins===c&&!(DB.game.pklc&&DB.game.pklc.n)&&!/撿到的/.test(document.querySelector('#toast')?.textContent||''),c0),'點錯沒反應');
await E(w=>[...document.querySelectorAll('#pklost .plo')].find(e=>e.querySelector('img').src.includes(w+'.webp')).click(),want);await W(800);
s=await E(()=>({coins:DB.game.coins,n:DB.game.pklc&&DB.game.pklc.n}));
ok(s.coins-c0>=100&&s.coins-c0<=200&&s.n===1,'點對的：還給他、拿 100～200 金幣 '+JSON.stringify([s.coins-c0,s.n]));
const left=JSON.parse(JSON.stringify(B.__api(JSON.stringify({action:'pkState',playerId:'p1'})))).data.lost.filter(x=>x.k===want).length;
const before={lo_0:3,lo_5:1,lo_20:2,lo_31:1}[want];ok(left===before-1,'全島櫃子少一個 '+want+'：'+before+'→'+left);
if(out)await pg.screenshot({path:out+'/lost2.png'});
await E(()=>document.querySelector('#pklost [data-x]').click());await W(300);
await E(()=>document.querySelector('#pk2 .pk2gst .say, #pk2 .pk2gst')&&[...document.querySelectorAll('#pk2 .pk2gst')].find(e=>e._q&&e._q.g.n)&&0);
ok(await E(()=>!document.querySelector('#pk2 .pk2gst .lcm')),'還完頭上的？不見');
// v9.88 還完之後，他身上完成的委託可以直接交（不用離開公園）
{const r=await E(async w=>{document.querySelector('#pklost')?.remove();try{closeModal()}catch(e){}const el=[...document.querySelectorAll('#pk2 .pk2gst')].find(e=>e._q&&e._q.g.n===w);if(!el)return '找不到人';const o=DB.houses.find(h=>h.id!==DB.me.houseId&&petsOf(h.id).length),p=petsOf(o.id)[0];qD().L=[{id:'tq',g:el._q.g.i,src:'h',t:'visit',hid:o.id,pid:p.id,st:1,report:'摸到了',scene:0,rw:100,at:1}];el.click();await new Promise(k=>setTimeout(k,900));const t=document.querySelector('#sheet').textContent;closeModal();return t},lc);ok(/謝禮/.test(r),'東西還他之後，可以直接交委託：'+r.slice(0,40))}
// 後端一天 3 次
for(let i=0;i<4;i++)B.__api(JSON.stringify({action:'pkLost',playerId:'p2',k:'lo_0'}));let e3='';for(let i=0;i<3;i++){const r=B.__api(JSON.stringify({action:'pkClaim',playerId:'p1',k:'lo_0'}));if(!r.ok)e3=r.error}
ok(/3 位/.test(e3),'後端一天最多 3 次：'+e3);
const r2=B.__api(JSON.stringify({action:'pkClaim',playerId:'p2',k:'lo_9'}));ok(!r2.ok&&/領走/.test(r2.error),'櫃子沒有的東西不能領：'+r2.error);
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join('|'));await br.close();process.exit(bad?1:0)})();
