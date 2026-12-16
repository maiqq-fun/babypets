// v8.19 測試：一般家在擴建頁蓋三間展示間 → 升級豪宅＝三間各自獨立。node tools/mhtest/show3.js <截圖資料夾> [要蓋幾間]
const H=require('./h.js'),OUT=process.argv[2]||'/tmp',N=+process.argv[3]||3;let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'OK  ':'BAD ',n,x===undefined?'':JSON.stringify(x))};
(async()=>{const errs=[],{B,br,pg}=await H({dpr:2,vp:{width:393,height:793},pre(S){const h=S.houses.h1;['mh','mi0','mi1','mi2','mhOld','show'].forEach(k=>delete h[k]);Object.assign(h,{slot:200,r3:0,style:0,floor2:1,room2:'basic1',toys2:[],inn:{at:Date.now()},inn2:1,room3:'basic1',toys3:[],innb:{at:Date.now()},farm:{n:4,p:[]},toys:[],room:'basic1'})}});
pg.on('pageerror',e=>errs.push(e.message));const E=(f,a)=>pg.evaluate(f,a),W=t=>pg.waitForTimeout(t),shot=n=>pg.screenshot({path:`${OUT}/${n}.png`});
try{await pg.waitForFunction(()=>typeof DB!=='undefined'&&DB.me&&window.MH,null,{timeout:20000});await W(1500);await E(()=>{window.dailyLogin=()=>{};window.dirtPop=()=>{};closeModal();DB.game.coins=90000;DB.game.lv=30;save()});
ok('一開始是一般家、沒展示間',await E(()=>!MH.on(myHouse())&&!hasShow(myHouse())));
const K=['show','show2','show3'],spent=[];
for(let i=0;i<N;i++){await E(()=>centerExpand());await W(400);await shot('exp'+i);ok(K[i]+' 看得到、下一間還看不到',await E(([a,b])=>!!document.querySelector(`[data-ap="${a}"]`)&&!(b&&document.querySelector(`[data-ap="${b}"]`)),[K[i],K[i+1]]));
 const c0=await E(()=>DB.game.coins);await E(k=>document.querySelector(`[data-ap="${k}"]`).click(),K[i]);await W(200);await E(()=>document.querySelector('#apok').click());await W(1500);spent.push(c0-await E(()=>DB.game.coins));if(i===N-1)await shot('built');await E(()=>closeModal())}
console.log('花費',spent);const sh=B.STORE.houses.h1.show;ok('小島有存',!!sh&&(N<2||!!sh.b)&&(N<3||!!sh.c));
await E(()=>centerExpand());await W(400);await shot('expend');await E(()=>document.querySelector('#mhUp').click());await W(600);await shot('up');
const bs=await E(()=>[...document.querySelectorAll('#sheet button')].map(b=>b.id+':'+b.textContent));console.log(bs);
await E(()=>{const b=document.querySelector('#sheet .primary:not([data-close])');b.click();setTimeout(()=>{if(b.isConnected&&!b.disabled)b.click()},300)});await W(5000);
const m=B.STORE.houses.h1.mh;ok('升級成功',!!m);await E(()=>{closeModal();openHome('h1')});await W(3500);await E(()=>closeModal());const r=await E(()=>{const F=MH.cur&&MH.cur.F;return F?[...document.querySelectorAll('#mhMenu .act.sb[data-g]')].map(b=>b.textContent.trim()):null});
ok('二樓展示間格數',m.r[1].filter(c=>c.u==='show').length===N,m.r[1].map(c=>c.u+(c.wl?'|':'')));ok('右邊選單有 '+N+' 間',r&&r.length===N,r);await shot('mh');
await E(()=>{const b=[...document.querySelectorAll('#mhMenu .act.sb[data-g]')].pop();b.click()});await W(1500);await shot('mhshow');ok('沒有程式錯誤',!errs.length,errs)}catch(e){bad++;console.log('ERR',e.message)}
console.log(bad?bad+' 項沒過':'全部通過');await br.close();process.exit(0)})()
