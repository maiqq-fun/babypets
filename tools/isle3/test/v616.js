// v6.16 截圖（源泉圓體、排行榜）：node tools/isle3/test/v616.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:2,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}};
  await pg.waitForTimeout(3500);await cl();await pg.evaluate(()=>openHome(DB.me.houseId));await pg.waitForTimeout(2500);await cl();await pg.screenshot({path:out+'/a_home.png'});
  await pg.evaluate(()=>{const ns=['麻阿喜','ㄚ勇','婕','筑寶貝','惠','麥麥','張皮炎'],vs=[4779,2072,1633,1603,345,155,110];
    DB.players=(DB.players||[]).concat(ns.map((n,i)=>({id:'r'+i,nick:n})));const me=DB.me.id;
    DB.rank={ends:Date.now()+1.7*86400e3,s:{coin:ns.map((n,i)=>({id:i===0?me:'r'+i,v:vs[i]}))},last:null};rankSheet('coin')});
  await pg.waitForTimeout(900);await pg.screenshot({path:out+'/b_rank.png'});
  await pg.evaluate(()=>{$('#sheet').scrollTop=600});await pg.waitForTimeout(300);await pg.screenshot({path:out+'/c_rank2.png'});
  await br.close()})();
