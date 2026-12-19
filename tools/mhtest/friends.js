const assert=require('node:assert/strict'),h=require('./h'),fs=require('node:fs');
(async()=>{
 const errors=[];
 const {pg,br}=await h({pre(S){S.pets.pet1.bathAt=Date.now()},beforeLoad:async p=>p.on('pageerror',e=>errors.push(e.message))});
 try{
 await h.ready(pg);
 const icons=await pg.evaluate(()=>{
   const [a,b]=DB.pets;
   a.pf={};a.pfT={};
   ['小米','小花','小黑','小白','麻糬','橘子','大頭'].forEach((name,i)=>{
     const id='sample'+i;
     DB.pets.push({...b,id,name,houseId:'h2',pf:{}});
     a.pf[id]=[8,4,3,11,15,20,1][i];a.pfT[id]=Date.now();
   });
   b.pf={sample0:22};
   pfBoard();return ICMAP;
 });
 for(const v of Object.values(icons))assert(fs.existsSync(v.includes('/')?v.split('?')[0]:'assets/icon/'+v+'.webp'),v);
 const ui=['index.html','mansion.js','isle5.js','dance/index.html','backend/backend.gs',...fs.readdirSync('js').filter(f=>f.endsWith('.js')).map(f=>'js/'+f)].map(f=>fs.readFileSync(f,'utf8')).join('');
 for(const mark of new Set(ui.match(/\p{Extended_Pictographic}/gu)))assert(icons[mark],mark);
 await pg.waitForTimeout(350);
 const cards=pg.locator('.pfPair');
 assert.equal(await cards.count(),4);
 assert.match(await cards.first().innerText(),/差 2 次/);
 assert(!/\p{Extended_Pictographic}/u.test(await pg.locator('.friends').innerText()));
 if(process.argv[2])await pg.screenshot({path:process.argv[2]});
 await pg.click('[data-kind=friends]');assert.equal(await cards.count(),3);
 await pg.click('[data-kind=friends]');
 await pg.locator('.pfPages button').last().click({timeout:2500});
 assert.equal(await cards.count(),3);
 await pg.selectOption('#pfWho','all');assert.match(await pg.locator('.pfCounts').innerText(),/4 對/);
 await pg.selectOption('#pfWho','0');assert.match(await pg.locator('.pfCounts').innerText(),/3 對/);
 const gain=await pg.evaluate(()=>{
   const p=DB.pets[0],g=DB.game;g.pl={[p.id]:4};g.plD=null;
   const old=g.coins;plAdd(p,1);return old;
 });
 await pg.waitForSelector('#bondNote',{timeout:3500});
 assert.equal(await pg.evaluate(()=>DB.game.coins),gain+100);
 assert.equal(await pg.locator('#pfWho').count(),1);
 await pg.waitForSelector('#bondNote',{state:'detached',timeout:4000});
 assert.deepEqual(errors,[]);
 console.log('PASS friendship filters, paging, reward, non-blocking notice and',Object.keys(icons).length,'icon paths');
 }finally{await br.close()}
})();
