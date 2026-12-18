// Count actual staff animation ticks on the island and inside public buildings.
const h=require('./h');
const assert=require('node:assert/strict');
const ref=process.argv[2];
(async()=>{
  const errors=[];
  const {pg,br}=await h({beforeLoad:async page=>{
    page.on('pageerror',e=>errors.push(e.message));
    if(ref)await page.route('http://t/index.html',rt=>rt.fulfill({contentType:'text/html',
      body:require('node:child_process').execFileSync('git',['show',ref+':index.html'],{maxBuffer:6e6})}));
    await page.addInitScript(()=>{
      const schedule=window.setInterval, cancel=window.clearInterval, ids=new Set();
      let ticks=0;
      window.setInterval=(fn,ms,...args)=>{
        if(ms!==166||!String(fn).includes('staffFrameTick'))return schedule(fn,ms,...args);
        const id=schedule(()=>{ticks++;fn()},ms);
        ids.add(id);
        return id;
      };
      window.clearInterval=id=>{ids.delete(id);cancel(id)};
      window.staffStats=()=>[ids.size,ticks];
    });
  }});
  try{
    await pg.evaluate(()=>closeModal());
    const idle=await pg.evaluate(()=>staffStats());
    const rows=[];
    for(const key of ['pet','deco','center','shop']){
      await pg.evaluate(k=>{
        closeModal();
        if(k==='center')openCenter();
        else if(k==='shop')openShop2();
        else openShopScene(k);
      },key);
      const start=await pg.evaluate(()=>staffStats());
      await pg.waitForTimeout(900);
      const active=await pg.evaluate(()=>{
        const staff=document.querySelectorAll('#centerv .staff').length;
        const [n,t]=staffStats();
        document.querySelector('#cback').click();
        return [staff,n,t,staffStats()[0]];
      });
      rows.push([key,active[0],active[1],active[2]-start[1],active[3]]);
    }
    const before=await pg.evaluate(()=>staffStats()[1]);
    await pg.waitForTimeout(2000);
    const extra=(await pg.evaluate(()=>staffStats()[1]))-before;
    console.log({idle,rows,extra,errors});
    assert.deepEqual(errors,[]);
    if(!ref){
      assert.equal(idle[0],0);
      assert.equal(extra,0);
      for(const [,staff,n,t,end] of rows)assert(staff&&n===1&&t>0&&end===0);
    }
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
