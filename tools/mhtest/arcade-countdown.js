// Simulate the browser skipping the entire zero prompt, then exercise early exits.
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
  }});
  try{
    const delayed=await pg.evaluate(()=>{
      closeModal();
      const raf=window.requestAnimationFrame, sound=sndOn,now=performance.now.bind(performance);
      const host=document.createElement('div');
      document.body.appendChild(host);
      let time=1000,queue=[],starts=0;
      try{
        sndOn=false;
        performance.now=()=>time;
        window.requestAnimationFrame=callback=>queue.push(callback);
        arcCount(host,()=>starts++);
        queue.shift()();
        time+=4200;
        queue.shift()();
        return [starts,host.childElementCount,queue.length];
      }finally{
        window.requestAnimationFrame=raf;
        performance.now=now;
        sndOn=sound;
        host.remove();
      }
    });
    console.log('delayed frame',delayed);
    if(!ref)assert.deepEqual(delayed,[1,0,0]);
    for(const name of ['tmGame','moleGame','pinballGame','catchGame']){
      const result=await pg.evaluate(async name=>{
        const coins=DB.game.coins;
        window[name]();
        document.querySelector('.arcov .aist').click();
        const spent=coins-DB.game.coins;
        document.querySelector('.arcov .x').click();
        for(let i=0;i<3;i++)await new Promise(requestAnimationFrame);
        return [spent, DB.game.coins-coins,document.querySelectorAll('.arccd').length];
      },name);
      console.log(name,result);
      assert(result[0]>0&&result[1]===0&&result[2]===0);
    }
    assert.deepEqual(errors,[]);
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
