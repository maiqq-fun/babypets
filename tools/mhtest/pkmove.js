// 公園：放太久沒被找到的東西會換位置
const H=require('./h.js');(async()=>{const {br,pg}=await H();await pg.waitForTimeout(2500);
const r=await pg.evaluate(()=>{const s=pkS();pkTick();const cur=Math.floor((Date.now()+8*3600e3)/PKM.SLOT);
 s.it=[{id:(cur-3)+'_0',k:'t_penguin',x:1,y:1},{id:cur+'_1',k:'t_duck',x:2,y:2}];const ch=pkTick();return {ch,it:s.it.map(t=>t.id+' '+t.x+','+t.y)}});
console.log(JSON.stringify(r));
const r2=await pg.evaluate(()=>{const ch=pkTick();return {ch,it:pkS().it.filter(t=>/penguin|duck/.test(t.k)).map(t=>t.id+' '+t.x+','+t.y)}});console.log('再跑一次',JSON.stringify(r2));
await br.close()})();
