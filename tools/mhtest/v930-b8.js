// v9.30 第 8 批：個人頁（拿掉說明、房間收藏在最下面、看毛孩感情總表）、島民中心「升級與獎勵」、小島沒有愛心鈕
const H=require('./h.js');const O=process.env.OUT||'.';const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const {br,pg}=await H({dpr:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));await H.ready(pg);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(250)}
 await pg.evaluate(()=>{DB.game.ci=Object.assign(DB.game.ci||{},{last:todayTW()});(plPets()[0]||{}).id&&plAdd&&0;missionsSheet()});await W(800);
 const info=await pg.evaluate(()=>{const m=$('#modal')||document.body,t=m.textContent;return {howto:t.includes('怎麼升級'),pack:t.includes('卡包裡有什麼'),order:[...m.querySelectorAll('h4')].map(h=>h.textContent.trim().slice(0,14))}});console.log(JSON.stringify(info));
 await pg.screenshot({path:O+'/b8-top.png'});
 await pg.evaluate(()=>{const s=document.querySelector('#sheet')||document.querySelector('.sheet');const h=[...document.querySelectorAll('h4')].find(x=>x.textContent.includes('毛孩的感情'));h&&h.scrollIntoView()});await W(400);await pg.screenshot({path:O+'/b8-bottom.png'});
 await pg.evaluate(()=>document.querySelector('.plall').click());await W(700);console.log('board',await pg.evaluate(()=>document.body.textContent.includes('毛孩感情總表')));await pg.screenshot({path:O+'/b8-board.png'});
 await pg.evaluate(()=>{closeModal();rewSheet()});await W(700);await pg.screenshot({path:O+'/b8-rew.png'});
 await pg.evaluate(()=>{closeModal();closeHome?0:0;location.hash='';typeof gohome!=='undefined'}).catch(e=>console.log('goIsland',e.message));await W(1500);console.log('plI',await pg.evaluate(()=>!!document.querySelector('#plI')));
 await pg.evaluate(()=>{try{openCenter()}catch(e){console.log(e)}});await W(1500);console.log('crew',await pg.evaluate(()=>!!document.querySelector('#crew')));await pg.screenshot({path:O+'/b8-center.png'});
 console.log('errs',errs);await br.close()})();
