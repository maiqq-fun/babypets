// v8.09 測試：點小玩具＝貓狗跑來叼著跑一圈放回去；大玩具／兔子等＝來聞聞撲撲。豪宅＋一般家，用「點玩具」那條路。node tools/mhtest/toycarry.js
const H=require('./h.js'),fs=require('fs'),path=require('path');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'OK  ':'BAD ',n,x===undefined?'':JSON.stringify(x))};
const K=[['p_sock','狗',1],['n_frisbee','貓',1],['z2_20','兔',0],['gacha','狗',0]];
(async()=>{for(const plain of [0,1]){const errs=[];
 const {br,pg,ctx}=await H({pre(S){const h=S.houses.h1;h.mi0=K.map(([k],i)=>({i:'t'+i,k,x:300+i*300,y:880}));if(plain){delete h.mh;h.style=1;h.toys=K.map(([k],i)=>({id:'t'+i,item:k,x:280+(i%2)*300,y:920+Math.floor(i/2)*130}))}}});
 pg.on('pageerror',e=>errs.push(e.message));
 const js=fs.readFileSync(path.join(__dirname,'../../mansion.js'),'utf8').replace('window.MH={','window.MH={_t:{M:()=>M,tpCall},');
 await ctx.route(/mansion\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:js}));await pg.reload();await pg.waitForTimeout(1500);await pg.evaluate(()=>{window.sleepState=()=>null;window.up2=()=>false});await H.ready(pg);await pg.mouse.click(200,5);await pg.waitForTimeout(1500);
 for(let i=0;i<K.length;i++){const [k,sp,car]=K[i];
  const r=await pg.evaluate(async({i,sp,plain})=>{const w=t=>new Promise(r=>setTimeout(r,t));window.sleepState=()=>null;let R,t,el;
   if(plain){home.pets.forEach(x=>{const q=pet(x.id);if(q)q.species=sp;x.toyT=0;x.sleep=null});R=home.pets[0];home.pets.forEach(x=>{if(x!==R){x.state='idle';x.until=performance.now()+1e6;x.toyT=Date.now()}});t=house(home.id).toys.find(x=>x.id==='t'+i);el=hTpEl(t);R.x=t.x-150<120?t.x+150:t.x-150;R.y=t.y;R.state='idle';if(!hTpCall(t,hTpKindT(t)))return {err:'沒開始'}}
   else{const M=MH._t.M();M.pets.forEach(x=>{const q=pet(x.id);if(q)q.species=sp;x.toyT=0});R=M.pets[0];M.pets.forEach(p=>{if(p!==R){p.wait=999;p.st='do';p.toyT=Date.now()}});t=M.F[0].it.find(x=>x.i==='t'+i);el=t.el;if(R.fl!==0){R.fl=0;M.F[0].div.appendChild(R.el)}R.sleep=0;R.soc=0;R.tree=null;R.ask=0;R.drag=0;R.bathing=0;R.slp=R.perch=R.jp=R.after=R.then=null;R.path=null;R.onSt=0;R.st='idle';R.x=t.x-160;R.y=880;if(!MH._t.tpCall(t))return {err:'沒開始'}}
   let car=0;const T0=performance.now();let end=0;
   while(performance.now()-T0<30000){const bd=plain?R.el.querySelector('.body'):R.el.querySelector('.b');if(R.tp&&bd&&bd.querySelector('.tcar'))car=1;if(!R.tp&&performance.now()-T0>300){end=performance.now();break}await w(50)}
   await w(300);const bd=plain?R.el.querySelector('.body'):R.el.querySelector('.b');
   return {秒:+((end-T0)/1000).toFixed(1),叼了:car,玩具藏著:el.style.visibility==='hidden',還叼著:!!(bd&&bd.querySelector('.tcar'))}},{i,sp,plain});
  ok((plain?'一般家 ':'豪宅 ')+k+(car?' 要叼':' 不叼'),!r.err&&r.秒>0&&r.叼了===car&&!r.玩具藏著&&!r.還叼著,r)}
 ok((plain?'一般家':'豪宅')+' 沒有錯誤',!errs.length,errs.slice(0,3));await br.close()}
 console.log(bad?bad+' 項沒過':'全部通過')})().catch(e=>{console.error(e);process.exit(1)});
