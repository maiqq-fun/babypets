// Run from repository root. Collect whole-page Chromium counters after GC.
const harness=require('./h');
const assert=require('node:assert/strict');
(async()=>{
  const errors=[],calls={},missing=new Set();
  const {pg,br}=await harness({beforeLoad:async page=>{
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{
      if(r.status()===404)missing.add(r.url());
      if(r.request().method()==='POST'){
        const a=r.request().postDataJSON().action;
        calls[a]=(calls[a]||0)+1;
      }
    });
  }});
  try{
    await pg.evaluate(()=>{closeModal();window.arcRefs=[]});
    const cdp=await pg.context().newCDPSession(pg);
    async function sample(round){
      await pg.waitForTimeout(1300);
      await cdp.send('HeapProfiler.collectGarbage');
      const dom=await cdp.send('Memory.getDOMCounters');
      const heap=await cdp.send('Runtime.getHeapUsage');
      const retained=await pg.evaluate(()=>window.arcRefs.reduce((counts,[name,ref])=>{
        if(ref.deref())counts[name]=(counts[name]||0)+1;
        return counts;
      },{}));
      console.log(round,dom,heap.usedSize,calls,retained);
      if(round===10)assert.deepEqual(retained,{});
    }
    const games=['pusherGame','pinballGame','moleGame','tmGame','catchGame','danceOpen'];
    for(let round=1;round<=10;round++){
      for(const name of games){
        await pg.evaluate(n=>{closeModal();window[n]()},name);
        await pg.evaluate(n=>{
          const v=document.querySelector('.arcov');
          if(!v?.querySelector('.x'))throw Error('No overlay: '+n);
          window.arcRefs.push([n,new WeakRef(v)]);
        },name);
        if(name==='danceOpen')await pg.waitForFunction(()=>document.querySelector('#dancev iframe')?.contentWindow?.__L!=null,null,{timeout:12000});
        await pg.waitForTimeout(1600);
        await pg.evaluate(()=>document.querySelector('.arcov .x').click());
        assert.equal(await pg.locator('.arcov,.tmgh,#dancev').count(),0);
      }
      if([1,5,10].includes(round))await sample(round);
    }
    console.log('404',Array.from(missing).slice(0,15),'errors',errors.slice(0,5));
    assert.deepEqual(errors,[]);
    assert.equal(missing.size,0);
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
