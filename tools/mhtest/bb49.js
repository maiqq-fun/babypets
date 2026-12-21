// v9.83 盲盒新系列 49～58：圖都在、盲盒店看得到、前後端名字一樣、每個系列抽得出來。用法：node tools/mhtest/bb49.js [截圖資料夾]
const H=require('./h.js'),fs=require('fs');(async()=>{const out=process.argv[2];const {br,pg,B}=await H({dpr:out?2:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
await H.ready(pg);const S=await pg.evaluate(()=>BB_SERIES.filter(s=>s.id>=49));ok(S.length===10,'10 個系列');
const src=fs.readFileSync(__dirname+'/../../backend/backend.gs','utf8'),l=src.match(/const BB_SERIES_ = (\[.*\]);/)[1],K=JSON.parse(l);
for(const s of S){const b=K.find(x=>x.id===s.id),h=[...b.r].map((r,i)=>r==='H'?i:-1).filter(i=>i>=0);
  const im=['box',...s.f.map((_,i)=>String(i+1).padStart(2,'0'))].every(n=>fs.existsSync(`${__dirname}/../../assets/bb/${s.id}_${n}.webp`));
  const r=B.__api(JSON.stringify({action:'bbDraw',playerId:'p1',pw:'1234',code:'MH-AAAA',pin:'1111',sid:s.id})),i=r.data&&r.data.i;
  ok(b&&b.name===s.n&&b.n.join()===s.f.join()&&h.join()===s.h.join()&&im&&i>=0&&i<10,s.id+' '+s.n+' 抽到 '+(s.f[i]||JSON.stringify(r)))}
await pg.evaluate(()=>bbShop());await pg.waitForTimeout(2500);if(out)await pg.screenshot({path:out+'/bbshop.png'});
ok(await pg.evaluate(()=>{const c=[...document.querySelectorAll('.bbcard')].slice(0,10);return c.length===10&&c[0].textContent.includes('水果毛絨絨')&&c.every(x=>[...x.querySelectorAll('img')].every(i=>i.naturalWidth>0))}),'盲盒店最上面是新系列、圖都載到');
await pg.evaluate(()=>bbDraw(58));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('.bbov').click());await pg.waitForTimeout(7500);
ok(await pg.evaluate(()=>!!document.querySelector('.bbov .hero img')?.naturalWidth),'開盒動畫：'+await pg.evaluate(()=>document.querySelector('.bbov .hn')?.textContent));if(out)await pg.screenshot({path:out+'/bbopen.png'});
ok(!errs.length,'錯誤 '+errs.join('|'));await br.close();process.exit(bad?1:0)})();
