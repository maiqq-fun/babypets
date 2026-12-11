// v5.19 三層樓：右側選單、二樓擺樓梯加蓋三樓、格局圖、用途（民宿換位置、農田搬家）、存檔
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {B,br,pg}=await H({dpr:2});const S=B.STORE;await H.ready(pg);pg.on('console',m=>{if(/TOAST/.test(m.text()))console.log(m.text())});await pg.evaluate(()=>{const t=window.toast;window.toast=function(x){console.log('TOAST '+x);return t.apply(this,arguments)}});
const ev=f=>pg.evaluate(f),wt=ms=>pg.waitForTimeout(ms),shot=async n=>{await pg.screenshot({path:o+'/'+n+'.png'});console.log('shot',n)};
const st=()=>ev(()=>{const M=MH.cur;return {nF:M.F.length,cur:M.cur,r:M.F.map(F=>F.r.map(c=>c.u+(c.wl?'|':'')).join(' ')),coins:DB.game.coins}});
await shot('m1');console.log('menu',await ev(()=>[...document.querySelectorAll('#mhMenu .act')].map(b=>b.textContent.trim())));
// 上二樓 → 擺設 → 加東西 → 豪宅限定 → 樓梯
await ev(()=>document.querySelector('#mhPad [data-d=u]').click());await wt(800);console.log(await st());
console.log('擺設',await H.btn(pg,'button','擺設'));await wt(800);
console.log('加東西',await H.btn(pg,'button','加東西'));await wt(900);
console.log('豪宅限定',await H.btn(pg,'#mhSheet button','豪宅限定'));await wt(600);
console.log('樓梯tab',await H.btn(pg,'#mhSheet button','^樓梯'));await wt(600);
const k=await ev(()=>{const b=[...document.querySelectorAll('#mhSheet [data-k]')].find(b=>/^st_/.test(b.dataset.k));if(b){b.click();return b.dataset.k}return null});console.log('stair',k);await wt(700);
await shot('m2');
console.log('加蓋',await H.btn(pg,'#mhF3','加蓋'));await wt(2800);console.log(await st());await shot('m3');
await wt(3000);console.log('saved',S.houses.h1.mh.r.length,(S.houses.h1.mi2||[]).length,(S.houses.h1.mi1||[]).filter(t=>/^st_/.test(t.k)).map(t=>t.k+(t.ld?'(ld)':'')+'@'+t.x));
// 擴建三樓一格
console.log('擺設2',await H.btn(pg,'button','擺設'));await wt(800);console.log('擴建',await H.btn(pg,'button','擴建'));await wt(600);console.log('EY',await H.btn(pg,'#mhEY','擴建'));await wt(1500);for(let i=0;i<3;i++){await ev(()=>{try{closeModal()}catch(e){}});await wt(200)}
await ev(()=>{try{document.getElementById('mhRN')&&document.getElementById('mhRN').click()}catch(e){}});await wt(800);console.log(await st());
// 格局圖
await ev(()=>document.getElementById('mhMap').click());await wt(800);await shot('m4');
await ev(()=>{const b=[...document.querySelectorAll('#sheet .mpc')].find(b=>b.dataset.f==='0'&&b.dataset.a==='1');b.click()});await wt(1200);console.log('jump',await st());
// 一樓房間 → 民宿（要選一間換掉）
await ev(()=>document.getElementById('mhT').click());await wt(1200);await H.btn(pg,'#mhTabs button','房屋結構');await wt(500);await shot('m5');await ev(()=>{document.getElementById('mhSB').scrollTop=200});await wt(300);await shot('m5b');
await ev(()=>{const b=[...document.querySelectorAll('#mhSB .chips [data-t]')].find(b=>b.dataset.t==='inn');b.click()});await wt(600);await shot('m6');
await ev(()=>document.querySelector('#sheet [data-i="0"]').click());await wt(1500);console.log('innswap',await st());
// 一樓第 3 格 → 農田（搬家）
await ev(()=>{document.querySelector('#mhSB .rmap [data-c="2"]').click()});await wt(800);
await ev(()=>{const b=[...document.querySelectorAll('#mhSB .chips [data-t]')].find(b=>b.dataset.t==='farm');b.click()});await wt(600);
console.log('FM',await H.btn(pg,'#mhFM','搬過來'));await wt(1200);console.log('farm',await st());await shot('m7');
console.log('done',await H.btn(pg,'#mhRY','完成'));await wt(1200);await shot('m7b');console.log('modal',await ev(()=>{const s=document.getElementById('sheet');return s&&s.innerText.slice(0,80)}));await H.btn(pg,'#mhDY','買下來');await wt(800);for(let i=0;i<2;i++){await ev(()=>{try{closeModal()}catch(e){}});await wt(300)}
await wt(2500);console.log('saved r',JSON.stringify(S.houses.h1.mh.r.map(F=>F.map(c=>c.u))));
// 毛孩跑一陣子
await wt(8000);console.log('pets',await ev(()=>MH.cur.pets.map(p=>p.fl+':'+Math.round(p.x))));
await ev(()=>{document.querySelector('#mhPad [data-d=u]').click()});await wt(500);await ev(()=>{document.querySelector('#mhPad [data-d=u]').click()});await wt(900);console.log('top',await st());await shot('m8');
await br.close()})();
