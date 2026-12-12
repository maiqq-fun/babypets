// 天花板檢查：node tools/isle3/test/ceil.js <輸出資料夾> <天花板款式>（存豪宅一樓畫好的背景圖）
const H=require('../../mhtest/h.js');const fs=require('fs');const out=process.argv[2]||'.',K=process.argv[3]||'c_wd5';
(async()=>{const {pg,br}=await H({dpr:1,vp:{width:375,height:740},pre:S=>{S.houses.h1.mh.r[0].forEach(c=>c.c=K)}});
  await pg.waitForTimeout(3500);await pg.evaluate(()=>{window.sync=()=>Promise.resolve();openHome(DB.me.houseId)});await pg.waitForTimeout(4000);
  const d=await pg.evaluate(async()=>{const el=[...document.querySelectorAll('#mhv img,#mhv canvas')].find(e=>(e.src||'').startsWith('blob:')||e.tagName==='CANVAS');if(!el)return null;
    if(el.tagName==='CANVAS')return el.toDataURL('image/png');const b=await (await fetch(el.src)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})});
  if(d)fs.writeFileSync(out+'/'+K+'.jpg',Buffer.from(d.split(',')[1],'base64'));else console.log('none');
  await br.close()})();
