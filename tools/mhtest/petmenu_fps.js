// 量測：點豪宅毛孩開選單前後，畫面每秒幾幀、主執行緒忙多久
const H=require('./h.js');
(async()=>{const {br,pg}=await H();await H.ready(pg);
const fps=()=>pg.evaluate(()=>new Promise(res=>{let n=0,t0=performance.now(),busy=0;const f=()=>{n++;const t=performance.now();if(t-t0>1000){res({fps:n,ms:Math.round(t0)})}else requestAnimationFrame(f)};requestAnimationFrame(f)}));
const base=await fps();
for(let i=0;i<5;i++){await pg.evaluate(()=>{const p=document.querySelector('#mhv .mpet');if(p)p.click()});await pg.waitForTimeout(300);await pg.evaluate(()=>{const b=document.querySelector('.mpmenu');if(b)b.remove()});await pg.waitForTimeout(200)}
const after=await fps();
const lis=await pg.evaluate(()=>document.querySelectorAll('.mpet').length);
console.log('base fps',base.fps,'after 5 taps fps',after.fps,'pets',lis,'menus',await pg.evaluate(()=>document.querySelectorAll('.mpmenu').length));
await br.close()})();
