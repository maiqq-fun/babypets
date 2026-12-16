// v8.04 測試：貓抓板動作要跟聲音一樣長（4.4 秒）。豪宅（板子、貓抓柱）＋一般家，各量一般版、活潑版。用法 node tools/mhtest/scrlong.js
const H=require('./h.js'),fs=require('fs'),path=require('path');
const S0=[40,40,300,305],B=[368,130,365,205],G=[765,20,290,325],PO={u:'assets/posex/ali.webp',r:[S0,S0,G,B,B,G,S0,S0,S0,S0,B,G],a:[72,28],h:Array(12).fill(0),s:'',b:'k',on:1};
(async()=>{for(const plain of [0,1]){const {br,pg,ctx}=await H({pre(S){const h=S.houses.h1;h.mi0=[{i:'sb',k:'scr_01',x:420,y:860}];if(plain){delete h.mh;h.toys=[{id:'sb',item:'scr_01',x:420,y:1050}]}
  S.pets.pet1.species='貓';S.pets.pet2.species='貓';S.pets.pet2.houseId='h1';S.pets.pet2.pose=PO}});
 const js=fs.readFileSync(path.join(__dirname,'../../mansion.js'),'utf8').replace('window.MH={','window.MH={_t:{M:()=>M,scrGo,dragGo,dragEnd},');
 await ctx.route(/mansion\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:js}));await pg.reload();await pg.waitForTimeout(1500);await pg.evaluate(()=>{window.sleepState=()=>null;window.up2=()=>false});await H.ready(pg);await pg.mouse.click(200,5);await pg.waitForTimeout(1500);
 console.log(plain?'一般家':'豪宅',await pg.evaluate(async plain=>{window.sleepState=()=>null;const w=t=>new Promise(r=>setTimeout(r,t)),o={聲音:+(SBUF.scratch?SBUF.scratch.duration:0).toFixed(2)};let T0=0;const sf=window.sfx;window.sfx=n=>{if(n==='scratch')T0=performance.now();return sf(n)};
  for(const id of ['pet1','pet2']){T0=0;if(plain&&!home.pets.find(x=>x.id===id)){o[id]='不在一樓 '+JSON.stringify(home.pets.map(x=>x.id))+!!house(home.id).mh;continue}let a=0,b=0,poses={};const R=plain?home.pets.find(x=>x.id===id):MH._t.M().pets.find(x=>x.id===id);R.sleep=null;
   if(plain){hScr(R,pet(id),performance.now(),{item:'scr_01',x:R.x+60,y:R.y})}else{const M=MH._t.M(),t=M.F[0].it.find(t=>t.i==='sb');M.pets.forEach(p=>{if(p!==R){p.wait=99;p.st='do'}});R.fl=0;M.F[0].div.appendChild(R.el);R.sleep=0;R.slp=R.perch=R.jp=R.after=R.then=null;R.onSt=0;R.st='idle';R.x=300;R.y=860;MH._t.scrGo(R,t)}
   const e=performance.now()+14000;let end=0;while(performance.now()<e&&!end){const n=performance.now();if(T0){const on=plain?(R.anim&&R.anim.type==='scr'):R.el.querySelector('.b').classList.contains('scr');if(on){if(!a)a=n;b=n}const busy=plain?n<R.until:!!R.scr;if(!busy&&b)end=n}await w(20)}
   o[id]={聲音開始後幾秒動作開始:+((a-T0)/1000).toFixed(2),抓幾秒:+((b-a)/1000).toFixed(2),全部結束:+((end-T0)/1000).toFixed(2)}}
  return o},plain));await br.close()}})().catch(e=>{console.error(e);process.exit(1)});
