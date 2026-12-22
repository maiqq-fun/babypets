// v9.99 基本款公仔櫃 4 色：豪宅、一般家展示間都能擺；公仔不超出格子、站在層板上、比原本的櫃子大
// 用法：node tools/mhtest/basiccab999.js [截圖資料夾]
const H=require('./h.js');(async()=>{const out=process.argv[2];let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
const F=n=>Array.from({length:20},(_,i)=>'bb'+(n+Math.floor(i/10))+'_'+String(i%10+1).padStart(2,'0')),K=['basic_white','basic_black','basic_wood','basic_pink'];
const {br,pg}=await H({dpr:out?2:1,pre:S=>{const h=S.houses.h1;h.mi1=[{i:'c0',k:'cab_plain',x:1480,y:1000,cf:F(1)},...K.map((k,i)=>({i:'c'+(i+1),k:'cab_'+k,x:1740+i*250,y:1000,cf:F(1+i*2)}))]}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));const W=t=>pg.waitForTimeout(t);await H.ready(pg);
await pg.tap('#mhPad [data-d=u]');await W(800);await pg.evaluate(()=>{const v=document.querySelector('#mhview'),b=MH._M().F[1].it.find(t=>t.i==='c1').el.getBoundingClientRect();v.scrollLeft+=b.left-150});await W(900);
if(out)await pg.screenshot({path:out+'/cab1.png'});
const im=await pg.evaluate(()=>MH._M().F[1].it.filter(t=>/^cab_/.test(t.k)).map(t=>{const I=[...t.el.querySelectorAll('.shs img')];return {k:t.k,n:I.length,bad:[...t.el.querySelectorAll('img')].filter(i=>!i.naturalWidth).length,w:t.el.querySelector('.cabv').offsetWidth,h:I.reduce((a,i)=>a+i.offsetHeight,0)/I.length/t.el.querySelector('.cabv').offsetWidth,fig:I.reduce((a,i)=>a+i.offsetWidth,0)/I.length/t.el.querySelector('.cabv').offsetWidth}}));
ok(im.length===5&&im.every(x=>x.n===20&&!x.bad),'每個櫃子 20 隻都有圖');ok(im[1].h>im[0].h*1.15,'公仔比原本的櫃子大：'+im.map(x=>x.k+' '+(x.h*100).toFixed(1)+'%').join('、'));
ok(await pg.evaluate(()=>MH.price('cab_basic_white')===2050&&SHOW_CABS.basic_pink.p===2050),'價錢 2050');
const b=await pg.evaluate(()=>{const e=MH._M().F[1].it.find(t=>t.i==='c1').el.getBoundingClientRect();return [e.left+e.width/2,e.top+e.height/2]});await pg.touchscreen.tap(...b);await W(900);
ok(await pg.evaluate(()=>{const B=document.querySelector('#sheet .cabbig'),b=B.getBoundingClientRect(),I=[...B.querySelectorAll('.shs')];return I.every(s=>{const i=s.querySelector('img').getBoundingClientRect(),r=s.getBoundingClientRect();return i.left>=r.left-1&&i.right<=r.right+1&&i.top>=r.top-1&&Math.abs(i.bottom-r.bottom)<2})}),'近看：公仔都在自己的格子裡、站在層板上');
if(out)await pg.screenshot({path:out+'/cab2.png'});await pg.evaluate(()=>closeModal());
// 一般家展示間的櫃子商店
ok(await pg.evaluate(K=>{const d=document.createElement('div');d.innerHTML=K.map(k=>cabHTML(k,['bb1_01'],false)).join('');return d.querySelectorAll('.cabfg').length===0&&d.querySelectorAll('.shs img').length===4&&K.every(k=>showNorm({pos:[k]}).pos[0]===k)},K),'一般家展示間也認得');
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,2));await br.close();process.exit(bad?1:0)})();
