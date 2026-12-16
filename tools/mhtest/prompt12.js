// v8.23 測試：編輯毛孩活潑版只剩一組 12 格指令（沒有補 3 個）、上傳透明背景 12 格會切成 12 個動作
// node tools/mhtest/prompt12.js <輸出資料夾> <12格透明圖>
const h=require('./h.js'),path=require('path');
(async()=>{const out=process.argv[2]||'/tmp',img=process.argv[3];
  const {br,pg}=await h({pre:S=>{S.pets.pet1.species='貓'}});await h.ready(pg);
  await pg.evaluate(()=>petForm('h1','pet1'));await pg.waitForTimeout(800);
  await pg.evaluate(()=>{const b=[...document.querySelectorAll('#pmode button')].find(b=>b.dataset.m==='live');b&&b.click()});await pg.waitForTimeout(400);
  const r=await pg.evaluate(()=>({add:!!document.querySelector('#lxs,#lxcopy,#lxin,#lgreen'),txt:$('#ltxt').textContent,steps:[...document.querySelectorAll('#lguide .gstep span')].map(s=>s.textContent)}));
  console.log('補動作還在嗎',r.add);console.log('步驟',r.steps);console.log(r.txt.slice(0,60),'…',/RGBA PNG/.test(r.txt),/1\. 站立/.test(r.txt),/12\. 舔爪洗臉/.test(r.txt));
  await pg.evaluate(()=>document.querySelector('#lguide').scrollIntoView());await pg.screenshot({path:path.join(out,'p12_form.png')});
  if(img){await pg.setInputFiles('#lin',img);await pg.waitForFunction(()=>!/切圖中/.test($('#linfo').textContent),null,{timeout:60000});
    console.log('結果',await pg.evaluate(()=>$('#linfo').textContent),await pg.evaluate(()=>document.querySelectorAll('#lpv span').length));
    await pg.evaluate(()=>document.querySelector('#lpv').scrollIntoView());await pg.screenshot({path:path.join(out,'p12_grid.png')})}
  // 狗也看一下、倉鼠看動作段有沒有換
  for(const [sp,br2] of [['狗',''],['倉鼠','']]){const t=await pg.evaluate(([sp,b])=>PROMPT_POSE({species:sp,breed:b}),[sp,br2]);console.log(sp,t.split('第一排：')[1].split('\n').slice(1,3).join(' / '))}
  await br.close()})();
