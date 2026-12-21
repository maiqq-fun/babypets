// v9.81：點委託板上有委託的旅客 → 先跳委託卡（不是直接冒提示）。用法：node tools/mhtest/quest-tap.js <資料夾>
const H=require('./h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H();const errs=[];pg.on('pageerror',e=>errs.push(e.message));await H.ready(pg);
const r=await pg.evaluate(()=>{const D=qD();let q=null;for(const g of RG){q=qNew('h',g.i);if(q&&q.hid)break}if(!q)return 'no quest';D.L.push(q);save();
  const el=document.createElement('div');document.body.appendChild(el);const ok=questTalk(qG(q.g),'home',el);
  const m=document.querySelector('.qcard');return {ok,card:!!m,txt:m&&m.textContent.trim().slice(0,80),step:document.querySelector('.modal')?.textContent.replace(/\s+/g,' ').slice(0,200)}});
console.log(r,errs);await pg.waitForTimeout(500);await pg.screenshot({path:out+'/qtap.png'});await br.close()})();
