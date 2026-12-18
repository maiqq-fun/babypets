const h=require('./h'),assert=require('node:assert/strict');
(async()=>{
 const {pg,br,ctx}=await h({async beforeLoad(p){
   if(process.env.BASELINE)await p.route('http://t/index.html',r=>r.fulfill({path:process.env.BASELINE}));
 }});
 try{
   await h.ready(pg);
   const c=await ctx.newCDPSession(pg);
   const count=async()=> (await c.send('Runtime.evaluate',{expression:"(getEventListeners(document.querySelector('#sheet')).scroll||[]).length",includeCommandLineAPI:true})).result.value;
   const before=await count();
   await pg.evaluate(()=>{SC.h='all';for(let i=0;i<8;i++)shopSheet('toy')});
   await pg.waitForTimeout(400);
   const open=await count();
   const delta=await pg.evaluate(()=>{
     const m=document.querySelector('.shmore'),n=+m.dataset.n;
     m.click();return +m.dataset.n-n===SHOP_PG;
   });
   await pg.evaluate(()=>closeModal());
   const closed=await count();
   console.log({before,open,closed,delta});
   assert(delta);assert.equal(open,before+1);assert.equal(closed,before);
   const daily=await pg.evaluate(()=>{
     DB.game.ci={n:7,last:twDay(Date.now()-86400e3)};
     checkinSheet();const b=document.querySelector('#cigo'),old=DB.game.coins;
     b.click();b.click();return [ciState().signed,DB.game.ci.n,DB.game.coins-old,CI[0].c];
   });
   assert.deepEqual(daily,[true,1,daily[3],daily[3]]);
   console.log('PASS daily rollover and repeated claim');
 }finally{await br.close()}
})();
