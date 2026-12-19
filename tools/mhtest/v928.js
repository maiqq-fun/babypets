// v9.28 截圖：我的、毛孩卡、小島回家鈕、盲盒型錄、新玩家流程、一般家擴建頁
const H=require('./h.js');const O=process.env.OUT||'.';const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 // 1. 有豪宅的玩家
 let {br,pg}=await H();await H.ready(pg);
 await pg.evaluate(()=>{closeModal();openHome('h1')});await W(2500);
 for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(300)}
 const pr=await pg.evaluate(()=>{const e=[...document.querySelectorAll('#mhv .mpet')].map(e=>e.getBoundingClientRect()).find(r=>r.width&&r.top>60&&r.bottom<innerHeight-60);return e&&{x:e.x+e.width/2,y:e.y+e.height*.6}});
 if(pr)await pg.mouse.click(pr.x,pr.y);const ok=!!pr;
 console.log('pet',ok);await W(800);await pg.screenshot({path:O+'/a_petmenu_mh.png'});
 await pg.evaluate(()=>{document.querySelectorAll('.mpmenu,.petmenu').forEach(m=>m.remove());$('#back').click()});await W(2000);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(300)}
 await pg.screenshot({path:O+'/b_island.png'});
 console.log('isHome',await pg.evaluate(()=>{const b=$('#isHome');if(!b)return null;const r=b.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)+' top:'+(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('#isHome')?'yes':'no')}));
 await pg.evaluate(()=>missionsSheet());await W(800);await pg.screenshot({path:O+'/c_me.png'});
 await pg.evaluate(()=>{closeModal();bbCatalog()});await W(800);await pg.screenshot({path:O+'/d_bbcat.png'});
 await pg.evaluate(()=>{closeModal();$('#isHome').click()});await W(2500);console.log('home after tap',await pg.evaluate(()=>home&&home.id||($m&&$m('#mhv')?'mh':null)));
 await br.close();
 // 2. 一般家
 ({br,pg}=await H({pre:S=>{const h=S.houses.h1;h.style=2;delete h.mh}}));await H.ready(pg);
 for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(300)}
 await pg.evaluate(()=>openHome('h2'));await W(2500);for(let i=0;i<3;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(300)}
 const r=await pg.evaluate(()=>{const R=home.pets[0];const p=pet(R.id);petMenu(R,p);return 1});await W(700);
 await pg.screenshot({path:O+'/e_petmenu_home.png'});
 await pg.evaluate(()=>{document.querySelectorAll('.petmenu').forEach(m=>m.remove());openHome('h2')});await W(2500);
 console.log('gohome h2',await pg.evaluate(()=>{const r=$('#gohome').getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)}));
 await pg.evaluate(()=>{closeModal();centerExpand()});await W(900);await pg.screenshot({path:O+'/f_expand.png',fullPage:false});
 const hgt=await pg.evaluate(()=>{const m=document.querySelector('#modal .sheet,#modal .box,#modal>div');return m?m.scrollHeight:0});console.log('expand h',hgt);
 await br.close();
 // 3. 新玩家
 ({br,pg}=await H({beforeLoad:async pg=>{await pg.addInitScript(()=>{localStorage.removeItem('maohenduo_online_v1');localStorage.removeItem('mhd_hg')})}}));
 await W(4000);await pg.screenshot({path:O+'/g1_first.png'});
 await pg.evaluate(()=>{const b=$('#hgok')||$('#hglater');if(b)b.click()});await W(900);await pg.screenshot({path:O+'/g2_welcome.png'});
 await pg.evaluate(()=>$('#oabout').click());await W(800);await pg.screenshot({path:O+'/g3_about.png'});
 await pg.evaluate(()=>$('#iskip').click());await W(800);
 await pg.evaluate(()=>$('#ojoin').click());await W(800);await pg.screenshot({path:O+'/g4_join.png'});
 await br.close()})();
