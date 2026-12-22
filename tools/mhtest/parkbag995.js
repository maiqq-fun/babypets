// v9.95：公園框裡的東西離開再進來還在（含旅客忘的東西）、「？」兩種都有、委託板失物有時藏在公園角落
// 用法：node tools/mhtest/parkbag995.js [截圖資料夾]
const H=require('./h.js');(async()=>{const out=process.argv[2];const {br,pg,B}=await H({dpr:out?2:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a);let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
await H.ready(pg);await E(()=>parkOpen());await W(2500);
const srch=()=>E(()=>[...document.querySelectorAll('#pk2 .pk2o')].filter(e=>/lw_(b0|b3|b4|b5|s6|s11|s15)\b/.test(e.className)).map(e=>e.dataset.i));
const cnt=()=>E(()=>document.querySelectorAll('#pk2 .pk2bag button').length),re=async()=>{await E(()=>PK2.close());await W(300);await E(()=>PK2.open());await W(900)};
// 進出幾次，直到有野餐忘東西的旅客（六成機率）
let q=null;for(let n=0;n<25&&!q;n++){await E(()=>{delete DB.game.pkbag});await re();q=await E(()=>{const e=[...document.querySelectorAll('#pk2 .pk2gst .lcm')].map(m=>m.parentElement._q).find(q=>q.sit);return e?{g:e.g.i,n:e.g.n}:null})}
ok(!!q,'坐野餐墊、忘東西的旅客頭上有「？」：'+(q&&q.n));
await E(()=>{PK2.bagPush({k:'can',n:'鋁罐',t:'rec'});PK2.bagPush({k:'lo_5',n:PKP.lostName('lo_5'),t:'lost',img:PKP.lostImg('lo_5')})});
for(const i of await srch()){await E(i=>document.querySelector('#pk2 .pk2o[data-i="'+i+'"]').click(),i);if(await E(()=>(DB.game.pkbag||[]).some(x=>x[1]==='pq')))break}
ok(await E(g=>DB.game.pkbag.some(x=>x[1]==='pq'&&x[2]===g),q.g),'翻到他的東西、記住是誰的 '+await E(()=>JSON.stringify(DB.game.pkbag)));
const c1=await cnt();await re();
ok(await cnt()===c1&&c1>=3,'出去再進來，框裡一樣多：'+c1);
ok(await E(g=>{const e=[...document.querySelectorAll('#pk2 .pk2gst')].filter(e=>e._q.g.i===g);return e.length===1&&!!e[0]._q.sit&&!!e[0].querySelector('.lcm')},q.g),'他還坐在野餐墊上等、頭上「？」');
if(out)await pg.screenshot({path:out+'/bag995.png'});
await W(1800);ok(await E(()=>{const p=JSON.stringify(DB.game.pkbag);return p.length>5}),'還在存檔裡');
const srv=JSON.parse(JSON.stringify(B.__api(JSON.stringify({action:'pkState',playerId:'p1'}))));ok(srv.ok,'後端正常');
const c0=await E(()=>DB.game.coins);await E(g=>[...document.querySelectorAll('#pk2 .pk2gst')].find(e=>e._q.g.i===g).click(),q.g);await W(300);
const g=await E(()=>DB.game.coins)-c0;ok(g>=60&&g<=100&&await cnt()===c1-1,'還給他：🪙'+g+'、框裡少一個');
ok(await E(g=>![...document.querySelectorAll('#pk2 .pk2gst')].find(e=>e._q.g.i===g).querySelector('.lcm'),q.g),'「？」不見了');
await re();ok(await cnt()===c1-1&&await E(()=>!DB.game.pkbag.some(x=>x[1]==='pq')),'再進來不會又跑出來');
// 委託板的失物藏在角落
await E(()=>{const D=qD();D.L=[{t:'pklo',pk:'lo',k:'lo_13',rw:200,cor:1,scene:0,id:'cor1',g:RG[1].i,src:'b',st:0,at:Date.now()}];D.bids=['cor1'];delete DB.game.pkbag});await re();
await E(()=>PKP.lostView(null));await W(800);ok(await E(()=>![...document.querySelectorAll('#pklost .plo img')].some(i=>i.src.includes('lo_13.webp'))),'藏角落的不會出現在服務處');await E(()=>document.querySelector('#pklost [data-x]').click());
ok(await E(()=>/角落.*服務處/.test(qState(qD().L[0]))),'提示一樣，不講在哪');
let hit=[];for(let r=0;r<2&&!hit.length;r++)for(const i of await srch()){await E(i=>document.querySelector('#pk2 .pk2o[data-i="'+i+'"]').click(),i);if(await E(()=>qD().L[0].st===1)){hit.push(i);break}}
ok(hit.length===1,'翻角落找到了：'+await E(()=>qD().L[0].report));
await E(()=>{window.C0=DB.game.coins;questTalk(RG[1],'park',null)});await W(900);ok(await E(()=>DB.game.coins-C0===200),'還給旅客拿 200');
const s=await E(()=>{let a=0,b=0;for(let i=0;i<4000;i++){qD().L=[];const q=qPark();if(q.pk==='lo'){a++;if(q.cor)b++}}qD().L=[];return b/a});ok(s>.24&&s<.36,'藏角落的比例 '+s.toFixed(2));
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join('|'));await br.close();process.exit(bad?1:0)})();
