// v9.62 舞池找很多個（250 個）清單也不會空：node tools/mhtest/dance-many.js
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await H.ready(pg);await pg.evaluate(()=>{document.querySelector('#back').click();DB.game.coins=9999});await pg.waitForTimeout(800);
await pg.evaluate(()=>danceOpen());await pg.waitForTimeout(3000);await pg.evaluate(()=>document.querySelector('#dancev iframe').contentWindow.__L.start());await pg.waitForTimeout(5000);
const fr=pg.frames().find(f=>/dance\/index/.test(f.url()));let emp=0,last;
for(let i=0;i<250;i++){last=await fr.evaluate(()=>{const {S,tap,s,tx,ty}=__L._t();S.end=999;const g=S.goals.find(Boolean);if(!g)return {score:S.score,goals:0};const o=g.o;tap(o.x*s+tx,(o.y-o.h*.5)*s+ty);return {score:S.score,goals:S.goals.filter(Boolean).length}});if(last.goals<5)emp++;await pg.waitForTimeout(120)}
console.log('最後',last,'清單少於 5 個的次數',emp);console.log(errs.join('\n')||'0 錯誤');await br.close()})();
