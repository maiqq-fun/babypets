// 量測（6 倍慢＝模擬手機）：選單開著 vs 關著，畫面幀數與長任務
const H=require('./h.js');
(async()=>{const {br,pg,ctx}=await H();await H.ready(pg);
const cdp=await ctx.newCDPSession(pg);await cdp.send('Emulation.setCPUThrottlingRate',{rate:6});
const fps=()=>pg.evaluate(()=>new Promise(res=>{let n=0,t0=performance.now();const f=()=>{n++;if(performance.now()-t0>1500)res(Math.round(n/1.5));else requestAnimationFrame(f)};requestAnimationFrame(f)}));
const lt=()=>pg.evaluate(()=>new Promise(res=>{let tot=0;const o=new PerformanceObserver(l=>{for(const e of l.getEntries())tot+=e.duration});o.observe({type:'longtask',buffered:false});setTimeout(()=>{o.disconnect();res(Math.round(tot))},1500)}));
console.log('no menu fps',await fps());
await pg.evaluate(()=>document.querySelector('#mhv .mpet').click());await pg.waitForTimeout(400);
console.log('menu open fps',await fps(),'longtask ms',await lt());
await pg.evaluate(()=>document.querySelector('#mhv .mpet').click());await pg.waitForTimeout(400);
console.log('menu open 2 fps',await fps(),'menus',await pg.evaluate(()=>document.querySelectorAll('.mpmenu').length),'pointerdown leak check skipped');
await br.close()})();
