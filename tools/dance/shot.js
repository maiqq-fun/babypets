// 舞池尋寶截圖：開頭、遊戲中（含時鐘目標）、結束：node tools/dance/shot.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.evaluate(()=>{closeModal&&closeModal();grant(0,3000);danceOpen()});await pg.waitForTimeout(3000);
  const fr=pg.frames().find(f=>f.url().includes('dance/'));fr.on&&0;
  await pg.screenshot({path:OUT+'/d_lobby.png'});
  await fr.evaluate(()=>document.getElementById('lbgo').click());await pg.waitForTimeout(3800);
  await fr.evaluate(()=>{const S=__S().S;const c=S.list.find(o=>o.clk);if(c&&!S.goals.some(g=>g&&g.o===c)){S.goals[1]={o:c,n:1};drawGoals()}});
  await pg.waitForTimeout(1500);await pg.screenshot({path:OUT+'/d_play.png'});
  await fr.evaluate(()=>{const S=__S().S;const g=S.goals.find(g=>g&&g.o.clk)||S.goals[0];const o=g.o,{s,tx,ty}=__S();tap(o.x*s+tx,(o.y-o.h/2)*s+ty)});await pg.waitForTimeout(500);await pg.screenshot({path:OUT+'/d_clk.png'});
  await fr.evaluate(()=>{const S=__S().S;S.end=(performance.now()-S.t0)/1000+1});await pg.waitForTimeout(5500);await pg.screenshot({path:OUT+'/d_end.png'});
  await br.close()})();
