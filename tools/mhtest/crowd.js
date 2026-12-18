// Deterministic mock inventory. Timings vary by machine and random pet actions.
const harness = require('./h.js');
const assert = require('node:assert/strict');

function pre(store) {
  for(let i=0;i<11;i++){
    const id='extra'+i;
    store.pets[id]={...store.pets.pet1,id,name:'測試'+i};
  }
  for(let i=0;i<120;i++){
    store.houses.h1.mi0.push({i:'load'+i,k:i%2?'ball':'duck',
      x:120+135*(i%20),y:800+55*Math.floor(i/20)});
  }
}

(async()=>{
  const errors=[];
  let requests=0,bytes=0;
  const {pg,br}=await harness({pre,beforeLoad:async pg=>{
    pg.on('pageerror',e=>errors.push(e.message));
    pg.on('request',r=>{
      if(r.url().includes('script.google.com')){
        requests++;
        bytes+=r.postDataBuffer()?.length||0;
      }
    });
  }});
  try {
    await harness.ready(pg);
    const result=await pg.evaluate(async()=>{
      const scene=()=>({
        pets:MH.cur.pets.length,
        items:document.querySelectorAll('#mhv .it').length,
        nodes:document.querySelectorAll('#mhv *').length
      });
      const before=scene(),frames=[],long=[];
      const observer=new PerformanceObserver(list=>long.push(...list.getEntries().map(e=>e.duration)));
      observer.observe({type:'longtask'});
      const next=()=>new Promise(requestAnimationFrame);
      let last=await next(),start=last;
      while(last-start<5000){
        const now=await next();
        frames.push(now-last);
        last=now;
      }
      observer.disconnect();
      frames.sort((a,b)=>a-b);
      const after=scene();
      MH.close();
      await next();
      return {before,after,elapsed:last-start,frames:frames.length,
        p50:frames[Math.floor(frames.length*.5)],p95:frames[Math.floor(frames.length*.95)],
        longTasks:long.length,remaining:document.querySelectorAll('#mhv').length};
    });
    console.log({result,requests,bytes,errors});
    assert.equal(result.before.pets,12);
    assert(result.before.items>=120);
    assert.equal(result.remaining,0);
    assert.deepEqual(errors,[]);
  } finally {await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
