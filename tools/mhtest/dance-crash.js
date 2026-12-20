// v9.60 舞池閃退防護：①玩的時候分數記在手機 ②時間到馬上送分數 ③被關掉後重開自動補送一次 ④玩的時候背後不重畫：node tools/mhtest/dance-crash.js
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:1});const errs=[],acts=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('request',r=>{if(r.url().includes('script.google.com'))try{const b=JSON.parse(r.postData());acts.push(b.action+(b.score!=null?':'+b.score:''))}catch(e){}});
const fr=()=>pg.frames().find(f=>/dance\/index/.test(f.url()));
const play=async n=>{await pg.evaluate(()=>danceOpen());await pg.waitForTimeout(3000);await pg.evaluate(()=>document.querySelector('#dancev iframe').contentWindow.__L.start());await pg.waitForTimeout(5000);
  for(let i=0;i<n;i++){await fr().evaluate(()=>{const {S,tap,s,tx,ty}=__L._t();const o=S.goals.find(Boolean).o;tap(o.x*s+tx,(o.y-o.h*.5)*s+ty)});await pg.waitForTimeout(1300)}};
await H.ready(pg);await pg.evaluate(()=>document.querySelector('#back').click());await pg.waitForTimeout(800);
await play(3);
console.log('玩到一半手機記的：',await pg.evaluate(()=>localStorage.getItem('mhd_dck')));
console.log('遊戲中 rerender 等一下：',await pg.evaluate(()=>{rerender();return RR_WAIT}));
acts.length=0;await fr().evaluate(()=>{__L._t().S.end=0});await pg.waitForTimeout(1200);
console.log('時間到 1.2 秒內送出：',acts.join(','),' 手機記的清掉：',await pg.evaluate(()=>localStorage.getItem('mhd_dck')));
await pg.waitForTimeout(4000);await pg.evaluate(()=>{const b=[...document.querySelector('#dancev iframe').contentDocument.querySelectorAll('#tolobby')][0];b&&b.click()});await pg.waitForTimeout(500);
// 模擬閃退：玩到一半直接重新載入
await fr().evaluate(()=>__L.start());await pg.waitForTimeout(5000);
for(let i=0;i<4;i++){await fr().evaluate(()=>{const {S,tap,s,tx,ty}=__L._t();const o=S.goals.find(Boolean).o;tap(o.x*s+tx,(o.y-o.h*.5)*s+ty)});await pg.waitForTimeout(1300)}
const dw0=await pg.evaluate(()=>JSON.stringify(DB.game.dw));acts.length=0;
await pg.reload();await H.ready(pg);await pg.waitForTimeout(9000);
console.log('重開後補送：',acts.filter(a=>/dance/.test(a)).join(','),' 手機記的：',await pg.evaluate(()=>localStorage.getItem('mhd_dck')),' 成功場數',dw0,'→',await pg.evaluate(()=>JSON.stringify(DB.game.dw)));
console.log('提示：',await pg.evaluate(()=>[...document.querySelectorAll('.toast,#toast')].map(t=>t.textContent).join('|')));
acts.length=0;await pg.reload();await H.ready(pg);await pg.waitForTimeout(7000);console.log('再開一次不重複送：',acts.filter(a=>/dance/.test(a)).join(',')||'（沒有）');
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
