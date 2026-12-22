// v9.82：公園商店鈕、撿垃圾框透明、幸運草叢數、店面右側選單沒有收合、旅客委託結合公園（蘑菇、失物招領、四葉草）
// 用法：node tools/mhtest/v982.js [截圖資料夾]
const H=require('./h.js');(async()=>{const out=process.argv[2];const {br,pg}=await H({dpr:out?2:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a),shot=n=>out&&pg.screenshot({path:out+'/'+n+'.png'});let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
await H.ready(pg);
// 委託：蘑菇
await E(()=>{const D=qD();D.L=[];const mk=(q,g)=>D.L.push(Object.assign(q,{scene:0,id:'t'+g,g:RG[g].i,src:'b',st:0,at:Date.now()}));
  mk({t:'want',pk:'mush',mode:'mush',m:{red:2,white:1},rw:300},0);mk({t:'pklo',pk:'lo',k:'lo_5',rw:200},1);mk({t:'want',pk:'four',mode:'four',need:[['pk_four',1]],rw:3000},2);D.bids=D.L.map(x=>x.id);save();DB.game.pkb={at:0,m:{}};questBoard()});await W(500);await shot('board');
ok(await E(()=>document.querySelectorAll('#sheet .qrow').length===3),'委託板三種公園委託都畫得出來');
await E(()=>qCard(qD().L[0]));await W(300);await shot('card');ok(await E(()=>!!$('#qPkGo')&&!!$('#qquit')),'委託卡有「去毛毛公園」「放棄」');
await E(()=>{questTalk(RG[0],'visit',null)});await W(200);ok(await E(()=>$('#qgv').disabled),'菇不夠不能交');
await E(()=>{DB.game.pkb={at:Date.now(),m:{red:3,white:1}};window.C0=DB.game.coins;questTalk(RG[0],'visit',null);$('#qgv').click()});await W(900);
ok(await E(()=>DB.game.coins-C0===300&&DB.game.pkb.m.red===1&&!DB.game.pkb.m.white&&qD().L.filter(q=>q.id==='t0').length===0),'交蘑菇：扣 3 朵、拿謝禮');
// 去公園
await E(()=>{qCard(qD().L.find(q=>q.pk==='lo'));$('#qPkGo').click()});await W(3500);
ok(await E(()=>PK2.on()&&!home),'按鈕直接到公園');
await E(()=>{PK2.bagPush({k:'can',n:'鋁罐',t:'rec'});PK2.bagPush({k:'peel',n:'香蕉皮',t:'gen'})});for(let i=0;i<4;i++){await E(()=>closeModal());await W(400)}await shot('park');
await E(()=>document.querySelector('#pk2 [data-a="shop"]').click());await W(700);
ok(await E(()=>{const r=$('#sheet').getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !$('#modal').classList.contains('hidden')&&$('#sheet').contains(e)}),'公園點商店：商店開在最上面');await shot('shop');await E(()=>closeModal());
// 失物招領
await E(()=>PKP.lostView(null));await W(1200);await shot('lost');
ok(await E(()=>$('#pklost .plq')?.textContent)==='Lily：你什麼東西遺失了呢？','Lily 只問、不講要找什麼');ok(await E(()=>{const q=qD().L.find(q=>q.pk==='lo'),t=qText(q);return /不見/.test(t)&&!/Lily|招領|服務處/.test(t)&&/角落.*服務處/.test(qState(q))}),'委託板：只說不見了，提示角落或服務處：'+await E(()=>qText(qD().L.find(q=>q.pk==='lo'))));
await E(()=>[...document.querySelectorAll('#pklost .plo')].find(e=>e.querySelector('img').src.includes('lo_5.webp')).click());await W(300);
ok(await E(()=>qD().L.find(q=>q.pk==='lo').st===1&&![...document.querySelectorAll('#pklost .plo')].some(e=>e.querySelector('img').src.includes('lo_5.webp'))),'點到就拿走');
await E(()=>document.querySelector('#pklost [data-x]').click());await E(()=>{window.C0=DB.game.coins;questTalk(RG[1],'park',null)});await W(900);ok(await E(()=>DB.game.coins-C0===200),'還給旅客拿謝禮：'+await E(()=>$('#sheet').innerText.slice(0,60).replace(/\n/g,' ')));await E(()=>closeModal());
// 幸運草地
await E(()=>{DB.game.pkc={};document.querySelector('#pk2').dispatchEvent(new Event('x'))});
await E(()=>new Promise(r=>{if(window.PK2DIG)return r(PK2DIG.open('clover'));const s=document.createElement('script');s.src='js/park2-dig.js?v=982';s.onload=()=>{PK2DIG.open('clover');r()};document.body.appendChild(s)}));await W(1200);
const tip=()=>E(()=>document.querySelector('#pk2d .dtip').textContent),flip=i=>E(i=>{const e=document.querySelectorAll('#pk2d .dcv')[i];const o={clientX:200,clientY:300};e.onpointerdown(o);e.onpointerup({clientX:260,clientY:300})},i);
const t0=await tip();await flip(0);const t1=await tip();for(let i=1;i<12;i++)await flip(i);const t2=await tip();ok(/12 叢/.test(t0)&&/11 叢/.test(t1)&&/都翻過了/.test(t2),[t0,t1,t2].join(' → '));await shot('clover');await E(()=>PK2DIG.close());
// 四葉草
await E(()=>{bagAdd('pk_four',1);window.C0=DB.game.coins;window.F0=bag().pk_four;questTalk(RG[2],'park',null);$('#qgv').click()});await W(900);ok(await E(()=>DB.game.coins-C0===3000&&(bag().pk_four||0)===F0-1),'交四葉草拿 3000');await E(()=>{closeModal();PK2.close()});
// 新委託抽得到、文字都正常
const s=await E(()=>{const C={},B=[];for(let i=0;i<400;i++){qD().L=[];const q=qNew('b',RG[3].i);if(!q)continue;C[q.pk||q.t]=(C[q.pk||q.t]||0)+1;const t=qText(q)+qState(q)+qPic(q);if(/undefined|NaN|null/.test(t))B.push(t)}qD().L=[];save();return {C,B}});ok(s.C.mush&&s.C.lo&&s.C.four&&!s.B.length,'抽 400 次 '+JSON.stringify(s));
// 店面右側選單：就算之前收起來過也一直開著
await E(()=>localStorage.setItem('mhd_ft','1'));
for(const [n,f] of [['毛二街','openShop2()'],['玩個毛','openArcade()']].concat(await E(()=>['center','pshop','deco'].filter(k=>FACS[k])).then(L=>L.map(k=>[k,k==='center'?'openCenter()':k==='deco'?'decoStore()':'openShopScene("pet")'])))){
  const r=await E(f=>{try{(0,eval)(f)}catch(e){return e.message}},f);await W(1200);
  const q=await E(()=>{const c=$('#ctools');return c&&{n:[...c.querySelectorAll('.act')].filter(b=>b.offsetHeight>0).length,all:c.querySelectorAll('.act').length,tog:!!c.querySelector('.ftog')}});ok(q&&q.n===q.all&&q.n>0&&!q.tog,n+' 右側選單 '+JSON.stringify(q)+(r&&r.length?r:''));if(n==='毛二街')await shot('shop2');
  await E(()=>{const a=$('#arcv .chead button');if(a)a.click();if($('#centerv'))closeCenter()});await W(300)}
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join('|'));await br.close();process.exit(bad?1:0)})();
