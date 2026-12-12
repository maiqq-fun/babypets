// 島主後台「豪宅佈告欄便條」拉框畫面截圖：node tools/isle3/test/nbedit.js <資料夾> nb_01 ...
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp',KS=process.argv.slice(3).length?process.argv.slice(3):['nb_01'];
(async()=>{const {br,pg}=await H({dpr:2});await H.ready(pg);
  for(const k of KS){await pg.evaluate(k=>{closeModal();nbEdit(k)},k);await pg.waitForTimeout(900);await pg.screenshot({path:`${out}/e_${k}.png`})}
  await pg.evaluate(()=>nbPick());await pg.waitForTimeout(800);await pg.screenshot({path:`${out}/e_list.png`});
  await br.close()})();
