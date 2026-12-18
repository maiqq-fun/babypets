// Run with the in-memory Apps Script mock. No production traffic.
const harness=require('./h.js');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

(async()=>{
  const old='f2_30', tile='f2_17';
  const errors=[],saves=[];
  const {pg,br,B}=await harness({
    pre(store){
      const mh=store.houses.h1.mh;
      mh.own.f=[old,tile,'f2_25'];
      for(const i of [1,2])Object.assign(mh.r[0][i],{u:'bath',f:old,wl:i-1,ws:.8});
      mh.r[1][0].f=old;
    },
    async beforeLoad(page){
      page.on('pageerror',e=>errors.push(e.message));
      page.on('request',req=>{
        if(req.method()==='POST'&&req.postDataJSON().action==='mhSave')saves.push(req.postDataJSON());
      });
      const body=fs.readFileSync(path.join(__dirname,'../../mansion.js'),'utf8')
        .replace('window.MH={','window.MH={roomSheet,');
      await page.route('http://t/mansion.js*',route=>route.fulfill({body,contentType:'application/javascript'}));
    }
  });
  try{
    await harness.ready(pg);
    const result=await pg.evaluate(async({old,tile})=>{
      const h=houseRaw('h1'), original=structuredClone(h.mh), coins=DB.game.coins;
      MH.close();
      const cases=[];
      for(const keys of [[old],[tile],[old,tile],[],['f2_25']]){
        h.mh=structuredClone(original);
        h.mh.own.f=keys.slice();
        for(const c of h.mh.r.flat())if([old,tile].includes(c.f))c.f='f2_01';
        const shop=MH.styleOwned('h1','f',tile);
        MH.open('h1');
        cases.push([shop,MH.cur.own.f.filter(k=>k===tile).length,MH.cur.own.f.includes(old)]);
        MH.close();
      }
      h.mh=structuredClone(original);
      delete h.mh.own.f;
      const equipped=MH.styleOwned('h1','f',tile);
      h.mh=original;
      const blocked=[await MH.styleBuy('h1','f',old),await MH.styleBuy('h1','f',tile)];
      MH.open('h1');
      MH.roomSheet(0,1);
      document.querySelector('#mhTabs [data-t="f"]').click();
      const selected=document.querySelector('#mhSB .hs button.on');
      const info={cases,equipped,blocked,coins:DB.game.coins-coins,selected:selected?.dataset.k,
        retired:!!document.querySelector('#mhSB [data-k="f2_30"]'),
        list:MH.styleList('f'),same:MH.img(old)===MH.img(tile),price:MH.stylePrice('f',tile)};
      document.querySelector('#mhRY').click();
      return info;
    },{old,tile});
    console.log({...result,list:result.list.length});
    assert.deepEqual(result.cases,[[true,1,false],[true,1,false],[true,1,false],[false,0,false],[false,0,false]]);
    assert(result.equipped&&result.same&&!result.retired);
    assert.deepEqual(result.blocked,[0,0]);
    assert.equal(result.coins,0);
    assert.equal(result.selected,tile);
    assert.equal(result.price,800);
    assert(!result.list.includes(old)&&result.list.filter(k=>k===tile).length===1);
    await pg.waitForFunction(()=>houseRaw('h1').mh.rev>1,null,{timeout:5000});
    const mh=B.STORE.houses.h1.mh;
    assert.equal(saves.length,1);
    assert.equal(mh.own.f.filter(k=>k===tile).length,1);
    assert(mh.own.f.includes('f2_25')&&!mh.own.f.includes(old));
    assert.deepEqual(mh.r[0].slice(1,3).map(c=>[c.f,c.ws,c.wl]),[[tile,.8,0],[tile,.8,1]]);
    assert.equal(mh.r[1][0].f,tile);
    assert.deepEqual(errors,[]);
    console.log('Mock save verified',mh.rev);
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
