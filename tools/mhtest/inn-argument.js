// 民宿旅客吵架現場演（v9.68）：node tools/mhtest/inn-argument.js [shot]
const H=require('./h.js');const SHOT=process.argv[2]==='shot',OUT=process.env.OUT||'/tmp';
(async()=>{const {br,pg}=await H({dpr:SHOT?2:1,pre:S=>{const h=Object.values(S.houses).find(h=>h.id!=='h1'&&!h.mh);h.floor2=1;h.room2='basic1';h.toys2=[];global.HID=h.id}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.waitForTimeout(2000);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
const W=ms=>pg.waitForTimeout(ms),E=f=>pg.evaluate(f),ok=(c,m)=>console.log((c?'✅ ':'❌ ')+m);
await pg.evaluate(async hid=>{
  const G=GUESTS.filter(g=>g&&g.r&&!g.off).slice(0,3);const gp=guestPlan;
  window.guestPlan=()=>{const P=gp();return Object.assign({},P,{inn:Object.assign({},P.inn,{[hid]:G})})};
  window.__plays=[];const ip=iaPlay;window.iaPlay=(n,v)=>{__plays.push([n,v,Date.now()]);ip(n,v)};
  DB.game.qPeace='';DB.game.coins=100;openHome(hid);await new Promise(r=>setTimeout(r,1200));try{closeModal()}catch(e){}
  const R=Math.random;Math.random=()=>.01;openFloor2(hid);Math.random=R;
},global.HID);
await W(800);
let s=await E(()=>({ia:!!IA,ph:IA&&IA.ph,arg:document.querySelectorAll('#f2v .walker.qarg').length,mad:document.querySelectorAll('#f2v .qamad').length,modal:!$('#modal').classList.contains('hidden'),plays:__plays.length}));
ok(s.ia&&s.ph==='idle'&&s.arg===2&&s.mad===2&&!s.modal&&s.plays===0,'未點：兩人生氣跳、沒聲音沒視窗 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/ia1.png'});
// 第三位旅客可以照常點
await E(()=>{const o=[...document.querySelectorAll('#f2v .gnpc')].find(e=>!e._arg&&e._gi!=null);o&&o.click()});await W(300);await E(()=>{try{closeModal()}catch(e){}});
// 連點兩人
await E(()=>{DB.game.coins=100;const a=document.querySelectorAll('#f2v .walker.qarg');a[0].click();a[1].click();a[0].click()});await W(300);
s=await E(()=>({ph:IA.ph,i:IA.i,say:[...document.querySelectorAll('#f2v .qasay')].map(x=>x.textContent),menu:!!document.querySelector('.qamenu')}));
ok(s.ph==='talk'&&s.i===1&&s.say.length===1&&!s.menu,'點了開始說第一句、連點不疊 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/ia2.png'});
await W(1400*3+1300);
s=await E(()=>({ph:IA.ph,menu:!!document.querySelector('.qamenu'),say:[...document.querySelectorAll('#f2v .qasay')].map(x=>x.textContent),talk:__plays.filter(p=>p[1]>.5).map(p=>p[0])}));
ok(s.ph==='gib'&&s.menu,'四句後馬上亂碼＋選單 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/ia3.png'});
await W(1500);
s=await E(()=>({low:__plays.filter(p=>p[1]<.2).length,vol:[...new Set(__plays.filter(p=>p[1]<.2).map(p=>p[1]))]}));ok(s.low>=2&&s.vol[0]===.12,'亂碼小聲（20%）'+JSON.stringify(s));
// 悄悄離開
await E(()=>document.querySelector('.qamenu [data-qa=leave]').click());const C0=await E(()=>DB.game.coins);await W(1600);
s=await E(()=>({ia:!!IA,ph:IA&&IA.ph,menu:!!document.querySelector('.qamenu'),f2:!!$('#f2v'),coins:DB.game.coins,peace:DB.game.qPeace,arg:document.querySelectorAll('#f2v .walker.qarg').length}));
ok(s.ia&&s.ph==='gib'&&!s.menu&&s.f2&&s.coins===C0&&!s.peace&&s.arg===2,'悄悄離開：只收選單、留在民宿、繼續吵、沒扣錢 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/ia4.png'});
// 同房重畫（例如擺東西）：還在吵、不重播對話
await E(()=>renderF2());await W(900);
s=await E(()=>({ph:IA&&IA.ph,arg:document.querySelectorAll('#f2v .walker.qarg').length,talk:__plays.filter(p=>p[1]>.5).length}));
ok(s.ph==='gib'&&s.arg===2,'重畫後還在吵 '+JSON.stringify(s));
// 切背景
await E(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});const n0=await E(()=>__plays.length);await W(1500);
const n1=await E(()=>__plays.length);ok(n1===n0,'背景時不出聲、不跑計時 '+(n1-n0));
await E(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))});await W(1000);
ok(await E(()=>__plays.length)>n1,'回前景接著吵');
// 再點當事人 → 選單回來 → 送布丁、連點
await E(()=>document.querySelector('#f2v .walker.qarg').click());await W(200);
await E(()=>{const b=document.querySelector('.qamenu [data-qa=pud]');b.click();b.click()});await W(200);
s=await E(()=>({coins:DB.game.coins,peace:DB.game.qPeace===todayTW(),src:[...document.querySelectorAll('#f2v .gnpc')].filter(e=>e._arg).map(e=>e.querySelector(':scope>img').src.split('/').pop()),menu:!!document.querySelector('.qamenu'),pud:document.querySelectorAll('.qapud').length}));
ok(s.coins===C0-30&&s.peace&&s.src.every(x=>/worry/.test(x))&&!s.menu&&s.pud===2,'送布丁：扣一次 30、先呆臉、有布丁 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/ia5.png'});
await W(900);
s=await E(()=>[...document.querySelectorAll('#f2v .gnpc')].filter(e=>e._arg).map(e=>e.querySelector(':scope>img').src.split('/').pop()));ok(s.length===2&&s.every(x=>/trouble/.test(x)),'再燦笑 '+s);
if(SHOT)await pg.screenshot({path:OUT+'/ia6.png'});
await W(3500);
s=await E(()=>({ia:!!IA,arg:document.querySelectorAll('#f2v .qarg,.qamad,.qapud,.qasay').length}));ok(!s.ia&&!s.arg,'和好後恢復平常 '+JSON.stringify(s));
// 第二輪：每日限制
await E(()=>{const R=Math.random;Math.random=()=>.01;renderF2();Math.random=R});await W(300);ok(!(await E(()=>!!IA)),'今天和好過就不會再吵');
// 第三輪：離開民宿停聲音；餘額不足
await E(()=>{DB.game.qPeace='';DB.game.coins=10;const R=Math.random;Math.random=()=>.01;renderF2();Math.random=R});await W(300);
await E(()=>document.querySelector('#f2v .walker.qarg').click());await W(5900);
s=await E(()=>({dis:document.querySelector('.qamenu [data-qa=pud]').disabled,leave:!!document.querySelector('.qamenu [data-qa=leave]')}));ok(s.dis&&s.leave,'錢不夠：布丁不能按、可以離開');
await E(()=>document.querySelector('.qamenu [data-qa=pud]').click());ok(await E(()=>DB.game.coins===10&&!DB.game.qPeace),'錢不夠按了也不扣');
await E(()=>document.querySelector('#f2v [data-back]').click());await W(100);
const n2=await E(()=>__plays.length);await W(1500);
s=await E(()=>({ia:!!IA,n:__plays.length}));ok(!s.ia&&s.n===n2,'離開民宿：事件收掉、沒有殘音 '+JSON.stringify(s));
// 重新進來：不會接著舊的吵
await E(hid=>{openFloor2(hid)},global.HID);await W(800);ok(await E(()=>__plays.length)===n2,'重新進來沒有殘音');
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
