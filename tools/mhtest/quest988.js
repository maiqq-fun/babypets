// v9.88 委託不用跳出去再進來：node tools/mhtest/quest988.js
const H=require('./h.js');(async()=>{const slow={ms:6000,fail:0};
const {br,pg,ctx}=await H({pre(S){const id=Object.keys(S.houses).find(i=>i!=='h1'&&!/shop|park/.test(i)&&Object.values(S.pets).some(p=>p.houseId===i));H.o=id;S.houses[id].mh=JSON.parse(JSON.stringify(S.houses.h1.mh));S.houses[id].mi0=[];S.houses[id].mi1=[]}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)},W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a);
await ctx.route(/script\.google\.com/,async r=>{if((r.request().postData()||'').includes('"walkPet"')){await new Promise(k=>setTimeout(k,slow.ms));if(slow.fail)return r.fulfill({status:200,contentType:'application/json',body:'{"ok":false,"error":"測試失敗"}'})}return r.fallback()});
await H.ready(pg);
const g=await E(o=>{const g=RG[3];window.G0=g;const P=guestPlan();for(const k in P.inn)P.inn[k]=P.inn[k].filter(x=>x.i!==g.i);const p0={sig:'t',inn:{},visit:{[o]:g},park:[RG[4],RG[5]],top:null};guestPlan=()=>p0;return {i:g.i,n:g.n}},H.o);
const mk=(o,L)=>E(([o,L])=>{const D=qD();DB.game.qc=null;const mine=petsOf(DB.me.houseId)[0],fr=petsOf(o)[0];D.bq=[1e15,1e15,1e15];D.L=L.map((x,i)=>Object.assign({id:'t'+i+Math.random(),g:G0.i,src:'h',st:0,scene:0,rw:100,at:1},x==='walk'?{t:'walk',hid:o,pid:mine.id,friend:fr.id}:x==='visit'?{t:'visit',hid:o,pid:fr.id}:{t:'want',mode:'multi',need:[[x,1]]}));return D.L.map(qText)},[o,L]);
const txt=await mk(H.o,['walk']);ok(/我現在在/.test(txt[0])&&!/等等要去/.test(txt[0]),'旅客已經在那一家（委託板看）：'+txt[0]);
await E(o=>openHome(o),H.o);await W(3000);await E(()=>{try{closeModal()}catch(e){}});ok(await E(()=>!!(window.MH&&MH.cur)),'在豪宅裡');
const t2=await E(()=>qText(qD().L[0]));ok(/帶.+來這邊/.test(t2)&&!/我現在在/.test(t2),'在那一家當面說：'+t2);
const tap=()=>E(()=>{const e=[...document.querySelectorAll('.mguest,.walker')].find(e=>e._gi===G0.i);if(!e)return '找不到人';e.click()}),sheet=()=>E(()=>$('#modal').classList.contains('hidden')?'':$('#sheet').textContent.replace(/\s+/g,' '));
const walk=()=>E(()=>{walkForm();const id=qD().L.find(q=>q.t==='walk').pid;document.querySelector(`#sheet [data-w="${id}"]`).click()});
await walk();await W(700);ok(await E(()=>qD().L[0].st===1),'遛遛來了馬上算完成（小島還沒回應）');
await tap();await W(900);let s=await sheet();ok(/謝禮/.test(s),'不用離開，點他就能交：'+s.slice(0,70));await E(()=>closeModal());
// 睡著
await mk(H.o,['visit']);await E(()=>{const e=[...document.querySelectorAll('.mguest')].find(e=>e._gi===G0.i);e._q.slp=1;qD().L[0].st=1;qD().L[0].report='摸到了'});await tap();await W(900);s=await sheet();ok(/謝禮/.test(s),'旅客睡著也能交');await E(()=>{closeModal();[...document.querySelectorAll('.mguest')].forEach(e=>e._q.slp=0)});
// 兩個都完成
await mk(H.o,['visit','ball']);await E(()=>{bagAdd('ball',1);qD().L[0].st=1;qD().L[0].report='摸到了'});await tap();await W(900);ok(await E(()=>!!$('#qMore')),'兩個都好了：第一個交完有「再交下一個」');await E(()=>$('#qMore').click());await W(300);ok(await E(()=>!!$('#qgv')&&!$('#qgv').disabled),'接著交第二個');await E(()=>$('#qgv').click());await W(900);s=await sheet();ok(/謝禮/.test(s)&&await E(()=>!qD().L.some(q=>q.g===G0.i)),'兩個都交完');await E(()=>closeModal());
// 兩個都還沒好
await mk(H.o,['cheese','visit']);await E(()=>{delete DB.game.bag.cheese});await tap();await W(300);ok(/另一個委託（1／2）/.test(await sheet()),'都還沒好：可以看另一個');await E(()=>$('#qNx').click());await W(200);ok(/摸摸/.test(await sheet())&&/2／2/.test(await sheet()),'換到第二張');await E(()=>closeModal());
// 小島失敗要退回
slow.ms=1500;slow.fail=1;await mk(H.o,['walk']);await E(()=>{DB.houses.forEach(h=>h.guests=[]);PEND.walk={}});await walk();await W(500);const a=await E(()=>qD().L[0].st);await W(2500);ok(a===1&&await E(()=>qD().L[0].st===0),'遛遛沒成功會退回沒完成');slow.fail=0;slow.ms=0;
// 公園：掉東西的旅客身上也有委託
await E(()=>{closeModal();const p0={sig:'t2',inn:{},visit:{},park:RG.slice(0,8),top:null};guestPlan=()=>p0;qD().L=[]});['lo_0','lo_5'].forEach(()=>0);await E(async()=>{await call('pkLost',{playerId:DB.me.id,k:'lo_0'},true)});
await E(()=>parkOpen());await W(3000);await E(()=>{document.querySelectorAll('#pk2 .lcm').forEach(e=>e.remove());return PK2._lc()});await W(300);
const has=await E(()=>{const m=document.querySelector('#pk2 .lcm');if(!m)return 0;const e=m.parentElement;window.E1=e;G0=e._q.g;return G0.n});ok(!!has,'公園有掉東西的旅客 '+has);
await mk(H.o,['visit']);const pk=()=>E(()=>{E1.click();return (E1.querySelector('.say')||{}).textContent||''});let k1=await pk();await W(200);const c1=await sheet();await E(()=>closeModal());let k2=await pk();await W(200);const c2=await sheet();await E(()=>closeModal());ok(/不見了/.test(k1+k2)&&/摸摸/.test(c1+c2),'都還沒好：輪流講掉東西、委託');
await E(()=>{qD().L[0].st=1;qD().L[0].report='摸到了'});await pk();await W(900);ok(/謝禮/.test(await sheet()),'掉東西還沒找到，委託也能先交');
console.log(errs.join('\n')||'0 錯誤',bad?'有 '+bad+' 個沒過':'全過');await br.close()})().catch(e=>{console.error(e);process.exit(1)});
