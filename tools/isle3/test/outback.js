// v6.35：自己家在外島 → 跳「歡迎回來」；小島右下角「去外島」；外島畫面
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H({dpr:1,pre:S=>{S.houses.h1.slot=100;S.houses.h1.r3=0;S.houses.h2.slot=201;S.houses.h2.r3=0;S.players.p1.game.daily={day:'x'}}});
  await pg.waitForTimeout(4000);await pg.evaluate(()=>{for(let i=0;i<3;i++)try{closeModal()}catch(e){};ASK3=false;ask3()});await pg.waitForTimeout(800);await pg.screenshot({path:out+'/back1.png'});
  await pg.evaluate(()=>{closeModal()});await pg.waitForTimeout(500);await pg.screenshot({path:out+'/back2.png'});
  await pg.evaluate(()=>goIsle('out'));await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/back3.png'});
  await br.close()})();
