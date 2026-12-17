const H=require('/home/user/babypets/tools/mhtest/h.js');const sc=process.argv[2]||'h2',css=process.argv[3]||'';
(async()=>{const {br,pg,ctx}=await H({});const cdp=await ctx.newCDPSession(pg);await H.ready(pg);if(sc!=='h1')await pg.evaluate(s=>openHome(s),sc);if(css)await pg.addStyleTag({content:css});await pg.waitForTimeout(3000);
const ev=[];cdp.on('Tracing.dataCollected',d=>ev.push(...d.value));await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline',transferMode:'ReportEvents'});await pg.waitForTimeout(5000);
const done=new Promise(r=>cdp.once('Tracing.tracingComplete',r));await cdp.send('Tracing.end');await done;
const R={};for(const e of ev){if(e.dur&&e.ph==='X')R[e.name]=(R[e.name]||0)+e.dur}let s=0;for(const k of ['ImageDecodeTask','Layerize','UpdateLayoutTree','RasterTask','Paint','PrePaint','Layout','FunctionCall'])s+=R[k]||0;
console.log(sc,(css||'base').slice(0,50).padEnd(50),'sum',(s/5000).toFixed(0),'Lz',((R.Layerize||0)/5000).toFixed(1),'Sty',((R.UpdateLayoutTree||0)/5000).toFixed(1),'Lay',((R.Layout||0)/5000).toFixed(1));await br.close()})();
