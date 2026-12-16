// v8.21 測試：五個遊戲玩一段，看胖圓字（node tools/mhtest/pop.js <截圖資料夾> [手機寬]）
const H=require('./h.js'),OUT=process.argv[2]||'/tmp',VW=+process.argv[3]||393;
(async()=>{const errs=[],{br,pg}=await H({dpr:2,vp:{width:VW,height:793}});pg.on('pageerror',e=>errs.push(e.message));
const E=(f,a)=>pg.evaluate(f,a),W=t=>pg.waitForTimeout(t),shot=n=>pg.screenshot({path:`${OUT}/p_${n}_${VW}.png`});
const over=()=>E(()=>[...document.querySelectorAll('.arcov .pbhud span,.arcov .pbbtns button,.arcov .tmhud *,.arcov .tmbtns button,.arcov .pshsum *,.arcov .disp')].filter(e=>e.offsetWidth&&(e.scrollWidth>e.clientWidth+2&&e.clientWidth)).map(e=>e.className+':'+e.textContent));
const X=()=>E(()=>document.querySelector('.arcov .x').click());
await H.ready(pg);await E(()=>{window.dailyLogin=()=>{};window.dirtPop=()=>{};DB.game.coins=9000;try{closeModal()}catch(e){}document.querySelector('#back').click();openArcade();const st=document.createElement('style');st.textContent='.arcmach .hit{animation:none!important;opacity:1!important}.arcov .pshwin{animation:none!important}';document.head.appendChild(st)});await W(900);await E(()=>{try{closeModal()}catch(e){}});
// 打地鼠
await E(()=>{moleGame();document.querySelector('.aist').click()});await W(1500);await shot('count');await W(2600);
let d=0,hg=0;for(let i=0;i<160&&!(d&&hg);i++){const h=await E(()=>{const L=[...document.querySelectorAll('.mlh.up:not(.bonk)')],b=L.find(x=>x.classList.contains('hog'))||L[0];if(!b)return 0;const r=b.querySelector('img').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height*.45,h:b.classList.contains('hog')}});
 if(h){await pg.mouse.click(h.x,h.y);await W(90);if(h.h&&!hg){hg=1;await shot('mole_hog')}else if(!h.h&&await E(()=>!!document.querySelector('.hit.big'))&&!d){d=1;await shot('mole')}}await W(70)}console.log('打地鼠',d,hg,await over());await X();await W(500);
// 彈珠台
await E(()=>{try{closeModal()}catch(e){}pinballGame();document.querySelector('.aist').click()});await W(4600);for(let i=0;i<1;i++){const b=await (await pg.$('.pbp')).boundingBox();await pg.mouse.move(b.x+9,b.y+20);await pg.mouse.down();await W(1100);await pg.mouse.up()}
for(let i=0;i<5;i++){await W(330);await shot('pin'+i)}console.log('彈珠台',await over());await X();await W(500);
// 整貨王
await E(()=>{try{closeModal()}catch(e){}tmGame();document.querySelector('.aist').click()});await W(4700);await shot('tidy0');
await E(()=>{const P=document.querySelector('.tmfx'),f=(t,y,c,x)=>{const s=document.createElement('span');s.className='tmfl '+c;s.style.cssText=`top:${y}%;left:${x}%;animation:none`;s.innerHTML=popT(t);P.appendChild(s)};f('+120',60,'',24);f('+360',45,'big',70);f('COMBO ×4',30,'combo',50)});await W(400);await shot('tidy1');console.log('整貨王',await over());await X();await W(500);
// 推金幣
await E(()=>{try{closeModal()}catch(e){}arcG().psh=null;pusherGame();document.querySelector('.aist').click()});await W(1800);const c=await (await pg.$('.psh2 canvas')).boundingBox();let n=0;for(let i=0;i<26;i++){await pg.mouse.click(c.x+c.width*(.3+(i%5)*.1),c.y+c.height*.5);await W(330);if(i>6&&n<5&&i%4==0)await shot('push'+n++)}
await E(()=>arcFloat(document.querySelector('.psh2'),'錢袋 +666！',1));await W(150);await shot('push_bag');console.log('推金幣',await over());await X();await W(500);
// 舞池尋寶
await E(()=>{try{closeModal()}catch(e){}danceOpen()});await W(3200);await E(()=>document.querySelector('#dancev .aist').click());await W(700);await shot('dance_cd');await W(4200);
const fr=pg.frames().find(f=>f.url().includes('dance/'));await fr.evaluate(()=>{const st=document.createElement('style');st.textContent='.fx{animation:none!important}';document.head.appendChild(st)});await fr.evaluate(()=>{const S=__S().S,o=S.goals[0].o,{s,tx,ty}=__S();tap(o.x*s+tx,(o.y-o.h/2)*s+ty);});await W(250);await shot('dance');await fr.evaluate(()=>{fx(800,1400,'−3秒','bad');fx(700,1200,'+10秒','ok')});await W(200);await shot('dance2');
await fr.evaluate(()=>{const S=__S().S;S.t0-=1e6});await W(4500);await shot('dance_end');
console.log('錯誤',errs);await br.close();process.exit(0)})().catch(e=>{console.log('ERR',e.message);process.exit(1)})
