// v10.02 居民點播 24 件：圖、分類、價錢、擺在家裡的大小、點了會動、椅子沙發可坐、商店買得到
// 用法：node tools/mhtest/items1002.js [截圖資料夾]
const H=require('./h.js');(async()=>{const out=process.argv[2];let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
const h=n=>'hr_'+String(n).padStart(2,'0');let i=0;const T=(k,x,y,o)=>Object.assign({i:'q'+(++i),k,x,y},o||{});
const A=[T('wn_x57',380,430,{v:1}),T(h(7),170,900),T(h(11),370,900),T(h(12),520,900),T(h(5),110,1080),T(h(4),260,1080),T(h(6),450,1080),T(h(1),580,1080),T(h(2),650,1080),
 T(h(8),800,900),T(h(9),1010,900),T(h(10),1220,900),T(h(13),760,1080),T(h(14),840,1080),T(h(15),920,1080),T(h(16),1000,1080),T(h(17),1090,1080),T('fc_07',1190,1080),
 T(h(18),1360,900),T(h(19),1430,900),T(h(20),1500,900),T(h(21),1310,1080),T(h(22),1390,1080),T(h(23),1470,1080),T(h(24),1550,1080)];
const {br,pg,B}=await H({dpr:out?2:1,pre:S=>{S.houses.h1.mi0=A;S.players.p1.game.coins=90000}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));const W=t=>pg.waitForTimeout(t);await H.ready(pg);
const K=[...Array(24)].map((_,i)=>i===2?'wn_x57':h(i+1));
const r=await pg.evaluate(K=>K.map(k=>{const i=ITEMS[k];return {k,n:i.name,c:(UC.find(x=>x.k===i.cat)||{}).n,p:i.mho?MH.NP[k]:i.price,t:toyKind(k),s:uSell(k,1)}}),K);console.log(r.map(o=>[o.k,o.n,o.c,o.p,o.t||'-'].join(' ')).join('\n'));
ok(r.every(o=>o.c&&o.p>0&&o.s),'每一件都有分類、價錢、商店有賣');
ok(r.filter(o=>/電視櫃/.test(o.n)).every(o=>o.t==='wob')&&r.find(o=>o.k==='hr_11').t==='tv'&&r[0].t==='air','電視櫃點了晃一下（不會跳電視畫面）、移動電視會播、清淨機會吹風');
for(const [n,x] of [['a',0],['b',640],['c',1200]]){await pg.evaluate(x=>{document.querySelector('#mhview').scrollLeft=x*(MH._M().z||1)},x);await W(500);if(out)await pg.screenshot({path:out+'/it_'+n+'.png'})}
const im=await pg.evaluate(()=>MH._M().F[0].it.filter(t=>/^(hr_|wn_x57)/.test(t.k)).map(t=>[...t.el.querySelectorAll('img')].every(i=>i.naturalWidth>0)));ok(im.length===24&&im.every(Boolean),'24 件都擺出來、圖沒有掛掉 '+im.length);
ok(await pg.evaluate(async()=>{const f=await fetch('assets/mh/wn_x57_wm.png');return f.ok}),'百葉窗的窗外遮罩有');
const c0=await pg.evaluate(()=>DB.game.coins);await pg.evaluate(()=>uBuy('hr_06'));await pg.evaluate(()=>uBuy('wn_x57'));await W(500);const g=await pg.evaluate(()=>[DB.game.coins,DB.game.bag.hr_06,JSON.stringify(DB.game).includes('wn_x57')]);ok(c0-g[0]===3450&&g[1]===1&&g[2],'買小豬沙發、百葉窗：扣 3450、進背包 '+(c0-g[0]));
ok(!errs.length,'0 錯誤 '+errs.join('|'));await br.close();process.exit(bad?1:0)})().catch(e=>{console.log('Error:',e.message);process.exit(1)});
