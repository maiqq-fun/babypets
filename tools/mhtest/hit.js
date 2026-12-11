// 豪宅下方：＋－和上下左右中間的空白要點得到後面的東西（v5.14）
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:1});await H.ready(pg);
for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(250)}
const r=await pg.evaluate(()=>{const v=document.querySelector('#mhv .mzm'),b=v&&v.getBoundingClientRect();const zb=document.querySelector('#mhZi').getBoundingClientRect(),pb=document.querySelector('#mhv .mpad button').getBoundingClientRect();const pts=[[zb.left+zb.width/2,zb.top+zb.height/2],[pb.left+pb.width/2,pb.top+pb.height/2],[200,b.top+10],[200,b.bottom-10],[120,b.bottom-20]];return {box:b&&[b.left,b.top,b.width,b.height].map(Math.round),hits:pts.map(([x,y])=>{const e=document.elementFromPoint(x,y);return [x,Math.round(y),e&&(e.className||e.tagName)+'']})}});
console.log(JSON.stringify(r));await br.close()})();
