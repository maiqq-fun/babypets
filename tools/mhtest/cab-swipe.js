// v9.96：展示間滑動時碰到展示櫃不會跳出來；真的點一下還是會打開（用真的觸控手勢測）
const H=require('./h.js');
(async()=>{const {br,pg,ctx}=await H();await H.ready(pg);const cdp=await ctx.newCDPSession(pg);
  await pg.evaluate(()=>document.querySelector('#mhPad [data-d=u]').click());await pg.waitForTimeout(700);
  await pg.evaluate(()=>{const v=document.querySelector('#mhview'),b=MH._M().F[1].it.find(t=>t.i==='c1').el.getBoundingClientRect();v.scrollLeft+=b.left+b.width/2-195});await pg.waitForTimeout(700);
  const pos=()=>pg.evaluate(()=>{const b=MH._M().F[1].it.find(t=>t.i==='c1').el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;return {x,y,sl:document.querySelector('#mhview').scrollLeft,hit:!!document.elementFromPoint(x,y).closest('.it')}});
  const open=()=>pg.evaluate(()=>!!document.querySelector('#sheet .cabbig')&&document.querySelector('#sheet .cabbig').getBoundingClientRect().width>0);
  const T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
  const a=await pos();await T('touchStart',a.x,a.y);await pg.waitForTimeout(60);const down=await open();
  for(let i=1;i<=8;i++){await T('touchMove',a.x-i*12,a.y);await pg.waitForTimeout(16)}await T('touchEnd');await pg.waitForTimeout(700);
  const b=await pos(),swipe=await open();
  await pg.touchscreen.tap(b.x,b.y);await pg.waitForTimeout(700);const tap=await open();
  const ok=a.hit&&b.hit&&a.sl!==b.sl&&!down&&!swipe&&tap;console.log(ok?'OK':'FAIL',JSON.stringify({a,b,down,swipe,tap}));await br.close();process.exit(ok?0:1)})();
