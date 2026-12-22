// v9.87 公園講話太長要分行、不超出畫面：node tools/mhtest/parksay.js <輸出資料夾>
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp',{br,pg}=await H({dpr:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));await H.ready(pg);
const id=await pg.evaluate(()=>DB.houses.find(h=>isParkH(h)).id);await pg.evaluate(id=>openHome(id),id);await pg.waitForTimeout(1500);
for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(200)}
await pg.evaluate(()=>parkOpen());await pg.waitForTimeout(2500);
const T='釣伯：剛剛去野餐，草帽好像忘了拿…可以幫我找找嗎？可能在野餐籃、落葉堆、花叢那邊';
for(const [n,f] of [['中間',.5],['左邊',.04],['右邊',.96]]){await pg.evaluate(([T,f])=>{document.querySelectorAll('#pk2 .say').forEach(x=>x.remove());const e=[...document.querySelectorAll('#pk2 .pk2gst')].filter(x=>x.offsetWidth)[0],I=e.offsetParent;e.style.transition='none';
  const R=I.getBoundingClientRect();e.style.left=(innerWidth*f-R.left)/R.width*100+'%';e.style.top=(innerHeight*.5-R.top)/R.height*100+'%';sayOn(e,T)},[T,f]);await pg.waitForTimeout(450);console.log(n,JSON.stringify(await pg.evaluate(()=>{const b=document.querySelector('#pk2 .say'),r=b.getBoundingClientRect();return {左:Math.round(r.left),右:Math.round(r.right),畫面寬:innerWidth,行數:Math.round((r.height-13)/parseFloat(getComputedStyle(b).lineHeight)),沒超出:r.left>=0&&r.right<=innerWidth}})));await pg.screenshot({path:o+'/say_'+n+'.png',clip:{x:0,y:130,width:390,height:390}})}
console.log('短的',await pg.evaluate(()=>{const e=document.querySelector('#pk2 .pk2gst');sayOn(e,'坐一下休息～');return e.querySelector('.say').offsetHeight}));
console.log(errs.join('\n')||'0 錯誤');await br.close()})().catch(e=>{console.error(e);process.exit(1)});
