// v6.43：健身房分類、隱藏泳池、擺放截圖。node tools/gym/test.js <輸出png>
const H=require('../mhtest/h.js');const out=process.argv[2]||'/tmp/gym.png';
(async()=>{const {br,pg}=await H({dpr:1,pre:S=>{const h=S.houses.h1;h.mi0.push({i:'g1',k:'gym_g01',x:900,y:1100},{i:'g2',k:'gym_p02',x:1000,y:1150},{i:'pl',k:'pool_01',x:250,y:1250});h.mi1.push({i:'g3',k:'gym_g09',x:1500,y:700,dx:0,dy:0})}});
  await H.ready(pg);
  const r=await pg.evaluate(()=>({gym:MH.subKeys?MH.subKeys('gym').length:'nosub',off:ITEMS.pool_01&&ITEMS.pool_01.off,ar:!!(MH&&1)}));
  console.log(JSON.stringify(r));
  await pg.evaluate(()=>{localStorage.setItem('mh_z4','0.6')});await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.evaluate(()=>openHome('h1'));await pg.waitForTimeout(2000);for(let i=0;i<4;i++)await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(800);await pg.screenshot({path:out});await br.close()})();
