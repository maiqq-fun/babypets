// 整面牆截圖：node tools/wbhd/shot.js <輸出.jpg> '<每格設定 JSON>'（一樓前三格打通，例：'{"w":"w3_14","wb":"w3_14b","wz":0.6,"bz":1.2,"cz":1.2}'）
const H=require('../mhtest/h.js');const fs=require('fs');const out=process.argv[2],P=JSON.parse(process.argv[3]||'{}');
(async()=>{const {pg,br}=await H({dpr:1,vp:{width:375,height:740},pre:S=>{const r=S.houses.h1.mh.r[0];[0,1,2].forEach(i=>{Object.assign(r[i],P);r[i].wl=i===2?1:0})}});
  await pg.waitForTimeout(3000);await pg.evaluate(()=>{window.sync=()=>Promise.resolve();openHome(DB.me.houseId)});await pg.waitForTimeout(4500);
  const d=await pg.evaluate(async()=>{const el=[...document.querySelectorAll('#mhv img,#mhv canvas')].find(e=>(e.src||'').startsWith('blob:')||e.tagName==='CANVAS');if(!el)return null;
    if(el.tagName==='CANVAS')return el.toDataURL('image/jpeg');const b=await (await fetch(el.src)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})});
  if(d)fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));else console.log('none');await br.close()})();
