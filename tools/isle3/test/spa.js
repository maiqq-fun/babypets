// v6.41 新素材（躺椅、SPA）：分類、價錢、擺進豪宅截圖：node tools/isle3/test/spa.js <輸出資料夾>
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H({dpr:1,pre:S=>{const h=S.houses.h1;const L=['ls_18','ls_19','ls_20','ls_01','ls_06','ls_13','ls_14','ls_17','ls_21','ls_22','ls_23','ls_24','ls_25','ls_03','ls_15','ls_16'];
    h.mi0=[{i:'s1',k:'st_cream1',x:230,y:1100}].concat(L.map((k,j)=>({i:'z'+j,k,x:120+(j%8)*270,y:900+Math.floor(j/8)*260})),[{i:'w1',k:'wdx_81',x:400,y:560},{i:'w2',k:'wdx_82',x:900,y:560},{i:'w3',k:'wdx_83',x:1400,y:560}]);S.players.p1.game.daily={day:'x'}}});
  await H.ready(pg);
  console.log(await pg.evaluate(()=>Object.keys(ITEMS).filter(k=>/^(ls_|wdx_8[1-3])/.test(k)).map(k=>`${k} ${ITEMS[k].name} ${ITEMS[k].cat}${ITEMS[k].msub?'/'+ITEMS[k].msub:''} ${ITEMS[k].price||MH.price&&MH.price(k)} nd${ITEMS[k].nd||''}`).join('\n')));
  await pg.evaluate(()=>{const v=document.querySelector('#mhview');if(v)v.scrollLeft=0});await pg.waitForTimeout(1500);await pg.screenshot({path:out+'/spa1.png'});
  await pg.evaluate(()=>{const v=document.querySelector('#mhview');if(v)v.scrollLeft=700});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/spa2.png'});
  await pg.evaluate(()=>{try{closeModal()}catch(e){};MH.close&&MH.close();document.querySelector('#back')&&0;shopSheet&&shopSheet('toy')});await pg.waitForTimeout(1200);await pg.screenshot({path:out+'/spa3.png'});
  await br.close()})();
