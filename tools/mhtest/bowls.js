// 碗／餵食器：平常空的，按餵食後 3 小時內滿的（v5.16）
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {B,br,pg}=await H({dpr:1});Object.values(B.STORE.pets).forEach(p=>p.lastFed=Date.now()-5*36e5);await pg.waitForTimeout(2000);
await pg.evaluate(()=>{try{closeModal()}catch(e){}const h=houseRaw('h1');[42,43,44,45,46,47].forEach((n,i)=>h.mi0.push({i:'bf'+n,k:'bwf_'+n,x:120+i*90,y:1180,fd:1}));h.mi0.push({i:'bd1',k:'bwd_12',x:700,y:1180,fd:1,wt:1},{i:'bw1',k:'bww_24',x:300,y:1100,wt:1});
  petsOf('h1').forEach(p=>p.lastFed=Date.now()-5*36e5)});
await pg.evaluate(()=>openHome('h1'));await pg.waitForTimeout(2500);for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
const src=()=>pg.evaluate(()=>[...document.querySelectorAll('#mhv .it img')].map(i=>i.getAttribute('src')).filter(s=>/bw_/.test(s)).map(s=>s.split('/').pop()));
console.log('5 小時前餵的',await src());await pg.screenshot({path:o+'/b1.png'});
await pg.evaluate(()=>{const b=document.getElementById('mhFeed')||document.getElementById('feed');b.click()});await pg.waitForTimeout(2500);
console.log('按餵食後',await src());await pg.screenshot({path:o+'/b2.png'});
await br.close()})();
