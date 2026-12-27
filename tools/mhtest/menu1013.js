// v10.13 豪宅右邊選單：順序（樓層高的在上；同層 展示間→收藏→民宿→自己加的；最後農田→格局圖→自訂）、勾選、搬房間／擴建後還是同一間、客人看不到：node tools/mhtest/menu1013.js 截圖資料夾
const H=require('./h.js');(async()=>{const o=process.argv[2];let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'過 ':'壞 ')+n,x===undefined?'':JSON.stringify(x))};
const {B,br,pg}=await H({dpr:2,pre:S=>{const r=S.houses.h1.mh.r;r[0][1].n='睡覺房';r[0][2].u='bath'}});await H.ready(pg);
const M=()=>pg.evaluate(()=>[...document.querySelectorAll('#mhMenu .act')].map(b=>b.textContent.trim())),W=ms=>pg.waitForTimeout(ms);
const a=await M();ok('預設順序',/設定/.test(a[0])&&a.findIndex(x=>/展示間/.test(x))===a.findIndex(x=>!/設定|燈/.test(x))&&a.findIndex(x=>/收藏/.test(x))<a.findIndex(x=>/民宿/.test(x))&&/農田/.test(a.at(-3))&&/格局圖/.test(a.at(-2))&&/自訂/.test(a.at(-1)),a);
if(o)await pg.screenshot({path:o+'/r1.png'});
await pg.evaluate(()=>document.querySelector('#mhRmx').click());await W(300);await pg.evaluate(()=>{const b=[...document.querySelectorAll('#sheet [data-x]')];b.find(x=>/睡覺房/.test(x.textContent)).click();b.find(x=>/浴室/.test(x.textContent)).click()});await W(300);if(o)await pg.screenshot({path:o+'/r2.png'});
await pg.evaluate(()=>closeModal());await W(300);const b=await M();ok('加了兩個、在農田上面',/睡覺房/.test(b.at(-5))&&/浴室/.test(b.at(-4))&&/農田/.test(b.at(-3)),b);if(o)await pg.screenshot({path:o+'/r3.png'});
await pg.evaluate(()=>[...document.querySelectorAll('#mhMenu [data-g]')].find(b=>/浴室/.test(b.textContent)).click());await W(900);ok('點了會過去',await pg.evaluate(()=>/浴室/.test(document.querySelector('#mhMenu .cur').textContent)));
await pg.evaluate(()=>{document.querySelector('#mhRmx').click();[...document.querySelectorAll('#sheet [data-x]')].find(x=>/浴室/.test(x.textContent)).click();closeModal()});ok('可以拿掉',!(await M()).some(x=>/浴室/.test(x)));
await pg.evaluate(()=>{document.getElementById('mhExp')?0:0;DB.game.coins=99999;const n=DB.game.rmx.L.slice();window._n=n});await W(1800);ok('存進帳號',JSON.stringify(B.STORE.players.p1.game.rmx)===JSON.stringify({hid:'h1',L:['0:1']}),B.STORE.players.p1.game.rmx);
const click=(sel,re)=>H.btn(pg,sel,re),names=async()=>(await M()).filter(x=>/^1F/.test(x));
await pg.evaluate(()=>[...document.querySelectorAll('#mhMenu [data-g]')].find(b=>/睡覺房/.test(b.textContent)).click());await W(1200);
await pg.evaluate(()=>(document.getElementById('mhRoom')||document.getElementById('mhEdit')||document.getElementById('giftbtn')).click());await W(500);if(!await pg.evaluate(()=>!!document.querySelector('#mhSheet.on'))){await click('#mhBar button','裝潢');await W(500)}
if(!await pg.evaluate(()=>!!document.querySelector('#mhSheet [data-v]'))){await click('#mhSheet button,#mhTabs button','房屋結構|結構');await W(400)}
const mv=await pg.evaluate(()=>{const b=document.querySelector('#mhSheet [data-v="1"]');if(b)b.click();return !!b});await W(1500);
const rm=await pg.evaluate(()=>[DB.game.rmx.L,MH.cur.F[0].r.map(c=>c.n||c.u)]);ok('搬房間後還是同一間',mv&&rm[0][0]==='0:2'&&rm[1][2]==='睡覺房',rm);
const od=await pg.evaluate(()=>{const F=MH.cur.F,sv=F.map(f=>f.r.map(c=>c.u)),rd=()=>[...document.querySelectorAll('#mhMenu .act')].map(b=>b.textContent.trim()).filter(x=>!/設定|燈|格局圖|自訂/.test(x));MH.cur.edit=false;document.querySelector('#mhv').classList.remove('sh');
  F[0].r[1].u='show';F[0].r[1].wl=1;F[1].r.forEach(c=>{if(c.u==='show')c.u='inn'});MH.refresh();const a=rd();F[1].r.at(-1).u='show';F[1].r.at(-2).wl=1;MH.refresh();const b=rd();F.forEach((f,i)=>f.r.forEach((c,k)=>c.u=sv[i][k]));return [a,b]});
const ix=(l,r)=>l.findIndex(x=>r.test(x));ok('展示間只在一樓 → 排在二樓下面、收藏跟著',ix(od[0],/^1F.*展示/)>ix(od[0],/^2F/)&&!od[0].slice(ix(od[0],/^1F/)).some(x=>/^2F/.test(x))&&ix(od[0],/收藏/)===ix(od[0],/^1F.*展示/)+1&&/農田/.test(od[0].at(-1)),od[0]);
ok('兩層都有展示間 → 收藏跟著上面那間',/^2F.*展示/.test(od[1][0])&&/收藏/.test(od[1][1])&&/農田/.test(od[1].at(-1)),od[1]);
await pg.evaluate(()=>{DB.me.houseId='zz';MH.cur.edit=false;document.querySelector('#mhv').classList.remove('sh');MH.refresh()});await W(300);const g=await M();ok('不是家人看不到自訂和加的空間',!g.some(x=>/自訂|睡覺房/.test(x))&&g.some(x=>/展示間/.test(x)),g);
await br.close();console.log(bad?bad+' 個壞':'全過');process.exitCode=bad?1:0})().catch(e=>{console.log('ERR',e.message);process.exitCode=1}).finally(()=>setTimeout(()=>process.exit(),100));
