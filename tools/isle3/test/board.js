// 豪宅佈告欄便條截圖：node tools/isle3/test/board.js <資料夾> nb_01 nb_05 ...（每款開一次）
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp',KS=process.argv.slice(3).length?process.argv.slice(3):['nb_01'];
(async()=>{for(const k of KS){const {br,pg}=await H({dpr:2,pre:S=>{const t=['今天好冷喔要多穿','毛毛好可愛','下次一起去公園玩吧','謝謝你的禮物','哈囉','晚安～'];S.notes=S.notes||{};
    t.forEach((x,i)=>{S.notes['n'+i]={id:'n'+i,houseId:'h1',text:x,by:['阿麥','小花','Momo','豆豆','阿光','星星'][i],color:['#ffe98a','#ffc7d4','#bfe3ff','#c9f0c0','#ffd6a8','#ffe98a'][i],createdAt:Date.now()-1e5+i*1000,replies:[]}});
    S.houses.h1.mi0.find(t=>t.i==='nb1').k=k}});
  await H.ready(pg);await pg.waitForTimeout(1200);
  const r=await pg.evaluate(()=>{const n=document.querySelector('#mhv .mboard');if(!n)return null;const it=[...document.querySelectorAll('#mhv .it')].find(e=>/nb_/.test(e.innerHTML));const q=(it||n).getBoundingClientRect();return {x:q.x,y:q.y,w:q.width,h:q.height,n:n.querySelectorAll('.note').length}});
  if(!r)console.log(k,'沒有佈告欄');else{console.log(k,r.n);await pg.screenshot({path:`${out}/${k}.png`,clip:{x:Math.max(0,r.x-20),y:Math.max(0,r.y-20),width:Math.min(390-Math.max(0,r.x-20),r.w+40),height:r.h+40}})}
  await br.close()}})();
