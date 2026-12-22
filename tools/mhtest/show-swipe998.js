// v9.98：展示間裡的相框、照片、玩具，和任何地方的佈告欄：滑動時碰到不會反應，放開、真的點一下才會（用真的觸控手勢測）
// 用法：node tools/mhtest/show-swipe998.js
const H=require('./h.js');
(async()=>{let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
  const {br,pg,ctx}=await H({pre:S=>{const h=S.houses.h1;h.mi1=[{i:'p1',k:'pf_01',x:1500,y:1000,ph:'https://t/assets/icon/coin.webp'},{i:'d1',k:'duck',x:2000,y:1050},{i:'s1',k:'sf2_03',x:2300,y:1050}]}});
  await H.ready(pg);const cdp=await ctx.newCDPSession(pg),W=t=>pg.waitForTimeout(t);
  const T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
  await pg.evaluate(()=>{window.HIT=[];const o=window.sfx;window.sfx=k=>{if(k!=='tap')HIT.push('sfx:'+k);return o&&o(k)};const t=window.toyPlay;window.toyPlay=(...a)=>{HIT.push('play:'+a[1]);return t(...a)}});
  const run=async(fl,i,nm)=>{
    await pg.evaluate(([fl,i])=>{const v=document.querySelector('#mhview'),b=MH._M().F[fl].it.find(t=>t.i===i).el.getBoundingClientRect();v.scrollLeft+=b.left+b.width/2-195},[fl,i]);await W(500);
    const pos=()=>pg.evaluate(([fl,i])=>{const b=MH._M().F[fl].it.find(t=>t.i===i).el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height*(i==='nb1'?.06:.5);return {x,y,sl:document.querySelector('#mhview').scrollLeft,hit:!!(document.elementFromPoint(x,y)||{closest(){}}).closest('.it')}},[fl,i]);
    const st=()=>pg.evaluate(()=>{const m=document.querySelector('#modal'),s=document.querySelector('#sheet');return {n:HIT.length,open:!!(s&&s.offsetParent&&s.getBoundingClientRect().height>0&&s.textContent.trim())}});
    await pg.evaluate(()=>{HIT.length=0});const a=await pos(),s0=await st();
    await T('touchStart',a.x,a.y);await W(60);const d=await st();for(let k=1;k<=8;k++){await T('touchMove',a.x-k*12,a.y);await W(16)}await T('touchEnd');await W(700);
    const s=await st(),b=await pos();ok(a.hit&&a.sl!==b.sl&&!d.n&&!s.n&&s.open===s0.open,nm+'：滑動時沒有反應 '+JSON.stringify({滑了:b.sl-a.sl,a,d,s}));
    await pg.touchscreen.tap(b.x,b.y);await W(700);const t=await st();ok(b.hit&&(t.n>0||t.open),nm+'：點一下有反應 '+JSON.stringify(t));
    await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(300)};
  await pg.evaluate(()=>document.querySelector('#mhPad [data-d=u]').click());await W(700);
  await run(1,'p1','照片');await run(1,'d1','小鴨');await run(1,'s1','沙發');
  await pg.tap('#mhPad [data-d=d]');await W(700);await run(0,'nb1','佈告欄');
  await br.close();process.exit(bad?1:0)})();
