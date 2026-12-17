// v8.45：點沙發＝附近毛孩跳上去坐。用法：node tools/mhtest/seat845.js <資料夾>
const H=require('./h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H();await H.ready(pg);pg.on('console',m=>{if(!/Failed/.test(m.text()))console.log('C',m.text())});await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{const M=MH._M();M.pets.forEach(p=>{p.sleep=0;p.st='idle';p.soc=0;p.ask=0;p.perch=null;p.path=null});const t=M.F[0].it.find(t=>t.k==='bf_01');M.guests.forEach(q=>{q.tgt=null;q.on=null});window.__dbg=1;console.log("k",playKind("bf_01"),tapKind("bf_01"),isNapK("bf_01"),ITEMS.bf_01.name,ITEMS.bf_01.cat,!!t.el,t.el&&t.el._tp);MH._tap(t);console.log("tp",t.el._tp);return [M.pets.length,toyKind('bf_01')]});console.log(r);
for(let i=0;i<14;i++){await pg.waitForTimeout(1000);console.log(await pg.evaluate(()=>MH._M().pets.map(p=>(p.x|0)+','+(p.y|0)+' '+(p.perch?'坐在 '+p.perch.t.k:'-')+' '+p.st+' '+(p.el.classList.contains('talk')?p.el.querySelector('.msay').textContent:'')).join(' | ')))}
await pg.screenshot({path:out+'/seat.png'});await br.close()})();
