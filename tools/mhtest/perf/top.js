// 量一個場景 5 秒內各種畫面工作花幾毫秒（每秒），列前 25 名。用法：node top.js <h1|h2|park|isle> [css]
const H=require('/home/user/babypets/tools/mhtest/h.js');const sc=process.argv[2]||'h2',css=process.argv[3]||'';
(async()=>{const {br,pg,ctx}=await H({});const cdp=await ctx.newCDPSession(pg);await H.ready(pg);if(sc==='isle')await pg.evaluate(()=>document.querySelector('#back').click());else if(sc!=='h1')await pg.evaluate(s=>openHome(s),sc);if(css)await pg.addStyleTag({content:css});await pg.waitForTimeout(3000);
const ev=[];cdp.on('Tracing.dataCollected',d=>ev.push(...d.value));await cdp.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline,blink,cc,gpu,viz,disabled-by-default-devtools.timeline.frame',transferMode:'ReportEvents'});await pg.waitForTimeout(5000);
const done=new Promise(r=>cdp.once('Tracing.tracingComplete',r));await cdp.send('Tracing.end');await done;
const R={},N={};for(const e of ev){if(e.dur&&e.ph==='X'){R[e.name]=(R[e.name]||0)+e.dur;N[e.name]=(N[e.name]||0)+1}}
console.log('##',sc,css.slice(0,60));Object.entries(R).sort((a,b)=>b[1]-a[1]).slice(0,+process.env.TOP||25).forEach(([k,v])=>console.log(k.padEnd(40),(v/5000).toFixed(1),N[k]));await br.close()})();
