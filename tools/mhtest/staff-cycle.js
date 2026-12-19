const H=require('./h'),assert=require('node:assert/strict');
(async()=>{
  const ref=process.argv[2];
  const {pg,br}=await H({beforeLoad:async page=>{
    if(ref)await page.route('http://t/index.html',rt=>rt.fulfill({contentType:'text/html',
      body:require('node:child_process').execFileSync('git',['show',ref+':index.html'],{maxBuffer:6e6})}));
    await page.addInitScript(()=>{
      const add=setInterval,del=clearInterval,ids=new Set();
      window.staffCount=()=>ids.size;
      window.setInterval=(fn,t,...args)=>{
        const id=add(fn,t,...args);
        if(t===4000&&/cEls|staffWalk|shopEls|shopStaffWalk/.test(String(fn)))ids.add(id);
        return id
      };
      window.clearInterval=id=>{ids.delete(id);del(id)};
    });
  }});
  try{
    const counts=await pg.evaluate(()=>{
      closeModal();
      const samples=[staffCount()];
      for(const open of [openCenter,()=>openShopScene('pet'),()=>openShopScene('deco'),openShop2]){
        open();samples.push(staffCount());closeCenter();samples.push(staffCount());
      }
      return samples
    });
    console.log(counts);
    if(!ref)assert.deepEqual(counts,[0,1,0,1,0,1,0,1,0]);
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
