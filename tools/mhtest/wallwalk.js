// v8.03 測試：毛孩不會走到牆上。點冷氣、兩隻一起玩掛牆的東西、在樓梯上被叫去洗澡。用法 node tools/mhtest/wallwalk.js [mansion.js 路徑]
const H=require('./h.js'),fs=require('fs'),path=require('path');
(async()=>{const {br,pg,ctx}=await H({pre(S){S.houses.h1.mi0.push({i:'ac',k:'ac_01',x:560,y:330},{i:'tub',k:'bt_01',x:640,y:900});S.pets.pet2.houseId='h1'}});
const js=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../mansion.js'),'utf8').replace('window.MH={','window.MH={_t:{M:()=>M,toyCall,social,bathGo2,goUp,pet,Y0},');
await ctx.route(/mansion\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:js}));await pg.reload();await pg.waitForTimeout(1500);await pg.evaluate(()=>{window.sleepState=()=>null});await H.ready(pg);
const r=await pg.evaluate(async()=>{window.sleepState=()=>null;const T=MH._t,M=T.M(),w=t=>new Promise(r=>setTimeout(r,t)),P=M.pets,F=M.F[0],ac=F.it.find(t=>t.i==='ac'),o={Y0:T.Y0,acY:ac.y};
 const reset=()=>P.forEach((p,i)=>{p.sleep=0;p.slp=null;p.slpTry=0;p.perch=p.jp=p.tree=null;p.onSt=0;p.bathing=0;p.after=p.then=null;p.path=[];p.st='idle';p.wait=99;p.fl=0;F.div.appendChild(p.el);p.x=300+i*500;p.y=800;p.soc=0;p.toyT=0;p.ask=0;p.socN=0;p.el.style.visibility=''});
 const watch=async s=>{let m=9e9;for(let i=0;i<s*20;i++){P.forEach(p=>{if(!p.onSt&&!p.perch&&!p.jp)m=Math.min(m,p.y)});await w(50)}return Math.round(m)};
 reset();T.toyCall(ac);o.點冷氣=await watch(5);
 reset();const it=F.it;F.it=it.filter(t=>t===ac);const R=Math.random;let q=[.9,.9,.5,.1,0];Math.random=()=>q.length?q.shift():.5;o.social=T.social(P[0],F);Math.random=R;o.soc=P.map(p=>p.path.map(a=>a.y|0));F.it=it;o.一起玩=await watch(6);
 reset();T.goUp(P[0]);for(let i=0;i<200&&!P[0].onSt;i++)await w(50);await w(1200);o.樓梯上y=P[0].y|0;o.onSt=P[0].onSt;T.bathGo2(P[0],T.pet(P[0].id));o.樓梯洗澡=await watch(4);o.還卡在樓梯=P[0].onSt;return o});
console.log(r);await br.close()})().catch(e=>{console.error(e);process.exit(1)});
