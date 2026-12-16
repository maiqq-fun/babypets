// v8.07 測試：原地翻來翻去彈跳。①豪宅 .b.spin 動畫左右會翻（scaleX 正負都有）、結束回到原本方向 ②一般家 ACTS.spin 同樣。node tools/mhtest/spin.js [截圖資料夾]
const H=require('./h.js'),OUT=process.argv[2];let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'OK  ':'BAD ',n,x===undefined?'':JSON.stringify(x))};
const samp=`async(sel,n,ms)=>{const b=document.querySelector(sel);const a=[];for(let i=0;i<n;i++){await new Promise(r=>setTimeout(r,ms));a.push(+new DOMMatrix(getComputedStyle(b).transform).a.toFixed(2))}return a}`;
(async()=>{let {br,pg}=await H();await H.ready(pg);
let r=await pg.evaluate(async S=>{const f=eval(S),o=document.querySelector('#mhv .mpet');const e=o.cloneNode(true);e.id='zzspin1';e.style.cssText='position:absolute;left:300px;top:300px;width:120px';e.className='mpet flip';o.parentNode.appendChild(e);const b=e.querySelector('.b');b.classList.add('spin');const a=await f('#zzspin1 .b',14,100);b.classList.remove('spin');const z=await f('#zzspin1 .b',1,30);return {a,z}},samp);
ok('豪宅轉的時候左右都有',r.a.some(x=>x>.5)&&r.a.some(x=>x<-.5),r.a);ok('豪宅轉完回到朝左',r.z[0]===-1,r.z);
const real=await pg.evaluate(()=>typeof MH!=='undefined');ok('豪宅有載入',real);await br.close();
({br,pg}=await H({pre(S){const h=S.houses.h1;delete h.mh;h.style=1;h.toys=[]}}));await H.ready(pg);
r=await pg.evaluate(async S=>{const f=eval(S);const q=home&&home.pets.find(x=>x.el&&!x.sleep);if(!q)return null;q.state='idle';q.until=performance.now()+9000;q.facing=1;startAnim(q,'spin');q.el.id='zzspin2';const a=await f('#zzspin2 .body',12,110);return a},samp);
ok('一般家轉的時候左右都有',r&&r.some(x=>x>.5)&&r.some(x=>x<-.5),r);if(OUT)await pg.screenshot({path:OUT+'/spin_home.png'});
console.log(bad?bad+' 項沒過':'全部通過');await br.close()})().catch(e=>{console.error(e);process.exit(1)});
