// v8.45：換色款上架檢查＋擺在房間截圖。用法：node tools/mhtest/cvar.js <資料夾>
const H=require('./h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H({pre:S=>{const h=S.houses.h1;h.mi0=h.mi0.filter(t=>t.k==='st_cream1');[['bn_04m',150,1000],['bn_04b',330,1000],['bn_04l',510,1000],['bn_04c',690,1000],['pbd_01k',200,1180],['lt_01l',420,1180],['rug_05m',640,1180],['bd_19b',1000,1060],['bf_01l',1300,1060],['fc_06m',1050,1200],['lt_01m',1300,1200]].forEach(([k,x,y],i)=>h.mi0.push({i:'v'+i,k,x,y}))}});await H.ready(pg);
console.log(await pg.evaluate(()=>['bn_04m','bd_19b','pbd_01k','lt_01l','rug_05m','fc_06m'].map(k=>{const it=ITEMS[k];return k+' '+it.name+' cat:'+it.cat+' $'+it.price+' sz'+it.sz+' nd'+it.nd+' flat'+(it.flat||0)+' kind:'+toyKind(k)+' new:'+(typeof isNewIt==='function'?isNewIt(it,k):'?')}).join('\n')));
await pg.evaluate(()=>document.querySelectorAll('#dirtpop').forEach(e=>e.remove()));await pg.screenshot({path:out+'/cvar.png'});
await pg.evaluate(()=>{const M=MH._M();const v=document.querySelector('#mhview');v.scrollLeft=700});await pg.waitForTimeout(600);await pg.screenshot({path:out+'/cvar2.png'});
await br.close()})();
