// 豪宅毛孩各層樓活動：二樓放貓砂盆＋睡窩＋碗，看毛孩分布、便便畫在哪層
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg,B}=await H({pre:S=>{const h=S.houses.h1;h.mi1.push({i:'l1',k:'lt_01',x:900,y:1060},{i:'pb1',k:'pbd_01',x:1200,y:1080},{i:'bw1',k:'bwf_1',x:700,y:1080});h.poops=[{id:'pp1',x:.5,y:.7},{id:'pp2',x:.4,y:.75}];
   ['pet3','pet4','pet5'].forEach((id,i)=>{S.pets[id]=Object.assign({},S.pets.pet1,{id,name:['小黑','豆豆','球球'][i],species:['dog','cat','dog'][i]})});const P=Object.values(S.pets).filter(p=>p.houseId==='h1');console.log('毛孩',P.length)}});
  await H.ready(pg);if(process.env.AWAKE)await pg.evaluate(()=>{window.sleepState=()=>null;openHome('h1')});await pg.waitForTimeout(1500);
  const st=()=>pg.evaluate(()=>{const fs=[...document.querySelectorAll('#mhv .mpet')].map(e=>[...document.querySelectorAll('#mhv .flr')].findIndex(F=>F.contains(e))+(e.classList.contains('zz')?'z':''));const pp=[...document.querySelectorAll('#mhv .poop')].map(e=>[...document.querySelectorAll('#mhv .flr')].findIndex(F=>F.contains(e)));return JSON.stringify({pets:fs,poops:pp})});
  console.log('開家',await st());
  for(let i=0;i<6;i++){await pg.waitForTimeout(10000);console.log((i+1)*10+'s',await st())}
  await br.close()})();
