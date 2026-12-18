const h=require('./h'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const errors=[];
 const {pg,br}=await h({pre(S){S.houses.h1.mi0=[{i:'bed',k:'bf_03',x:380,y:880}]},beforeLoad:async p=>{
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/mansion.js*',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync('mansion.js','utf8').replace('window.MH={','window.MH={goTo,bedBounds,floorPetZ,zOf,posItem,dropSpot,')}));
 }});
 try{
 await h.ready(pg);
 const tests=await pg.evaluate(()=>{
   const m=MH._M(),F=m.F[0],p=m.pets[0],t=F.it.find(x=>x.i==='bed');
   const out=[];
   for(const y of [880,1024]){
    t.y=y;MH.posItem(t);
    const b=MH.bedBounds(F).find(b=>b.t===t);
    for(const dir of [1,-1]){
      p.x=dir>0?50:710;p.y=680;p.fl=0;
      MH.goTo(p,760-p.x,690);
      const cross=p.path.some(q=>q.y===b.front);
      MH.goTo(p,380,725);
      const goal=p.path.at(-1);
      out.push([cross,goal.x<b.left||goal.x>b.right||goal.y>=b.front,MH.floorPetZ(F,380,b.front)>MH.zOf(t),!!MH.dropSpot(p,t,y-50)]);
    }
   }
   return out;
 });
 console.log(tests);assert(tests.flat().every(Boolean));assert.deepEqual(errors,[]);
 }finally{await br.close()}
})();
