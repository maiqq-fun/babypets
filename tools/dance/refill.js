// 舞池尋寶補貨測試：連續找 60 個，看會不會補新客人／掉東西：node tools/dance/refill.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.evaluate(()=>{closeModal&&closeModal();grant(0,3000);danceOpen()});await pg.waitForTimeout(3000);
  const fr=pg.frames().find(f=>f.url().includes('dance/'));
  await fr.evaluate(()=>document.getElementById('lbgo').click());await pg.waitForTimeout(3800);
  const n0=await fr.evaluate(()=>{const S=__S().S;return [S.list.length,S.q.length]});console.log('開始 list/q',n0);
  for(let i=0;i<60;i++){await fr.evaluate(()=>{const S=__S().S;S.end=(performance.now()-S.t0)/1000+60;const g=S.goals.find(g=>g&&!g.o.gone);if(!g)return;const o=g.o,{s,tx,ty}=__S();tap(o.x*s+tx,(o.y-o.h/2)*s+ty)});await pg.waitForTimeout(i==40?1200:900);if(i==40)await pg.screenshot({path:OUT+'/d_refill.png'})}
  const r=await fr.evaluate(()=>{const S=__S().S;return {list:S.list.length,q:S.q.length,qi:S.qi,score:S.score,left:S.q.length-S.qi,clk:S.list.filter(o=>o.clk).length}});console.log('找完60個',r);
  await br.close()})();
