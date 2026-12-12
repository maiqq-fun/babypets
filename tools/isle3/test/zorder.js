// v6.27：豪宅「蓋到前面／躲到後面」：樓梯往前蓋過鞋櫃，但貓砂盆還在樓梯前面
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H({pre:S=>{const h=S.houses.h1;h.mi0=[{i:'s1',k:'st_cream1',x:230,y:1100},{i:'c1',k:'cbn_01',x:120,y:760},{i:'l1',k:'lt_01',x:110,y:1110}]}});await H.ready(pg);
  const zs=()=>pg.evaluate(()=>{const g=k=>{const e=[...document.querySelectorAll('#mhv .it')].find(e=>e.innerHTML.includes(k));return e?+e.style.zIndex:null};return {樓梯:g('st_cream1'),鞋櫃:g('cbn_01'),貓砂盆:g('lt_01')}});
  console.log('原本',await zs());await pg.screenshot({path:out+'/z0.png'});
  await pg.evaluate(()=>{const d=document.querySelector('#dirtpop');if(d)d.remove();try{closeModal()}catch(e){}});
  await H.btn(pg,'button','擺設');await pg.waitForTimeout(800);
  const r=await pg.evaluate(()=>{const e=[...document.querySelectorAll('#mhv .it')].find(e=>e.innerHTML.includes('st_cream1')).getBoundingClientRect();return [e.left+e.width*.7,e.top+e.height*.45]});
  await pg.mouse.click(r[0],r[1]);await pg.waitForTimeout(500);
  const tap=async n=>{await H.btn(pg,'#mhSel button',n);await pg.waitForTimeout(300);console.log(n,await zs(),await pg.evaluate(()=>[...document.querySelectorAll('.toast,#toast')].map(e=>e.textContent).join('|')))};
  await tap('蓋到前面');await pg.screenshot({path:out+'/z1.png'});await tap('蓋到前面');await tap('躲到後面');await tap('躲到後面');await tap('躲到後面');
  await br.close()})();
