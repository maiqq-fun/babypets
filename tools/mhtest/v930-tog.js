// v9.30：豪宅／一般家左上「毛孩」鈕跟右上「展開」對齊、便便通知點了回家
const H=require('/home/user/babypets/tools/mhtest/h.js');const W=ms=>new Promise(r=>setTimeout(r,ms));const O='/tmp/claude-0/s/390216609388/scratchpad/';
(async()=>{const {br,pg}=await H({dpr:2});await H.ready(pg);const cl=async()=>{for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await W(250)}};await cl();
const rc=s=>pg.evaluate(s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join(',')}).join(' | '),s);
// 豪宅
for(const f of [false,true]){await pg.evaluate(f=>{const L=document.querySelector('.lcol'),M=document.querySelector('#mhMenu');if(L.classList.contains('fold')!==f)document.querySelector('#mhHT').click();if(M.classList.contains('fold')!==f)document.querySelector('#mhMT').click()},f);await W(500);console.log('mh fold',f,await rc('#mhHT'),'/',await rc('#mhMT'));await pg.screenshot({path:O+'t_mh'+(f?1:0)+'.png'})}
await pg.evaluate(()=>openHome('h2'));await W(2500);await cl();
for(const f of [false,true]){await pg.evaluate(f=>{const t=document.querySelector('.leftcol .phtog');if(t&&t.classList.contains('fold')!==f)t.click();const ft=document.querySelector('#famtools .ftog');if(ft&&document.querySelector('#famtools').classList.contains('fold')!==f)ft.click()},f);await W(500);console.log('home fold',f,await rc('.leftcol .phtog'),'/',await rc('#famtools .ftog'));await pg.screenshot({path:O+'t_h'+(f?1:0)+'.png'})}
await pg.evaluate(()=>renderHome());await W(500);console.log('after rerender',await pg.evaluate(()=>document.querySelectorAll('.phtog').length));
// 通知
await pg.evaluate(()=>{DPQ.push({poop:1,hid:'h1',img:'assets/home/poop.webp',t:'家裡有 3 坨便便',sub:'快回家清一清，不然會臭臭的'});dirtPop()});await W(600);await pg.screenshot({path:O+'t_pop.png'});
await pg.evaluate(()=>document.querySelector('#dirtpop').click());await W(2500);console.log('went',await pg.evaluate(()=>!!document.querySelector('#mhv')));
await br.close()})();
