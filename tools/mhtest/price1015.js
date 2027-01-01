// v10.15 同一種東西同一個價：冷氣重新上架也是新價、套用後台分類之後不會跑掉
// 用法：node tools/mhtest/price1015.js [存全部價錢的 json]
const H=require('./h.js');(async()=>{let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
const {br,pg}=await H({});await H.ready(pg);
if(process.argv[2])require('fs').writeFileSync(process.argv[2],await pg.evaluate(()=>JSON.stringify(Object.keys(ITEMS).filter(k=>ITEMS[k].kind==='toy').map(k=>({k,n:ITEMS[k].name,c:ITEMS[k].cat,p:MH.price(k),u:uPrice(k)})))));
const r=await pg.evaluate(()=>{const P=()=>Object.keys(ITEMS).filter(k=>/^ac_/.test(k)).map(k=>MH.price(k)),one=f=>[...new Set(Object.keys(ITEMS).filter(f).map(k=>MH.price(k)+'/'+uPrice(k)))];
  const a=P();applyCats({ac_04:'m:appl',ac_05:'appl',sc2_01:'lamp',e_micro:'m:kitch'});return {a,b:P(),sell:uSell('ac_04')&&uSell('ac_05'),u5:uPrice('ac_05'),lamp:one(k=>/^(sc2_|sconce_)/.test(k)),mr:one(k=>/^mr_/.test(k)),mi:one(k=>/微波爐/.test(ITEMS[k].name)),wsh:[...new Set(Object.values(WSH).map(x=>x.p))]}});
ok(r.a.every(p=>p===2050)&&r.a.length===6,'冷氣 6 台都 2050');ok(r.sell&&r.b.every(p=>p===2050)&&r.u5===2050,'重新上架後還是 2050');
ok(r.lamp.join()==='500/500','壁燈 '+r.lamp);ok(r.mr.join()==='1200/1200','全身鏡 '+r.mr);ok(r.mi.join()==='600/600','微波爐 '+r.mi);ok(r.wsh.join()==='1250','層板 '+r.wsh);
await br.close();process.exit(bad?1:0)})()
