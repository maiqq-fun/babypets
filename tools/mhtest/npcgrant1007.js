// v10.07 授權玩家佈置 NPC 家（後端 v145）
// 用法：node tools/mhtest/npcgrant1007.js [截圖資料夾]
const H=require('./h.js');(async()=>{const out=process.argv[2];let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
const {br,pg,B}=await H({dpr:out?2:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));const W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a);
const A=(a,o)=>{const r=B.__api(JSON.stringify(Object.assign({action:a},o)));return typeof r==='string'?JSON.parse(r):r},AD=(a,o)=>A(a,Object.assign({adminPw:'x'},o));
const D={mh:{r:[[{u:'live',w:'w3_05',f:'f2_01',c:'c_beam'}],[{u:'room',w:'w3_06',f:'f2_05',c:'c_beam'}]]},mi0:[{i:'z1',k:'bf_01',x:300,y:900,ph:'javascript:alert(1)'}],mi1:[]},me={playerId:'p1',houseId:'h1',pw:'1234'};
let r=A('npcDeco',{...me,slot:200,d:D});ok(!r.ok&&/授權/.test(r.error),'沒授權：存不進去 '+r.error);
r=A('adminNpcGrant',{slot:200,pid:'p1',on:1});ok(!r.ok,'沒有島主密碼：不能授權 '+r.error);
r=A('adminNpcInfo',{});ok(!r.ok,'沒有島主密碼：看不到名單');
r=AD('adminNpcGrant',{slot:200,pid:'p1',on:1});ok(r.ok&&r.data.g.s200[0]==='p1','島主授權 p1 佈置 200');
r=A('npcDeco',{...me,pw:'9999',slot:200,d:D});ok(!r.ok,'密碼不對：不能冒充 '+r.error);
r=A('npcDeco',{...me,playerId:'p2',slot:200,d:D});ok(!r.ok,'沒被授權的人不行 '+r.error);
r=A('npcDeco',{...me,slot:201,d:D});ok(!r.ok,'別間不行');
ok(JSON.stringify(A('getState',me).data.npcMy)==='[200]'&&!(A('getState',{playerId:'p2'}).data.npcMy||[]).length,'只有 p1 看得到授權');
r=A('npcDeco',{...me,slot:200,d:D});ok(r.ok&&r.data.npc.s200.d.mi0[0].k==='bf_01'&&!r.data.npc.s200.d.mi0[0].ph,'授權的那間存得進去、怪網址會被擋掉 '+(r.error||''));const at=r.ok&&r.data.npc.s200.d.at;
r=A('npcDeco',{...me,slot:200,d:D,was:1});ok(!r.ok&&/別人/.test(r.error),'別人剛改過會擋 '+r.error);
r=A('npcDeco',{...me,slot:200,d:{...D,mi0:[]},was:at});ok(r.ok,'自己接著改可以');
r=AD('adminNpcBack',{slot:200});ok(r.ok&&!(r.data.npc.s200||{}).d,'還原＝他動手之前的樣子（每週自動換）');
r=AD('adminNpcBack',{slot:200});ok(r.ok&&r.data.npc.s200.d.mi0.length===0,'再按一次換回來');
r=AD('adminNpc',{slot:200,p:[['s1_1','斑斑']]});ok(r.ok&&r.data.npc.s200.p&&r.data.npc.s200.d,'島主改毛孩，佈置不會不見');
r=AD('adminNpc',{slot:200,d:null});ok(r.ok&&!r.data.npc.s200.d&&r.data.npc.s200.p,'島主改回每週自動換');
// 玩家畫面
await H.ready(pg);await E(()=>sync(true));await W(1500);
await E(()=>openHome('npc201'));await W(3000);ok(!(await E(()=>!!document.querySelector('#mhNpcD'))),'沒授權的那間沒有按鈕');
await E(()=>openHome('npc200'));await W(3000);const b0=await E(()=>({c:DB.game.coins,b:JSON.stringify(DB.game.bag),btn:!!document.querySelector('#mhNpcD'),set:!!document.querySelector('#mhNpc')}));ok(b0.btn&&!b0.set,'授權的那間有「佈置這間」、沒有 NPC 設定');
if(out){await E(()=>closeModal());await W(500);await pg.screenshot({path:out+'/g1.png'})};
await E(()=>document.querySelector('#mhNpcD').click());await W(800);ok(await E(()=>document.querySelector('#mhv').classList.contains('edit')),'進入佈置');
if(out){await W(3000);await pg.screenshot({path:out+'/g2.png'})};
await E(()=>{const t=MH._M().F[0].it.find(t=>!/^st_/.test(t.k));window._t=t.i;t.x=333;document.querySelector('#mhDone').click()});await W(2500);
const sv=B.STORE.meta.npc.s200;ok(sv&&sv.d&&sv.d.mi0.some(t=>t.x===333),'按「擺好了」存到小島');
const b1=await E(()=>({c:DB.game.coins,b:JSON.stringify(DB.game.bag),e:!!MH._M().npcEd}));ok(b1.c===b0.c&&b1.b===b0.b&&!b1.e,'金幣、背包都沒變');
// 島主同時改 → 擋下來、東西還在
await E(()=>document.querySelector('#mhNpcD').click());await W(500);AD('adminNpc',{slot:200,d:D});await E(()=>{const t=MH._M().F[0].it.find(t=>t.i===window._t);t.x=444;document.querySelector('#mhDone').click()});await W(2000);
ok(await E(()=>document.querySelector('#mhv').classList.contains('edit')&&MH._M().F[0].it.some(t=>t.x===444)),'撞到別人改：沒蓋掉、還留在佈置畫面');
// 島主畫面
await E(()=>{localStorage.setItem('mhd_admin','x');closeModal();return npcGrantSheet(200)});await W(800);const t=await E(()=>document.querySelector('#sheet').textContent);ok(/授權/.test(t)&&/取消授權/.test(t)&&/還原/.test(t),'島主授權頁有名單、取消、還原');
if(out)await pg.screenshot({path:out+'/g3.png'});
await E(()=>{const b=document.querySelector('[data-ngx]');b.click();b.click()});await W(900);ok(!/取消授權/.test(await E(()=>document.querySelector('#sheet').textContent)),'取消授權');
r=A('npcDeco',{...me,slot:200,d:D});ok(!r.ok,'取消後就存不進去');
await E(()=>{closeModal();return adminSheet()});await W(1200);ok(await E(()=>!!document.querySelector('#anpg')),'島主後台有入口');
ok(!errs.length,'0 錯誤 '+errs);await br.close();process.exit(bad?1:0)})().catch(e=>{console.log('Error:',e.message);process.exit(1)});
