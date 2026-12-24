// v10.06 自動更新：佈置中不重開、忙完會更新；第一次拿到舊的，2 分鐘後會再試
const H=require('./h.js');(async()=>{let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};let nav=0,nv=false;
const {br,pg}=await H({beforeLoad:pg=>pg.route(/index\.html\?t=/,r=>nv?r.fulfill({body:"const APP_VER='v99.99'"}):r.fallback())});await H.ready(pg);
await pg.route(/\/index\.html\?v=v99/,r=>{nav++;return r.fulfill({contentType:'text/html',body:'<p>new</p>'})});
await pg.evaluate(()=>document.querySelector('#mhEdit,#mhv .mhbar [id=mhEdit]')?.click());await pg.evaluate(()=>document.querySelector('#mhv').classList.add('edit'));
nv=true;await pg.evaluate(()=>checkUpdate());await pg.waitForTimeout(5000);ok(!nav,'佈置中不重開');
await pg.evaluate(()=>{sessionStorage.setItem('mhd_upd','v99.99|'+Date.now());document.querySelector('#mhv').classList.remove('edit')});await pg.waitForTimeout(5000);ok(!nav,'剛試過不會一直重開');
await pg.evaluate(()=>{sessionStorage.setItem('mhd_upd','v99.99|'+(Date.now()-13e4));checkUpdate()});await pg.waitForTimeout(1500);ok(nav===1,'隔 2 分鐘會再試一次 '+nav);
await br.close();process.exit(bad?1:0)})().catch(e=>{console.log('Error:',e.message);process.exit(1)});
