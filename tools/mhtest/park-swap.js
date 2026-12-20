// v9.64 舊公園拔掉、新公園給大家：小島點公園、遛遛、環保小尖兵、旅客聊天送禮、公園委託、開關很多次看記憶體
// 用法：node tools/mhtest/park-swap.js <截圖資料夾> [長時間秒數]
const H=require('./h.js'),fs=require('fs');(async()=>{const out=process.argv[2]||'/tmp',LONG=+(process.argv[3]||60);fs.mkdirSync(out,{recursive:true});
const {br,pg}=await H({dpr:1,beforeLoad:async pg=>{await pg.clock.install({time:new Date('2026-12-21T02:30:00Z')});await pg.clock.resume()}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push(m.text())});
// 時間設在台灣早上 10:30（早班），才測得到環保小尖兵
const E=(f,a)=>pg.evaluate(f,a),W=t=>pg.waitForTimeout(t),cl=async()=>{for(let i=0;i<3;i++){await E(()=>{try{closeModal()}catch(e){}});await W(250)}};let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log((v?'✅ ':'❌ ')+n+(x!==undefined?' '+JSON.stringify(x):''))};
await H.ready(pg);await E(()=>document.querySelector('#back')&&document.querySelector('#back').click());await W(1500);await cl();
ok('舊公園的程式不見了',await E(()=>typeof pkOn==='undefined'&&typeof PKM==='undefined'&&typeof renderParkHome==='undefined'&&typeof xmParkDeco==='undefined'));
// 1 小島點公園（isle5 的 gate）
await E(()=>{const g=I5&&I5.items?I5.items().find(o=>o.id==='f_gate'):null;g&&g.go?g.go():parkOpen()});await W(3000);
ok('新公園打開了',await E(()=>!!document.querySelector('#pk2 .pk2map')));
ok('上面只有「小島」、右邊選單：遛遛、徵才（一般玩家沒有佈置）',await E(()=>[...document.querySelectorAll('#pk2 .pk2top [data-a]')].map(b=>b.dataset.a).join()==='close'&&[...document.querySelectorAll('#pk2 .pk2rm [data-a]')].map(b=>b.dataset.a).join()==='fold,walk,job'));
ok('下面有狀態列、委託板、回我家',await E(()=>{const f=document.querySelector('#pk2 .pk2fb');return !!(f&&f.querySelector('.hud').innerHTML&&f.querySelector('.pk2qb')&&f.querySelector('.gohome'))}));
await E(()=>document.querySelector('#pk2 [data-a="fold"]').click());await W(200);ok('右邊選單收得起來',await E(()=>getComputedStyle(document.querySelector('#pk2 [data-a="walk"]')).display==='none'));
await E(()=>document.querySelector('#pk2 [data-a="fold"]').click());await W(200);
ok('沒有下雪、沒有尋寶清單',await E(()=>!document.querySelector('#pksnow,#pkui,#pkv')));
const gn=await E(()=>document.querySelectorAll('#pk2 .pk2gst').length);ok('旅客 8～10 位',gn>=8&&gn<=10,gn);
await pg.screenshot({path:out+'/park_open.png'});
// 2 遛遛：從公園帶自己的毛孩進來
await E(()=>document.querySelector('#pk2 [data-a="walk"]').click());await W(500);
ok('遛遛視窗在公園上面',await E(()=>{const b=document.querySelector('#sheet [data-w]');if(!b)return false;const r=b.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!(t&&t.closest('#sheet'))}));
const pid=await E(()=>{const b=document.querySelector('#sheet [data-w]');const id=b.dataset.w;b.click();return id});await W(6000);
ok('遛來的毛孩出現在公園（有名字）',await E(id=>[...document.querySelectorAll('#pk2 .pk2pet:not(.pk2gst):not(.pk2q):not(.pk2dyn) .pnm')].map(e=>e.textContent),pid));
// 3 環保小尖兵：塞一筆現在的班表
await E(()=>{const now=Date.now(),d=todayTW(),sl=JOB_SLOTS.findIndex((x,i)=>now>=shiftAt(d,i)&&now<shiftAt(d,i,true));const p=DB.pets.find(p=>p.houseId!=='h1');DB.jobs={posts:[{id:'jp1',place:'park',t:0,n:2,days:1,slot:Math.max(0,sl),open:now-1e3,close:now+3600e3,apps:[],start:d,from:d}],roster:sl>=0?[{petId:p.id,houseId:p.houseId,place:'park',slot:sl,from:d,len:1,res:'',paid:0}]:[]};window.__sl=sl});
await W(6500);const sl=await E(()=>window.__sl);
if(sl>=0)ok('打工的毛孩在公園（環保小尖兵）',await E(()=>[...document.querySelectorAll('#pk2 .pk2pet.wkr .pnm')].map(e=>e.textContent)));else console.log('（現在不是上班時間，略過環保小尖兵）');
await E(()=>document.querySelector('#pk2 [data-a="job"]').click());await W(500);ok('徵才公布欄打得開',await E(()=>/環保小尖兵/.test(document.querySelector('#sheet').textContent)));await cl();
// 4 旅客聊天、送小禮物
const bag0=await E(()=>Object.values(DB.game.bag||{}).reduce((a,b)=>a+(+b||0),0));
for(let i=0;i<4;i++){await E(i=>{const g=[...document.querySelectorAll('#pk2 .pk2gst')][i];g&&g.click()},i);await W(900);await cl()}
const bag1=await E(()=>Object.values(DB.game.bag||{}).reduce((a,b)=>a+(+b||0),0));ok('跟旅客聊天會送禮物（背包變多）',bag1>bag0,[bag0,bag1]);
ok('沒有詐騙',await E(()=>!scamSt().hit));
// 5 公園的委託：掉在公園的失物、迷路的旅客
await E(()=>{const D=qD();D.L.push({t:'lost',loc:{hid:'park',fl:1,x:.5,y:.6},rw:{c:10},it:Object.keys(Q_LOST)[0],id:'qtest1',g:RG[0].i,src:'b',st:0,at:Date.now(),scene:0},{t:'find',loc:{hid:'park',fl:1,x:.3,y:.4},tg:RG[1].i,rw:{c:10},id:'qtest2',g:RG[2].i,src:'b',st:0,at:Date.now(),scene:0});save()});await W(6000);
ok('委託的失物、迷路旅客在公園',await E(()=>document.querySelectorAll('#pk2 .pk2q').length),undefined);
console.log('委託',await E(()=>[todayTW(),DB.game.qd&&DB.game.qd.d,qD().L.filter(q=>/^qtest/.test(q.id)).map(q=>q.id+':'+q.st).join()]));await E(()=>document.querySelector('#pk2 .pk2q').click());await W(800);ok('點了算找到',await E(()=>qD().L.filter(q=>/^qtest/.test(q.id)&&q.st===1).length>=1));await cl();
await pg.screenshot({path:out+'/park_play.png'});
// 6 回小島
await E(()=>document.querySelector('#pk2 [data-a="close"]').click());await W(800);ok('回小島',await E(()=>!document.querySelector('#pk2')&&!document.querySelector('#island').classList.contains('hidden')));
// 7 開關 20 次看記憶體、計時器有沒有留下來
const cdp=await pg.context().newCDPSession(pg);await cdp.send('Performance.enable');const heap=async()=>{await cdp.send('HeapProfiler.collectGarbage');const m=(await cdp.send('Performance.getMetrics')).metrics.find(x=>x.name==='JSHeapUsedSize');return m.value};
const m0=await heap();
for(let i=0;i<20;i++){await E(()=>parkOpen());await W(700);await E(()=>PK2.close());await W(150)}
await W(1500);const m1=await heap();
ok('開關 20 次記憶體沒有一直長（< 15MB）',m1-m0<15e6,Math.round((m1-m0)/1e6)+'MB');
ok('關掉後沒有殘留',await E(()=>!document.querySelector('#pk2')&&document.querySelectorAll('.pk2pet').length===0));
// 8 長時間待在公園
await E(()=>parkOpen());await W(2000);const n0=await E(()=>document.querySelectorAll('*').length),h0=await heap();
await W(LONG*1000);const n1=await E(()=>document.querySelectorAll('*').length),h1=await heap();
ok('待 '+LONG+' 秒畫面元素沒有一直變多',n1-n0<80,[n0,n1]);ok('待 '+LONG+' 秒記憶體正常（< 20MB 增加）',h1-h0<20e6,Math.round((h1-h0)/1e6)+'MB');
await pg.screenshot({path:out+'/park_long.png'});
// 9 野餐忘東西的旅客：整點換一批旅客時要留著（v9.65 阿光找不到）
await E(()=>PK2.close());await E(()=>{window.__r=Math.random;Math.random=()=>.1;parkOpen()});await W(3000);await E(()=>{Math.random=window.__r});
let who=-1;const gs=await E(()=>document.querySelectorAll('#pk2 .pk2gst').length);for(let i=0;i<gs&&who<0;i++){await E(i=>[...document.querySelectorAll('#pk2 .pk2gst')][i].click(),i);await W(300);if(await E(()=>/忘了拿/.test(document.querySelector('#pk2').textContent)))who=i;await cl()}
ok('有野餐忘東西的旅客',who>=0);if(who>=0){await E(i=>[...document.querySelectorAll('#pk2 .pk2gst')][i].dataset.t='pq',who);await pg.clock.fastForward('01:00:00');await W(6500);
  ok('過了整點換一批旅客，他還在',await E(()=>!!document.querySelector('#pk2 .pk2gst[data-t="pq"]')));ok('旅客還是 8～10 位',await E(()=>{const n=document.querySelectorAll('#pk2 .pk2gst').length;return n>=8&&n<=10}))}
ok('沒有錯誤',!errs.length,[...new Set(errs)].slice(0,6));
await br.close();process.exit(bad?1:0)})();
