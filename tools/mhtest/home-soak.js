// Alternate an ordinary home and the second-hand shop, measuring after garbage collection.
const h=require('./h');
const assert=require('node:assert/strict');
(async()=>{
  const errors=[],missing=new Set(),calls={};
  const {pg,br}=await h({
    pre(store){
      delete store.houses.h1.mh;
      store.houses.h1.style=1;
      for(let i=0;i<7;i++){
        const id='guest'+i;
        store.pets[id]={...store.pets.pet1,id,name:'測試'+i};
      }
    },
    async beforeLoad(page){
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{
        if(r.status()===404)missing.add(r.url());
        if(r.request().method()==='POST'){
          const key=r.request().postDataJSON().action;
          calls[key]=(calls[key]||0)+1;
        }
      });
    }
  });
  try{
    const cdp=await pg.context().newCDPSession(pg);
    await pg.evaluate(()=>{closeModal();window.shopRefs=[]});
    for(let i=1;i<=12;i++){
      const pets=await pg.evaluate(()=>{
        closeModal();openHome('h1',true);
        if(MH.cur)throw Error('unexpected mansion');
        return home.pets.length;
      });
      assert.equal(pets,8);
      await pg.waitForTimeout(4200);
      await pg.evaluate(()=>{
        closeModal();openShop2();
        if(home?.fac!=='shop'||!shopEls.some(Boolean))throw Error('shop unavailable');
        shopRefs.push(new WeakRef(document.querySelector('#centerv')));
        shopNpcTap(0);
      });
      await pg.waitForTimeout(4200);
      await pg.evaluate(()=>{
        closeModal();document.querySelector('#cback').click();
        if(home||shopEls.length||document.querySelector('#centerv'))throw Error('shop not released');
      });
      if([1,6,12].includes(i)){
        await pg.waitForTimeout(5500);
        await cdp.send('HeapProfiler.collectGarbage');
        const live=await pg.evaluate(()=>shopRefs.filter(ref=>ref.deref()).length);
        console.log(i,live,await cdp.send('Memory.getDOMCounters'),(await cdp.send('Runtime.getHeapUsage')).usedSize,calls);
      }
    }
    await pg.waitForTimeout(30000);
    await cdp.send('HeapProfiler.collectGarbage');
    const retained=await pg.evaluate(()=>shopRefs.filter(ref=>ref.deref()).length);
    console.log('idle',retained,await cdp.send('Memory.getDOMCounters'),(await cdp.send('Runtime.getHeapUsage')).usedSize,calls);
    assert.equal(retained,0);
    console.log('404',Array.from(missing).slice(0,10),'errors',errors.slice(0,5));
    assert.deepEqual(errors,[]);
    assert.equal(missing.size,0);
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
