// v9.29 毛孩卡 A 截圖：一般家（h2）、豪宅（h1）
const H=require('./h.js');const O=process.env.OUT||'.';const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const {br,pg}=await H({dpr:2});await H.ready(pg);const cl=async()=>{for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(250)}};
 await pg.evaluate(()=>openHome('h2'));await W(2500);await cl();
 await pg.evaluate(()=>{const R=home.pets[0];petMenu(R,pet(R.id))});await W(600);await pg.screenshot({path:O+'/pc_home.png'});
 await pg.evaluate(()=>{document.querySelectorAll('.petmenu').forEach(m=>m.remove());openHome('h1')});await W(3000);await cl();
 for(let t=0;t<6;t++){const pr=await pg.evaluate(()=>{const e=[...document.querySelectorAll('#mhv .mpet')].map(e=>e.getBoundingClientRect()).find(r=>r.width&&r.top>90&&r.bottom<innerHeight-120&&r.left>0&&r.right<innerWidth);return e&&{x:e.x+e.width/2,y:e.y+e.height*.6}});
  if(pr){await pg.mouse.click(pr.x,pr.y);await W(600);if(await pg.$('.mpmenu'))break}await W(1500)}
 console.log('mh menu',!!await pg.$('.mpmenu'));await pg.screenshot({path:O+'/pc_mh.png'});await br.close()})();
