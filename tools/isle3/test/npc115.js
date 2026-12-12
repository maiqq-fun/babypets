// 後端 v115：搬去外島記 outFrom；adminNpc 存 NPC 家佈置／毛孩
const H=require('../../mhtest/h.js');
(async()=>{const {pg,br}=await H({dpr:1,pre:S=>{S.houses.h1.slot=200;S.houses.h1.r3=0;S.houses.h2.slot=201;S.houses.h2.r3=0}});
  await pg.waitForTimeout(2500);
  const r=await pg.evaluate(async()=>{localStorage.setItem('mhd_admin','x');const o={};
    try{o.a=await adminCall('adminMoveHouse',{houseId:'h2',out:1})}catch(e){o.ae=e.message}
    await sync(true);o.from=house('h2').outFrom;
    try{o.n1=await adminCall('adminNpc',{slot:201,p:[['s4_1','橘橘'],['bad!!','x']],d:{mh:{st:0,rev:1,r:[[],[]]},mi0:[{k:'a'}],mi1:[]}})}catch(e){o.n1e=e.message}
    try{o.n2=await adminCall('adminNpc',{slot:201,d:null})}catch(e){o.n2e=e.message}
    try{await adminCall('adminNpc',{slot:5,p:[]})}catch(e){o.n3e=e.message}
    await sync(true);o.st=DB.__npc||null;return o});
  console.log(JSON.stringify(r));await br.close()})();
