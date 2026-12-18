const h=require('./h'),assert=require('node:assert/strict');
(async()=>{
 const errors=[];
 let release,requested;
 const gate=new Promise(r=>release=r),started=new Promise(r=>requested=r);
 const {pg,br}=await h({beforeLoad:async p=>{
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/isle5/B_night.webp',async route=>{requested();await gate;await route.fallback()});
 }});
 try{
 if(!await pg.evaluate(()=>!!window.I5))await pg.addScriptTag({url:'http://t/isle5.js'});
 await pg.evaluate(()=>{closeModal();mode='day';I5.open();I5._z(.85)});
 await pg.waitForFunction(()=>[...document.querySelectorAll('.i5l')].every(x=>x.naturalWidth));
 const flip=p=>pg.evaluate(p=>{mode=p;I5.redraw()},p);
 const check=p=>pg.evaluate(p=>!!document.querySelector('#isle5v.p-'+p)&&[...document.querySelectorAll('.i5l')].every(x=>x.naturalWidth&&x.src.includes('_'+p+'.webp')),p);
 await flip('night');
 await Promise.race([started,pg.waitForTimeout(3000).then(()=>{throw Error('missing night request')})]);
 await pg.waitForTimeout(300);assert(await check('day'));
 await flip('day');release();await pg.waitForTimeout(500);assert(await check('day'));
 for(const p of ['night','dawn','sunset','day']){
   await flip(p);await pg.waitForSelector('#isle5v.p-'+p,{state:'attached',timeout:6500});
   assert(await check(p),p);
 }
 console.log('PASS delayed tile, superseded night, four phases',await pg.evaluate(()=>document.querySelectorAll('.i5sg').length));
 assert.deepEqual(errors,[]);
 }finally{release();await br.close()}
})();
