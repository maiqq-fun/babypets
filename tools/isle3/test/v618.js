// v6.18 截圖（小偷走路）：node tools/isle3/test/v618.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}};
  await pg.waitForTimeout(3500);await cl();
  await pg.evaluate(()=>{DB.thief={id:'tx',houseId:DB.me.houseId,fl:1,until:Date.now()+600000,x:.5,y:.6,n:2};openHome(DB.me.houseId)});
  for(let i=0;i<10;i++){await cl();await pg.waitForTimeout(600)}
  const r=await pg.evaluate(()=>{window.sync=()=>Promise.resolve();DB.thief={id:'tx',houseId:DB.me.houseId,fl:1,until:Date.now()+600000,x:.5,y:.6,n:2};try{MH.refresh()}catch(e){renderFloor()}const e=document.querySelector('.thiefnpc');if(!e)return null;const b=e.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height}});console.log(JSON.stringify(r));
  await pg.waitForTimeout(400);for(const k of [0,1,2,3]){await pg.screenshot({path:out+`/w${k}.png`});await pg.waitForTimeout(500)}
  await pg.evaluate(()=>{const ov=document.createElement('div');ov.className='copov';ov.innerHTML=`<div class="siren">🚨</div><img src="${THIEF_CAUGHT}" alt=""><h3>抓到小偷了！</h3><p>被偷的 2 個玩具都拿回來了 🧸</p><button>太好了！</button>`;document.body.appendChild(ov)});
  await pg.waitForTimeout(800);await pg.screenshot({path:out+'/caught.png'});
  await br.close()})();
