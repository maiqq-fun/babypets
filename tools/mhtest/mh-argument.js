// v9.70 豪宅旅客吵架現場演：node tools/mhtest/mh-argument.js [shot]（OUT=截圖資料夾）
const H=require('./h.js');const SHOT=process.argv[2]==='shot',OUT=process.env.OUT||'/tmp';
(async()=>{const {br,pg}=await H({dpr:SHOT?2:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a),ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};let bad=0;
await pg.evaluate(()=>{const G=GUESTS.filter(g=>g&&g.r&&!g.off).slice(0,3);const gp=guestPlan;window.guestPlan=()=>{const P=gp();return Object.assign({},P,{inn:Object.assign({},P.inn,{h1:G})})}});
await H.ready(pg);
await E(()=>{window.__plays=[];const ip=iaPlay;window.iaPlay=(n,v)=>{__plays.push([n,v]);ip(n,v)};DB.game.qPeace='';DB.game.coins=100});
// 叫民宿那層的兩位旅客聊天，擲到吵架
const st=await E(async()=>{const M=MH._M();const L=M.guests.filter(q=>q.g.r);if(L.length<2)return 'guests '+L.length;const q=L[0];
  L.forEach(o=>{o.chT=0;o.path=null;o.on=null;o.wait=99;o.ch=null;o.slp=0;o.pet=0;o.pp=null});const qa=qArgument;window.qArgument=(a,b)=>{const R=Math.random;Math.random=()=>.01;try{return qa(a,b)}finally{Math.random=R;window.qArgument=qa}};const R=Math.random;Math.random=()=>.01;const r=MH._chat(q);Math.random=R;return r?'ok':'chatfail'});
console.log('開始',st);
for(let i=0;i<30&&!(await E(()=>!!IA));i++)await W(500);
const M=()=>E(()=>{const m=MH._M();return {ia:!!IA,ph:IA&&IA.ph,arg:document.querySelectorAll('#mhv .mguest.qarg').length,mad:document.querySelectorAll('#mhv .mguest .qamad').length,talk:[...document.querySelectorAll('#mhv .mguest.talk .gsay span')].map(x=>x.textContent),menu:!!document.querySelector('#mhv .qamenu'),modal:!$('#modal').classList.contains('hidden'),plays:__plays.length,coins:DB.game.coins,peace:DB.game.qPeace}});
await E(()=>{const b=[...document.querySelectorAll('#mhv button')].find(b=>/民宿1/.test(b.textContent));b&&b.click()});await W(1500);await E(()=>{IA.els[0].scrollIntoView({inline:'center',block:'center'})});await W(500);
let s=await M();ok(s.ia&&s.ph==='idle'&&s.arg===2&&s.mad===2&&!s.modal&&s.plays===0&&!s.talk.length,'沒點：兩人生氣小跳、沒聲音沒視窗沒對話 '+JSON.stringify(s));
await W(4000);s=await M();ok(s.ph==='idle'&&s.arg===2,'等 4 秒還在原地吵、沒走開 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/mia1.png'});
await E(()=>{const a=IA.els;a[0].click();a[1].click();a[0].click()});await W(300);
s=await M();ok(s.ph==='talk'&&s.talk.length===1&&!s.menu,'點了說第一句、連點不疊 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/mia2.png'});
await W(1400*3+1300);s=await M();ok(s.ph==='gib'&&s.menu&&/[#＊&]/.test(s.talk.join()),'四句後亂碼＋選單 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/mia3.png'});
const vis=await E(()=>{const m=document.querySelector('#mhv .qamenu'),r=m.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!(t&&t.closest('.qamenu'))});ok(vis,'選單在最上面點得到');
await E(()=>document.querySelector('#mhv .qamenu [data-qa=leave]').click());await W(1500);
s=await M();ok(s.ia&&s.ph==='gib'&&!s.menu&&s.coins===100&&!s.peace&&s.arg===2,'悄悄離開：只收選單、繼續吵、沒扣錢 '+JSON.stringify(s));
// 再點一下，選單再出來；送布丁
await E(()=>IA.els[1].click());await W(300);s=await M();ok(s.menu,'再點一下選單再出來');
await E(()=>{const b=document.querySelector('#mhv .qamenu [data-qa=pud]');b.click();b.click()});await W(300);
s=await E(()=>({ph:IA&&IA.ph,face:IA&&IA.els.map(e=>e.querySelector(':scope>img').getAttribute('src')),coins:DB.game.coins,pud:document.querySelectorAll('#mhv .qapud').length}));
ok(s.ph==='peace'&&s.coins===70&&s.pud===2&&s.face.every(f=>/worry/.test(f)),'送布丁：扣一次 30、先呆臉 '+JSON.stringify(s));
await W(900);s=await E(()=>({face:IA&&IA.els.map(e=>e.querySelector(':scope>img').getAttribute('src'))}));ok(s.face&&s.face.every(f=>/trouble/.test(f)),'再燦笑 '+JSON.stringify(s));
if(SHOT)await pg.screenshot({path:OUT+'/mia4.png'});
await W(3500);s=await E(()=>{const m=MH._M();return {ia:!!IA,arg:document.querySelectorAll('#mhv .mguest.qarg,#mhv .qamad,#mhv .qapud').length,ch:m.guests.filter(q=>q.ch).length,peace:DB.game.qPeace===todayTW()}});
ok(!s.ia&&!s.arg&&!s.ch&&s.peace,'和好後恢復平常、今天不會再吵 '+JSON.stringify(s));
// 第二次：吵到一半離開豪宅
await E(()=>{DB.game.qPeace='';const m=MH._M();const L=m.guests.filter(q=>q.g.r);L.forEach(o=>{o.chT=0;o.path=null;o.on=null;o.wait=99;o.ch=null});const qa=qArgument;window.qArgument=(a,b)=>{const R=Math.random;Math.random=()=>.01;try{return qa(a,b)}finally{Math.random=R;window.qArgument=qa}};const R=Math.random;Math.random=()=>.01;MH._chat(L[1]);Math.random=R});
for(let i=0;i<30&&!(await E(()=>!!IA));i++)await W(500);
await E(()=>IA.els[0].click());await W(1000);
await E(()=>$('#back').click());await W(1200);
s=await E(()=>({ia:!!IA,mhv:!!document.querySelector('#mhv')}));ok(!s.ia,'離開豪宅就停 '+JSON.stringify(s));
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join(' | '));
await br.close();process.exit(bad?1:0)})();
