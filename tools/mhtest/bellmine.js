// v10.00：通知「你家的新鮮事」只列真的跟我家有關的；「寫信給島主」按了有反應
// 用法：node tools/mhtest/bellmine.js
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
await H.ready(pg);
const r=await pg.evaluate(()=>{const h=myHouse();const H2=DB.houses.find(x=>x.id!==h.id);const P=(id,name,hid)=>({...DB.pets[0],id,name,houseId:hid});
  h.name='艾里布里';DB.pets=[...['艾里','布里','香香','布丁'].map((n,i)=>P('m'+i,n,h.id)),...['咪古','Nani','大王','布丁卡車','麻吉麻'].map((n,i)=>P('o'+i,n,H2.id))];
  const T=[['ㄚ勇 幫 咪古 洗了香香澡 🛁',0],['ㄚ勇 餵了 大王、布丁卡車、麻吉麻 🍖',0],['ㄚ勇 請 咪古 吃了 布丁',0],['💰 有島民把 布丁 賣給毛二街',0],[DB.me.nick+' 餵了 布丁 🍖',0],
    ['ㄚ勇 幫 香香 洗了香香澡 🛁',1],['ㄚ勇 餵了 布丁卡車、布丁 🍖',1],['ㄚ勇 餵了 布丁 🍖',1],['ㄚ勇 請 布里 吃了 肉泥',1],['ㄚ勇 送了 艾里布里 一份禮物 🎁',1],['🦹 有小偷闖進「艾里布里」的一樓！快去抓！',1],['布里 量了體重 ⚖️',1],['ㄚ勇 帶 咪古 去 艾里布里 玩 🐾',1]];
  return T.map(([t,w])=>[t,!!w,aboutMe(t)])});
r.forEach(([t,w,g])=>ok(w===g,(w?'我家：':'不是我家：')+t));
await pg.evaluate(()=>{closeModal();document.querySelector('#bell').click()});await pg.waitForTimeout(500);
await pg.tap('#bmail');await pg.waitForTimeout(700);
const s=await pg.evaluate(()=>document.querySelector('#sheet').innerText);ok(!/你家的新鮮事/.test(s)&&/島主/.test(s),'寫信給島主按了有打開：'+s.slice(0,50).replace(/\n/g,' '));
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join('|'));await br.close();process.exit(bad?1:0)})();
