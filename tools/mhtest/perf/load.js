// 量開遊戲：手機慢 4 倍時，程式載入、第一個畫面要多久；下載了幾張圖、多大。用法：node load.js
const {chromium,devices}=require('playwright');const path=require('path'),fs=require('fs');const R=path.resolve(__dirname,'../../..');
(async()=>{const B=require(R+'/tools/mockback.js').make();require(R+'/tools/seed.js')(B);const br=await chromium.launch();const ctx=await br.newContext({...devices['iPhone 13'],deviceScaleFactor:1});const pg=await ctx.newPage();
let n=0,bytes=0;const kinds={};
await ctx.route('**/*',async rt=>{const u=rt.request().url();if(u.includes('script.google.com')){let r;try{r=B.__api(rt.request().postData()||'{}')}catch(e){r={ok:false}}return rt.fulfill({status:200,contentType:'application/json',body:JSON.stringify(r)})}
 if(u.startsWith('http://t/')){const f=path.join(R,decodeURIComponent(u.slice(9).split('?')[0])||'index.html');if(fs.existsSync(f)&&fs.statSync(f).isFile()){n++;const s=fs.statSync(f).size;bytes+=s;const k=path.extname(f);kinds[k]=(kinds[k]||0)+s;return rt.fulfill({path:f})}return rt.fulfill({status:404,body:''})}return rt.abort()});
const cdp=await ctx.newCDPSession(pg);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await pg.addInitScript(()=>{localStorage.setItem('mhd_intro','1');window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt.push(e.duration))).observe({type:'longtask',buffered:true})});
const t0=Date.now();await pg.goto('http://t/index.html');const dcl=await pg.evaluate(()=>performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd|0);await pg.waitForTimeout(8000);
const lt=await pg.evaluate(()=>window.__lt);console.log('DOMContentLoaded',dcl,'ms  長卡頓',lt.length,'次 共',lt.reduce((a,b)=>a+b,0)|0,'ms 最長',Math.max(0,...lt)|0,'ms  下載',n,'個檔',(bytes/1048576).toFixed(1),'MB',JSON.stringify(Object.fromEntries(Object.entries(kinds).map(([k,v])=>[k,(v/1024|0)+'KB']))));await br.close()})();
