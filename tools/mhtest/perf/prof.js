// 開遊戲（或指定場景）時，哪些函式最花時間。用法：node prof.js [load|h1|h2|park|isle] [秒]
const H=require('/home/user/babypets/tools/mhtest/h.js');const sc=process.argv[2]||'load',sec=+process.argv[3]||8;
(async()=>{const {br,pg,ctx}=await H({});const cdp=await ctx.newCDPSession(pg);await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});
if(sc!=='load'){await H.ready(pg);if(sc==='isle')await pg.evaluate(()=>document.querySelector('#back').click());else if(sc!=='h1')await pg.evaluate(s=>openHome(s),sc);await pg.waitForTimeout(2000)}else{await pg.reload()}
await cdp.send('Profiler.start');await pg.waitForTimeout(sec*1000);const {profile:p}=await cdp.send('Profiler.stop');
const self={},byId={};p.nodes.forEach(n=>byId[n.id]=n);const dt=p.timeDeltas;const cnt={};p.samples.forEach((s,i)=>cnt[s]=(cnt[s]||0)+(dt[i]||0));
for(const n of p.nodes){const k=n.callFrame.functionName+' '+(n.callFrame.url.split('/').pop().split('?')[0])+':'+(n.callFrame.lineNumber+1);self[k]=(self[k]||0)+(cnt[n.id]||0)}
// inclusive
const inc={};const kids={};p.nodes.forEach(n=>(n.children||[]).forEach(c=>kids[c]=n.id));for(const n of p.nodes){let t=cnt[n.id]||0;if(!t)continue;let x=n,seen=new Set();while(x){const k=x.callFrame.functionName+' :'+(x.callFrame.lineNumber+1);if(!seen.has(k)){inc[k]=(inc[k]||0)+t;seen.add(k)}x=byId[kids[x.id]]}}
const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([k,v])=>(v/1000).toFixed(0).padStart(6)+'ms '+k).join('\n');console.log('## self\n'+top(self)+'\n## inclusive\n'+top(inc));await br.close()})();
