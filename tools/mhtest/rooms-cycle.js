const h=require('./h'),assert=require('node:assert/strict');
(async()=>{
 const errors=[],images=new Set(),calls={};let requests=0,bytes=0;
 const {pg,br,ctx}=await h({pre(S){delete S.houses.h1.mh;S.houses.h1.style=1},async beforeLoad(p){
 if(process.env.BASELINE)await p.route("http://t/index.html",r=>r.fulfill({path:process.env.BASELINE}));
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()===404)errors.push(r.url())});
 p.on('request',r=>{
 if(r.resourceType()==='image'){requests++;images.add(r.url())}
 if(r.url().includes('script.google.com')){const body=r.postData()||'{}',k=JSON.parse(body).action;calls[k]=(calls[k]||0)+1;bytes+=Buffer.byteLength(body)}
 });
 await p.addInitScript(()=>{
 const start=window.setInterval,stop=window.clearInterval,live=new Set();
 window.setInterval=(fn,t,...a)=>{const id=start(fn,t,...a);if(/f2Wander|renderFarm/.test(String(fn)))live.add(id);return id};
 window.clearInterval=id=>{live.delete(id);stop(id)};
 window.roomCount=()=>live.size;
 });
 }});
 try{
 await h.ready(pg);
 const c=await ctx.newCDPSession(pg);
 async function sample(i){
 await c.send('HeapProfiler.collectGarbage');
 console.log(i,(await c.send('Runtime.getHeapUsage')).usedSize,await c.send('Memory.getDOMCounters'),requests,images.size,calls,bytes,errors.slice(0,3))}
 await sample(0);
 let pending=0;
 for(let i=1;i<=12;i++){
 await pg.evaluate(()=>{closeModal();roomGo('h1','farm')});
 await pg.locator('#farmv').waitFor({timeout:4000});await pg.waitForTimeout(1200);
 await pg.evaluate(()=>closeModal());
 await pg.locator('#farmv .rnr').click({timeout:3000});
 await pg.locator('#f2v').waitFor({timeout:4000});await pg.waitForTimeout(1500);
 await pg.evaluate(()=>closeModal());
 await pg.locator('#f2v .rhome').click({timeout:3000});
 pending+=await pg.evaluate(()=>roomCount());
 for(const [f,k] of [['bagSheet','toy'],['shopSheet','toy'],['tradeSheet','buy'],['jobBoard','shop'],['rankSheet'],['checkinSheet']]){
 const s=await pg.evaluate(([f,k])=>{closeModal();window[f](k);return document.querySelector('#sheet').innerText.trim()},[f,k]);
 if(i===1)console.log(f,s.slice(0,24));assert(s,f);
 await pg.waitForTimeout(350);await pg.evaluate(()=>closeModal())}
 await pg.waitForTimeout(1400);if(i%4===0)await sample(i)
 }
 console.log({pending});await pg.waitForTimeout(31000);await sample('idle');
 assert.deepEqual([...new Set(errors)],[]);assert.equal(pending,0)
 }finally{await br.close()}
})()
