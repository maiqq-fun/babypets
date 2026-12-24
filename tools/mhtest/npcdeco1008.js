// v10.08 NPC 家佈置＋裝潢：免費、不會一直說有別人改過；真的撞到別人才問；取消不會留舊的
const H=require('./h.js');(async()=>{let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
const {br,pg,B}=await H({});const errs=[];pg.on('pageerror',e=>errs.push(e.message));const W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a);
const A=(a,o)=>{const r=B.__api(JSON.stringify(Object.assign({action:a,adminPw:'x'},o)));return typeof r==='string'?JSON.parse(r):r},D=()=>(B.STORE.meta.npc&&B.STORE.meta.npc.s200||{}).d;
for(const who of ['玩家','島主']){console.log('== '+who);A('adminNpc',{slot:200,d:null});A('adminNpcGrant',{slot:200,pid:'p1',on:1});
await E(w=>w==='島主'?localStorage.setItem('mhd_admin','x'):localStorage.removeItem('mhd_admin'),who);await H.ready(pg);await E(()=>sync(true));await W(900);await E(()=>openHome('npc200'));await W(2200);await E(()=>{closeModal();window._c=DB.game.coins;MH.npcEdit()});await W(300);
await E(()=>{const t=MH._M().F[0].it.find(t=>!/^st_/.test(t.k));window._t=t.i;t.x=333});
await E(()=>document.querySelector('#mhRoom').click());await W(1200);ok(!D(),'按裝潢不會偷偷先存');
for(const T of ['w','f','c']){await E(T=>document.querySelector(`#mhTabs [data-t=${T}]`).click(),T);await W(250);const q=await E(()=>({p:document.querySelectorAll('#mhSB .hs .pr').length,n:[...document.querySelectorAll('#mhSB .hs button')].length}));ok(q.n>5&&!q.p,T+' 沒有價錢 '+JSON.stringify(q));await E(()=>document.querySelectorAll('#mhSB .hs button')[5].click());await W(150)}
const want=await E(()=>{const c=MH._M().F[0].r[0];return [c.w,c.f,c.c]});await E(()=>document.querySelector('#mhRY').click());await W(500);
ok(await E(()=>document.querySelector('#mhv').classList.contains('edit')&&!document.querySelector('#mhDY')),'按完成：沒有結帳、回到佈置');
await E(()=>document.querySelector('#mhAdd').click());await W(500);const pr=await E(()=>[...document.querySelectorAll('#mhSB .pr')].map(e=>e.textContent).filter(t=>t!=='免費'&&t!=='使用中'));ok(!pr.length,'加東西都寫免費 '+pr.slice(0,3));await E(()=>{const b=document.querySelector('#mhSheet .cx,#mhSheet .ok');b&&b.click()});await W(300);
await E(()=>document.querySelector('#mhDone').click());await W(1500);let d=D();ok(d&&JSON.stringify([d.mh.r[0][0].w,d.mh.r[0][0].f,d.mh.r[0][0].c])===JSON.stringify(want)&&d.mi0.some(t=>t.x===333),'擺好了：裝潢、家具都存到');
ok(await E(()=>DB.game.coins>=window._c),'金幣沒少');
// 馬上連改兩次
for(const x of [401,402]){await E(x=>{MH.npcEdit();MH._M().F[0].it.find(t=>t.i===window._t).x=x;document.querySelector('#mhDone').click()},x);await W(1200);ok(D().mi0.some(t=>t.x===x),'接著再改也存得到 '+x)}
// 存到了但手機沒收到回覆 → 再按一次要成功
await E(()=>{MH.npcEdit();MH._M().F[0].it.find(t=>t.i===window._t).x=411;const f=npcSaveDeco;window.npcSaveDeco=async(...a)=>{const o=DB.npc;await f(...a);DB.npc=o;window.npcSaveDeco=f;throw new Error('連不上小島')};document.querySelector('#mhDone').click()});await W(1200);
await E(()=>{MH._M().F[0].it.find(t=>t.i===window._t).x=412;document.querySelector('#mhDone').click()});await W(2000);ok(D().mi0.some(t=>t.x===412)&&!(await E(()=>!!document.querySelector('#npMi'))),'網路斷過再存：不會怪別人');
// 真的有別人改
const other={mh:{r:JSON.parse(JSON.stringify(D().mh.r))},mi0:[{i:'zz',k:'bf_01',x:200,y:900}],mi1:[]};
await E(()=>MH.npcEdit());A('adminNpc',{slot:200,d:other});await E(()=>{MH._M().F[0].it.find(t=>t.i===window._t).x=420;document.querySelector('#mhDone').click()});await W(1500);ok(await E(()=>!!document.querySelector('#npMi')),'真的撞到：問要用誰的');
await E(()=>document.querySelector('#npMi').click());await W(1500);ok(D().mi0.some(t=>t.x===420),'用我排的 → 存到');
await E(()=>MH.npcEdit());A('adminNpc',{slot:200,d:other});await E(()=>document.querySelector('#mhDone').click());await W(1500);await E(()=>document.querySelector('#npTh').click());await W(1500);ok(await E(()=>MH._M().F[0].it.some(t=>t.i==='zz')&&!MH._M().edit),'看別人排的 → 換成別人的');
// 裝潢後取消＝全部回到最前面
const w0=await E(()=>{MH.npcEdit();return MH._M().F[0].r[0].f});await E(()=>document.querySelector('#mhRoom').click());await W(300);await E(()=>document.querySelector('#mhTabs [data-t=f]').click());await W(200);await E(()=>document.querySelectorAll('#mhSB .hs button')[9].click());await E(()=>document.querySelector('#mhRY').click());await W(300);await E(()=>document.querySelector('#mhECan').click());await E(()=>document.querySelector('#mhECan').click());await W(1500);ok(await E(w=>MH._M().F[0].r[0].f===w&&!MH._M().edit,w0),'取消：回到佈置前')}
ok(!errs.length,'0 錯誤 '+errs);await br.close();process.exit(bad?1:0)})().catch(e=>{console.log('Error:',e.message);process.exit(1)});
