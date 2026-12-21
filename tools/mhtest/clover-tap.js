// v9.74：幸運草地翻出四葉草，要點得到（不被別叢草蓋住）、點了馬上收起來
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:1});await H.ready(pg);
await pg.evaluate(()=>parkOpen());await pg.waitForTimeout(3000);
await pg.evaluate(()=>{DB.game.pkc={};document.querySelector('#pk2 .pk2o.clover_tr').click()});await pg.waitForTimeout(1800);
const cv=await pg.evaluate(()=>[...document.querySelectorAll('#pk2d .dcv')].map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
await pg.evaluate(()=>{const R=Math.random;Math.random=()=>.01;setTimeout(()=>Math.random=R,99999)});
let ok=0,hit=0;for(const [x,y] of cv.slice(0,6)){await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x+30,y+5,{steps:2});await pg.mouse.up();await pg.waitForTimeout(500)}
const F=await pg.evaluate(()=>[...document.querySelectorAll('#pk2d .dit.glow')].map(e=>{const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return [x,y,document.elementFromPoint(x,y)===e]}));
console.log('四葉草',F.length,'點得到',F.filter(f=>f[2]).length);
const b0=await pg.evaluate(()=>bag().pk_four||0);for(const [x,y] of F){await pg.mouse.click(x,y);await pg.waitForTimeout(100)}await pg.waitForTimeout(800);
console.log('背包四葉草',b0,'→',await pg.evaluate(()=>bag().pk_four||0));await pg.screenshot({path:'/tmp/claude-0/s/679064343476/scratchpad/clover.png'});await br.close()})();
