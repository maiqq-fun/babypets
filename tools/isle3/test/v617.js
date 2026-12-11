// v6.17 截圖（被偷的東西清單）：node tools/isle3/test/v617.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}};
  await pg.waitForTimeout(3500);await cl();await pg.waitForTimeout(3000);await cl();
  await pg.evaluate(()=>{const ks=Object.keys(ITEMS).filter(k=>ITEMS[k].kind==='toy'&&ITEMS[k].img).slice(5,9);
    DB.letters=[{id:'th1',title:'🦹 家裡遭小偷了……',body:'一樓被偷走了 4 個東西 😭（下面有照片）\n\n其中 2 個被拿去毛二街的二手架賣了，喜歡的話快去買回來！\n\n去島民中心「安裝監視器」，小偷一來就會被當場抓走喔 📹',at:Date.now(),coins:0,tickets:0,item:'',n:0,loot:ks.map((k,i)=>({k,s:i%2}))}].concat(DB.letters||[]);
    localStorage.removeItem('mhd_lgseen');announceLetters()});
  for(let i=0;i<20;i++){const ok=await pg.evaluate(()=>{if(document.getElementById('lgopen'))return true;try{closeModal()}catch(e){}return false});if(ok)break;await pg.waitForTimeout(700)}await pg.waitForTimeout(500);await pg.screenshot({path:out+'/a_pop.png'});
  await pg.evaluate(()=>$('#lgopen').click());await pg.waitForTimeout(800);await pg.screenshot({path:out+'/b_letter.png'});
  await br.close()})();
