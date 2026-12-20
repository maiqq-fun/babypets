// 一般宅二樓民宿：點毛孩可以做「餵零食」任務：node tools/mhtest/f2feed.js
const H=require('./h.js');(async()=>{const {br,pg}=await H({pre:S=>{const h=Object.values(S.houses).find(h=>h.id!=='h1'&&!h.mh);h.floor2=1;h.room2='basic1';h.toys2=[];global.HID=h.id}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.waitForTimeout(2000);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
const r=await pg.evaluate(async hid=>{let p=DB.pets.find(p=>p.houseId===hid);if(!p){p={id:'tp9',houseId:hid,name:'咪咪',species:'貓'};DB.pets.push(p)}p.sleepAt=0;
  window.up2=()=>true;openHome(hid);await new Promise(r=>setTimeout(r,1500));try{closeModal()}catch(e){}
  const item=Object.keys(ITEMS).find(k=>ITEMS[k].kind==='treat'&&!ITEMS[k].off);DB.game.bag[item]=2;
  
  openFloor2(hid);await new Promise(r=>setTimeout(r,800));
  const w=[...document.querySelectorAll('#f2v .walker')].find(e=>e.textContent.includes(p.name));if(!w)return 'no walker';DB.game.bag[item]=2;qD().L.push({id:'qq1',t:'feed',hid,pid:p.id,item,bought:true,rw:10,g:GUESTS.findIndex(x=>x&&x.r&&!x.off)});qD().L.push({id:'qq2',t:'visit',hid,pid:p.id,rw:10,g:GUESTS.findIndex(x=>x&&x.r&&!x.off)});w.click();await new Promise(r=>setTimeout(r,500));
  const m=document.querySelector('#sheet [data-t]');if(!m)return 'no picker: '+JSON.stringify({me:!!DB.me,q:qD().L.filter(x=>x.t==='feed').map(x=>[x.hid,x.pid,x.st]),hid,pid:p.id,say:w.textContent,tm:treatsToday(p),html:document.body.innerHTML.match(/給 [^<]*零食/)});m.click();await new Promise(r=>setTimeout(r,1500));
  const q=qD().L.find(x=>x.id==='qq1');return 'feed quest st='+(q?q.st:'gone/done')+' home='+(home&&home.id===hid)},global.HID);
console.log(r);console.log(errs.join('\n')||'0 錯誤');await br.close()})();
