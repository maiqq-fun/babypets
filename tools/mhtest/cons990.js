// v9.90 公仔寄賣：居民的分類、放很久不再問賣斷；盲盒店都寫收集 x/10。node tools/mhtest/cons990.js [截圖資料夾]
const H=require('./h.js');(async()=>{const out=process.argv[2],D=864e5,n=Date.now();
const {br,pg,B}=await H({dpr:out?2:1});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)},E=(f,a)=>pg.evaluate(f,a),W=ms=>pg.waitForTimeout(ms);pg.on('dialog',d=>d.accept());
await H.ready(pg);await E(()=>openHome(SHOP_ID));await W(2500);const s=B.STORE.houses.shop2;s.cons=(s.cons||[]).filter(x=>x.pid==='shop').concat([{id:'a',item:'bb1_01',p:500,at:n-40*D,pid:'p1'},{id:'b',item:'bb1_02',p:900,at:n-50*D,pid:'p1'},{id:'c',item:'bb1_03',p:700,at:n-D,pid:'p2'},{id:'d',item:'bb2_01',p:300,at:n-30*D,pid:'p3'}]);await E(()=>sync(true));await W(800);await E(()=>openHome('h1'));await W(800);ok(await E(()=>consL().filter(x=>x.pid==='p1').length===2),'測試的寄賣放進去了');
await E(()=>openHome(SHOP_ID));await W(3500);ok(!/三週|賣斷/.test(await E(()=>$('#sheet').textContent)),'進毛二街不再跳出來問');await E(()=>closeModal());
const tab=k=>E(k=>{consSheet(k);return {t:[...document.querySelectorAll('#sheet .tcats button')].map(b=>b.textContent),n:document.querySelectorAll('.consg .si').length,by:[...document.querySelectorAll('.consg .sf')].map(e=>e.textContent)}},k);
let r=await tab('res');const ids=await E(()=>consL().filter(x=>x.pid!==DB.me.id&&x.pid!=='shop').length);ok(ids===2&&r.n===2&&r.by.every(x=>x==='玩家寄賣'),'居民的：只有其他玩家 '+JSON.stringify(r));if(out)await pg.screenshot({path:out+'/cons.png'});
r=await tab('mine');ok(r.n===2&&r.by.every(x=>x==='我寄賣的'),'我的：放很久的還在賣');
const c0=await E(()=>DB.game.coins);await E(()=>consShopNow('a'));await W(700);ok(await E(c=>DB.game.coins===c+100&&!consL().some(x=>x.id==='a'),c0),'自己按「賣給店家」照樣 100');
const b0=await E(()=>bag().bb1_02||0);await E(()=>consEdit('b','price',1234));await W(500);ok(await E(()=>consL().find(x=>x.id==='b').p===1234),'改價');await E(()=>consEdit('b','back'));await W(500);ok(await E(b=>bag().bb1_02===b+1,b0),'收回背包');
await E(()=>{closeModal();bbShop()});await W(500);const m=await E(()=>[...document.querySelectorAll('#bbv .mr')].map(e=>e.textContent));ok(m.length>40&&m.every(t=>/^收集 \d+\/\d+$/.test(t)),'盲盒店 '+m.length+' 個系列都寫收集 '+m.slice(0,3));
if(out){await E(()=>{const c=[...document.querySelectorAll('.bbcard')].find(c=>/幽靈宅/.test(c.textContent));c.scrollIntoView({block:'start'})});await W(900);await pg.screenshot({path:out+'/bb.png'})}
console.log(errs.join('\n')||'0 錯誤',bad?'沒過 '+bad:'全過');await br.close()})().catch(e=>{console.error(e);process.exit(1)});
