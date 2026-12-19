const H=require('./h'),assert=require('node:assert/strict');
(async()=>{
  const {br,pg}=await H({beforeLoad:async page=>{
    if(process.argv[2])await page.route("http://t/index.html",rt=>rt.fulfill({contentType:"text/html",
      body:require("node:child_process").execFileSync("git",["show",process.argv[2]+":index.html"],{maxBuffer:6e6})}));
  }});
  try{
    await H.ready(pg);
    const results=await pg.evaluate(async()=>{
      const original=window.getComputedStyle, rows=[];
      let count=0;
      window.getComputedStyle=(...args)=>{count++;return original(...args)};
      try{
        for(let i=0;i<6;i++){
          count=0;
          const t=performance.now(),file=await snapshot(),ms=performance.now()-t;
          const reads=count,img=new Image();
          img.src=file;
          await img.decode();
          rows.push([reads,ms,img.width,img.height]);
        }
      }finally{window.getComputedStyle=original}
      return rows;
    });
    console.log(results);
    assert.ok(results.every(([n,,w,h])=>n>0&&w>0&&h>0));
    await pg.evaluate(()=>document.querySelector('#mhFl').click());
    await pg.waitForSelector('.shot',{timeout:5000});
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
