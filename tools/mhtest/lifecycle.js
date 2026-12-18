const harness = require('./h.js');
const assert = require('node:assert/strict');
const ref = process.argv.slice(2).find(a=>a!=='--swap');
async function beforeLoad(pg) {
  if (ref) {
    for (const file of ['index.html','mansion.js','isle5.js']) {
      const body = require('node:child_process').execFileSync('git',['show',ref+':'+file],{maxBuffer:8e6});
      await pg.route('http://t/'+file+'*', route=>route.fulfill({body,contentType:file.endsWith('html')?'text/html':'application/javascript'}));
    }
  }
  await pg.addInitScript(()=>{
    const timers=new Map(), frames=new Set();
    const si=window.setInterval, ci=window.clearInterval, raf=window.requestAnimationFrame, caf=window.cancelAnimationFrame;
    window.setInterval=(fn,ms,...args)=>{
      const id=si(fn,ms,...args);
      if(new Error().stack.includes('mansion.js')) timers.set(id,ms);
      return id;
    };
    window.clearInterval=id=>{timers.delete(id);ci(id)};
    window.requestAnimationFrame=fn=>{
      const id=raf(t=>{frames.delete(id);fn(t)});
      if(new Error().stack.includes('mansion.js')) frames.add(id);
      return id;
    };
    window.cancelAnimationFrame=id=>{frames.delete(id);caf(id)};
    window.counts=()=>[timers.size,frames.size,document.querySelectorAll('#mhv').length];
  });
}
(async()=>{
  const swap=process.argv.includes('--swap');
  const errors=[];
  const {pg,br}=await harness({beforeLoad,pre(store){
    if(!swap)return;
    const {mh,mi0,mi1,style}=store.houses.h1;
    Object.assign(store.houses.h2,structuredClone({mh,mi0,mi1,style}));
  }});
  pg.on('pageerror',e=>errors.push(e.message));
  try {
    await harness.ready(pg);
    const results=await pg.evaluate(async swap=>{
      const rows=[];
      for(let i=0;i<20;i++){
        if(i) MH.open('h1');
        if(!MH.cur||!document.querySelector('#mhv')) throw Error('missing mansion');
        await new Promise(requestAnimationFrame);
        if(swap){
          MH.open('h2');
          if(MH.cur?.hid!=='h2')throw Error('switch failed');
          await new Promise(requestAnimationFrame);
        }
        const active=counts();
        MH.close();
        await new Promise(requestAnimationFrame);
        rows.push([active,counts()]);
      }
      return rows;
    },swap);
    console.log(ref||'working tree',results[0],results.at(-1));
    if(!ref) for(const [active,idle] of results){
      assert.equal(active[0],2);assert.deepEqual(errors,[]);
      assert.deepEqual(idle,[0,0,0]);
    }
  } finally {await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
