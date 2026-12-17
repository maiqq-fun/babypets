// 地板截圖：node tools/floorfix/shot.js <輸出資料夾> <款式,款式…> [花紋大小]（一樓前三格打通鋪同一款，存整層背景圖）
const H=require('../mhtest/h.js');const fs=require('fs');const out=process.argv[2]||'.',KS=(process.argv[3]||'f2_67').split(','),WS=process.argv[4];
(async()=>{for(const K of KS){const {pg,br}=await H({dpr:1,vp:{width:375,height:740},pre:S=>{const r=S.houses.h1.mh.r[0];[0,1,2].forEach(i=>{r[i].f=K;r[i].wl=i===2?1:0;if(WS)r[i].ws=+WS})}});
  await pg.waitForTimeout(3000);await pg.evaluate(()=>{window.sync=()=>Promise.resolve();openHome(DB.me.houseId)});await pg.waitForTimeout(4000);
  const d=await pg.evaluate(async()=>{const el=[...document.querySelectorAll('#mhv img,#mhv canvas')].find(e=>(e.src||'').startsWith('blob:')||e.tagName==='CANVAS');if(!el)return null;
    if(el.tagName==='CANVAS')return el.toDataURL('image/png');const b=await (await fetch(el.src)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})});
  if(d)fs.writeFileSync(out+'/'+K+(WS?'_'+WS:'')+'.jpg',Buffer.from(d.split(',')[1],'base64'));else console.log('none',K);
  await br.close()}})();
