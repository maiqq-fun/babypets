// v9.29 閒置省電前後：每個場景平常 10 秒、強制閒置 10 秒的主執行緒忙碌比例，碰一下有沒有恢復
const H=require('/home/user/babypets/tools/mhtest/h.js');
(async()=>{const {br,pg,ctx}=await H({});const cdp=await ctx.newCDPSession(pg);await cdp.send('Performance.enable');await H.ready(pg);
const m=async()=>{const r=await cdp.send('Performance.getMetrics');const o={};r.metrics.forEach(x=>o[x.name]=x.value);return o.TaskDuration};
const cl=async()=>{for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(200)}};
const busy=async()=>{const a=await m();await pg.waitForTimeout(10000);return ((await m()-a)/10*100).toFixed(1)+'%'};
for(const sc of ['isle','h1','h2','park']){
 if(sc==='isle')await pg.evaluate(()=>document.querySelector('#back').click());else await pg.evaluate(s=>openHome(s),sc);
 await pg.waitForTimeout(3000);await cl();await pg.mouse.click(5,300);await pg.waitForTimeout(500);
 const n=await busy();await pg.evaluate(()=>{IDLET=0});await pg.waitForTimeout(6000);const idle=await pg.evaluate(()=>IDLE+' '+FG);const i=await busy();
 await pg.mouse.click(5,300);await pg.waitForTimeout(300);const w=await pg.evaluate(()=>IDLE+' '+FG+' '+document.body.classList.contains('idle'));
 console.log(sc,'平常',n,'閒置',i,'('+idle+')','碰一下後',w)}
await br.close()})();
