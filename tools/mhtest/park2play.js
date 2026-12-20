// 第 10 批公園玩法：草地設施翻找、Lily 收失物＋失物招領處、測試寶箱、找幸運草旅客、幸運草地翻 12 叢、蘑菇林採菇進籃子、菜叔麻煩任務、進別人家只抓一家：node tools/mhtest/park2play.js <輸出資料夾>
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {B,br,pg}=await H({dpr:1});const errs=[],acts=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('response',r=>{if(r.status()>=400&&/assets|js\//.test(r.url()))errs.push('缺 '+r.url())});
pg.on('request',r=>{if(r.url().includes('script.google.com'))try{acts.push(JSON.parse(r.postData()).action)}catch(e){}});
await pg.evaluate(()=>localStorage.setItem('mhd_admin','x'));await H.ready(pg);
// 進別人家：只叫 getHome
const other=await pg.evaluate(()=>DB.houses.find(h=>h.id!=='h1'&&!isParkH(h)&&!h.npc&&h.id!==SHOP_ID).id);acts.length=0;await pg.evaluate(id=>openHome(id),other);await pg.waitForTimeout(1500);console.log('進別人家叫了',acts.join(','));
const id=await pg.evaluate(()=>DB.houses.find(h=>isParkH(h)).id);await pg.evaluate(id=>openHome(id),id);await pg.waitForTimeout(2500);
for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}
await pg.evaluate(()=>document.querySelector('#pk2b').click());await pg.waitForTimeout(3000);
const go=(x,y)=>pg.evaluate(([x,y])=>{const S=document.querySelector('#pk2 .pk2v'),z=S.querySelector('.pk2i').offsetWidth/1160;S.scrollLeft=x*z-S.clientWidth/2;S.scrollTop=y*z-S.clientHeight/2},[x,y]);
await go(650,1050);await pg.waitForTimeout(800);await pg.screenshot({path:o+'/p_lawn.png'});
console.log('坐著的旅客',await pg.evaluate(()=>[...document.querySelectorAll('.pk2gst img')].filter(i=>/sitc/.test(i.src)).length));
// 翻找：落葉堆、野餐籃、花圃各點幾次
for(const k of ['lw_s15','lw_s6','lw_b3','lw_b5','lw_s11','lw_b0'])for(let n=0;n<2;n++){await pg.evaluate(k=>document.querySelector('#pk2 .pk2o.'+k).click(),k);await pg.waitForTimeout(150)}
console.log('框裡',await pg.evaluate(()=>[...document.querySelectorAll('.pk2bag img')].map(i=>i.alt).join(',')));
// 失物交給 Lily
await pg.evaluate(()=>PK2.bagPush({k:'lo_4',n:'眼鏡',t:'lost',img:PKP.lostImg('lo_4')}));await go(300,350);await pg.waitForTimeout(500);
await pg.evaluate(()=>document.querySelector('#pk2 .pk2o.office').click());await pg.waitForTimeout(400);await pg.screenshot({path:o+'/p_lily.png'});
await H.btn(pg,'#pk2 .pk2m button','交給');await pg.waitForTimeout(2000);console.log('失物招領處',JSON.stringify(B.STORE.meta&&B.STORE.meta.pk2lost&&B.STORE.meta.pk2lost.list||'?').slice(0,120));
await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.evaluate(()=>PKP.lostView());await pg.waitForTimeout(800);await pg.screenshot({path:o+'/p_lost.png'});await pg.evaluate(()=>document.querySelector('#pklost [data-x]').click());
// 測試寶箱＋鑰匙
await pg.evaluate(()=>{bagAdd('pk_key',1);bagAdd('pk_four',1);document.querySelector('#pk2 [data-a="test"]').click()});await pg.waitForTimeout(800);
const cs=await pg.evaluate(()=>{const e=document.querySelector('#pk2 .pk2dyn.pk2o');return e&&e.style.left+','+e.style.top});console.log('寶箱位置',cs);
await pg.evaluate(()=>document.querySelector('#pk2 .pk2dyn.pk2o').click());await pg.waitForTimeout(600);
await go(700,300);await pg.waitForTimeout(400);await pg.evaluate(()=>document.querySelector('#pk2 .pk2pet.pk2dyn').click());await pg.waitForTimeout(600);await pg.screenshot({path:o+'/p_cg.png'});
await pg.evaluate(()=>document.querySelector('#sheet [data-cg="coin"]').click());await pg.waitForTimeout(400);console.log('四葉草剩（要 1 片）',await pg.evaluate(()=>bag().pk_four||0));
// 正式寶箱（後端）
console.log('pkState',JSON.stringify(B.__api(JSON.stringify({action:'pkState'}))).slice(0,200));
// 幸運草地：翻 12 叢
await pg.evaluate(()=>{DB.game.pkc={};document.querySelector('#pk2 .pk2o.clover_tr').click()});await pg.waitForTimeout(1800);
const cv=await pg.evaluate(()=>[...document.querySelectorAll('#pk2d .dcv')].map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));console.log('草叢',cv.length);
for(const [x,y] of cv){await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x+50,y+10,{steps:3});await pg.mouse.up();await pg.waitForTimeout(120)}
await pg.waitForTimeout(500);await pg.screenshot({path:o+'/p_clover.png'});console.log('翻到',await pg.evaluate(()=>[...document.querySelectorAll('#pk2d .dit')].map(e=>e.src.split('/').pop()).join(',')),'翻過',await pg.evaluate(()=>Object.keys(DB.game.pkc).length));
await pg.evaluate(()=>document.querySelector('#pk2d [data-a="x"]').click());
// 蘑菇林
await pg.evaluate(()=>document.querySelector('#pk2 .pk2o.mush').click());await pg.waitForTimeout(1800);await pg.screenshot({path:o+'/p_mush.png'});
const mu=await pg.evaluate(()=>[...document.querySelectorAll('#pk2d .dit')].filter(e=>/mu_(i[0-4]|j[0-5])/.test(e.src)).length);console.log('菇',mu);
for(let n=0;n<4;n++)await pg.evaluate(()=>{const e=[...document.querySelectorAll('#pk2d .dit')].find(e=>/mu_(i[0-4]|j[0-5])/.test(e.src)&&!e.classList.contains('gone'));e&&e.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}))});
await pg.waitForTimeout(500);await pg.evaluate(()=>document.querySelector('#pk2d .dbk').click());await pg.waitForTimeout(300);await pg.screenshot({path:o+'/p_basket.png'});console.log('籃子',JSON.stringify(await pg.evaluate(()=>DB.game.pkb)));
await pg.evaluate(()=>document.querySelector('#pk2d [data-a="x"]').click());
// 菜叔麻煩任務（找這週的麻煩日，改時間）
const hd=await pg.evaluate(()=>{for(let i=0;i<7;i++){const d=new Date(Date.now()+8*36e5+i*864e5).toISOString().slice(0,10);if(PKP.hardDay(d))return i}return -1});console.log('麻煩日在幾天後',hd);
if(hd>=0){await pg.evaluate(hd=>{const n=Date.now;Date.now=()=>n()+hd*864e5;vegSheet('quest')},hd);await pg.waitForTimeout(500);await pg.screenshot({path:o+'/p_vq2.png'})}
console.log(errs.join('\n')||'0 錯誤');await br.close()})();
