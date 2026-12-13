// v6.43 去外島按鈕：字牌和船（字牌上方）都要點得到。船位置照截圖：字牌中心上方約 30px、略偏右
const H=require('../mhtest/h.js');
(async()=>{const {br,pg}=await H({dpr:1,pre:S=>{S.houses.h1.slot=200;S.houses.h1.r3=0;S.houses.h2.slot=100;S.houses.h2.r3=0;S.houses.h2.outFrom=203}});
  await pg.waitForTimeout(3500);for(let i=0;i<4;i++)await pg.evaluate(()=>{try{closeModal()}catch(e){}});
  await pg.evaluate(()=>goIsle('main'));await pg.waitForTimeout(1500);
  const r=await pg.evaluate(()=>{const b=document.querySelector('.islebtn.wood');const R=b.getBoundingClientRect();const cx=R.left+R.width/2,cy=R.top+R.height/2;const pts={sign:[cx,cy],boat:[cx+5,cy-30],boatTop:[cx+5,cy-45],boatLow:[cx+5,cy-12]};const o={};for(const k in pts){const [x,y]=pts[k];const e=document.elementFromPoint(x,y);o[k]=!!(e&&e.closest('.islebtn'))}return o});
  console.log(JSON.stringify(r));await br.close()})();
