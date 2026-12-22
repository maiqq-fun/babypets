// 逗貓樂園流程測試：node tools/cat/test.js（離開、時間到、再玩、換玩具、玩具有沒有跑飛）
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),ty={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',png:'image/png',json:'application/json',mp3:'audio/mpeg'};
(async()=>{const s=http.createServer((q,r)=>{let p=decodeURI(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';fs.readFile(root+p,(e,b)=>{r.writeHead(e?404:200,{'content-type':ty[path.extname(p).slice(1)]||'x/x'});r.end(b)})}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:600,height:420}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:'+s.address().port+'/cat/');await p.waitForFunction(()=>!go.disabled);
await p.evaluate(()=>{for(const i of['toy-mix','count-3','mins-3']){const e=document.getElementById(i);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}});
await p.click('#go');await p.waitForFunction(()=>CAT.run.toys.filter(t=>t.state==='run').length===3,{timeout:20000});
console.log('聲音',await p.evaluate(()=>[Object.keys(CAT.BUF).length+'/11',CAT.bgm.dataset.n,CAT.bgm.paused?'沒在放':'播放中',CAT.bgm.error&&CAT.bgm.error.message]));console.log('toys',await p.evaluate(()=>CAT.run.toys.map(t=>t.kind)));
const ex=await p.locator('#exit').boundingBox(),hold=async(sel,ms)=>{const q=await p.locator(sel).boundingBox();await p.mouse.move(q.x+q.width/2,q.y+q.height/2);await p.mouse.down();await p.waitForTimeout(ms);await p.mouse.up()};
await hold('#exit',400);console.log('短按離開 → 還在玩',await p.evaluate(()=>CAT.run.on));
// 快轉：每種玩具跑 170 秒，看有沒有 NaN、跑太遠，拍到後會不會換
console.log(await p.evaluate(()=>{const R=CAT.run,bad=[],seen={};let ms=performance.now(),k=0,hits=0;
 while(R.t<170){for(const t of [...R.toys]){t.update(1/60);if(!isFinite(t.x+t.y)||Math.abs(t.x)>14||Math.abs(t.y)>14)bad.push([t.kind,t.x,t.y]);const g=t.geo&&t.geo.attributes.position.array;if(g&&k%60===0)for(const v of g)if(!isFinite(v)){bad.push([t.kind,'nan']);break}seen[t.kind]=1}
 R.t+=1/60;k++;}
 return{bad:bad.slice(0,3),n:bad.length,msPerFrame3toys:((performance.now()-ms)/k).toFixed(2),seen}}));
await p.waitForFunction(()=>!CAT.run.on,{timeout:40000});console.log('時間到 → 結束畫面',await p.locator('#end').isVisible());
await p.setViewportSize({width:1180,height:820});await p.screenshot({path:require('os').tmpdir()+'/cat-end.png'});
await p.click('#again');console.log('輕點再玩 → 沒反應',await p.evaluate(()=>!CAT.run.on));
await hold('#again',1500);await p.waitForTimeout(300);console.log('按住再玩',await p.evaluate(()=>CAT.run.on));
await hold('#exit',3000);await p.waitForTimeout(300);console.log('長按離開',await p.evaluate(()=>!CAT.run.on));
await hold('#back',1500);console.log('回選單音樂',await p.evaluate(()=>[CAT.bgm.dataset.n,!CAT.bgm.paused]));console.log('回選單',await p.locator('#menu').isVisible());
await b.close();s.close()})();
