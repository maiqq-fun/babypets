// v10.11：星寶活動拔掉後，小島／背包／別人家／豪宅／後台都正常、沒有缺圖；擁有的「星星探險屋」和徽章圖還在
// 用法：node tools/mhtest/star1011.js
const H=require('./h.js');(async()=>{const {B,br,pg}=await H({dpr:1,pre:S=>{const n=Date.now();S.meta=S.meta||{};S.meta.star={id:'star',start:n-1e6,end:n+9e8}}});
const errs=[],miss=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('response',r=>{if(r.status()===404)miss.push(r.url())});let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
await H.ready(pg);
const r=await pg.evaluate(async()=>{const w=ms=>new Promise(z=>setTimeout(z,ms)),o={};await sync(true);updOnline();o.btn=!!document.querySelector('#sbbtn');
  shopSheet('bag');await w(500);o.bag=document.querySelector('#sheet').innerText.length>20;o.sbbag=!!document.querySelector('.sbbag');
  const g=DB.game.bag;DB.game.bag={};shopSheet('bag');await w(300);o.empty=/背包是空的/.test(document.querySelector('#sheet').innerText);DB.game.bag=g;closeModal();
  const h=DB.houses.find(x=>x.id!==myHouse().id&&!isSpecialH(x)&&!isMH(x));o.other=!!h;if(h){openHome(h.id);await w(1200);o.floor=document.querySelector('#floor').children.length}
  document.querySelector('#back').click();await w(1500);o.isle=!!document.querySelector('#isle5v');o.room=roomImg('starhouse');
  localStorage.setItem('mhd_admin','x');await adminSheet();await w(600);o.adm=document.querySelector('#admsh').innerText.length;return o});
ok(!r.btn,'活動就算後端是開的，小島也沒有星寶鈕');ok(r.bag&&!r.sbbag,'背包正常、沒有星寶');ok(r.empty,'空背包字正常');ok(!r.other||r.floor>0,'別人家正常 '+r.floor);ok(r.isle,'小島正常');ok(r.adm>200,'後台打得開');
ok(require('fs').existsSync(__dirname+'/../../'+r.room.split('?')[0]),'星星探險屋的圖還在 '+r.room);ok(!miss.length,'缺圖 '+[...new Set(miss)].slice(0,5));ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join('|'));
const hid=await pg.evaluate(()=>['#bar','#imap','#me','#cami','#sweep','#notebook','#back','.foot'].map(s=>{const e=document.querySelector(s);return s+':'+(e?getComputedStyle(e).display+(e.closest('.hidden')?'(hidden)':''):'無')}).join(' '));console.log('i',hid);
await br.close();process.exit(bad?1:0)})();
