// 洗手台／流理台點了：水從水龍頭流到水槽（v6.89）。node tools/mhtest/sink.js 款式,款式…  → /tmp 外的 scratchpad 路徑用第 2 個參數
const H=require('./h.js');const ids=(process.argv[2]||'kc_13,sk_01,dk_09').split(','),out=process.argv[3]||'sink';
(async()=>{const {br,pg}=await H({dpr:2,pre:S=>{S.houses.h1.mi0=[{i:'s1',k:'st_cream1',x:230,y:1100},...ids.map((k,n)=>({i:'k'+n,k,x:330+n*260,y:1050+(n%2)*120,fp:n===1?1:0}))]}});
  await H.ready(pg);await pg.waitForTimeout(1500);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
  for(let n=0;n<ids.length;n++){await pg.evaluate(k=>{const im=[...document.querySelectorAll('#mhv img')].find(i=>i.src.includes('/'+k+'.webp'));const el=im&&im.closest('.it');if(el)el.scrollIntoView({inline:'center',block:'center'});},ids[n]);await pg.waitForTimeout(400);
    const r=await pg.evaluate(k=>{const im=[...document.querySelectorAll('#mhv img')].find(i=>i.src.includes('/'+k+'.webp'));if(!im)return null;const b=im.getBoundingClientRect();return {x:b.x+b.width*.3,y:b.y+b.height*.7,b:[b.x,b.y,b.width,b.height]}},ids[n]);
    if(!r){console.log('no',ids[n]);continue}await pg.mouse.click(r.x,r.y);await pg.waitForTimeout(900);
    await pg.screenshot({path:out+'_'+ids[n]+'.png',clip:{x:Math.max(0,r.b[0]-20),y:Math.max(0,r.b[1]-40),width:Math.min(390,r.b[2]+40),height:r.b[3]+80}});await pg.waitForTimeout(1600)}
  await br.close()})();
