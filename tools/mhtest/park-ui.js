// v9.69 公園右邊：遛遛、徵才大圓鈕一直在；下面等級條（大數字）不出框
// 用法：node tools/mhtest/park-ui.js <截圖資料夾>
const H=require('./h.js'),fs=require('fs');(async()=>{const out=process.argv[2]||'/tmp';fs.mkdirSync(out,{recursive:true});
const VW=+(process.argv[3]||0);const {br,pg}=await H({dpr:2,...(VW?{vp:{width:VW,height:700}}:{}),pre:S=>{const g=S.players.p1.game;g.lv=70;g.xp=1241;g.coins=101729}});
const E=(f,a)=>pg.evaluate(f,a),W=t=>pg.waitForTimeout(t);let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log((v?'✅ ':'❌ ')+n+(x!==undefined?' '+JSON.stringify(x):''))};
await H.ready(pg);await E(()=>{DB.game.lv=70;DB.game.xp=1241;DB.game.coins=101729;parkOpen()});await W(3000);await E(()=>{try{closeModal()}catch(e){};updHud()});await W(800);
ok("右邊只有遛遛、徵才、商店（沒有收起鈕）",await E(()=>[...document.querySelectorAll("#pk2 .pk2rm [data-a]")].map(b=>b.dataset.a).join()==="walk,job,shop"));
const r=await E(()=>{const R=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return [b.left,b.top,b.width,b.height].map(Math.round)};return {walk:R('#pk2 [data-a="walk"]'),job:R('#pk2 [data-a="job"]'),bot:R('#pk2 .pk2fb .sndb'),hud:R('#pk2 .pk2fb .hud'),xpw:R('#pk2 .pk2fb .hud .xpw'),xpl:R('#pk2 .pk2fb .hud .xpl')}});
console.log(JSON.stringify(r));
ok('遛遛比下面圓鈕大',r.walk&&r.bot&&r.walk[2]>r.bot[2]);
const ov=await E(()=>{const h=document.querySelector('#pk2 .pk2fb .hud');return [...h.querySelectorAll('.xpl,.cn')].filter(e=>{const p=e.closest('.xpw,.cn,.hlv')||h,a=e.getBoundingClientRect(),b=(e.classList.contains('cn')?e:p).getBoundingClientRect(),hb=h.getBoundingClientRect();return a.right>hb.right+0.5||a.left<hb.left-0.5||e.scrollWidth>e.clientWidth+1}).map(e=>e.className)});
ok('等級條字沒出框',!ov.length,ov);
await pg.screenshot({path:out+'/park_ui'+(VW||'')+'.png'});await br.close();console.log(bad?'有 '+bad+' 個沒過':'全部通過');process.exit(bad?1:0)})();
