// Reproduce transitions mid-play without touching live player data.
const h=require('./h');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const ref=process.argv[2];
const read=file=>ref?execFileSync('git',['show',ref+':'+file],{encoding:'utf8',maxBuffer:6e6}):fs.readFileSync(file,'utf8');
(async()=>{
  const errors=[];
  const {pg,br}=await h({beforeLoad:async page=>{
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('http://t/mansion.js*',r=>r.fulfill({contentType:'application/javascript',
      body:read('mansion.js').replace('window.MH={','window.MH={tpBegin,petsSync,')}));
    if(ref)await page.route('http://t/index.html',r=>r.fulfill({body:read('index.html'),contentType:'text/html'}));
  }});
  try{
    await h.ready(pg);
    const result=await pg.evaluate(()=>{
      const begin=(p,mansion=false)=>{
        const t={};
        if(mansion)MH.tpBegin(p,t,60);else hTpBegin(p,t,null,60);
        p.tpI=setInterval(()=>{},1800);
        return ()=>[!!t._tp,!!p.tpI];
      };
      const old=MH.cur.pets[0],check=begin(old,true);
      const extra={...pet(old.id),id:'mockExtra'};
      DB.pets.push(extra);
      MH.petsSync();
      const mansion=check();
      DB.pets.splice(DB.pets.indexOf(extra),1);
      MH.close();
      openHome('h2',true);
      const checkHome=begin(home.pets[0]);
      openHome('h2',true);
      if(!checkHome()[0])throw Error('same-house play interrupted');
      openHome('h1',true);
      const house=checkHome();
      openShop2();
      if(home?.fac!=='shop')throw Error('shop not opened');
      const staff=shopEls.filter(Boolean).length;
      if(!home.pets.length){
        const el=document.createElement('div');
        el.innerHTML='<div class="body"></div>';
        home.fl.appendChild(el);
        home.pets.push({el,id:'mockVisitor'});
      }
      const checkShop=begin(home.pets[0]);
      closeCenter();
      return {mansion,house,shop:checkShop(),staff,detached:shopEls.filter(e=>e&&!e.isConnected).length};
    });
    await pg.waitForTimeout(1500);
    console.log(result,errors);
    assert(result.staff>0);
    assert.deepEqual(errors,[]);
    if(!ref){
      for(const k of ['mansion','house','shop'])assert.deepEqual(result[k],[false,false]);
      assert.equal(result.detached,0);
    }
  }finally{await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
