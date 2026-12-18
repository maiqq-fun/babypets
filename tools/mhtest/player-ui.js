const h=require('./h'),assert=require('node:assert/strict');
(async()=>{
 const errors=[];
 const {pg,br,B}=await h({beforeLoad:async p=>p.on('pageerror',e=>errors.push(e.message))});
 try{
 await h.ready(pg);
 const result=await pg.evaluate(()=>{
   const html=adminIsleSec({houses:[{id:'foo',name:'one',slot:OUT_BASE},{id:'bar',name:'two',slot:201}]});
   const ov=arcOv('打地鼠').ov;
   const size=q=>{const b=document.querySelector(q).getBoundingClientRect();return [b.width,b.height]};
   const sizes=['#mhIsle','.arcov .ah .x'].map(size);ov.remove();
   return [html.includes('搬去外島'),html.includes('搬回小島'),sizes];
 });
 console.log(result);
 assert.deepEqual(result,[false,true,[[70,32],[70,32]]]);
 await pg.evaluate(()=>document.querySelector('#giftbtn').click());
 await pg.waitForTimeout(400);
 const xy=await pg.evaluate(()=>{
  const m=MH._M(),t=m.F[0].it.find(t=>t.i==='a2');
  const r=t.el.getBoundingClientRect(),v=document.querySelector('#mhview').getBoundingClientRect();
  return [r.x+r.width/2,r.y+r.height/2,v.bottom,m.edit,t.y];
 });
 console.log(xy);
 const [x,y,bottom]=xy;
 await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x,bottom+10,{steps:9});await pg.mouse.up();
 await pg.waitForTimeout(300);
 const placement=await pg.evaluate(()=>{
  const m=MH._M(),t=m.F[0].it.find(t=>t.i==='a2');
  return [t.y,m.sel?.i,document.querySelector('#mhSel').getBoundingClientRect().bottom];
 });
 console.log(placement);assert.equal(placement[0],1024);assert(placement[2]<bottom-50);
 await pg.click('#mhDone',{timeout:2500});await pg.waitForTimeout(1200);
 assert.equal(B.STORE.houses.h1.mi0.find(t=>t.i==='a2').y,1024);
 assert.deepEqual(errors,[]);
 }finally{await br.close()}
})();
