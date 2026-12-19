// 毛孩卡截圖（一般家 h2）
const H=require('./h.js');const O=process.env.OUT||'.';const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const {br,pg}=await H({dpr:2});await H.ready(pg);const cl=async()=>{for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(250)}};
 await pg.evaluate(()=>openHome('h2'));await W(2500);await cl();await W(1500);await cl();
 await pg.evaluate(()=>{const R=home.pets[0];R.x=430;R.y=1000;petMenu(R,pet(R.id))});await W(600);await pg.screenshot({path:O+'/pc_home.png'});await br.close()})();
