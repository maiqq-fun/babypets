// v10.05 櫃子圖下載不到：公仔還是看得到；櫃子圖、公仔圖斷線幾次會自己補回來
// 用法：node tools/mhtest/cabload1005.js
const H=require('./h.js');(async()=>{let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};let cut=true,n=0;
const {br,pg}=await H({pre:S=>{S.houses.h1.mi0=[{i:'a',k:'cab_basic_white',x:400,y:900,cf:['xm_fig','xm_fig']}]},beforeLoad:pg=>pg.route(/show_cab_basic_white|xm_fig/,r=>/xm_fig/.test(r.request().url())?(++n<=1?r.abort():r.fallback()):cut?r.abort():r.fallback())});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));await H.ready(pg);
const st=()=>pg.evaluate(()=>{const el=MH._M().F[0].it[0].el,f=el.querySelector('.shs img'),c=el.querySelector('.cabimg');return {cabH:el.querySelector('.cabv').offsetHeight,figH:f?f.offsetHeight:0,figOk:!!f&&f.naturalWidth>0,cab:c.naturalWidth>0,n:el.querySelectorAll('.shs img').length}});
await pg.waitForTimeout(3500);let s=await st();ok(s.cabH>50&&s.figH>10&&s.figOk&&s.n===2&&!s.cab,'櫃子圖沒下載到，公仔還在 '+JSON.stringify(s));
cut=false;await pg.waitForTimeout(13000);s=await st();ok(s.cab,'櫃子圖自己補回來 '+JSON.stringify(s));ok(!errs.length,'0 錯誤 '+errs);
await br.close();process.exit(bad?1:0)})().catch(e=>{console.log('Error:',e.message);process.exit(1)});
