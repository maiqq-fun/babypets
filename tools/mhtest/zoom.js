// Run from project root with an optional baseline Git ref.
const harness = require('./h.js');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');

(async()=>{
  const {pg,br}=await harness();
  try {
    const cdp=await pg.context().newCDPSession(pg);
    await cdp.send('Performance.enable');
    const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics
      .filter(m=>['LayoutCount','RecalcStyleCount'].includes(m.name)).map(m=>[m.name,m.value]));
    const errors=[];
    pg.on('pageerror',e=>errors.push(e.message));
    const run=async ref=>{
      const source=ref ? execFileSync('git',['show',ref+':isle5.js'],{encoding:'utf8'}) :
        require('node:fs').readFileSync('isle5.js','utf8');
      await pg.addScriptTag({content:source});
      await pg.evaluate(()=>{closeModal();I5.open();I5._z(1);void document.body.offsetHeight});
      const start=await metrics();
      const geometry=await pg.evaluate(()=>{
        const v=document.querySelector('#isle5v'), w=v.querySelector('.i5w'), d=v.querySelector('.i5d');
        const rows=[];
        for(let i=0;i<60;i++){
          I5._z([.65,.85,1,1.15,1.35,1][i%6]);
          rows.push([w.scrollLeft,w.scrollTop,d.style.transform,d.style.top,
            v.querySelector('.i5z').style.cssText,...Array.from(d.querySelectorAll('.i5ex'),e=>[e.style.height,e.style.top])]);
        }
        return rows;
      });
      const end=await metrics();
      await pg.evaluate(()=>I5.close());
      const hash=createHash('sha256').update(JSON.stringify(geometry)).digest('hex');
      console.log(ref||'current',end.LayoutCount-start.LayoutCount,end.RecalcStyleCount-start.RecalcStyleCount,hash);
      assert(new Set(geometry.map(row=>row[2])).size>=4);
      return hash;
    };
    const baseline=process.argv[2] && await run(process.argv[2]);
    const current=await run();
    if(baseline) {
      assert.equal(current,baseline);
      assert.equal(await run(),baseline);
      assert.equal(await run(process.argv[2]),baseline);
    }
    assert.deepEqual(errors,[]);
  } finally {await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
