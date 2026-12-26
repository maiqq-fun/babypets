// v10.10：徵才投完履歷，晚回來的舊同步不能把「已投」蓋掉；聖誕音樂、下雪、豆豆活動拔掉
// 用法：node tools/mhtest/job1010.js
const H=require('./h.js');(async()=>{const {B,br,pg}=await H({pre:S=>{const n=Date.now(),d=k=>new Date(n+8*36e5+k*864e5).toISOString().slice(0,10);
  const P=(id,place)=>({id,place,slot:0,days:1,start:d(2),n:2,open:n-6e4,close:n+36e5,t:0,apps:[]});
  S.meta=S.meta||{};S.meta.jobs={id:'jobs',day:new Date(n+4*36e5).toISOString().slice(0,10),hk:'h'+Math.floor(n/36e5),posts:[P('A','shop'),P('B','pshop')],roster:[],miss:{}}}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
await H.ready(pg);await pg.evaluate(()=>sync(true));
// 同步回來的資料拿到手之後先卡住，等投完再放行＝重現「舊資料晚回來」
await pg.evaluate(()=>{const f=window.fetch;window.__f=f;window.fetch=async(u,o)=>{const r=await f(u,o);if(window.HOLD&&/"getState"/.test(o&&o.body||'')){const t=await r.text();window.GOT=1;await new Promise(z=>window.GO=z);return new Response(t)}return r}});
const stale=async act=>{await pg.evaluate(()=>{window.HOLD=1;window.GOT=0;window.SY=sync(true)});await pg.waitForFunction(()=>window.GOT);await act();await pg.evaluate(async()=>{HOLD=0;GO();await SY})};
const st=()=>pg.evaluate(()=>petJobStatus(petsOf(myHouse().id)[0]).t);
ok(await st()==='可以應徵','一開始：'+await st());
const apply=async()=>{await pg.evaluate(()=>{jobApplyForm('A','shop');document.querySelector('#sheet [data-jpk]').click();document.querySelector('#jsend').click()});await pg.waitForTimeout(500)};
await stale(apply);ok(/已投/.test(await st()),'投 A 店後舊同步才回來：'+await st());
const b=await pg.evaluate(()=>{jobApplyForm('B','pshop');const x=document.querySelector('#sheet [data-jpk]');return x.disabled+' '+x.textContent});ok(/^true.*已投/.test(b),'去 B 店看同一隻：'+b);
await pg.evaluate(()=>sync(true));ok(/已投/.test(await st()),'再同步一次還是：'+await st());
ok(B.STORE.meta.jobs.posts[0].apps.length===1,'後端真的有收到');
const cancel=async()=>{await pg.evaluate(()=>{jobBoard('pshop');const x=document.querySelector('#sheet [data-jc]');x.click();x.click()});await pg.waitForTimeout(500)};
await stale(cancel);ok(await st()==='可以應徵','收回後舊同步才回來：'+await st());
// 投的途中同步先回來（舊的寫法會寫到已經被換掉的資料上）
await pg.evaluate(async()=>{const c=window.fetch;window.fetch=async(u,o)=>{if(/"jobApply"/.test(o&&o.body||'')){const old=JSON.parse(JSON.stringify(DB.jobs));const r=await c(u,o);DB.jobs=old;return r}return c(u,o)}});
await apply();ok(/已投/.test(await st()),'送出途中資料被換掉：'+await st());
const m=await pg.evaluate(()=>{closeModal();document.querySelector('#back').click();wxNow='snow';drawWx();const s=document.querySelector('#wx').className;wxNow='rain';drawWx();return {bgm:bgmWant(),src:BGM.normal.join(),snow:s.trim(),rain:document.querySelectorAll('#wx .skl').length,fig:!!ITEMS.xm_fig,xm:typeof xmEv,adm:typeof adminSheet}});
ok(m.bgm==='normal','音樂＝平常那三首');ok(m.snow==='wx','不下雪');ok(m.rain===2,'下雨還在');ok(m.fig,'聖誕豆豆公仔還在');ok(m.xm==='undefined','豆豆活動拔掉了');
await pg.evaluate(()=>{const h=DB.houses.find(x=>x.id!==myHouse().id&&!isSpecialH(x));openHome(h.id)});await pg.waitForTimeout(1500);
await pg.evaluate(async()=>{localStorage.setItem('mhd_admin','x');await adminSheet()});await pg.waitForTimeout(700);
const ad=await pg.evaluate(()=>document.querySelector('#admsh').innerText);ok(/NPC 家佈置授權/.test(ad)&&!/豆豆的聖誕禮物/.test(ad),'島主後台打得開、沒有豆豆活動 '+(ad.match(/.{0,12}豆豆.{0,12}/g)||[]).join('|'));
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join('|'));await br.close();process.exit(bad?1:0)})();
