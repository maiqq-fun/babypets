const harness=require('./h');
const assert=require('node:assert/strict');
(async()=>{
  const errors=[];
  const {pg,br}=await harness({
    pre(store){
      store.players.p1.game.arc={tok:0,tkt:0,psh:['t','t5','t10','t20','bag','c'].map((k,i)=>({k,x:57+i*44,y:240}))};
    },
    beforeLoad:async page=>{
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.status()===404)errors.push(r.url())});
    }
  });
  try{
    await pg.evaluate(()=>{closeModal();pusherGame()});
    await pg.waitForTimeout(650);
    const tokens=await pg.evaluate(async()=>{
      document.querySelector('.arcov .x').click();
      for(let i=0;i<3;i++)await new Promise(requestAnimationFrame);
      return arcG().psh.map(c=>c.k);
    });
    console.log('legacy table',tokens);
    assert.deepEqual(tokens,['c','stk','big','big','bag','c']);
    const before=await pg.evaluate(()=>{danceOpen();return DB.game.coins});
    await pg.waitForFunction(()=>!!document.querySelector('#dancev iframe')?.contentWindow?.__L);
    await pg.evaluate(()=>document.querySelector('#dancev .aist').click());
    await pg.waitForFunction(()=>document.querySelector('#dancev iframe').contentWindow.__S().S.started,null,{timeout:15000});
    const game=await pg.evaluate(()=>{
      const child=document.querySelector('#dancev iframe').contentWindow;
      const result=[child.__S().S.goals.length,child.document.querySelectorAll('.fall,.gl').length,DB.game.coins];
      document.querySelector('#dancev .x').click();
      return result;
    });
    console.log('dance goals, obsolete elements, cost',game[0],game[1],before-game[2]);
    assert.deepEqual(game,[5,0,before-100]);
    assert.equal(await pg.locator('#dancev').count(),0);
    assert.deepEqual(errors,[]);
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
