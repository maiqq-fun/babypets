// v6.38：門牌換色截圖（一般家、玩家豪宅、NPC 豪宅）：node tools/isle3/test/signcol.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H({dpr:2,pre:S=>{S.houses.h1.slot=200;S.houses.h1.r3=0;S.houses.h2.slot=203;S.houses.h2.r3=0;
    S.houses.h3=Object.assign(JSON.parse(JSON.stringify(S.houses.h2)),{id:'h3',slot:201,name:'小熊家',style:3,mh:null,r3:0});S.players.p1.game.daily={day:'x'}}});
  await H.ready(pg);
  await pg.evaluate(async()=>{localStorage.setItem('mhd_admin','x');await adminCall('adminMoveHouse',{houseId:'h2',out:1});await sync(true)});
  const cm=()=>pg.evaluate(()=>{for(let i=0;i<4;i++)try{closeModal()}catch(e){};ASK3=true});
  for(const t of ['day','night']){await cm();await pg.evaluate(t=>{document.querySelector('#back').click();const b=document.querySelector(`#bar button[data-p="${t}"]`);b&&b.click();goIsle('main')},t);await pg.waitForTimeout(2000);await cm();await pg.screenshot({path:`${out}/sg_${t}.png`})}
  const L=await pg.evaluate(()=>[...document.querySelectorAll('.sign')].map(e=>e.textContent+':'+e.querySelector('img:not(.xlt)').getAttribute('src')));console.log(L.join('\n'));
  await br.close()})();
