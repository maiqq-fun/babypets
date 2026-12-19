const H=require('./h'),assert=require('node:assert/strict');
(async()=>{
  const errors=[];
  const {pg,br}=await H({pre(S){delete S.houses.h1.mh;S.houses.h1.style=1},
    beforeLoad:async page=>page.on('pageerror',e=>errors.push(e.message))});
  try{
    for(const name of ['island','center','home']){
      await pg.evaluate(name=>{
        closeModal();
        if(name==='center')openCenter();
        if(name==='home'){closeCenter();openHome('h1')}
      },name);
      await pg.waitForTimeout(2000);
      const size=await pg.evaluate(async name=>{
        closeModal();
        const button=document.querySelector({island:'#cami',center:'#centerv .cam',home:'#camh'}[name]);
        if(!button||!button.getBoundingClientRect().width)throw Error('no camera '+name);
        button.click();
        for(let i=0;i<100&&!document.querySelector('.shot');i++)await new Promise(r=>setTimeout(r,100));
        const photo=document.querySelector('.shot');
        await photo.decode();
        return [photo.naturalWidth,photo.naturalHeight]
      },name);
      console.log(name,size);
      assert.ok(size.every(x=>x>0));
    }
    assert.deepEqual(errors,[]);
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
