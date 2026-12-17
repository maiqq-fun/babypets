// v8.45：民宿客人睡床（頭＋鼓起的被子）、遊客聊天。用法：node tools/mhtest/gbed.js <資料夾> [床款式,…]
const H=require('./h.js');const out=process.argv[2]||'/tmp';const beds=(process.argv[3]||'bd_19,bd_05,bf_03,bd_12').split(',');
(async()=>{const {br,pg}=await H({dpr:2,pre:S=>{const h=S.houses.h1;h.mi1.push(...beds.map((k,i)=>({i:'bb'+i,k,x:200+i*330,y:1080})))}});await H.ready(pg);pg.on('console',m=>console.log('C',m.text()));
await pg.evaluate(()=>{const M=MH._M();window.__M=M});
const info=await pg.evaluate(()=>{const M=__M;return {g:(M.guests||[]).map(q=>[q.g.r,q.fl,q.w,q.sp.a]),cur:M.cur}});console.log(info);
// 每個床都放一位客人睡
const n=await pg.evaluate(()=>{const M=__M;const F=M.F[1],B=F.it.filter(t=>/^b[dfp]_/.test(t.k));let i=0;(M.guests||[]).filter(q=>q.fl===1&&q.g.r).forEach(q=>{const t=B[i++];if(!t)return;q.on=t;q.slp=1;q.slv=i%2?'bed1':'bed2';q.wait=999;q.path=null;q.el.classList.add('zz');q.el._k=''});return i});console.log('睡的',n);
await pg.evaluate(()=>{MH._M();document.querySelector('#mhv')&&0});

// 切到二樓：找上二樓按鈕
await H.btn(pg,'#mhv button,#mhv .rmenu *','民宿1');await pg.waitForTimeout(1800);await pg.evaluate(()=>{document.querySelectorAll('#dirtpop,.toast,#toast').forEach(e=>e.remove())});
await pg.screenshot({path:out+'/gbed.png'});
// 聊天
await pg.evaluate(()=>{const M=__M;M.guests.forEach(q=>{q.on=null;q.slp=0;q.el.classList.remove('zz');q.wait=0;if(q.ov){q.ov.remove();q.ov=null}})});
await pg.evaluate(()=>{const M=__M;const L=M.guests.filter(q=>q.fl===1&&q.g.r);const [a,b]=L;b.sp=a.sp;a.x=a.sp.a*750+180;b.x=a.x+330;b.y=a.y;a.wait=0;b.wait=30;a.chT=b.chT=0;a.path=b.path=null;window.__A=a;const now=Date.now();console.log("chat",JSON.stringify([a,b].map(o=>[!!o.g.r,!o.path,!o.on,!o.pet,!o.pp,!o.ch,!o.slp,!o.bd,!o.el.classList.contains("busy"),o.x,o.sp.a,o.sp.b,o.fl]))+" r="+MH._chat(a)+" ch="+!!a.ch+" "+JSON.stringify(a.path))});
const log=[];for(let i=0;i<10;i++){await pg.waitForTimeout(1000);log.push(await pg.evaluate(()=>(__M.guests.includes(__A)?'same ':'NEW ')+(MH._M()===__M?'':'MNEW ')+__M.guests.filter(q=>q.fl===1).map(q=>q.x.toFixed(0)+(q.ch?'C':'-')+(q.el.classList.contains('talk')?q.el.querySelector('.gsay span').textContent:'')).join(' | ')));if(i===4)await pg.screenshot({path:out+'/gchat.png'})}console.log(log.join('\n'));
await br.close()})();
