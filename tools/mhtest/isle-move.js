// v9.44 測試：升級豪宅住進離商店最近的 NPC 豪宅、原本的家變空房子；新島民先住那間；降回一般家＝豪宅那格變 NPC 家
const harness=require('./h.js');
(async()=>{
  const {pg,br}=await harness({pre(S){delete S.houses.h1.mh;S.houses.h1.style=1}});
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  try{
    await harness.ready(pg);
    await pg.evaluate(()=>{localStorage.setItem('mhd_admin','1');localStorage.removeItem('mhd_i5');
      const v={_fz:1,_sg:{rx:.5,dy:40,w:120,k:'k_27'},_at:1,
        h1:{t:'n0',x:450,y:860,img:'ha01'},h2:{t:'n0',x:720,y:890,img:'ha02'},
        eA:{add:1,eh:1,img:'ma00',t:'m0',x:720,y:890,sk:'k_28'},eB:{add:1,eh:1,img:'ma01',t:'m0',x:170,y:880,sk:'k_28'},
        eC:{add:1,eh:1,img:'ha03',t:'n0',x:600,y:1070,sk:''}};
      DB.isle5={at:1,v};localStorage.setItem('mhd_i5',JSON.stringify(Object.assign({},v,{_at:2})))});
    await pg.evaluate(()=>{document.querySelector('#back')?.click();i5Open()});await pg.waitForFunction(()=>window.I5);
    const P=async()=>pg.evaluate(()=>{I5.close();I5.open();const S=JSON.parse(localStorage.getItem('mhd_i5'));const f=id=>{const p=I5.pos(id);return p?[Math.round(p.x),p.y]:null};
      const E=Object.keys(S).filter(k=>/^e/.test(k)&&!S[k].off).map(k=>k+'@'+S[k].t+':'+S[k].x+':'+S[k].sk);return {h1:f('h1'),h2:f('h2'),h3:f('h3'),E}});
    console.log('開始',JSON.stringify(await P()));
    await pg.evaluate(()=>{house('h1').mh={st:1001,r:[[]]};const r=DB.houses.find(h=>h.id==='h1');if(r)r.mh={st:1001,r:[[]]}});
    console.log('h1 升級豪宅',JSON.stringify(await P()));
    await pg.evaluate(()=>{DB.houses.push(Object.assign(JSON.parse(JSON.stringify(DB.houses.find(h=>h.id==='h2'))),{id:'h3',name:'新家',slot:205}))});
    console.log('新島民 h3',JSON.stringify(await P()));
    await pg.evaluate(()=>{const r=DB.houses.find(h=>h.id==='h1');delete r.mh;delete house('h1').mh});
    console.log('h1 降回一般',JSON.stringify(await P()));
    console.log('錯誤',errs);
  }finally{await br.close()}
})();
