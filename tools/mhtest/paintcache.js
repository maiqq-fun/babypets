// v9.52 豪宅牆地板畫好存起來：第二次進門不用重畫、畫面跟重畫的一模一樣、重開遊戲（手機 Cache）也拿得到。用法：node tools/mhtest/paintcache.js
const H=require('./h.js');
(async()=>{const {pg,ctx,br}=await H({https:true});await H.ready(pg);
 const cdp=await ctx.newCDPSession(pg);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 const obs=()=>pg.evaluate(()=>{window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>__lt.push(Math.round(e.duration)))).observe({type:'longtask'});for(let i=0;i<4;i++)try{closeModal()}catch(e){}});await obs();
 const bytes=()=>pg.evaluate(async()=>{const out=[];for(const F of MH._M().F){const b=await (await fetch(F.bg.src)).arrayBuffer();const a=new Uint8Array(b);let h=0;for(const x of a)h=(h*31+x)|0;out.push(a.length+':'+h+':'+(F.xt?F.xt.style.backgroundImage.length:0))}return out.join(' ')});
 const enter=async(lbl)=>{await pg.evaluate(()=>{$('#back').click()});await pg.waitForTimeout(1200);await pg.evaluate(()=>__lt.length=0);await pg.evaluate(()=>openHome('h1'));await pg.waitForTimeout(3500);
  const lt=await pg.evaluate(()=>__lt.slice());console.log(lbl,'：最長卡住',Math.max(0,...lt),'ms，全部',JSON.stringify(lt));return bytes()};
 await pg.evaluate(async()=>{await caches.delete('mhd-paint');localStorage.removeItem('mhd_pc');MH._pc.clear()});
 const a=await enter('第一次（從頭畫）');
 const b=await enter('第二次（記憶體）');
 await pg.reload();await pg.waitForTimeout(2500);await obs();
 const c=await enter('重開遊戲後（手機 Cache）');
 console.log('Cache 裡',await pg.evaluate(async()=>(await (await caches.open('mhd-paint')).keys()).length),'筆');
 await pg.evaluate(async()=>{for(let i=0;i<MH._M().F.length;i++)await MH._pc.repaint(i)});await pg.waitForTimeout(2500);const d=await bytes();
 console.log('圖一樣：記憶體',a===b,'手機 Cache',a===c,'強制重畫',a===d);if(a!==d)console.log(a,'\n',d);
 await br.close()})();
