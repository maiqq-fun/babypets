// v10.05 圖片下載失敗自動再抓：前兩次斷線的家具會自己好；一直斷的，回到遊戲後會好；真的沒有的圖不會一直抓
// 用法：node tools/mhtest/imgretry.js
const H=require('./h.js');(async()=>{let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};const N={};let cut=true;
const {br,pg}=await H({pre:S=>{S.houses.h1.mi0=[{i:'a',k:'hs_10',x:300,y:1000},{i:'b',k:'hs_16',x:550,y:900},{i:'c',k:'zz_none',x:150,y:900}]},beforeLoad:pg=>pg.route(/hs_10|hs_16|zz_none/,r=>{const k=/hs_10|hs_16|zz_none/.exec(r.request().url())[0];N[k]=(N[k]||0)+1;if(k==='hs_10'?N[k]<=2:k==='hs_16'?cut:false)return r.abort();return r.fallback()})});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));await H.ready(pg);
const st=()=>pg.evaluate(()=>MH._M().F[0].it.map(t=>t.k+':'+(t.el.querySelector('img').naturalWidth>0)).join(' '));
await pg.waitForTimeout(18000);let s=await st();ok(/hs_10:true/.test(s),'斷兩次的沙發自己好了 '+s);ok(/hs_16:false/.test(s),'一直斷的先放著');
cut=false;await pg.evaluate(()=>dispatchEvent(new Event('online')));await pg.waitForTimeout(1500);s=await st();ok(/hs_16:true/.test(s),'網路回來就好了 '+s);
const n=JSON.stringify(N);await pg.waitForTimeout(6000);ok(N.zz_none<=9,'沒有的圖不會一直抓 '+n+' '+JSON.stringify(N));ok(!errs.length,'0 錯誤 '+errs);
await br.close();process.exit(bad?1:0)})().catch(e=>{console.log('Error:',e.message);process.exit(1)});
