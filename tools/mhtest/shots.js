// 截幾個畫面看整體樣子：小島、豪宅、一般家、商店視窗
const H=require('./h.js');(async()=>{const o=process.argv[2];const {br,pg}=await H({dpr:1});await H.ready(pg);
const c=async()=>{for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(250)}};
await c();await pg.screenshot({path:o+'/1mh.png'});
await pg.evaluate(()=>{try{MH.close()}catch(e){};openHome('h2')});await pg.waitForTimeout(1800);await c();await pg.screenshot({path:o+'/2home.png'});
await pg.evaluate(()=>{try{shopSheet()}catch(e){console.log(e)}});await pg.waitForTimeout(900);await pg.screenshot({path:o+'/3shop.png'});
await c();await pg.evaluate(()=>{const b=document.querySelector('#back');b&&b.click()});await pg.waitForTimeout(1500);await c();await pg.screenshot({path:o+'/4island.png'});
await br.close()})();
