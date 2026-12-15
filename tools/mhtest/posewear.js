// v8.00 測試：①島主 5 隻新姿勢直接疊上（不存檔、不登入後台、別人也看得到）②衣櫃每個姿勢分開調。node tools/mhtest/posewear.js <截圖資料夾>
const H=require('./h.js'),OUT=process.argv[2]||'/tmp',fs=require('fs');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'OK  ':'BAD ',n,x===undefined?'':JSON.stringify(x))};
(async()=>{const N=[['艾里','ali'],['布里','buri'],['胖奇','pk'],['布丁','pd'],['香香','xx']];
const {B,br,pg}=await H({dpr:2,pre(S){S.players.p1.game.bag={};S.houses.h1.acc=['h1_08','pinkbow','glasses'];S.houses.h1.mi0.push({i:'bed',k:'bd_01',x:600,y:1050});N.forEach(([n],i)=>{S.pets['x'+i]=Object.assign({},S.pets.pet1,{id:'x'+i,no:10+i,name:n,species:i<2?'貓':'狗',pose:''})});S.pets.other=Object.assign({},S.pets.pet2,{id:'other',name:'布丁'});delete S.pets.pet1}});
const E=f=>pg.evaluate(f);
// 用現有 3 張湊 9 格（坐＝洗臉、趴/睡＝翻肚），只有模擬用
await H.ready(pg);
const at=await pg.evaluate(async N=>{const out={};for(const [n,k] of N){const P=POSEX[n],X=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=P ? 'assets/posex/'+k+'.webp?v=4':''});const c=document.createElement('canvas');c.width=1500;c.height=1320;const x=c.getContext('2d'),r=[];[0,0,2,1,1,2,0,0,0].forEach((j,i)=>{const q=P[1][j],a=(i%3)*490,b=Math.floor(i/3)*440;x.drawImage(X,...q,a,b,q[2],q[3]);r.push([a,b,q[2],q[3]])});const S=document.createElement('canvas');S.width=r[0][2];S.height=r[0][3];S.getContext('2d').drawImage(c,0,0,S.width,S.height,0,0,S.width,S.height);const cv=r.map(q=>{const t=document.createElement('canvas');t.width=q[2];t.height=q[3];t.getContext('2d').drawImage(c,...q,0,0,q[2],q[3]);return t}),h=poseHeads(cv);out[n]={u:c.toDataURL('image/webp',.9),r,a:h.a,h:h.h,s:S.toDataURL('image/webp',.9)}}return out},N);
const R=require('path').resolve(__dirname,'../..');const T=[];N.forEach(([n,k],i)=>{const a=at[n];for(const z of ['u','s']){const f=`assets/_t_${k}_${z}.webp`;fs.writeFileSync(R+'/'+f,Buffer.from(a[z].split(',')[1],'base64'));T.push(R+'/'+f);a[z]=f}const p=B.STORE.pets['x'+i];p.pose=Object.assign({b:'keep',on:1},a);p.body=a.s});B.STORE.pets.other.pose=Object.assign({},B.STORE.pets.x3.pose);
try{
await E(()=>{window.sleepState=()=>null;return sync(true)});await pg.waitForTimeout(500);await E(()=>DB.pets.forEach(p=>poseOf(p)));await pg.waitForTimeout(6000);
ok('5 隻都有 12 個姿勢',await E(()=>['艾里','布里','胖奇','布丁','香香'].every(n=>{const c=poseOf(DB.pets.find(p=>p.name===n&&p.id!=='other'));return c&&c.x&&Object.keys(c.u).length===12})));
ok('別人家的布丁還是 9 個',await E(()=>Object.keys(poseOf(pet('other')).u).length)===9);ok('沒有寫進小島',B.STORE.pets.x0.pose.r.length===9);
await E(()=>{MH&&0;openHome('h1')});await pg.waitForTimeout(1500);
await E(()=>closetSheet('x0','head'));await pg.waitForTimeout(800);await pg.screenshot({path:OUT+'/c1.png'});ok('左邊 12 格',await E(()=>document.querySelectorAll('.clposes [data-ps]').length)===12);
await pg.click('[data-acc=h1_08]');await pg.click('[data-ct=neck]');await pg.click('[data-acc=pinkbow]');await pg.waitForTimeout(400);await pg.screenshot({path:OUT+'/c2.png'});
const shown=k=>pg.evaluate(k=>[...document.querySelectorAll(`.clposes [data-ps=${k}] .acc`)].map(a=>a.dataset.s),k);
ok('選B：坐著只有帽子',JSON.stringify(await shown('sit'))==='["head"]',await shown('sit'));ok('選B：睡覺、翻肚先不戴',!(await shown('sleep')).length&&!(await shown('belly')).length);
await pg.click('[data-ps=sit]');await pg.waitForTimeout(400);await pg.screenshot({path:OUT+'/c3.png'});await pg.click('[data-pon=neck]');await pg.waitForTimeout(300);
const drag=async(dx,dy)=>{const b=await pg.locator('#edb').boundingBox(),x=b.x+b.width/2,y=b.y+b.height/2;await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x+dx,y+dy,{steps:5});await pg.mouse.up();await pg.waitForTimeout(200)};
const b0=await E(()=>document.querySelector('#clb .a-neck').style.left);await drag(12,18);const b1=await E(()=>document.querySelector('#clb .a-neck').style.left);ok('坐著拖領結會動',b0!==b1,[b0,b1]);await pg.screenshot({path:OUT+'/c4.png'});
const same=await E(()=>{const a=document.querySelector('#clb .a-neck').style.cssText;closetSheet('x0','neck',{keep:1});const b=document.querySelector('#clb .a-neck').style;return [a.match(/left: ([\d.-]+)/)[1],parseFloat(b.left)]});ok('重畫後位置不跑',Math.abs(same[0]-same[1])<.3,same);
const st0=await E(()=>document.querySelector('[data-ps=stand] .a-neck').style.left);
await pg.click('[data-ps=jump]');await pg.waitForTimeout(300);await pg.click('[data-ct=head]');await pg.waitForTimeout(200);await pg.click('#edx');await pg.waitForTimeout(300);ok('跳起來拿掉帽子',!(await shown('jump')).includes('head'));
await pg.click('[data-ps=belly]');await pg.waitForTimeout(300);await pg.click('[data-pon=head]');await pg.waitForTimeout(300);await pg.screenshot({path:OUT+'/c5.png'});
await pg.click('[data-ps=sleep]');await pg.waitForTimeout(300);await pg.click('[data-pon=head]');await pg.waitForTimeout(300);ok('站姿沒被動到',st0===await E(()=>document.querySelector('[data-ps=stand] .a-neck').style.left));
ok('還沒按完成不存',!B.STORE.pets.x0.pose.wa);await E(()=>sync(true));await pg.waitForTimeout(500);await pg.click('#clok');await pg.waitForTimeout(2500);const o=B.STORE.pets.x0.pose;ok('按完成存到小島',o.wa&&o.wa.sit.neck.length===8&&o.wa.jump.head===0&&o.wa.sleep.head&&o.wa.belly.head,o.wa);ok('其他資料沒掉',o.r.length===9&&o.b==='keep'&&JSON.stringify(o).length<3000,JSON.stringify(o).length);
// 豪宅裡
const inHome=k=>pg.evaluate(k=>{const e=[...document.querySelectorAll('#mhv .mpet')].find(e=>e.textContent.includes('艾里')),b=e.querySelector('.b');poseSkin(b,poseOf(pet('x0')),k,b.querySelector(':scope>img'));const w=b.querySelector(':scope>.wear');return getComputedStyle(w).display==='none'?[]:[...w.querySelectorAll('.acc')].filter(a=>getComputedStyle(a).display!=='none').map(a=>a.dataset.s)},k);
for(const [k,x] of [['stand','neck,head'],['sit','neck,head'],['jump',''],['belly','head'],['sleep','head'],['lie','head'],['stretch','']]){const r=await inHome(k);ok('豪宅 '+k,r.join()===x||(k==='lie'&&r.length<2),r)}
await pg.evaluate(()=>{localStorage.clear&&0});await E(()=>sync(true));await pg.waitForTimeout(600);ok('同步後還在',await E(()=>pet('x0').pose.wa.jump.head===0));
// 取消還原
await E(()=>closetSheet('x0','head'));await pg.waitForTimeout(400);await pg.click('[data-ps=sit]');await pg.waitForTimeout(300);await pg.click('#edx');await pg.click('#clcancel');await pg.waitForTimeout(200);await pg.click('#cfx');await pg.waitForTimeout(400);ok('取消＝還原',await E(()=>!('head' in pet('x0').pose.wa.sit)));
// 睡覺＋被子＋帽子
await E(()=>{window.sleepState=()=>({icon:'😴',label:'午覺',until:Date.now()+36e5})});await pg.waitForTimeout(7000);await E(()=>{closeModal();const e=[...document.querySelectorAll('#mhv .mpet')].find(e=>e.textContent.includes('艾里'));e.click()});await pg.waitForTimeout(300);await pg.click('#stuck');await pg.waitForTimeout(1200);await pg.locator('#mhv .mpet',{hasText:'艾里'}).first().screenshot({path:OUT+'/c6.png'}).catch(()=>{});
await E(()=>{window.sleepState=()=>null;petForm&&petForm('h1','x2')});await pg.waitForTimeout(900);await E(()=>{const l=document.querySelector('#lpv');l&&l.scrollIntoView({block:'center'})});await pg.waitForTimeout(500);await pg.screenshot({path:OUT+'/c7.png'});ok('編輯毛孩看得到 12 個',await E(()=>document.querySelectorAll('#lpv>span').length)===12);
}finally{T.forEach(f=>fs.unlinkSync(f))}
console.log(bad?bad+' 項沒過':'全部通過');await br.close()})().catch(e=>{console.error(e);process.exit(1)});
