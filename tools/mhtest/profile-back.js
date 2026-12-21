// v9.70 個人頁：今天洗澡、零食次數；菜叔任務打勾看麻煩任務；菜叔／玩個毛按關閉回個人頁（node tools/mhtest/profile-back.js [截圖資料夾]）
const H=require('./h.js');(async()=>{const out=process.argv[2];const {br,pg}=await H({dpr:out?2:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const W=ms=>pg.waitForTimeout(ms),E=(f,a)=>pg.evaluate(f,a);let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'✅ ':'❌ ')+m)};
await H.ready(pg);
await E(()=>{const p=DB.pets.find(p=>p.houseId==='h1');treatMine(p);treatMine(p);bathCall(p,1)});await W(500);
await E(()=>missionsSheet());await W(400);
const t=await E(()=>document.querySelector('.tdrec').textContent);ok(/洗了 1 次澡/.test(t)&&/餵了 2 次零食/.test(t),'今天洗澡 1、零食 2：'+t);
if(out)await pg.screenshot({path:out+'/prof.png'});
const me=()=>E(()=>!$('#modal').classList.contains('hidden')&&!!document.querySelector('#sheet .tdrec'));
for(const [id,how] of [['#mveg','[data-close]:not(.xclose)'],['#mveg','.xclose'],['#marc','[data-close]:not(.xclose)'],['#marc','.xclose']]){
  await E(id=>document.querySelector(id).click(),id);await W(300);const sub=await E(()=>!document.querySelector('#sheet .tdrec'));
  await E(h=>document.querySelector('#sheet '+h).click(),how);await W(300);ok(sub&&await me(),id+' 按 '+how+' 回到個人頁')}
await E(()=>document.querySelector('#sheet .xclose').click());await W(300);ok(await E(()=>$('#modal').classList.contains('hidden')),'個人頁按 ✕ 就關掉');
await E(()=>{missionsSheet()});await W(300);await E(()=>document.querySelector('#mveg').click());await W(300);await E(()=>document.querySelector('#sheet [data-vt=seed]').click());await W(300);
await E(()=>document.querySelector('#sheet .xclose').click());await W(300);ok(await me(),'菜叔換分頁後關閉也回個人頁');
await E(()=>closeModal());await E(()=>{openModal('<p>別的</p><button data-close id="zz">關</button>')});await E(()=>document.querySelector('#zz').click());await W(200);ok(await E(()=>$('#modal').classList.contains('hidden')),'其他視窗照常關掉');
const hd=await E(()=>{const h=PKP.hard();return h?[!!h.done,document.querySelector('#mveg')?1:0]:null});console.log('今天是不是麻煩任務日',JSON.stringify(hd));
await E(()=>{const g=DB.game;g.vq=Object.assign(vqGet(),{done:1});const H0=PKP.hard;PKP.hard=()=>({done:0});missionsSheet();window.__ok=document.querySelector('#mveg').classList.contains('ok');PKP.hard=H0;closeModal()});
ok(!(await E(()=>__ok)),'麻煩任務日：一般任務做了、麻煩任務沒做 → 不打勾');
ok(!errs.length,errs.length+' 錯誤 '+errs.slice(0,3).join('|'));await br.close();process.exit(bad?1:0)})();
