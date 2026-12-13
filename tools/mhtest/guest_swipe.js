// v6.43：別人家的豪宅，房間滑到最右邊再左滑 → 回小島（會按 #back）
const H=require('./h.js');
(async()=>{const {br,pg,B}=await H({pre:S=>{const h1=S.houses.h1;S.houses.h2.mh=JSON.parse(JSON.stringify(h1.mh));S.houses.h2.mi0=[];S.houses.h2.mi1=[];S.houses.h2.mh.st=1001;}});
  await H.ready(pg);
  await pg.evaluate(()=>openHome('h2'));await pg.waitForTimeout(2500);
  const st=await pg.evaluate(()=>({mhv:!!document.querySelector('#mhv'),homeHid:typeof home!=='undefined'&&home?home.id:null}));
  await pg.evaluate(()=>{const v=document.querySelector('#mhview');v.scrollLeft=v.scrollWidth});await pg.waitForTimeout(300);
  const swipe=(dx)=>pg.evaluate(dx=>{const v=document.querySelector('#mhview');const r=v.getBoundingClientRect();const x=r.left+r.width*0.8,y=r.top+r.height/2;
    const T=(type,xx)=>new TouchEvent(type,{bubbles:true,cancelable:true,touches:type==='touchend'?[]:[new Touch({identifier:1,target:v,clientX:xx,clientY:y})],changedTouches:[new Touch({identifier:1,target:v,clientX:xx,clientY:y})]});
    v.dispatchEvent(T('touchstart',x));v.dispatchEvent(T('touchend',x+dx));},dx);
  await swipe(-150);await pg.waitForTimeout(1200);
  const after=await pg.evaluate(()=>({homeGone:!document.querySelector('#mhv'),home:typeof home!=='undefined'?!!home:null}));
  console.log(JSON.stringify({st,after}));await br.close()})();
