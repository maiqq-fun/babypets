// 點左邊毛孩頭像幾次後是否變卡（島主 v6.40 回報）：量 listeners／nodes／主執行緒
const H=require('./h.js');
(async()=>{const {br,pg}=await H({pre:S=>{const P=S.pets,b=P.pet1;for(let i=2;i<=5;i++)P['pet'+i]=Object.assign({},b,{id:'pet'+i,name:'貓'+i});for(const k in P)if(P[k].houseId==='h1')P[k].sleepAt=Date.now()-3600e3}});await H.ready(pg);
  for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
  const cdp=await pg.context().newCDPSession(pg);await cdp.send('Performance.enable');
  const m=async()=>{const a=(await cdp.send('Performance.getMetrics')).metrics;const g=n=>a.find(x=>x.name===n).value;return [g('TaskDuration'),g('Nodes'),g('JSEventListeners')]};
  const meas=async lbl=>{const a=await m();await pg.waitForTimeout(3000);const b=await m();console.log(lbl,'busy%',((b[0]-a[0])/3*100).toFixed(1),'nodes',b[1],'listeners',b[2])};
  await meas('start');console.log('heads',await pg.evaluate(()=>document.querySelectorAll('#mhHeads button[data-p]').length));
  for(let r=0;r<4;r++){for(let i=0;i<10;i++){await pg.evaluate(i=>{const b=document.querySelectorAll('#mhHeads button[data-p]');if(b.length)b[i%b.length].click()},i);await pg.waitForTimeout(250)}await meas('after '+(r+1)*10);}
  await pg.screenshot({path:process.argv[2]||'/tmp/heads.png'});await br.close()})();
