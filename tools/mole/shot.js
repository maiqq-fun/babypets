// 打地鼠截圖：node tools/mole/shot.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);
  await pg.evaluate(()=>{closeModal&&closeModal();moleGame()});await pg.waitForTimeout(1200);
  await pg.screenshot({path:OUT+'/mole_rules.png'});
  await pg.evaluate(()=>closeModal());await pg.waitForTimeout(300);
  await pg.evaluate(()=>{Math.random=()=>0.99;document.querySelector('.arcov .arcbig').click()});await pg.waitForTimeout(500);
  const set=(i,k,c)=>pg.evaluate(([i,k,c])=>{const H=[...document.querySelectorAll('.ml2 .mlh')];H[i].querySelector('img').src='assets/mole/'+k+'.webp';H[i].classList.add('up');if(c)H[i].classList.add(c)},[i,k,c]);
  await pg.evaluate(()=>document.querySelectorAll('.ml2 .mlh').forEach(b=>b.classList.remove('up')));
  await set(0,'m1_up');await set(2,'gold_up','gold');await set(4,'hog_up','hog');await set(6,'m2_up');await set(8,'m3_up');
  await pg.waitForTimeout(250);await pg.screenshot({path:OUT+'/mole_play.png'});
  // 點左上那隻（上半身）：要算打中左上，不是被中間那排搶走
  // 遊戲自己冒出來的（Math.random 固定＝最後一個洞 8）：點牠的頭
  await pg.evaluate(()=>document.querySelectorAll('.ml2 .mlh').forEach((b,i)=>{if(i<8)b.classList.remove('up')}));await set(0,'m1_up');await set(4,'hog_up','hog');
  const r=await pg.evaluate(()=>{const m=document.querySelector('.ml2').getBoundingClientRect();return [m.x+m.width*.755,m.y+m.height*.585]});
  await pg.mouse.click(r[0],r[1]);await pg.waitForTimeout(110);await pg.screenshot({path:OUT+'/mole_ham.png'});
  await pg.waitForTimeout(300);await pg.screenshot({path:OUT+'/mole_ham2.png'});
  console.log('score',await pg.evaluate(()=>document.querySelector('.ml2 .disp').textContent));
  await br.close()})();
