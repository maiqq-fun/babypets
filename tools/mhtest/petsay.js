// v8.28 測試：豪宅毛孩會講玩家打的話（＋預設的話）、調皮個性
// node tools/mhtest/petsay.js <輸出資料夾>
const h=require('./h.js'),path=require('path');
(async()=>{const out=process.argv[2]||'/tmp';
  const {br,pg}=await h({pre:S=>{const p=S.pets.pet1;p.about='聽到罐頭聲會衝出來\n我是全島最可愛的';p.trait='調皮';p.lastFed=Date.now()-20*3600e3;p.sleepAt=0}});
  await pg.evaluate(()=>{const o=Date.now;let off=0;Date.now=()=>o()+off;window.__adv=s=>off+=s*1000});
  await h.ready(pg);const seen={};
  for(let i=0;i<40;i++){await pg.evaluate(()=>__adv(95));await pg.waitForTimeout(700);
    const t=await pg.evaluate(()=>[...document.querySelectorAll('#mhv .mpet.talk .msay')].map(x=>x.textContent));t.forEach(x=>seen[x]=(seen[x]||0)+1)}
  console.log('講過的話',seen);
  await pg.evaluate(()=>{const b=[...document.querySelectorAll('#mhv .mpet')][0];const m=b&&b.querySelector('.msay');if(m){m.textContent='我是全島最可愛的';m.classList.add('lg');b.classList.add('talk')}});
  await pg.screenshot({path:path.join(out,'say_mh.png')});
  console.log('調皮在個性選項',await pg.evaluate(()=>TRAITS.includes('調皮')));
  await br.close()})();
