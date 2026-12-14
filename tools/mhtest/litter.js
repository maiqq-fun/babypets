// 貓砂盆上的便便位置（v6.90）。node tools/mhtest/litter.js 款式,款式… 輸出前綴
const H=require('./h.js');const ids=(process.argv[2]||'lt_04,lt_01,lt_10').split(','),out=process.argv[3]||'litter';
(async()=>{const {br,pg}=await H({dpr:2,pre:S=>{const h=S.houses.h1;h.mi0=[{i:'s1',k:'st_cream1',x:150,y:1100},...ids.map((k,n)=>({i:'L'+n,k,x:300+n*260,y:1010,s:.7,fp:n===0?1:0}))];h.poops=Array.from({length:ids.length*3},(_,i)=>({id:'pp'+i,x:300,y:900,at:Date.now()}))}});
  await H.ready(pg);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}await pg.waitForTimeout(1500);
  await pg.screenshot({path:out+'.png'});await br.close()})();
