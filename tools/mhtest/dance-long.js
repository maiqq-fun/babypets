// 舞池尋寶整局玩到底：每 1.5 秒找到一個目標，記錄畫面上的人數、載過的圖、記憶體、外面小島有沒有在忙；最後看分數有沒有送出：node tools/mhtest/dance-long.js [秒數倍率]
const H=require('./h.js');(async()=>{const {br,pg,ctx}=await H({dpr:1});const errs=[],acts=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('request',r=>{if(r.url().includes('script.google.com'))try{acts.push(JSON.parse(r.postData()).action)}catch(e){}});
await H.ready(pg);await pg.evaluate(()=>document.querySelector('#back').click());await pg.waitForTimeout(800);
await pg.evaluate(()=>danceOpen());await pg.waitForTimeout(3000);acts.length=0;
const cdp=await ctx.newCDPSession(pg);await cdp.send('Performance.enable');
const fr=()=>pg.frames().find(f=>/dance\/index/.test(f.url()));
await pg.evaluate(()=>{const g=document.querySelector('#dancev iframe').contentWindow;g.__L.start()});await pg.waitForTimeout(5000);
const t0=Date.now();let last='';
while(true){const st=await fr().evaluate(()=>{const {S,tap,s,tx,ty}=__L._t();if(!S)return null;
    if(S.started&&!S.over){const g=S.goals.find(Boolean);if(g){const o=g.o;tap(o.x*s+tx,(o.y-o.h*.5)*s+ty)}}
    const imgs=new Set(performance.getEntriesByType('resource').filter(e=>/\.webp/.test(e.name)).map(e=>e.name.split('?')[0]));
    return {t:Math.round(S.t),over:S.over,score:S.score,list:S.list.length,live:S.list.filter(o=>!o.gone).length,dom:document.querySelectorAll('#map .sp').length,imgs:imgs.size}}).catch(e=>({err:e.message}));
  const m=await cdp.send('Performance.getMetrics');const M=Object.fromEntries(m.metrics.map(x=>[x.name,x.value]));
  const line=JSON.stringify(st)+' heap '+(M.JSHeapUsedSize/1e6).toFixed(0)+'MB nodes '+M.Nodes+' 後端:'+acts.splice(0).join(',');
  if((Date.now()-t0)%15000<1600||st&&st.over)console.log(Math.round((Date.now()-t0)/1000)+'s',line);
  if(!st||st.err||st.over){await pg.waitForTimeout(6000);console.log('結束後後端:',acts.join(','));break}
  await pg.waitForTimeout(1500)}
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
