// 後端 v114：搬去外島 → stateTick 不會拉回 → 自己 pick3 回小島
const H=require('../../mhtest/h.js');
(async()=>{const {pg,br}=await H({dpr:1,pre:S=>{S.houses.h1.slot=200;S.houses.h1.r3=0;S.houses.h2.slot=201;S.houses.h2.r3=0}});
  await pg.waitForTimeout(2500);
  const r=await pg.evaluate(async()=>{localStorage.setItem('mhd_admin','x');const o={};
    try{o.a=await adminCall('adminMoveHouse',{houseId:'h2',out:1})}catch(e){o.ae=e.message}
    await sync(true);await sync(true);o.after=house('h2').slot;
    const h=house('h2');try{o.p=await call('pick3',{playerId:'p2',houseId:'h2',pw:h.pw||'5678',slot:205})}catch(e){o.pe=e.message}
    await sync(true);o.back=house('h2').slot;return o});
  console.log(JSON.stringify(r));await br.close()})();
