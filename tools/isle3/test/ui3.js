// UI 基準三畫面截圖：node tools/isle3/test/ui3.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<8;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(500)}};
  await pg.waitForTimeout(3500);await pg.evaluate(()=>openHome(DB.me.houseId));await pg.waitForTimeout(2000);await cl();
  await pg.evaluate(()=>{window.sync=()=>Promise.resolve();const ns=['麻阿喜','ㄚ勇','婕','筑寶貝','惠','麥麥','張皮炎'],vs=[4779,2072,1633,1603,345,155,110];
    DB.players=(DB.players||[]).concat(ns.map((n,i)=>({id:'r'+i,nick:n})));const me=DB.me.id;
    DB.rank={ends:Date.now()+1.7*86400e3,s:{coin:ns.map((n,i)=>({id:i===0?me:'r'+i,v:vs[i]}))},last:null};rankSheet('coin')});
  await pg.waitForTimeout(900);await pg.screenshot({path:out+'/1_rank.png'});
  await pg.evaluate(()=>{$('#sheet').scrollTop=9999});await pg.waitForTimeout(300);await pg.screenshot({path:out+'/1_rank_b.png'});
  await pg.evaluate(()=>{closeModal();shopSheet('treat')});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/2_shop.png'});
  await pg.evaluate(()=>{closeModal();shopSheet('toy')});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/2_shop_toy.png'});
  await pg.evaluate(()=>{closeModal();sleepState=()=>({icon:'🌙',label:'晚安',until:Date.now()+3*3600e3});const p=DB.pets.find(q=>q.houseId===DB.me.houseId)||DB.pets[0];sleepMenu({guest:false},p)});
  await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/3_sleep.png'});
  await br.close()})();
