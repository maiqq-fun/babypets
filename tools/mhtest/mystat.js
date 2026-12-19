// v9.30 個人頁截圖：三格（簽到／菜叔／玩個毛）＋今天的紀錄；先鏟 2 坨、撿一個錢袋
const H=require('./h.js');const O=process.env.OUT||'.';const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const {br,pg}=await H({dpr:2});await H.ready(pg);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(250)}
 await pg.evaluate(()=>{earn('poop');earn('poop');tdAdd('coin',35);DB.game.ci=Object.assign(DB.game.ci||{},{last:todayTW()});acGet().done=1;missionsSheet()});await W(900);
 console.log(await pg.evaluate(()=>JSON.stringify(DB.game.td)));await pg.screenshot({path:O+'/mystat.png'});
 await pg.evaluate(()=>$('#mveg').click());await W(700);console.log('veg',await pg.evaluate(()=>!!document.querySelector('.vqbox')));
 await pg.evaluate(()=>{closeModal();missionsSheet()});await W(500);await pg.evaluate(()=>$('#marc').click());await W(700);console.log('arc',await pg.evaluate(()=>$('#modal').textContent.includes('今日挑戰')));await br.close()})();
