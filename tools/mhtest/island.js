const harness=require('./h.js');
const assert=require('node:assert/strict');
(async()=>{
  const {pg,br}=await harness({pre(S){delete S.houses.h1.mh;S.houses.h1.style=1}});
  try {
    const errors=[];
    pg.on('pageerror',e=>errors.push(e.message));
    await harness.ready(pg);
    const state=await pg.evaluate(()=>{
      if(MH.cur||home.id!=='h1') throw Error('ordinary home missing');
      const r=home.pets[0];
      if(!r) throw Error('missing pet');
      const toy={};
      hTpBegin(r,toy,null,10);
      document.querySelector('#back').click();
      i5Open();
      return [!!toy._tp,defHead('狗'),roomImg('unknown'),accImg('astro')];
    });
    await pg.waitForFunction(()=>window.I5); await pg.evaluate(()=>{if(!I5.on())I5.open()});
    await pg.waitForSelector('.i5w',{state:'attached'});
    const zoom=await pg.evaluate(()=>{
      const w=document.querySelector('.i5w');
      const before=I5._s();
      document.querySelector('.i5zi').click();
      w.scrollLeft=100;
      const result=[before,I5._s(),w.scrollLeft];
      function pointer(type,pointerId,clientX){
        w.dispatchEvent(new PointerEvent(type,{pointerId,clientX,clientY:100,bubbles:true}));
      }
      pointer('pointerdown',1,50);
      pointer('pointerdown',2,150);
      pointer('pointermove',2,170);
      I5.close();
      return result;
    });
    await pg.waitForTimeout(400);
    console.log(state,zoom,errors);
    assert.deepEqual(errors,[]);
    assert.deepEqual(state,[false,'assets/pet/pet_head_dog.webp','assets/room/room_basic1.webp','assets/acc/astro.webp']);
    assert(zoom[1]>zoom[0]&&zoom[2]===100);
  } finally {await br.close()}
})().catch(e=>{console.error(e);process.exit(1)});
