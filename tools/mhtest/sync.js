// Isolated traffic counters. Do not log payloads or credentials.
const harness = require('./h.js');
const assert = require('node:assert/strict');
(async()=>{
  const errors=[], stats={}, pending=[];
  const {pg,br}=await harness({beforeLoad:async page=>{
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',response=>{
      if(new URL(response.url()).hostname!=='script.google.com')return;
      const req=response.request();
      const action=req.postDataJSON().action;
      const row=stats[action]??={calls:0,upload:0,download:0};
      row.calls++;
      row.upload+=req.postDataBuffer().length;
      pending.push(response.body().then(body=>{row.download+=body.length}));
    });
  }});
  try{
    await harness.ready(pg);
    await Promise.all(pending);
    console.log('startup',stats);
    const initial=stats.getState.calls;
    await pg.waitForTimeout(48000);
    await Promise.all(pending);
    console.log('total',stats);
    assert.equal(stats.getState.calls-initial,1);
    assert.deepEqual(errors,[]);
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
