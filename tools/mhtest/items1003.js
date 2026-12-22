// v10.03 居民點播第一批 20 件：分類、價錢、擺出來、點了會動、買得到。用法：node tools/mhtest/items1003.js [截圖資料夾]
const H=require('./h.js');(async()=>{const out=process.argv[2];let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
const h=n=>'hs_'+String(n).padStart(2,'0');let i=0;const T=(k,x,y,o)=>Object.assign({i:'q'+(++i),k,x,y},o||{});
const A=[T('wn_x58',130,400,{v:1}),T('wa_71',310,400),T('pend_22',420,20),T(h(6),140,880),T(h(3),380,880),T(h(10),170,1070),T(h(11),370,1070),T(h(9),500,1070),
 T('wdx_89',720,400),T('pend_21',860,20),T(h(16),700,880),T(h(7),860,880),T(h(13),720,1070),T(h(19),880,1070),T(h(15),1000,880),T(h(1),980,1070),
 T(h(14),1080,1070),T(h(20),1170,1070),T(h(8),1130,880),T(h(17),1210,880)],K=A.map(t=>t.k);
const {br,pg}=await H({dpr:out?2:1,pre:S=>{S.houses.h1.mi0=A;S.players.p1.game.coins=90000}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));const W=t=>pg.waitForTimeout(t);await H.ready(pg);
const r=await pg.evaluate(K=>K.map(k=>{const i=ITEMS[k];return {k,n:i.name,c:(UC.find(x=>x.k===i.cat)||{}).n,p:i.mho?MH.NP[k]:i.price,t:toyKind(k),s:uSell(k,1)}}),K);console.log(r.map(o=>[o.k,o.n,o.c,o.p,o.t||'-'].join(' ')).join('\n'));
ok(r.length===20&&r.every(o=>o.c&&o.p>0&&o.s),'20 件都有分類、價錢、商店有賣');
if(out)for(const [n,x] of [['a',0],['b',270],['c',400]]){await pg.evaluate(x=>{document.querySelector('#mhview').scrollLeft=x*(MH._M().z||1)},x);await pg.addStyleTag({content:'#mhv button,#mhv [class*=ev]{visibility:hidden}'});await W(500);await pg.screenshot({path:out+'/jt_'+n+'.png'})}
const im=await pg.evaluate(K=>MH._M().F[0].it.filter(t=>K.includes(t.k)).map(t=>[...t.el.querySelectorAll('img')].every(i=>i.naturalWidth>0)),K);ok(im.length===20&&im.every(Boolean),'都擺出來、圖沒有掛掉 '+im.length);
const g=await pg.evaluate(K=>{const c=DB.game.coins;K.forEach(k=>uBuy(k));const s=JSON.stringify(DB.game);return [c-DB.game.coins,K.filter(k=>!s.includes(k))]},K);ok(g[0]===r.reduce((a,o)=>a+o.p,0)&&!g[1].length,'每一件都買一次：扣 '+g[0]+'、都拿到 '+g[1]);
ok(!errs.length,'0 錯誤 '+errs.join('|'));await br.close();process.exit(bad?1:0)})().catch(e=>{console.log('Error:',e.message);process.exit(1)});
