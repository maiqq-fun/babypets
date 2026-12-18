// Measure pending crab callbacks and retained item nodes, without changing the production API.
const harness = require('./h.js');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');

(async()=>{
  const errors=[];
  const {pg,br}=await harness({beforeLoad:async page=>{
    page.on('pageerror',e=>errors.push(e.message));
  }});
  try{
    await pg.evaluate(()=>{
      closeModal();
      const pending=new Set(), schedule=window.setTimeout, cancel=window.clearTimeout;
      window.setTimeout=(fn,delay,...args)=>{
        if(fn?.name!=='step')return schedule(fn,delay,...args);
        const id=schedule(()=>{pending.delete(id);fn(...args)},delay);
        pending.add(id);
        return id;
      };
      window.clearTimeout=id=>{pending.delete(id);cancel(id)};
      window.pendingCrabs=()=>pending.size;
    });
    for(const ref of [process.argv[2],null]){
      if(ref===undefined)continue;
      const src=ref?execFileSync('git',['show',ref+':isle5.js'],{encoding:'utf8'}):fs.readFileSync('isle5.js','utf8');
      await pg.addScriptTag({content:src.replace('window.I5={','window.I5={retained:()=>IT.filter(o=>o.el&&!o.el.isConnected).length,')});
      const rows=await pg.evaluate(()=>{
        const result=[],base=pendingCrabs();
        for(let i=0;i<10;i++){
          I5.open();
          I5.redraw();
          const crabs=document.querySelectorAll('#isle5v .crb').length;
          const live=pendingCrabs()-base;
          I5.close();
          result.push([crabs,live,pendingCrabs()-base,I5.retained()]);
        }
        return result;
      });
      console.log(ref||'current',rows[0],rows.at(-1));
      if(!ref) for(const row of rows)assert.deepEqual(row,[2,2,0,0]);
    }
    assert.deepEqual(errors,[]);
  } finally {await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
