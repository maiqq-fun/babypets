// 列出每個生活百貨分類的件數和名字（含豪宅一般商店家具）
const H=require('../../mhtest/h.js');
(async()=>{const {br,pg}=await H();await H.ready(pg);
const r=await pg.evaluate(()=>{const o={};Object.entries(ITEMS).forEach(([id,it])=>{if(it.off||it.mho||it.honor||it.kind!=='toy')return;(o[it.cat]=o[it.cat]||[]).push(it.name)});return {cats:TOY_CATS.map(x=>x.join(':')),o}});
console.log(r.cats.join(' | '));const want=process.argv.slice(2);
for(const [k,v] of Object.entries(r.o)){console.log('\n##',k,v.length);if(!want.length||want.includes(k))console.log(v.join('、'))}
await br.close()})();
