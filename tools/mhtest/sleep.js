// 豪宅：睡覺的毛孩一進來就在床上；臭臭在睡可以直接洗澡
const H=require('./h.js');(async()=>{const {br,pg}=await H();await pg.waitForTimeout(2000);
await pg.evaluate(()=>{window.__s=1;sleepState=q=>window.__s?{label:'晚安',icon:'🌙',until:Date.now()+3600e3}:null;dirtOf=()=>({t:1,k:1,K:DIRT_K[0],txt:'臭'});try{closeModal()}catch(e){}});
await pg.evaluate(()=>openHome('h1'));await pg.waitForTimeout(700);
const st=()=>pg.evaluate(()=>MH&&document.querySelectorAll('#mhv .mpet').length?[...document.querySelectorAll('#mhv .mpet')].map(e=>e.className+' zzz:'+getComputedStyle(e.querySelector('.zzz')).display):'no mh');
console.log('進來 0.7 秒',await st());
await pg.screenshot({path:process.argv[2]||'/tmp/s1.png'});
await pg.evaluate(()=>{document.querySelector('#mhv .mpet').click()});await pg.waitForTimeout(400);
console.log('洗澡鈕',await pg.evaluate(()=>!!document.getElementById('sbath')));
await pg.evaluate(()=>{window.__s=0;document.getElementById('sbath').click()});await pg.waitForTimeout(1500);
console.log('按洗澡後',await st());
await br.close()})();
