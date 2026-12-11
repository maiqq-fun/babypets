// 新小島截圖：node tools/isle3/test/isle.js <輸出資料夾> [old]
// 預設 h1（豪宅）在第 3 棟、h2 在第 8 棟，另外補幾家；old＝h1 還在舊位置（看「選新家」）
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.',old=process.argv[3]==='old';
(async()=>{const {pg,br}=await H({dpr:2,pre:S=>{S.houses.h1.slot=old?1:202;S.houses.h2.slot=207;
  const mk=(id,n,slot,mh)=>{S.houses[id]=Object.assign(JSON.parse(JSON.stringify(S.houses.h2)),{id,name:n,slot,pw:'x'+id});if(mh)S.houses[id].mh=JSON.parse(JSON.stringify(S.houses.h1.mh))};
  mk('h3','Evonne的家',200);mk('h4','毛毛城堡',203,1);mk('h5','咪咪',210);mk('h6','大黃與小白',213);mk('h7','布丁家',216,1);}});
  await pg.waitForTimeout(2500);
  for(const p of ['day','night']){await pg.evaluate(p=>{try{closeModal()}catch(e){}mode=p;renderIsland()},p);await pg.waitForTimeout(1800);await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(400);await pg.screenshot({path:out+'/isle_'+p+'.png'})}
  if(old){await pg.evaluate(()=>{ASK3=false;mode='day';renderIsland()});await pg.waitForTimeout(1500);await pg.screenshot({path:out+'/isle_ask.png'});
    await pg.evaluate(()=>document.querySelector('#a3go').click());await pg.waitForTimeout(800);await pg.screenshot({path:out+'/isle_pick.png'});
    await pg.evaluate(()=>document.querySelectorAll('.h3.e')[0].click());await pg.waitForTimeout(500);await pg.evaluate(()=>document.querySelector('#m3y').click());await pg.waitForTimeout(1500);
    await pg.screenshot({path:out+'/isle_moved.png'});console.log('slot',await pg.evaluate(()=>house('h1').slot))}
  await br.close()})();
