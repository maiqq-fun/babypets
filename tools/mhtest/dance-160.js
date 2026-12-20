// v9.63 舞池找滿 160 個就結束、剩下秒數換分數：node tools/mhtest/dance-160.js
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:1});const errs=[],acts=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('request',r=>{if(r.url().includes('script.google.com'))try{const b=JSON.parse(r.postData());if(/dance/.test(b.action))acts.push(b.action+':'+(b.score??''))}catch(e){}});
await H.ready(pg);await pg.evaluate(()=>{document.querySelector('#back').click();DB.game.coins=9999});await pg.waitForTimeout(800);
await pg.evaluate(()=>danceOpen());await pg.waitForTimeout(3000);await pg.evaluate(()=>document.querySelector('#dancev iframe').contentWindow.__L.start());await pg.waitForTimeout(5000);
const fr=pg.frames().find(f=>/dance\/index/.test(f.url()));let st;
for(let i=0;i<170;i++){st=await fr.evaluate(()=>{const {S,tap,s,tx,ty}=__L._t();if(S.over)return {over:1,score:S.score,bonus:S.bonus};S.end=Math.max(S.end,(performance.now()-S.t0)/1000+60);const g=S.goals.find(Boolean);if(g){const o=g.o;tap(o.x*s+tx,(o.y-o.h*.5)*s+ty)}return {score:S.score}});if(st.over)break;await pg.waitForTimeout(110)}
await pg.waitForTimeout(4500);console.log('結束',st,'送出',acts.join(','));
console.log('結算畫面',await fr.evaluate(()=>document.querySelector('#card').innerText.slice(0,80).replace(/\n/g,' ')));
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
