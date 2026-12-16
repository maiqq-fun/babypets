// v8.08 測試：毛孩自己玩玩具（豪宅＋一般家）。每種玩具叫一隻毛孩去玩：有開始、會結束、玩具回原位、沒有出錯。node tools/mhtest/toyplay.js [截圖資料夾]
const H=require('./h.js'),fs=require('fs'),path=require('path'),OUT=process.argv[2];let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'OK  ':'BAD ',n,x===undefined?'':JSON.stringify(x))};
const K=[['ball','狗'],['wand','貓'],['xm_b50','狗'],['squeaky','狗'],['box','貓'],['bone','狗'],['robot','貓'],['RUG','貓']];
(async()=>{for(const plain of [0,1]){const errs=[];
 const {br,pg,ctx}=await H({pre(S){const h=S.houses.h1;S.pets.pet2.houseId='h1';h.mi0=K.map(([k],i)=>({i:'t'+i,k:k==='RUG'?'rug_01':k,x:250+i*260,y:880}));if(plain){delete h.mh;h.style=1;h.toys=K.map(([k],i)=>({id:'t'+i,item:k==='RUG'?'blanket':k,x:260+(i%3)*200,y:900+Math.floor(i/3)*110}))}}});
 pg.on('pageerror',e=>errs.push(e.message));
 const js=fs.readFileSync(path.join(__dirname,'../../mansion.js'),'utf8').replace('window.MH={','window.MH={_t:{M:()=>M,tpGo,tpEnd},');
 await ctx.route(/mansion\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:js}));await pg.reload();await pg.waitForTimeout(1500);await pg.evaluate(()=>{window.sleepState=()=>null;window.up2=()=>false});await H.ready(pg);await pg.mouse.click(200,5);await pg.waitForTimeout(1500);
 for(let i=0;i<K.length;i++){const [k,sp]=K[i];
  const r=await pg.evaluate(async({i,sp,plain})=>{const w=t=>new Promise(r=>setTimeout(r,t));window.sleepState=()=>null;const P=pet('pet1');P.species=sp;let R,t,el;
   if(plain){R=home.pets.find(x=>x.id==='pet1');R.sleep=null;home.pets.forEach(x=>{if(x!==R){x.state='idle';x.until=performance.now()+1e6}});t=house(home.id).toys.find(x=>x.id==='t'+i);el=hTpEl(t);R.x=t.x-150<120?t.x+150:t.x-150;R.y=t.y;R.state='idle';if(!hTpGo(R,t))return {err:'沒開始'}}
   else{const M=MH._t.M();R=M.pets.find(x=>x.id==='pet1');M.pets.forEach(p=>{if(p!==R){p.wait=999;p.st='do'}});t=M.F[0].it.find(x=>x.i==='t'+i);el=t.el;if(R.fl!==0){R.fl=0;M.F[0].div.appendChild(R.el)}R.sleep=0;R.slp=R.perch=R.jp=R.after=R.then=null;R.path=null;R.onSt=0;R.st='idle';R.x=t.x-160;R.y=880;
     const sc=document.querySelector('#mhview');if(sc)sc.scrollLeft=Math.max(0,t.x*M.scale-180);if(!MH._t.tpGo(R,t))return {err:'沒開始'}}
   const tr0=el.style.translate,seen={},T0=performance.now();let mid=0,end=0;
   while(performance.now()-T0<40000){const on=!!R.tp;if(on){const bd=plain?R.el.querySelector('.body'):R.el.querySelector('.b');if(bd&&bd.querySelector('.tcar'))seen.叼=1;if(R.bx)seen.躲箱=1;if(R.ride)seen.坐上去=1;if(bd&&bd.classList.contains('troll'))seen.打滾=1;if(bd&&bd.classList.contains('tchew'))seen.啃=1;if(el.style.translate&&el.style.translate!=='0px 0px'&&el.style.translate!=='')seen.玩具動=1}
     if(!mid&&on&&performance.now()-T0>3500){mid=1;window.__mid=1}
     if(!on&&performance.now()-T0>300){end=performance.now();break}await w(50)}
   await w(300);const bd=plain?R.el.querySelector('.body'):R.el.querySelector('.b');
   return {秒:+((end-T0)/1000).toFixed(1),看到:Object.keys(seen),玩具藏著:el.style.visibility==='hidden',玩具沒回位:!!el.style.translate&&el.style.translate!==tr0,還叼著:!!(bd&&bd.querySelector('.tcar')),還被切:!!R.el.style.clipPath}},{i,sp,plain});
  ok((plain?'一般家 ':'豪宅 ')+k,!r.err&&r.秒>0&&!r.玩具藏著&&!r.玩具沒回位&&!r.還叼著&&!r.還被切,r)}
 // 自動：關掉冷卻，看會不會自己去玩
 ok((plain?'一般家':'豪宅')+' 沒有錯誤',!errs.length,errs.slice(0,3));await br.close()}
 console.log(bad?bad+' 項沒過':'全部通過')})().catch(e=>{console.error(e);process.exit(1)});
