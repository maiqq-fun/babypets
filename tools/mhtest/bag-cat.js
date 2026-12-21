// 背包分類（v9.74）：塞各種東西進背包，截圖看分類和細項按鈕
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:2});await H.ready(pg);
  const r=await pg.evaluate(()=>{const g=DB.game.bag={};const by=f=>Object.keys(ITEMS).filter(id=>{try{return f(ITEMS[id],id)}catch(e){return 0}});
    const add=(A,n)=>A.slice(0,n).forEach((id,i)=>g[id]=1+i%3);
    add(by(it=>it.kind==='treat'),4);add(by(it=>it.kind==='toy'&&!it.honor&&ucGet(it.cat)&&ucGet(it.cat).s==='p'),8);add(by(it=>it.kind==='toy'&&!it.honor&&it.cat!=='xmas'&&ucGet(it.cat)&&ucGet(it.cat).s==='h').filter((_,i)=>i%25==0),20);
    add(by(it=>it.kind==='xdeco'),3);add(by(it=>it.kind==='seed'),3);add(by(it=>it.kind==='crop'),3);g.pk_four=4;g.pk_key=1;add(by(it=>it.honor),5);add(by(it=>it.kind==='fig'),4);g.drysp=2;
    localStorage.removeItem('mhd_bagfold');shopSheet('bag');const o={};Object.keys(g).forEach(id=>{const k=bagGrp(id);o[k]=(o[k]||0)+1});return o});
  console.log(r);await pg.waitForTimeout(1500);const S='/tmp/claude-0/s/679064343476/scratchpad/';
  await pg.screenshot({path:S+'bag1.png'});await pg.evaluate(()=>$('#sheet').scrollTop=700);await pg.waitForTimeout(500);await pg.screenshot({path:S+'bag2.png'});
  await pg.evaluate(()=>{const b=[...document.querySelectorAll('[data-bsub^="shop|"]')][2];b&&b.click()});await pg.waitForTimeout(800);await pg.screenshot({path:S+'bag3.png'});
  await pg.evaluate(()=>$('#sheet').scrollTop=99999);await pg.waitForTimeout(500);await pg.screenshot({path:S+'bag4.png'});
  await br.close()})();
