// v6.36 新外島截圖：node tools/isle4/shot.js <輸出資料夾>
const H=require('../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H({dpr:1,pre:S=>{S.houses.h1.slot=200;S.houses.h1.r3=0;S.houses.h2.slot=100;S.houses.h2.r3=0;S.houses.h2.outFrom=203;
    for(const [id,sl,nm] of [['h3',101,'小熊家'],['h4',104,'Lulu 的家'],['h5',109,'草莓屋']])S.houses[id]=Object.assign(JSON.parse(JSON.stringify(S.houses.h2)),{id,slot:sl,name:nm,outFrom:''});
    S.players.p1.game.daily={day:'x'}}});
  await pg.waitForTimeout(3500);const cm=()=>pg.evaluate(()=>{for(let i=0;i<4;i++)try{closeModal()}catch(e){};ASK3=true});
  for(const t of ['day','night']){await cm();await pg.evaluate(t=>{const b=document.querySelector(`#bar button[data-p="${t}"]`);b&&b.click();goIsle('main')},t);await pg.waitForTimeout(1500);await cm();await pg.screenshot({path:`${out}/i4_main_${t}.png`});
    await pg.evaluate(()=>goIsle('out'));await pg.waitForTimeout(1800);await cm();await pg.screenshot({path:`${out}/i4_out_${t}.png`})}
  await br.close()})();
