// v8.48：滑動後放開不算點毛孩（不會摸摸頭拿金幣）；真的點一下還是會摸
const H=require('./h.js');
(async()=>{const {br,pg}=await H({pre:S=>{const h1=S.houses.h1;S.houses.h2.mh=JSON.parse(JSON.stringify(h1.mh));S.houses.h2.mi0=[];S.houses.h2.mi1=[]}});
  await H.ready(pg);await pg.evaluate(()=>openHome('h2'));await pg.waitForTimeout(3000);
  const r=await pg.evaluate(async()=>{const el=(document.querySelector('#mhv .mpet:not(.zz)')||(()=>{const p=MH._M().pets[0];p.sleep=0;p.el.classList.remove('zz','bd','bk');return p.el})());if(!el)return 'no pet';const v=document.querySelector('#mhview'),g=DB.game;
    const b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;const c0=g.coins;
    el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:x,clientY:y}));v.scrollLeft+=120;await new Promise(z=>setTimeout(z,50));
    el.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:x-120,clientY:y}));await new Promise(z=>setTimeout(z,300));const c1=g.coins,m1=!!document.querySelector('.mpmenu');document.querySelectorAll('.mpmenu').forEach(m=>m.remove());
    el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:x,clientY:y}));el.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:x,clientY:y}));await new Promise(z=>setTimeout(z,300));
    return {swipeMenu:m1,swipe:c1-c0,tap:g.coins-c1,menu:!!document.querySelector('.mpmenu')}});
  console.log(JSON.stringify(r));await br.close()})();
