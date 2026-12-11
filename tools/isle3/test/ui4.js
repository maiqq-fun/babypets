// 其他彈窗截圖：node tools/isle3/test/ui4.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'.';
(async()=>{const {pg,br}=await H({dpr:1,vp:{width:375,height:740}});
  const cl=async()=>{for(let i=0;i<8;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(400)}};
  await pg.waitForTimeout(3500);await pg.evaluate(()=>{window.sync=()=>Promise.resolve();openHome(DB.me.houseId)});await pg.waitForTimeout(2000);await cl();
  const L=[['me',"$('#me').click()"],['bag','bagSheet()'],['mis','missionsSheet()'],['ci','checkinSheet()'],['trade',"tradeSheet('buy')"],['sell',"tradeSheet('sell')"],
    ['ppl','peopleSheet(DB.me.houseId)'],['cam','camSheet()'],['pin','pinSheet()'],['closet','closetSheet(DB.pets.find(q=>q.houseId===DB.me.houseId).id)'],['mail','mailAdminSheet()'],['want','wantSheet()']];
  for(const [n,c] of L){await cl();try{await pg.evaluate(c)}catch(e){console.log(n,e.message.slice(0,80))}await pg.waitForTimeout(1100);
    await pg.screenshot({path:out+'/'+n+'.png'});
    const tall=await pg.evaluate(()=>{const s=$('#sheet');return s&&s.scrollHeight>s.clientHeight+40});
    if(tall){await pg.evaluate(()=>{$('#sheet').scrollTop=9999});await pg.waitForTimeout(300);await pg.screenshot({path:out+'/'+n+'_b.png'})}}
  await br.close()})();
