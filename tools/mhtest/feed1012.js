// v10.12 餵飯：碗不會被同步清掉、毛孩不重來（一般家：普通／有客人／有毛孩出門／吃飽會上二樓；豪宅不重開）：node tools/mhtest/feed1012.js
const H=require('./h.js');const L=[];let bad=0;const ok=(n,c,x)=>{if(!c)bad++;L.push((c?'過 ':'壞 ')+n+(x===undefined?'':' '+JSON.stringify(x)))};const old=()=>Date.now()-9*36e5;
async function one(m){let HID;const {B,br,pg}=await H({pre:S=>{const h=Object.values(S.houses).find(h=>h.id!=='h1'&&!h.mh);HID=h.id;const base=JSON.stringify(Object.values(S.pets)[0]);h.guests=[];
  ['a','b'].forEach((k,i)=>S.pets['fx'+k]=Object.assign(JSON.parse(base),{id:'fx'+k,houseId:h.id,name:'測'+k,no:900+i}));Object.values(S.pets).forEach(p=>{p.lastFed=old();p.sleepAt=0});
  const g=id=>({petId:id,until:Date.now()+36e5,by:'p1',at:Date.now()});if(m==='guest')h.guests=[g('pet1')];if(m==='away')S.houses.h1.guests=[g('fxb')]}});
  await pg.waitForTimeout(2000);
  if(m==='mh'){const r=await pg.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));houseRaw('h1').mi0.push({i:'bf42',k:'bwf_42',x:300,y:1180});openHome('h1');await W(3000);try{closeModal()}catch(e){}
    const el=document.querySelector('#mhv'),src=()=>[...document.querySelectorAll('#mhv .it img')].map(i=>i.getAttribute('src')).filter(s=>/bw_42/.test(s)).map(s=>s.split('/').pop().split('?')[0]).join(),P=MH.cur.pets.map(p=>p.el),s=[src()];
    (document.getElementById('mhFeed')||document.getElementById('feed')).click();for(let i=0;i<3;i++){await W(700);s.push(src());await sync(true);rerender()}await W(500);s.push(src());return {s,same:document.querySelector('#mhv')===el&&P.every((x,i)=>x===MH.cur.pets[i].el)}});
    ok('豪宅 碗補滿、同步後還是滿的',/k\.webp/.test(r.s[1])&&r.s.slice(1).every(x=>x===r.s[1])&&r.s[0]!==r.s[1],r.s);ok('豪宅 沒有重開',r.same);return br.close()}
  const r=await pg.evaluate(async([hid,m])=>{const W=ms=>new Promise(r=>setTimeout(r,ms));window.sleepState=()=>null;try{closeModal()}catch(e){}window.up2=p=>m==='up'&&p.id==='fxb'&&fullness(p)>=80;
    openHome(hid);await W(1800);try{closeModal()}catch(e){}let n=0;const oh=window.openHome;window.openHome=function(){n++;return oh.apply(this,arguments)};
    const ids=()=>home.pets.map(r=>r.id).join(),S=()=>!!document.querySelector('#floor .bowl:not(.napb)'),r={ids0:ids()};feedNow();r.t0=S();
    await W(900);await sync(true);await W(100);r.t1=S();r.ids1=ids();rerender();await W(1500);r.t2=S();r.n=n;await W(5200);r.end=S();if(m==='up'){rerender();r.ids2=ids()}return r},[HID,m]);
  ok(m+' 放飯後有碗',r.t0);ok(m+' 同步後碗還在',r.t1&&r.t2);ok(m+' 毛孩沒有突然不見',r.ids0===r.ids1,[r.ids0,r.ids1]);ok(m+' 沒有重開這個家',r.n===0,r.n);ok(m+' 吃完碗收走',!r.end);if(m==='up')ok('up 吃完才上二樓',!/fxb/.test(r.ids2),r.ids2);await br.close()}
Promise.all(['plain','guest','away','up','mh'].map(m=>one(m).catch(e=>ok(m+' 出錯',false,e.message)))).then(()=>{console.log(L.sort().join('\n'));console.log(bad?bad+' 個壞':'全過');process.exit(bad?1:0)});
