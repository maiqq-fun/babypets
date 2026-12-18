const harness=require('./h');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const ref=process.argv[2];
(async()=>{
  const errors=[];
  const {pg,br}=await harness({beforeLoad:async page=>{
    page.on('pageerror',e=>errors.push(e.message));
    if(ref)await page.route('http://t/index.html',rt=>rt.fulfill({contentType:'text/html',
      body:execFileSync('git',['show',ref+':index.html'],{maxBuffer:6e6})}));
    await page.addInitScript(()=>{
      const add=window.addEventListener.bind(window),remove=window.removeEventListener.bind(window);
      const events=new Map(),raf=requestAnimationFrame;
      window.addEventListener=(type,fn,...args)=>{
        if(['dmv','dup'].includes(fn.name)){
          if(!events.has(type))events.set(type,new Set());
          events.get(type).add(fn);
        }
        return add(type,fn,...args);
      };
      window.removeEventListener=(type,fn,...args)=>{
        events.get(type)?.delete(fn);
        return remove(type,fn,...args);
      };
      window.dragCount=()=>[...events.values()].reduce((n,s)=>n+s.size,0);
      window.loops=0;
      window.requestAnimationFrame=fn=>{
        if(fn.name==='loop')window.loops++;
        return raf(fn);
      };
    });
  }});
  try{
    await pg.evaluate(()=>{closeModal();tmGame();document.querySelector('.tmov .aist').click()});
    await pg.waitForFunction(()=>document.querySelector('.tmov')._tm.st==='play',null,{timeout:12000});
    const drag=await pg.evaluate(()=>{
      const ov=document.querySelector('.tmov');
      const press=()=>{
        const i=ov._tm.F.flat().findIndex(Boolean);
        ov.querySelector('.tmc[data-i="'+i+'"]').dispatchEvent(new PointerEvent('pointerdown',{pointerId:4,bubbles:true}));
        window.dispatchEvent(new PointerEvent('pointermove',{pointerId:4,clientX:55,clientY:55}));
      };
      press();
      const before=[dragCount(),document.querySelectorAll('.tmgh').length];
      ov.querySelector('.tmpa').click();
      const pause=[dragCount(),document.querySelectorAll('.tmgh').length];
      ov.querySelector('.tmgo').click();
      press();
      ov.querySelector('.x').click();
      return {before,pause,exit:[dragCount(),document.querySelectorAll('.tmgh').length]};
    });
    await pg.evaluate(()=>{catchGame();document.querySelector('.ctov .aist').click()});
    await pg.waitForFunction(()=>document.querySelector('.ctov')._ct.run,null,{timeout:12000});
    await pg.evaluate(()=>{document.querySelector('.ctpa').click();window.loops=0});
    await pg.waitForTimeout(1000);
    const paused=await pg.evaluate(()=>{const n=window.loops;document.querySelector('.ctgo').click();return n});
    await pg.waitForTimeout(350);
    const resumed=await pg.evaluate(()=>{document.querySelector('.ctov .x').click();return window.loops});
    console.log({drag,paused,resumed,errors});
    assert.deepEqual(errors,[]);
    assert.deepEqual(drag.before,[3,1]);
    if(!ref){
      assert.deepEqual(drag.pause,[0,0]);
      assert.deepEqual(drag.exit,[0,0]);
      assert.equal(paused,0);
      assert(resumed>0);
    }
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
