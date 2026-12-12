// v6.30：送禮物分類＋選到的東西要看得出來
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H();await H.ready(pg);
  await pg.evaluate(()=>{const d=document.querySelector('#dirtpop');if(d)d.remove();try{closeModal()}catch(e){}
    const b=DB.game.bag=DB.game.bag||{};const fig=Object.keys(ITEMS).filter(k=>ITEMS[k].kind==='fig').slice(0,3);
    [...fig,'z5_46','z1_00','z1_01','cab_'+Object.keys(SHOW_CABS)[0],Object.keys(ITEMS).find(k=>/^wsh_/.test(k)),Object.keys(ITEMS).find(k=>ITEMS[k].mho&&!/^(cab|wsh|wfr|wcb)_/.test(k)),'cake_s','drysp'].forEach(k=>{if(ITEMS[k])b[k]=(b[k]||0)+2});giftForm()});
  await pg.waitForTimeout(800);
  console.log('分頁：',await pg.evaluate(()=>[...document.querySelectorAll('[data-gc]')].map(b=>b.textContent).join(' | ')));
  await pg.click('#ggrid [data-g]:nth-child(2)');await pg.waitForTimeout(300);await pg.screenshot({path:out+'/gift1.png'});
  await pg.click('[data-gc="show"]');await pg.waitForTimeout(300);await pg.screenshot({path:out+'/gift2.png'});
  await pg.click('[data-gc="all"]');await pg.waitForTimeout(300);
  console.log('換分頁還記得：',await pg.evaluate(()=>document.querySelectorAll('#ggrid .si.on').length+' '+document.querySelector('#gsend').textContent));
  await br.close()})();
