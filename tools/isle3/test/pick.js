// v6.00＋後端 v107：沒有外島、全部先隨機排、自己選房子（先搶先贏）
// node tools/isle3/test/pick.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{S.houses.h1.slot=1;S.houses.h2.slot=3;
  const mk=(id,n,slot,mh,x)=>{S.houses[id]=Object.assign(JSON.parse(JSON.stringify(S.houses.h2)),{id,name:n,slot,pw:'x'+id},x||{});if(mh)S.houses[id].mh=JSON.parse(JSON.stringify(S.houses.h1.mh))};
  mk('h3','小橘子的窩',105);mk('h4','毛毛城堡',203,1);mk('h5','咪咪',7);mk('h6','大黃與小白',112);mk('h7','布丁家',216,1);}});
  await pg.waitForTimeout(3000);
  const st=()=>pg.evaluate(()=>DB.houses.filter(h=>!isSpecialH(h)).map(h=>h.id+':'+h.slot+(h.r3?'r':'')).join(' '));
  console.log('排好',await st());
  await pg.evaluate(()=>{try{closeModal()}catch(e){}ASK3=false;mode='day';renderIsland()});await pg.waitForTimeout(1800);
  await pg.screenshot({path:out+'/p_ask.png'});
  await pg.evaluate(()=>document.querySelector('#a3go').click());await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/p_pick.png'});
  // 選 h2（還沒選的）住的那間
  const tgt=await pg.evaluate(()=>+house('h2').slot);
  await pg.evaluate(t=>document.querySelector(`[data-p3="${t}"]`).click(),tgt);await pg.waitForTimeout(600);await pg.screenshot({path:out+'/p_conf.png'});
  await pg.evaluate(()=>document.querySelector('#m3y').click());await pg.waitForTimeout(2500);
  console.log('選了',tgt,'→',await st());
  await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(500);await pg.screenshot({path:out+'/p_after.png'});
  // 再試一次搶 h4（自己選過的）
  const e=await pg.evaluate(async()=>{try{await call('pick3',Object.assign(cred(),{houseId:'h1',slot:203}));return 'ok'}catch(x){return x.message}});console.log('再選',e);
  await br.close()})();
